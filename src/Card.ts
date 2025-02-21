import type { SuitType, RankType, CardType } from './types';

// to have SRS replaced with SUIT / RANK / SUIT
const cardFrames: { [type: string]: string[] } = {
	default: [
		'┌───┐',
		'│SRS│',
		'└───┘'
	],
	hovered: [
		'║───║',
		'║SRS║',
		'║───║'
	],
	selected: [
		'┌───┐',
		'║SRS║',
		'└───┘'
	]
};

export default class Card implements CardType {
	id: number;
	suit: SuitType;
	rank: RankType;
	isFaceUp: boolean = false;
	zIndex?: number;
	
	constructor(
		suit?: SuitType,
		rank?: RankType,
		isFaceUp: boolean = false,
		zIndex?: number
	) {
		this.id = Math.floor(Math.random() * 1000000);
		this.suit = suit ?? this.randomSuit();
		this.rank = rank ?? this.randomRank();
		this.isFaceUp = isFaceUp;
		this.zIndex = zIndex;
	}

	static getStandardSuits(): Array<SuitType> {
		return ["♥", "♠", "♦", "♣"];
	}

	static getStandardRanks(): Array<RankType> {
		return ["2", "3", "4", "5", "6", "7", "8", "9", "X", "J", "Q", "K", "A"];
	}

	flip() {
		this.isFaceUp = !this.isFaceUp;
	}
	
	randomSuit() {
		const suits: Array<SuitType> = ['♥', '♠', '♦', '♣'];
		const suit = suits[Math.floor(Math.random() * suits.length)];
		return suit;
	}

	randomRank() {
		const ranks: Array<RankType> = ['2', '3', '4', '5', '6', '7', '8', '9', 'X', 'J', 'Q', 'K', 'A'];
		const rank = ranks[Math.floor(Math.random() * ranks.length)];
		return rank;
	}

	generateSet(size: number) {
		const cards: CardType[] = [];
		for (let i = 0; i < size; i++) {
			cards.push(new Card());
		}
		return cards;
	}

	equals(anotherCard: Card): boolean {
		return (
			!!anotherCard &&
			this.rank === anotherCard.rank &&
			this.suit === anotherCard.suit
		)
	}

	value(): number {
		return Card.getStandardRanks().indexOf(this.rank) + 2;
	}

	toString(): string {
		return this.rank + this.suit;
	}
}

export { Card };