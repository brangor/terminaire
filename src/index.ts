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
dealer.dealCardsToPlayers(8);

// Display the deck
dealer.deck.displayDeck();

// Player 1's turn
console.log("Player 1's turn:");
players[0].interactiveSelect();

// Player 2's turn
console.log("Player 2's turn:");
players[1].interactiveSelect();