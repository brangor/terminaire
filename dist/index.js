"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Dealer_1 = __importDefault(require("./Dealer"));
const Player_1 = __importDefault(require("./Player"));
const players = [
    new Player_1.default("Bob"),
    new Player_1.default("Sal")
];
const dealer = new Dealer_1.default(players);
dealer.dealCardsToPlayers(5);
console.log("Player 1: ", players[0].handToString());
console.log("Player 2: ", players[1].handToString());
