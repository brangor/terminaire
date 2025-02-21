import type { DeckType, SuitType, RankType } from './types';
import { Card } from './Card';


const cardTemplates: { [type: string]: string[] } = {
	default: [
		'┌───┐',
		'│SRS│',
		'└───┘'
	],
	selected: [
		"╔═══╗",
		"║SRS║",
		"╚═══╝"		
	],
	hovered: [
		"┏━━━┓",
		"┃SRS┃",
		"┗━━━┛"
	]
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

	displaySet(cards: Card[], selectedIndices: number[], hoveredIndex: number): string {
		type cardState = 'default' | 'selected' | 'hovered';		
		
		const drawBox = (style: cardState, body: string, width: number = 5): string[] => {		
			interface BoxBits {
				topLeft: string;
				topRight: string;
				bottomLeft: string;
				bottomRight: string;
				horizontal: string;
				vertical: string;
			}

			type lineTypes = 'single' | 'heavy' | 'double';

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

		let outputStreams: string[] = [];
		const cardSet = cards.map((card, index) => {
			const state: cardState = hoveredIndex === index ? 'hovered' : selectedIndices.includes(index) ? 'selected' : 'default';
			const cardout = drawBox(state, `${card.rank}${card.suit}${card.rank}`);

			outputStreams[0] += cardout[0];
			outputStreams[1] += cardout[1];
			outputStreams[2] += cardout[2];
		});

		return outputStreams.join('\n');
	}
}                         
