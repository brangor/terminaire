import Dealer from "../src/Dealer";
import Player from "../src/Player";
import Card from "../src/Card";

describe("Player", () => {
	let player: Player;
	let card1: Card;
	let card2: Card;

	beforeEach(() => {
		card1 = new Card("♠", "A");
		card2 = new Card("♥", "K");
		player = new Player("John Doe", [card1, card2]);
	});

	test("should initialize with correct name and cards", () => {
		expect(player.name).toBe("John Doe");
		expect(player.getHand()).toEqual([card1, card2]);
	});

	test("should receive cards", () => {
		const newCard = new Card("♦", "Q");
		player.receiveCards([newCard]);
		expect(player.getHand()).toContain(newCard);
	});

	test("should select and deselect cards", () => {
		player.selectCard(card1);
		expect(player.getSelectedCards()).toContain(card1);

		player.deselectCard(card1);
		expect(player.getSelectedCards()).not.toContain(card1);
	});

	test("should return cards", () => {
		player.returnCards([card1]);
		expect(player.getReturnPile()).toContain(card1);
		expect(player.getHand()).not.toContain(card1);
	});

	test("should sort cards by suit and rank", () => {
		const card3 = new Card("♠", "2");
		player.receiveCards([card3]);
		player.sortBySuit();
		expect(Dealer.compareHands(player.getHand(), [card1, card3, card2])).toEqual(0);
		
		player.sortByRank();
		expect(Dealer.compareHands(player.getHand(), [card1, card3, card2])).toEqual(0);
	});

	test("should handle soft reset", () => {
		player.returnCards([card1]);
		player.softReset();
		expect(player.getReturnPile()).toEqual([]);
		expect(player.getHand()).toContain(card1);
	});

	test("should handle hard reset", () => {
		player.hardReset();
		expect(player.getHand()).toEqual([]);
		expect(player.getReturnPile()).toEqual([card1, card2]);
	});

	test("handToString should return correct string representation of hand", () => {
		const expectedDisplay = 
`
┌──┌───┐
│♠A│♥K♥│
└──└───┘`.trim();
		
		expect(player.handToString().trim()).toEqual(expectedDisplay);
	});

	test("handToString should return correct string representation of fully selected hand", () => {
		player.selectCard(player.cards[0]);
		player.selectCard(player.cards[1]);
		
		const expectedDisplay = 
`
╔══╔═══╗
║♠A║♥K♥║
╚══╚═══╝`.trim();
		
		expect(player.handToString().trim()).toEqual(expectedDisplay);
	});

	test("handToString should return correct string representation of hand with only first card selected", () => {
		player.selectCard(player.cards[0]);
		
		const expectedDisplay = 
`╔═══╗    
║♠A♠║───┐
╚═══╝♥K♥│
    └───┘`.trim();
		
		expect(player.handToString().trim()).toEqual(expectedDisplay);
	});
	
	test("handToString should return correct string representation of hand with only second card selected", () => {
		player.selectCard(player.cards[1]);
		
		const expectedDisplay = 
`   ╔═══╗
┌──║♥K♥║
│♠A╚═══╝
└───┘ `.trim();
		
		expect(player.handToString().trim()).toEqual(expectedDisplay);
	});
	
	test("handToString should return correct string representation of larger hands", () => {
		player.receiveCards([new Card("♣", "X"), new Card("♦", "2")]);

		player.selectCard(player.cards[0]);
		player.selectCard(player.cards[1]);
		
		const expectedDisplay = 
`╔══╔═══╗       
║♠A║♥K♥║──┌───┐
╚══╚═══╝♣X│♦2♦│
       └──└───┘`.trim();

		expect(player.handToString().trim()).toEqual(expectedDisplay);
	});
	
	test("handToString should return correct string representation of larger hands 2", () => {
		player.receiveCards([new Card("♣", "A"), new Card("♦", "A"), new Card('♠', 'X')]);

		player.selectCard(player.cards[3]);
		player.selectCard(player.cards[4]);
		
		const expectedDisplay = 
`         ╔══╔═══╗
┌──┌──┌──║♦A║♠X♠║
│♠A│♥K│♣A╚══╚═══╝
└──└──└───┘    `.trim();

		expect(player.handToString().trim()).toEqual(expectedDisplay);
	});
	
	test("handToString should return correct string representation of larger hands 3", () => {
		player.receiveCards([new Card("♣", "A"), new Card("♦", "A")]);

		player.selectCard(player.cards[1]);
		player.selectCard(player.cards[2]);
		
		const expectedDisplay = 
`   ╔══╔═══╗    
┌──║♥K║♣A♣║───┐
│♠A╚══╚═══╝♦A♦│
└───┘     └───┘`.trim();

		expect(player.handToString().trim()).toEqual(expectedDisplay);
	});

	test("handToString should return empty string if hand is empty", () => {
		player.hardReset();
		expect(player.handToString().trim()).toEqual("");
	});

});
