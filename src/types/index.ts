export type SuitType = "♥" | "♠" | "♦" | "♣";
export type RankType = "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "X" | "J" | "Q" | "K" | "A";

export interface CardType {
    id: number;
    suit: SuitType;
    rank: RankType;
    isFaceUp: boolean;
}

export interface DeckType {
    cards: CardType[];
    discards: CardType[];
}

export interface HandType {
    cards: CardType[];
    selectedCards: CardType[];
}
