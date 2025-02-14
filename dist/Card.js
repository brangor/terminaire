"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Card = void 0;
class Card {
    constructor(suit, rank, isFaceUp = false) {
        this.isFaceUp = false;
        this.id = Math.floor(Math.random() * 1000000);
        this.suit = suit ?? this.randomSuit();
        this.rank = rank ?? this.randomRank();
        this.isFaceUp = isFaceUp;
    }
    static getStandardSuits() {
        return ["♥", "♠", "♦", "♣"];
    }
    static getStandardRanks() {
        return ["2", "3", "4", "5", "6", "7", "8", "9", "X", "J", "Q", "K", "A"];
    }
    flip() {
        this.isFaceUp = !this.isFaceUp;
    }
    randomSuit() {
        const suits = ['♥', '♠', '♦', '♣'];
        const suit = suits[Math.floor(Math.random() * suits.length)];
        return suit;
    }
    randomRank() {
        const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', 'X', 'J', 'Q', 'K', 'A'];
        const rank = ranks[Math.floor(Math.random() * ranks.length)];
        return rank;
    }
    generateSet(size) {
        const cards = [];
        for (let i = 0; i < size; i++) {
            cards.push(new Card());
        }
        return cards;
    }
    equals(anotherCard) {
        return (!!anotherCard &&
            this.rank === anotherCard.rank &&
            this.suit === anotherCard.suit);
    }
    value() {
        return Card.getStandardRanks().indexOf(this.rank) + 2;
    }
    toString() {
        return this.rank + this.suit;
    }
}
exports.default = Card;
exports.Card = Card;
