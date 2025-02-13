import Dealer from "../src/Dealer";
import Player from "../src/Player";
import Card from "../src/Card";

describe("Dealer", () => {
	let dealer: Dealer;
	let player1: Player;
	let player2: Player;

	beforeEach(() => {
		player1 = new Player("Alice");
		player2 = new Player("Bob");
		dealer = new Dealer([player1, player2]);
		dealer.dealCardsToPlayers(5);
	});

	test("should initialize with players and shuffled deck", () => {
		expect(dealer.players).toEqual([player1, player2]);
		expect(dealer.deck.cards.length).toBe(42); // 52 - 5*2 (each player gets 5 cards)
	});

	test("should deal cards to players", () => {
		expect(player1.getHand().length).toBe(5);
		expect(player2.getHand().length).toBe(5);
	});

	test("should receive player cards and discard them", () => {
		const card1 = player1.getHand()[0];
		const card2 = player1.getHand()[1];
		player1.returnCards([card1, card2]);
		
		dealer.receivePlayerCards();
		expect(dealer.deck.discards).toContain(card1);
		expect(dealer.deck.discards).toContain(card2);
		expect(player1.getReturnPile().length).toBe(0);
	});

	test("should compare hands correctly", () => {
		const hand1 = [new Card("♠", "A"), new Card("♠", "K")];
		const hand2 = [new Card("♥", "A"), new Card("♥", "Q")];
		expect(Dealer.compareHands(hand1, hand2)).toBe(1);

		const hand3 = [new Card("♠", "2"), new Card("♠", "3")];
		expect(Dealer.compareHands(hand1, hand3)).toBe(1);

		const hand4 = [new Card("♠", "A"), new Card("♠", "K")];
		expect(Dealer.compareHands(hand1, hand4)).toBe(0);
	});
});
