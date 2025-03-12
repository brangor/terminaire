import type { DeckType, SuitType, RankType } from './types';
import { Card } from './Card';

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

export const boxBits: Record<lineTypes, BoxBits> = {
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

export const drawBox = (style: string, body: string, width: number = 5): string[] => {		
	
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

export const drawHeaderBox = (header: string, body: string, style: string): string[] => {		
	
	let drawType: lineTypes = 'single';
	if (style === 'hovered') {
		drawType = 'heavy';
	} else if (style === 'selected') {
		drawType = 'double';
	}

	const box = boxBits[drawType];
	const width = body.length < header.length ? header.length : body.length;

	return [
		box.topLeft + box.horizontal.repeat(width) + box.topRight,
		box.vertical + header + (' '.repeat(width - header.length)) + box.vertical,
		box.bottomLeft + box.horizontal.repeat(width) + box.topRight,
		box.vertical + body + (' '.repeat(width - body.length)) + box.vertical,
		box.bottomLeft + box.horizontal.repeat(width) + box.bottomRight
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
				"{rank}{rank}{suit}│",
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

	displaySet(cards: Card[], selectedIndices: number[], hoveredIndex: number): string {
		type cardState = 'default' | 'selected' | 'hovered';		

		let outputStreams: string[] = [
			" ".repeat(cards.length * 4 + 1),
			" ".repeat(cards.length * 4 + 1),
			" ".repeat(cards.length * 4 + 1),
			" ".repeat(cards.length * 4 + 1)
		];

		const drawOrder = (cards: Card[]): number[] => {
			const order = Array.from({ length: cards.length }, (_, i) => cards.length - 1 - i);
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
		
		console.log('drawOrder',drawOrder(cards));
		drawOrder(cards).forEach((index) => {
			const card = cards[index];
			
			const cardSelected: boolean = selectedIndices.includes(index);
			const cardHovered: boolean = hoveredIndex === index;
			const state: cardState = cardHovered ? 'hovered' : cardSelected ? 'selected' : 'default';
			
			let cardout = drawBox(state, `${card.rank}${card.suit}${card.rank}`);
			
			const startIndex = Math.max(0, index * 4);
			const endIndex = startIndex + cardout[0].length;
			
			const blankRow = outputStreams.at(cardSelected ? -1 : 0)?.substring(startIndex, endIndex) ?? '    ';
			cardSelected ? cardout.push(blankRow) : cardout.unshift(blankRow);

			outputStreams.forEach((row, index) => {
				outputStreams[index] = row.slice(0, startIndex) + cardout.shift() + row.slice(endIndex);
			})
		})

		console.log(outputStreams);
		return outputStreams.join('\n');
	}
}                         
