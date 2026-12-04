import type { DeckType, SuitType, RankType } from './types';
import { Card } from './Card';
import { cursorTo, clearScreenDown } from 'readline';

//default: [
//	'┌───┐',
//	'│SRS│',
//	'└───┘'
//],
//selected: [
//	"╔═══╗",
//	"║SRS║",
//	"╚═══╝"		
//],
//hovered: [
//	"┏━━━┓",
//	"┃SRS┃",
//	"┗━━━┛"
//,
	//cardBack: [
	//	"░░░"
	//]

type lineTypes = 'single' | 'heavy' | 'double';
interface BoxBits {
	topLeft: string;
	topRight: string;
	bottomLeft: string;
	bottomRight: string;
	horizontal: string;
	vertical: string;
}

const boxBits: Record<lineTypes, BoxBits> = {
	single: {
		topLeft: 			'┌',
		topRight: 		'┐',
		bottomLeft: 	'└',
		bottomRight:	'┘',
		horizontal: 	'─',
		vertical: 		'│'
	},
	heavy: {
		topLeft: 			'┏',
		topRight: 		'┓',
		bottomLeft: 	'┗',
		bottomRight:	'┛',
		horizontal: 	'━',
		vertical: 		'┃'
	},
	double: {
		topLeft: 			'╔',
		topRight: 		'╗',
		bottomLeft: 	'╚',
		bottomRight:	'╝',
		horizontal: 	'═',				
		vertical: 		'║'
	} 
};

const drawBox = (style: string, body: string, width: number = 5): string[] => {		
	
	let drawType: lineTypes = 'single';
	if (style === 'hovered') {
		drawType = 'heavy';
	} else if (style === 'selected') {
		drawType = 'double';
	}

	const box = boxBits[drawType];
	
	return [
		box.topLeft + box.horizontal.repeat(width - 2) + box.topRight,
		box.vertical + body + box.vertical,
		box.bottomLeft + box.horizontal.repeat(width - 2) + box.bottomRight
	];
}

export default class Deck implements DeckType {
	size: number;
	cards: Card[];
	discards: Card[];
	defaultFaceUp: boolean;

	constructor(cards: Card[] = [], discards: Card[] = [], defaultFaceUp = false) {
		this.cards = cards;
		this.discards = discards ?? []; 
		this.size = cards.length;
		this.defaultFaceUp = defaultFaceUp;
	}

	// one of each rank/suit
	static generateStandardDeck(
		suits: Array<SuitType> = Card.getStandardSuits(), 
		ranks: Array<RankType> = Card.getStandardRanks()
	): Deck {
		const cards: Card[] = [];
	
		for (let suitId = 0; suitId < suits.length; suitId++ ) {
			for (let rankId = 0; rankId < ranks.length; rankId++) {
				cards.push(new Card(suits[suitId], ranks[rankId], false));
			}
		}

		return new Deck(cards);
	}

	// see what the top card is
	viewDeck(): Card {
		return this.cards[0];
	}

	shuffle() {
		for (let i = this.cards.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
		}
	}

	drawOffTheTop(handSize: number) {
		const offTheTop: Array<Card> = [];

		for (let i = 0; i < handSize; i++) {
			const card = this.cards.shift();
			if (card) {
				offTheTop.push(card);
			} else { 
				break; // stop drawing if deck is empty
			}
		}

		return offTheTop;
	}

	discard(card: Card) {
		this.cards = this.cards.filter(c => c !== card);
		this.discards.push(card);
	}

	discardMany(cards: Array<Card>) {
		cards.forEach(card => this.discard(card));
	}

	shuffleInDiscards() {
		this.discards.forEach(discard => discard.isFaceUp = false);
		this.cards.push(...this.discards);
		this.discards = [];
		this.shuffle();
	}

	isCardInSet(card: Card, set: Card[]): boolean {
		return set.some(c => c.suit === card.suit && c.rank === card.rank);
	}

	displayDeck() {
		const deckGlyphs = {
			cardStart: [
				"┌",
				"│",
				"└"
			],
			cardEnd: [
				"──┐",
				"░░│",
				"──┘"
			],
			cardEndFaceUp: [
				"──┐",
				"{rank}{suit}│",
				"──┘"
			]
		}

		const topCard = this.viewDeck();
		let topCardTemplate = topCard.isFaceUp ? 
			deckGlyphs.cardEndFaceUp[1].replace("{suit}", topCard.suit).replace("{rank}", topCard.rank) :
			deckGlyphs.cardEnd[1];

		const stackOutput = [
			deckGlyphs.cardStart[0].repeat(this.cards.length - 1) + deckGlyphs.cardEnd[0],
			deckGlyphs.cardStart[1].repeat(this.cards.length - 1) + topCardTemplate,
			deckGlyphs.cardStart[2].repeat(this.cards.length - 1) + deckGlyphs.cardEnd[2],
		]

		console.log(stackOutput);
	}

	displaySet(cards: Card[], selectedIndices: number[], hoveredIndex: number): void {
		type cardState = 'default' | 'selected' | 'hovered';		

		const drawOrder = (cards: Card[]): number[] => {
			const order = Array.from({ length: cards.length }, (_, i) => cards.length - 1 - i).reverse();
			selectedIndices.sort((a, b) => a - b);
			selectedIndices.forEach(index => {
				const idx = order.indexOf(index);
				if (idx > -1) {
					order.push(order.splice(idx, 1)[0]);
				}
			});

			const hoveredIdx = order.indexOf(hoveredIndex);
			if (hoveredIdx > -1) {
				order.push(order.splice(hoveredIdx, 1)[0]);
			}
			return order;
		}

		const terminalWidth = process.stdout.columns;
		const terminalHeight = process.stdout.rows;

		// Clear the screen
		cursorTo(process.stdout, 0, 0);
		clearScreenDown(process.stdout);

		drawOrder(cards).forEach((index) => {
			const card = cards[index];

			const cardSelected: boolean = selectedIndices.includes(index);
			const cardHovered: boolean = hoveredIndex === index;
			const state: cardState = cardHovered ? 'hovered' : cardSelected ? 'selected' : 'default';

			let cardout = drawBox(state, `${card.rank}${card.suit}${card.rank}`);
			const startX = (index * 8) % terminalWidth; // Adjust spacing between cards
			const startY = Math.floor((index * 8) / terminalWidth) * 6; // Adjust spacing between rows

			// Write background characters first (green felt effect)
			const greenBackground = '\x1b[42m'; // ANSI escape code for green background
			const resetBackground = '\x1b[0m'; // ANSI escape code to reset background

			for (let y = -2; y < cardout.length + 2; y++) {
					cursorTo(process.stdout, startX - 2, startY + y);
					process.stdout.write(greenBackground + ' '.repeat(cardout[0].length + 4) + resetBackground);
			}

			// Write foreground characters (cards)
			cardout.forEach((line, lineIndex) => {
					cursorTo(process.stdout, startX, startY + lineIndex);
					process.stdout.write(line);
			});
		});
	}
}
