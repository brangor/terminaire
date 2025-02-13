"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Deck_1 = __importDefault(require("./Deck"));
class Dealer {
    constructor(players) {
        this.players = players;
        console.log("Initializing Dealer with players: ", players.map(player => player.name));
        this.deck = Deck_1.default.generateStandardDeck();
        this.deck.shuffle();
    }
    dealCardsToPlayers(handSize) {
        this.players.forEach(player => {
            console.log("Dealing cards to player ", player.name);
            while (player.getHand().length < handSize) {
                if (this.deck.cards.length === 0) {
                    this.deck.shuffleInDiscards();
                    if (this.deck.cards.length === 0) {
                        // Break the loop if the deck is still empty after shuffling in discards
                        break;
                    }
                }
                const drawSize = handSize - player.getHand().length;
                const cardDeal = this.deck.drawOffTheTop(drawSize);
                player.receiveCards(cardDeal);
            }
        });
    }
    receivePlayerCards() {
        this.players.forEach(player => {
            const playerReturnCards = player.transferReturnPile();
            this.deck.discardMany(playerReturnCards);
        });
    }
    static compareHands(firstHand, secondHand) {
        const firstHandValue = firstHand.reduce((sum, card) => sum + card.value(), 0);
        const secondHandValue = secondHand.reduce((sum, card) => sum + card.value(), 0);
        if (firstHandValue > secondHandValue) {
            return 1;
        }
        else if (firstHandValue < secondHandValue) {
            return -1;
        }
        else {
            return 0;
        }
    }
}
exports.default = Dealer;
