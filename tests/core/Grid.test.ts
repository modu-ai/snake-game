import { describe, it, expect } from 'vitest';
import { Grid } from '../../src/core/Grid';

describe('Grid', () => {
  const grid = new Grid(20, 20, 20);

  describe('생성자', () => {
    it('올바른 열, 행, 셀 크기로 생성', () => {
      expect(grid.cols).toBe(20);
      expect(grid.rows).toBe(20);
      expect(grid.cellSize).toBe(20);
    });
  });

  describe('isValidPosition', () => {
    it('유효한 위치는 true 반환', () => {
      expect(grid.isValidPosition({ x: 0, y: 0 })).toBe(true);
      expect(grid.isValidPosition({ x: 10, y: 10 })).toBe(true);
      expect(grid.isValidPosition({ x: 19, y: 19 })).toBe(true);
    });

    it('음수 좌표는 false 반환', () => {
      expect(grid.isValidPosition({ x: -1, y: 0 })).toBe(false);
      expect(grid.isValidPosition({ x: 0, y: -1 })).toBe(false);
    });

    it('그리드 범위를 초과하면 false 반환', () => {
      expect(grid.isValidPosition({ x: 20, y: 0 })).toBe(false);
      expect(grid.isValidPosition({ x: 0, y: 20 })).toBe(false);
      expect(grid.isValidPosition({ x: 20, y: 20 })).toBe(false);
    });
  });

  describe('toPixel', () => {
    it('그리드 좌표를 픽셀 좌표로 변환', () => {
      expect(grid.toPixel({ x: 0, y: 0 })).toEqual({ x: 0, y: 0 });
      expect(grid.toPixel({ x: 1, y: 1 })).toEqual({ x: 20, y: 20 });
      expect(grid.toPixel({ x: 5, y: 10 })).toEqual({ x: 100, y: 200 });
    });
  });

  describe('getRandomPosition', () => {
    it('유효한 범위 내의 위치 반환', () => {
      for (let i = 0; i < 50; i++) {
        const pos = grid.getRandomPosition();
        expect(pos.x).toBeGreaterThanOrEqual(0);
        expect(pos.x).toBeLessThan(20);
        expect(pos.y).toBeGreaterThanOrEqual(0);
        expect(pos.y).toBeLessThan(20);
      }
    });
  });

  describe('getRandomPositionExcluding', () => {
    it('제외할 위치를 피해서 새로운 위치 반환', () => {
      const exclude = [
        { x: 5, y: 5 },
        { x: 6, y: 5 },
        { x: 7, y: 5 },
      ];

      for (let i = 0; i < 50; i++) {
        const pos = grid.getRandomPositionExcluding(exclude);
        expect(pos).not.toBeNull();
        const isExcluded = exclude.some(
          (e) => e.x === pos!.x && e.y === pos!.y,
        );
        expect(isExcluded).toBe(false);
      }
    });

    it('제외 목록이 비어있으면 아무 위치나 반환', () => {
      const pos = grid.getRandomPositionExcluding([]);
      expect(pos).not.toBeNull();
      expect(grid.isValidPosition(pos!)).toBe(true);
    });

    it('그리드가 모두 찼을 때 null 반환', () => {
      // 모든 위치를 제외 목록에 포함
      const allPositions: Array<{ x: number; y: number }> = [];
      for (let x = 0; x < 20; x++) {
        for (let y = 0; y < 20; y++) {
          allPositions.push({ x, y });
        }
      }
      const pos = grid.getRandomPositionExcluding(allPositions);
      expect(pos).toBeNull();
    });
  });
});
