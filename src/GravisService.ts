import { Card } from './Card';
import { drawHeaderBox } from './Deck';

class GravisService {
    private tarotMeanings: { [key: string]: string } = {
        "2♥": "The Innocent (Trust)",
        "3♥": "The Caregivery (Empathy)",
        "4♥": "The Lover (Passion)",
        "5♥": "The Friend (Companionship)",
        "6♥": "The Healer (Connection)",
        "7♥": "The Romantic (Desire)",
        "8♥": "The Rebel (Freedom)",
        "9♥": "The Guardian (Protection)",
        "X♥": "The Dreamer (Hope)",
        "J♥": "The Child (Innocence)",
        "Q♥": "The Mother (Nurture)",
        "K♥": "The Father (Authority)",
        "A♥": "The Beloved (Universal Love)",
        "2♦": "The Seeker (Knowledge)",
        "3♦": "The Builder (Foundation)",
        "4♦": "The Poet (Inspiration)",
        "5♦": "The Visionary (Possibility)",
        "6♦": "The Philosopher (Reason)",
        "7♦": "The Alchemist (Change)",
        "8♦": "The Strategist (Planning)",
        "9♦": "The Sage (Truth)",
        "X♦": "The Prophet (Guidance)",
        "J♦": "The Guide (Support)",
        "Q♦": "The Priestess (Wisdom)",
        "K♦": "The Sovereign (Balance)",
        "A♦": "The Self (Wholeness)",
        "2♣": "The Explorer (Curiosity)",
        "3♣": "The Creator (Innovation)",
        "4♣": "The Performer (Expression)",
        "5♣": "The Adventurer (Risk)",
        "6♣": "The Mentor (Teaching)",
        "7♣": "The Magician (Transformation)",
        "8♣": "The Warrior (Courage)",
        "9♣": "The Leader (Inspiration)",
        "X♣": "The Doer (Action)",
        "J♣": "The Trickster (Play)",
        "Q♣": "The Muse (Inspiration)",
        "K♣": "The Hero (Leadership)",
        "A♣": "The Creator (Cosmic Potential)",
        "2♠": "The Doubter (Fear)",
        "3♠": "The Destroyer (Chaos)",
        "4♠": "The Mask (Deception)",
        "5♠": "The Exile (Isolation)",
        "6♠": "The Wounded (Pain)",
        "7♠": "The Manipulator (Control)",
        "8♠": "The Tyrant (Domination)",
        "9♠": "The Betrayer (Treachery)",
        "X♠": "The Cynic (Doubt)",
        "J♠": "The Fool (Chaos)",
        "Q♠": "The Siren (Temptation)",
        "K♠": "The Shadow (Conflict)",
        "A♠": "The Shadow Self (Integration)",
        "Red Joker": "Positive transformation, insight, synchronicity",
        "Block Joker": "Disruption, chaos, unpredictability"
    };

    getCardMeaning(card: Card): string {
        return this.tarotMeanings[card.toString()] || "Unknown meaning";
    }

}

export default GravisService;