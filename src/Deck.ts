import type { DeckType, SuitType, RankType } from './types';
import { Card } from './Card';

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
}
