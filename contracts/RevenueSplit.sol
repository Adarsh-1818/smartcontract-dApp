// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract RevenueSplit {
    address public owner;
    address[] public recipients;
    uint256[] public shares;

    constructor() {
        owner = msg.sender;
    }

    function setRecipients(address[] memory _recipients, uint256[] memory _shares) public {
        require(msg.sender == owner, "Only owner can set recipients");
        require(_recipients.length == _shares.length, "Recipients and shares length mismatch");
        uint256 totalShares = 0;
        for (uint256 i = 0; i < _shares.length; i++) {
            totalShares += _shares[i];
        }
        require(totalShares == 100, "Total shares must be 100");
        recipients = _recipients;
        shares = _shares;
    }

    function distribute() public payable {
        require(msg.value > 0, "No funds to distribute");
        for (uint256 i = 0; i < recipients.length; i++) {
            uint256 payment = (msg.value * shares[i]) / 100;
            payable(recipients[i]).transfer(payment);
        }
    }

    function getRecipients() public view returns (address[] memory, uint256[] memory) {
        return (recipients, shares);
    }
}

