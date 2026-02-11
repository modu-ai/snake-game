import { describe, it, expect } from 'vitest';
import { randomInt, randomElement, weightedRandom } from '../../src/utils/random';

describe('random 유틸리티', () => {
  describe('randomInt', () => {
    it('최솟값과 최댓값 사이의 정수 반환', () => {
      for (let i = 0; i < 100; i++) {
        const result = randomInt(0, 10);
        expect(result).toBeGreaterThanOrEqual(0);
        expect(result).toBeLessThanOrEqual(10);
        expect(Number.isInteger(result)).toBe(true);
      }
    });

    it('최솟값과 최댓값이 같으면 해당 값 반환', () => {
      expect(randomInt(5, 5)).toBe(5);
    });

    it('음수 범위에서도 동작', () => {
      for (let i = 0; i < 50; i++) {
        const result = randomInt(-10, -1);
        expect(result).toBeGreaterThanOrEqual(-10);
        expect(result).toBeLessThanOrEqual(-1);
      }
    });
  });

  describe('randomElement', () => {
    it('배열에서 요소 하나를 반환', () => {
      const arr = [1, 2, 3, 4, 5];
      for (let i = 0; i < 50; i++) {
        const result = randomElement(arr);
        expect(arr).toContain(result);
      }
    });

    it('단일 요소 배열은 해당 요소 반환', () => {
      expect(randomElement([42])).toBe(42);
    });

    it('문자열 배열에서도 동작', () => {
      const arr = ['a', 'b', 'c'];
      const result = randomElement(arr);
      expect(arr).toContain(result);
    });
  });

  describe('weightedRandom', () => {
    it('가중치에 따라 요소 선택', () => {
      const items = ['common', 'rare'];
      const weights = [0.9, 0.1];

      const counts: Record<string, number> = { common: 0, rare: 0 };
      for (let i = 0; i < 1000; i++) {
        const result = weightedRandom(items, weights);
        counts[result]++;
      }

      // 높은 가중치 항목이 더 자주 선택되어야 함
      expect(counts['common']).toBeGreaterThan(counts['rare']);
    });

    it('단일 항목은 항상 해당 항목 반환', () => {
      expect(weightedRandom(['only'], [1.0])).toBe('only');
    });

    it('동일 가중치일 때 모든 항목이 선택될 수 있음', () => {
      const items = ['a', 'b', 'c'];
      const weights = [1, 1, 1];

      const selected = new Set<string>();
      for (let i = 0; i < 300; i++) {
        selected.add(weightedRandom(items, weights));
      }

      // 충분한 반복 후 모든 항목이 한 번 이상 선택되어야 함
      expect(selected.size).toBe(3);
    });
  });
});
