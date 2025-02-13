import Dealer from "./Dealer";
import Player from "./Player";

const players: Array<Player> = [
	new Player("Bob"),
	new Player("Sal")
]
const dealer = new Dealer(players);

dealer.dealCardsToPlayers(5);

players[0].selectCard(players[0].cards[0]);
players[0].selectCard(players[0].cards[2]);
players[0].selectCard(players[0].cards[4]);

players[1].selectCard(players[1].cards[1]);
players[1].selectCard(players[1].cards[3]);

console.log(players[0].name, ":\n", players[0].handToString())
console.log(players[1].name, ":\n", players[1].handToString())