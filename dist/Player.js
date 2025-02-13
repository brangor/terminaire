"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
    handToString() {
        return this.cards.map(card => card.toString()).join(', ');
    }
}
exports.default = Player;
