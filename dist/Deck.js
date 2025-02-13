"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Card_1 = require("./Card");
class Deck {
    constructor(cards = [], discards = [], defaultFaceUp = false) {
        this.cards = cards;
        this.discards = discards ?? [];
        this.size = cards.length;
        this.defaultFaceUp = defaultFaceUp;
    }
    // one of each rank/suit
    static generateStandardDeck(suits = Card_1.Card.getStandardSuits(), ranks = Card_1.Card.getStandardRanks()) {
        const cards = [];
        for (let suitId = 0; suitId < suits.length; suitId++) {
            for (let rankId = 0; rankId < ranks.length; rankId++) {
                cards.push(new Card_1.Card(suits[suitId], ranks[rankId], false));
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
    drawOffTheTop(handSize) {
        const offTheTop = [];
        for (let i = 0; i < handSize; i++) {
            const card = this.cards.shift();
            if (card) {
                offTheTop.push(card);
            }
            else {
                break; // stop drawing if deck is empty
            }
        }
        return offTheTop;
    }
    discard(card) {
        this.cards = this.cards.filter(c => c !== card);
        this.discards.push(card);
    }
    discardMany(cards) {
        cards.forEach(card => this.discard(card));
    }
    shuffleInDiscards() {
        this.discards.forEach(discard => discard.isFaceUp = false);
        this.cards.push(...this.discards);
        this.discards = [];
        this.shuffle();
    }
}
exports.default = Deck;
