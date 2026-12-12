import { describe, it, expect } from '@jest/globals';
import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-10T00:00:00Z');

  it('returns zero when a book is returned on time', () => {
    const returnDate = new Date('2026-12-10T00:00:00Z');
    expect(calculateFine(dueDate, returnDate, 100)).toBe(0);
  });

  it('calculates a fine for late returns', () => {
    const returnDate = new Date('2026-12-12T00:00:00Z');
    expect(calculateFine(dueDate, returnDate, 100)).toBe(200);
  });
});
