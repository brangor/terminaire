"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Dealer_1 = __importDefault(require("./Dealer"));
const Player_1 = __importDefault(require("./Player"));
// Initialize players and dealer
const players = [
    new Player_1.default("Bob"),
    new Player_1.default("Sal")
];
const dealer = new Dealer_1.default(players);
// Deal cards to players
dealer.dealCardsToPlayers(8);
// Display the deck
dealer.deck.displayDeck();
// Player 1's turn
console.log("Player 1's turn:");
players[0].interactiveSelect();
// Player 2's turn
console.log("Player 2's turn:");
players[1].interactiveSelect();
