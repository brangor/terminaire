import Card from "../src/Card";

describe("Card", () => {
	let card: Card;

	beforeEach(() => {
		card = new Card("♠", "A");
	});

	test("should initialize with correct rank and suit", () => {
		expect(card.rank).toBe("A");
		expect(card.suit).toBe("♠");
	});

	test("should compare two cards correctly", () => {
		const anotherCard = new Card("♠", "A");
		expect(card.equals(anotherCard)).toBe(true);

		const differentCard = new Card("♥", "K");
		expect(card.equals(differentCard)).toBe(false);
	});

	test("should return correct string representation", () => {
		expect(card.toString()).toBe("A♠");

		const anotherCard = new Card("♥", "K");
		expect(anotherCard.toString()).toBe("K♥");
	});
});
