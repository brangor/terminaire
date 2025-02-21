import Deck from "../src/Deck";
import Card from "../src/Card";

describe("Deck", () => {
	let deck: Deck;

	beforeEach(() => {
		deck = Deck.generateStandardDeck();
	});

	test("should initialize with 52 cards", () => {
		expect(deck.cards.length).toBe(52);
	});

	test("should shuffle the deck", () => {
		const originalOrder = [...deck.cards];
		deck.shuffle();
		expect(deck.cards).not.toEqual(originalOrder);
	});

	test("should draw cards from the top", () => {
		const drawnCards = deck.drawOffTheTop(5);
		expect(drawnCards.length).toBe(5);
		expect(deck.cards.length).toBe(47);
	});

	test("should discard cards", () => {
		const cardsToDiscard = deck.drawOffTheTop(2);
		deck.discardMany(cardsToDiscard);
		expect(deck.discards.length).toBe(2);
	});

	test("should shuffle in discards when deck is empty", () => {
		const cardsToDiscard = deck.drawOffTheTop(52);
		deck.discardMany(cardsToDiscard);
		deck.shuffleInDiscards();
		expect(deck.cards.length).toBe(52);
		expect(deck.discards.length).toBe(0);
	});

	test("should display set of cards properly", () => {
		const setOfCards = deck.drawOffTheTop(5);
		console.log(deck.displaySet(setOfCards, [0,2], 1));
	})
});
