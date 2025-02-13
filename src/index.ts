import Dealer from "./Dealer";
import Player from "./Player";
import Card from "./Card";

// Initialize players and dealer
const players: Array<Player> = [
    new Player("Bob"),
    new Player("Sal")
];
const dealer = new Dealer(players);

// Deal cards to players
dealer.dealCardsToPlayers(4);

// Display initial hands
console.log(players[0].name, ":\n", players[0].handToString());
console.log(players[1].name, ":\n", players[1].handToString());

// Sort and display hands by rank
players[0].sortByRank();
players[1].sortByRank();
console.log(players[0].name, ":\n", players[0].handToString());
console.log(players[1].name, ":\n", players[1].handToString());

// Display the deck
dealer.deck.displayDeck();

// Player 1's turn
console.log("Player 1's turn:");
players[0].interactiveSelect();
console.log(players[0].name, ":\n", players[0].handToString());

// Player 2's turn
console.log("Player 2's turn:");
players[1].interactiveSelect();
console.log(players[1].name, ":\n", players[1].handToString());