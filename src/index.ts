import Dealer from "./Dealer";
import Player from "./Player";

const players: Array<Player> = [
	new Player("Bob"),
	new Player("Sal")
]
const dealer = new Dealer(players);

dealer.dealCardsToPlayers(5);

console.log("Player 1: ", players[0].handToString())
console.log("Player 2: ", players[1].handToString())