import Dealer from "./Dealer";
import Player from "./Player";

const players: Array<Player> = [
	new Player("Bob"),
	new Player("Sal")
]
const dealer = new Dealer(players);

dealer.dealCardsToPlayers(5);

console.log(players[0].name, ": ", players[0].handToString())
console.log(players[1].name, ": ", players[1].handToString())