//import "../css/style.css"

const Web3 = require('web3');
const contract = require('@truffle/contract');

const votingArtifacts = require('../../build/contracts/Voting.json');
var VotingContract = contract(votingArtifacts)


window.App = {
  eventStart: async function() { 
    await window.ethereum.request({ method: 'eth_requestAccounts' });
    VotingContract.setProvider(window.ethereum)
    const accounts = await window.ethereum.request({ method: 'eth_accounts' });
    VotingContract.defaults({from: accounts[0],gas:6654755})

    // Load account data
    App.account = window.ethereum.selectedAddress;
    $("#accountAddress").html("Your Account: " + window.ethereum.selectedAddress);
    VotingContract.deployed().then(function(instance){
     instance.getCountCandidates().then(function(countCandidates){

            $(document).ready(function(){
              $('#addCandidate').click(function() {
                  var nameCandidate = $('#name').val();
                  var partyCandidate = $('#party').val();
                 instance.addCandidate(nameCandidate,partyCandidate).then(function(result){ })

            });   
              $('#addDate').click(function(){             
                  var startDate = Date.parse(document.getElementById("startDate").value)/1000;

                  var endDate =  Date.parse(document.getElementById("endDate").value)/1000;
           
                  instance.setDates(startDate,endDate).then(function(rslt){ 
                    console.log("Dates set successfully");
                  });

              });

              $('#endElection').click(function(){
                  instance.endElection().then(function(result){
                    $("#electionStatus").text("Election ended successfully!");
                    console.log("Election ended");
                  }).catch(function(err){
                    $("#electionStatus").text("Error: " + err.message);
                  });
              });

              $('#declareResult').click(function(){
                  instance.declareResult({gas: 3000000}).then(function(result){
                    $("#electionStatus").text("Result declared successfully!");
                    console.log("Result declared");
                    setTimeout(function(){ window.location.reload(); }, 2000);
                  }).catch(function(err){
                    console.error("Full error:", err);
                    $("#electionStatus").text("Error: " + err.message);
                  });
              });

              $('#resetElection').click(function(){
                  if(confirm("Are you sure you want to start a new election? This will delete all candidates, dates, and reset everything. Voters can vote again in the new election.")){
                    $("#electionStatus").text("Resetting election...");
                    instance.resetElection({gas: 3000000}).then(function(result){
                      $("#electionStatus").text("New election started! Refreshing page...");
                      console.log("Election reset");
                      // Immediate reload
                      window.location.reload(true);
                    }).catch(function(err){
                      console.error("Full error:", err);
                      $("#electionStatus").text("Error: " + err.message);
                    });
                  }
              });     

               instance.getDates().then(function(result){
                var startTimestamp = result[0].toNumber();
                var endTimestamp = result[1].toNumber();
                
                // Check if dates are set (not zero)
                if(startTimestamp === 0 && endTimestamp === 0) {
                  $("#dates").text("No dates set yet");
                } else {
                  var startDate = new Date(startTimestamp*1000);
                  var endDate = new Date(endTimestamp*1000);
                  $("#dates").text( startDate.toDateString(("#DD#/#MM#/#YYYY#")) + " - " + endDate.toDateString("#DD#/#MM#/#YYYY#"));
                }
              }).catch(function(err){ 
                console.error("ERROR! " + err.message)
              });           
          });
             
          for (var i = 0; i < countCandidates; i++ ){
            instance.getCandidate(i+1).then(function(data){
              var id = data[0];
              var name = data[1];
              var party = data[2];
              var voteCount = data[3];
              var viewCandidates = `<tr><td> <input class="form-check-input" type="radio" name="candidate" value="${id}" id=${id}>` + name + "</td><td>" + party + "</td><td>" + voteCount + "</td></tr>"
              $("#boxCandidate").append(viewCandidates)
            })
        }
        
        window.countCandidates = countCandidates 
      });

      instance.checkVote().then(function (voted) {
          console.log(voted);
          if(!voted)  {
            $("#voteButton").attr("disabled", false);

          }
      });

      // Check if result is declared
      instance.isResultDeclared().then(function(declared) {
        if(declared) {
          $("#resultSection").show();
          $("#vote").hide();
          
          instance.getWinner().then(function(winner) {
            var winnerID = winner[0];
            var winnerName = winner[1];
            var winnerParty = winner[2];
            var winnerVotes = winner[3];
            
            var winnerDisplay = `<tr style="background-color: #90EE90;"><td><strong>${winnerName}</strong></td><td><strong>${winnerParty}</strong></td><td><strong>${winnerVotes}</strong></td></tr>`;
            $("#winnerBox").append(winnerDisplay);
          });
        }
      });

    }).catch(function(err){ 
      console.error("ERROR! " + err.message)
    })
  },

  vote: function() {    
    var candidateID = $("input[name='candidate']:checked").val();
    if (!candidateID) {
      $("#msg").html("<p>Please vote for a candidate.</p>")
      return
    }
    VotingContract.deployed().then(function(instance){
      instance.vote(parseInt(candidateID)).then(function(result){
        $("#voteButton").attr("disabled", true);
        $("#msg").html("<p>Voted</p>");
         window.location.reload(1);
      })
    }).catch(function(err){ 
      console.error("ERROR! " + err.message)
    })
  }
}

window.addEventListener("load", function() {
  if (typeof web3 !== "undefined") {
    console.warn("Using web3 detected from external source like Metamask")
    window.eth = new Web3(window.ethereum)
  } else {
    console.warn("No web3 detected. Falling back to http://localhost:9545. You should remove this fallback when you deploy live, as it's inherently insecure. Consider switching to Metamask for deployment. More info here: http://truffleframework.com/tutorials/truffle-and-metamask")
    window.eth = new Web3(new Web3.providers.HttpProvider("http://127.0.0.1:9545"))
  }
  window.App.eventStart()
})
