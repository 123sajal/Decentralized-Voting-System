
pragma solidity ^0.5.15;

contract Voting {
    struct Candidate {
        uint id;
        string name;
        string party; 
        uint voteCount;
    }

    mapping (uint => Candidate) public candidates;
    mapping (address => bool) public voters;
    address[] public voterList;

    
    uint public countCandidates;
    uint256 public votingEnd;
    uint256 public votingStart;
    bool public electionEnded;
    bool public resultDeclared;
    uint public winnerID;


    function addCandidate(string memory name, string memory party) public  returns(uint) {
               countCandidates ++;
               candidates[countCandidates] = Candidate(countCandidates, name, party, 0);
               return countCandidates;
    }
   
    function vote(uint candidateID) public {

       require((votingStart <= now) && (votingEnd > now));
   
       require(candidateID > 0 && candidateID <= countCandidates);

       //daha önce oy kullanmamıs olmalı
       require(!voters[msg.sender]);
              
       voters[msg.sender] = true;
       voterList.push(msg.sender);
       
       candidates[candidateID].voteCount ++;      
    }
    
    function checkVote() public view returns(bool){
        return voters[msg.sender];
    }
       
    function getCountCandidates() public view returns(uint) {
        return countCandidates;
    }

    function getCandidate(uint candidateID) public view returns (uint,string memory, string memory,uint) {
        return (candidateID,candidates[candidateID].name,candidates[candidateID].party,candidates[candidateID].voteCount);
    }

    function setDates(uint256 _startDate, uint256 _endDate) public{
        require((votingEnd == 0) && (votingStart == 0) && (_startDate + 1000000 > now) && (_endDate > _startDate));
        votingEnd = _endDate;
        votingStart = _startDate;
    }

    function getDates() public view returns (uint256,uint256) {
      return (votingStart,votingEnd);
    }

    function endElection() public {
        require(!electionEnded, "Election already ended");
        electionEnded = true;
    }

    function declareResult() public {
        require(electionEnded, "Election must be ended first");
        require(!resultDeclared, "Result already declared");
        
        uint winningVoteCount = 0;
        uint winningCandidateID = 0;
        
        for(uint i = 1; i <= countCandidates; i++) {
            if(candidates[i].voteCount > winningVoteCount) {
                winningVoteCount = candidates[i].voteCount;
                winningCandidateID = i;
            }
        }
        
        winnerID = winningCandidateID;
        resultDeclared = true;
    }

    function getWinner() public view returns (uint, string memory, string memory, uint) {
        require(resultDeclared, "Result not declared yet");
        return (winnerID, candidates[winnerID].name, candidates[winnerID].party, candidates[winnerID].voteCount);
    }

    function isElectionEnded() public view returns (bool) {
        return electionEnded;
    }

    function isResultDeclared() public view returns (bool) {
        return resultDeclared;
    }

    function resetElection() public {
        require(resultDeclared, "Can only reset after result is declared");
        
        // Reset voter history so they can vote again
        for(uint i = 0; i < voterList.length; i++) {
            voters[voterList[i]] = false;
        }
        delete voterList;
        
        // Reset candidate counter
        countCandidates = 0;
        
        // Reset election state
        votingStart = 0;
        votingEnd = 0;
        electionEnded = false;
        resultDeclared = false;
        winnerID = 0;
    }
    
    function getVoterCount() public view returns (uint) {
        return voterList.length;
    }
}
