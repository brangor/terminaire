"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Card_1 = require("./Card");
const boxBits = {
    single: {
        topLeft: '┌',
        topRight: '┐',
        bottomLeft: '└',
        bottomRight: '┘',
        horizontal: '─',
        vertical: '│'
    },
    heavy: {
        topLeft: '┏',
        topRight: '┓',
        bottomLeft: '┗',
        bottomRight: '┛',
        horizontal: '━',
        vertical: '┃'
    },
    double: {
        topLeft: '╔',
        topRight: '╗',
        bottomLeft: '╚',
        bottomRight: '╝',
        horizontal: '═',
        vertical: '║'
    }
};
const drawBox = (style, body, width = 5) => {
    let drawType = 'single';
    if (style === 'hovered') {
        drawType = 'heavy';
    }
    else if (style === 'selected') {
        drawType = 'double';
    }
    const box = boxBits[drawType];
    return [
        box.topLeft + box.horizontal.repeat(width - 2) + box.topRight,
        box.vertical + body + box.vertical,
        box.bottomLeft + box.horizontal.repeat(width - 2) + box.bottomRight
    ];
};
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
    // see what the top card is
    viewDeck() {
        return this.cards[0];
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
    isCardInSet(card, set) {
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
        };
        const topCard = this.viewDeck();
        let topCardTemplate = topCard.isFaceUp ?
            deckGlyphs.cardEndFaceUp[1].replace("{suit}", topCard.suit).replace("{rank}", topCard.rank) :
            deckGlyphs.cardEnd[1];
        const stackOutput = [
            deckGlyphs.cardStart[0].repeat(this.cards.length - 1) + deckGlyphs.cardEnd[0],
            deckGlyphs.cardStart[1].repeat(this.cards.length - 1) + topCardTemplate,
            deckGlyphs.cardStart[2].repeat(this.cards.length - 1) + deckGlyphs.cardEnd[2],
        ];
        console.log(stackOutput);
    }
    displaySet(cards, selectedIndices, hoveredIndex) {
        let outputStreams = [
            " ".repeat(cards.length * 4 + 1),
            " ".repeat(cards.length * 4 + 1),
            " ".repeat(cards.length * 4 + 1),
            " ".repeat(cards.length * 4 + 1)
        ];
        const drawOrder = (cards) => {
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
        };
        console.log('drawOrder', drawOrder(cards));
        drawOrder(cards).forEach((index) => {
            const card = cards[index];
            const cardSelected = selectedIndices.includes(index);
            const cardHovered = hoveredIndex === index;
            const state = cardHovered ? 'hovered' : cardSelected ? 'selected' : 'default';
            let cardout = drawBox(state, `${card.rank}${card.suit}${card.rank}`);
            const startIndex = Math.max(0, index * 4);
            const endIndex = startIndex + cardout[0].length;
            const blankRow = outputStreams.at(cardSelected ? -1 : 0)?.substring(startIndex, endIndex) ?? '    ';
            cardSelected ? cardout.push(blankRow) : cardout.unshift(blankRow);
            outputStreams.forEach((row, index) => {
                outputStreams[index] = row.slice(0, startIndex) + cardout.shift() + row.slice(endIndex);
            });
        });
        console.log(outputStreams);
        return outputStreams.join('\n');
    }
}
exports.default = Deck;
