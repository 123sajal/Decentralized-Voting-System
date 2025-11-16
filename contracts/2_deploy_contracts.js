var Voting = artifacts.require("./Voting.sol")//Loads Truffle’s contract abstraction for Voting 

module.exports = function(deployer) {
  deployer.deploy(Voting)
}
