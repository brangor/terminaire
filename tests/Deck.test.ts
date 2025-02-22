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
		const expectedOutput = [
			'            ╔═══╔═══╗',
			'┌───┏━━━┓───║5♥5║6♥6║',
			'│2♥2┃3♥3┃4♥4╚═══╚═══╝',
			'└───┗━━━┛───┘        '
		].join('\n');
		expect(deck.displaySet(setOfCards, [3,4], 1)).toEqual(expectedOutput);
	})
	
	test("should display set of cards properly 2", () => {
		const setOfCards = deck.drawOffTheTop(5);
		const expectedOutput = [
			'╔═══╗           ╔═══╗',
			'║2♥2║───┏━━━┓───║6♥6║',
			'╚═══╝3♥3┃4♥4┃5♥5╚═══╝',
			'    └───┗━━━┛───┘    '
		].join('\n');
		expect(deck.displaySet(setOfCards, [0,4], 2)).toEqual(expectedOutput);
	})
	
	test("should display set of cards properly 3", () => {
		const setOfCards = deck.drawOffTheTop(5);
		const expectedOutput = [
			'        ┏━━━┓        ',
			'┌───┐───┃4♥4┃───┐───┐',
			'│2♥2│3♥3┗━━━┛5♥5│6♥6│',
			'└───┘───┘   └───┘───┘'
		].join('\n');
		expect(deck.displaySet(setOfCards, [2], 2)).toEqual(expectedOutput);
	})
	
	test("should display set of cards properly 3", () => {
		const setOfCards = deck.drawOffTheTop(5);
		const expectedOutput = [
			'╔═══╔═══╗   ╔═══╔═══╗',
			'║2♥2║3♥3┏━━━┓5♥5║6♥6║',
			'╚═══╚═══┃4♥4┃═══╚═══╝',
			'        ┗━━━┛        '
		].join('\n');
		expect(deck.displaySet(setOfCards, [0,1,3,4], 2)).toEqual(expectedOutput);
	})
});
