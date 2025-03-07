"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline_sync_1 = __importDefault(require("readline-sync"));
class Player {
    constructor(name, cards = []) {
        this.cards = [];
        this.selectedCards = [];
        this.currentSortType = "none";
        this.returnPile = []; // temp non-player storage for dealer to pick up
        this.name = name;
        this.cards = cards;
    }
    awaitingDealerAction() {
        return this.returnPile.length > 0;
    }
    transferReturnPile() {
        const returningCards = Array.from(this.returnPile);
        this.returnPile = [];
        this.softReset();
        return returningCards;
    }
    // empties return pile back into hand, resets sort method
    // only if return pile isn't awaiting pickup
    softReset() {
        if (this.awaitingDealerAction()) {
            this.cancelReturnPile();
        }
        this.currentSortType = "none";
    }
    //sets to no cards in hand, placing all cards in return pile
    hardReset() {
        if (!this.awaitingDealerAction()) {
            const returningCards = Array.from(this.cards); // shallow copy
            this.cards = [];
            this.selectedCards = [];
            this.currentSortType = "none";
            this.returnPile = returningCards;
        }
        else {
            throw new Error("Tried to hard reset player, but waiting for dealer action");
        }
    }
    // empties return pile into hand
    cancelReturnPile() {
        this.cards.push(...this.returnPile);
        this.returnPile = [];
        this.softReset();
    }
    getHand() {
        return this.cards;
    }
    getSelectedCards() {
        return this.selectedCards;
    }
    getReturnPile() {
        return this.returnPile;
    }
    receiveCards(cards) {
        this.cards.push(...cards);
        this.currentSortType = "none";
    }
    selectCard(card) {
        this.selectedCards.push(card);
    }
    deselectCard(card) {
        this.selectedCards = this.selectedCards.filter(selectedCard => selectedCard !== card);
    }
    //queues cards for dealer in returnPile
    //removes these cards from player's hand
    returnCards(returningCards) {
        if (!this.awaitingDealerAction()) {
            //make sure all the cards are currently in-hand first
            returningCards.forEach(returningCard => {
                if (!this.cards.includes(returningCard)) {
                    throw new Error("One or more cards to return are not in the player's hand");
                }
                else {
                    this.cards = this.cards.filter(card => card !== returningCard);
                }
            });
            this.returnPile = returningCards;
        }
        else {
            throw new Error("Can't return cards, already waiting on dealer action.");
        }
    }
    sort() {
        if (this.currentSortType === 'none' || this.currentSortType === 'rank') {
            this.sortBySuit();
        }
        else if (this.currentSortType === 'suit') {
            this.sortByRank();
        }
    }
    sortByRank() {
        this.cards = this.cards.sort((a, b) => {
            if (a.suit === b.suit) {
                return a.rank < b.rank ? -1 : 1;
            }
            return a.suit < b.suit ? -1 : 1;
        });
        this.currentSortType = 'rank';
    }
    sortBySuit() {
        this.cards = this.cards.sort((a, b) => {
            if (a.rank === b.rank) {
                return a.suit < b.suit ? -1 : 1;
            }
            return a.rank < b.rank ? -1 : 1;
        });
        this.currentSortType = 'suit';
    }
    handToString(hoveredCard) {
        if (this.cards.length === 0) {
            return "";
        }
        const hand = new Hand(this.cards, this.selectedCards);
        return hand.display(hoveredCard);
    }
    interactiveSelect() {
        let currentIndex = 0;
        while (true) {
            console.clear();
            console.log("Turn: ", this.name);
            console.log(this.handToString(this.cards[currentIndex]));
            console.log(`Use WASD to navigate, space to select/deselect, q to finish.`);
            const key = readline_sync_1.default.keyIn('', { hideEchoBack: true, mask: '', limit: 'wasd \rqABCD' });
            if (key === 'w' || key === 'a' || key === 'A' || key === 'D') {
                currentIndex = (currentIndex - 1 + this.cards.length) % this.cards.length;
            }
            else if (key === 's' || key === 'B' || key === 'd' || key === 'C') {
                currentIndex = (currentIndex + 1) % this.cards.length;
            }
            else if (key === ' ') {
                const card = this.cards[currentIndex];
                if (this.selectedCards.includes(card)) {
                    this.deselectCard(card);
                }
                else {
                    this.selectCard(card);
                }
            }
            else if (key === 'q') {
                return;
            }
        }
    }
}
exports.default = Player;
const handTemplates = {
    "standard": {
        "guts": [
            "  ",
            "──",
            "{suit}{rank}",
            "──"
        ],
        "starters": {
            "rowStart": [
                " ",
                "┌",
                "│",
                "└"
            ],
            "unselectedPrevious": [
                " ",
                "┌",
                "│",
                "└"
            ],
            "selectedPrevious": [
                "",
                "",
                "",
                ""
            ],
            selectedHoveredPrevious: [
                "",
                "",
                "",
                ""
            ]
        },
        "enders": {
            "unselectedNext": [
                "",
                "",
                "",
                ""
            ],
            "rowEnd": [
                "  ",
                "─┐",
                "{suit}│",
                "─┘"
            ],
            "selectedNext": [
                "",
                "",
                "",
                ""
            ],
        },
        "hovered": [
            "     ",
            "┏━━━┓",
            "┃{suit}{rank}{suit}┃",
            "┗━━━┛"
        ]
    },
    "selected": {
        "guts": [
            "═",
            "{rank}",
            "═",
            " "
        ],
        "starters": {
            "rowStart": [
                "╔═",
                "║{suit}",
                "╚═",
                "  "
            ],
            "selectedPrevious": [
                "╔═",
                "║{suit}",
                "╚═",
                "  "
            ],
            "unselectedPrevious": [
                "╔═",
                "║{suit}",
                "╚═",
                "─┘"
            ],
            "selectedHoveredPrevious": [
                "╔═",
                "║{suit}",
                "╚═",
                "  "
            ]
        },
        "enders": {
            "rowEnd": [
                "═╗",
                "{suit}║",
                "═╝",
                "  "
            ],
            "unselectedNext": [
                "═╗",
                "{suit}║",
                "═╝",
                " └"
            ],
            "selectedNext": [
                "",
                "",
                "",
                ""
            ],
            selectedHoveredPrevious: [
                "", "", "", ""
            ]
        },
        "hovered": [
            "┏━━━┓",
            "┃{suit}{rank}{suit}┃",
            "┗━━━┛",
            "     "
        ]
    }
};
class Hand {
    constructor(cards, selected) {
        this.cards = cards;
        this.selectedCards = selected;
    }
    display(hoveredCard) {
        const lines = ["", "", "", ""];
        this.cards.forEach((card, index) => {
            if (!card)
                return; // Skip undefined cards
            const isHovered = hoveredCard?.equals(card);
            const isSelected = this.selectedCards.includes(card);
            const template = isSelected ? handTemplates.selected : handTemplates.standard;
            const isFirstInRow = index === 0;
            const isLastInRow = index === this.cards.length - 1;
            const selectedPrevious = this.selectedCards.includes(this.cards[index - 1]);
            const hoveredPrevious = hoveredCard?.equals(this.cards[index - 1]) ?? false;
            const starters = isFirstInRow ? template.starters.rowStart : (selectedPrevious && !hoveredPrevious ? template.starters.selectedPrevious : hoveredPrevious ? template.starters.rowStart : template.starters.unselectedPrevious);
            const selectedNext = this.selectedCards.includes(this.cards[index + 1]);
            const hoveredNext = hoveredCard?.equals(this.cards[index + 1]) ?? false;
            const enders = isLastInRow ? template.enders.rowEnd : (selectedNext && !hoveredNext ? template.enders.selectedNext : hoveredNext ? template.enders.rowEnd : template.enders.unselectedNext);
            if (!isHovered) {
                lines[0] += starters[0] + template.guts[0] + enders[0];
                lines[1] += (starters[1] + template.guts[1] + enders[1]).replace("{suit}", card.suit).replace("{rank}", card.rank).replace("{suit}", card.suit);
                lines[2] += (starters[2] + template.guts[2] + enders[2]).replace("{suit}", card.suit).replace("{rank}", card.rank).replace("{suit}", card.suit);
                lines[3] += starters[3] + template.guts[3] + enders[3];
            }
            else {
                lines[0] += template.hovered[0];
                lines[1] += template.hovered[1].replace("{suit}", card.suit).replace("{rank}", card.rank).replace("{suit}", card.suit);
                lines[2] += template.hovered[2].replace("{suit}", card.suit).replace("{rank}", card.rank).replace("{suit}", card.suit);
                lines[3] += template.hovered[3];
            }
        });
        return "\n" + lines.join("\n");
    }
}
