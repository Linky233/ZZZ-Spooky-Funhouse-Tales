import type { CardInstance } from '../types/game';

export const OPENING_SLOT = 0;

export function getClosingSlot(board: ReadonlyArray<CardInstance | null>, unlockedSlots: number): number {
  for (let i = Math.min(board.length, unlockedSlots) - 1; i >= 0; i--) {
    if (board[i]) return i;
  }
  return -1;
}
