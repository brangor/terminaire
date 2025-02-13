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
dealer.dealCardsToPlayers(4);
players[0].selectCard(players[0].cards[0]);
players[0].selectCard(players[0].cards[2]);
players[0].selectCard(players[0].cards[4]);
players[1].selectCard(players[1].cards[4]);
players[1].selectCard(players[1].cards[3]);
console.log(players[0].name, ":\n", players[0].handToString());
console.log(players[1].name, ":\n", players[1].handToString());
players[0].sortBySuit();
players[1].sortBySuit();
console.log(players[0].name, ":\n", players[0].handToString());
console.log(players[1].name, ":\n", players[1].handToString());
players[0].sortByRank();
players[1].sortByRank();
console.log(players[0].name, ":\n", players[0].handToString());
console.log(players[1].name, ":\n", players[1].handToString());
dealer.deck.displayDeck();
