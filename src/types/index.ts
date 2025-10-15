export type Card = {
  rank: '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'T' | 'J' | 'Q' | 'K' | 'A';
  suit: 'h' | 'd' | 'c' | 's';
};

export type Position = 'UTG' | 'UTG+1' | 'MP' | 'MP+1' | 'CO' | 'BTN' | 'SB' | 'BB';

export type ActionType = 'fold' | 'check' | 'call' | 'bet' | 'raise' | 'all-in';

export type Action = {
  type: ActionType;
  amount?: number;
  position: Position;
  street: Street;
};

export type Street = 'preflop' | 'flop' | 'turn' | 'river';

export type HandResult = 'win' | 'loss' | 'chop';

export type PokerHand = {
  id: string;
  date: Date;
  sessionId?: string;
  position: Position;
  holeCards: [Card, Card];
  stackStart: number;
  stackEnd?: number;
  actions: Action[];
  board?: Card[];
  potSize: number;
  result?: HandResult;
  winAmount?: number;
  notes?: string;
  isDraft: boolean;
};

export type Session = {
  id: string;
  date: Date;
  location?: string;
  startTime: Date;
  endTime?: Date;
  buyIn: number;
  cashOut?: number;
  hands: string[];
};

export type HandSummary = {
  totalHands: number;
  totalWon: number;
  totalLost: number;
  netResult: number;
  vpip: number;
  pfr: number;
};