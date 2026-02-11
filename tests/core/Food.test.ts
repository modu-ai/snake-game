import { describe, it, expect, beforeEach } from 'vitest';
import { Food } from '../../src/core/Food';
import { Grid } from '../../src/core/Grid';

describe('Food', () => {
  let grid: Grid;
  let food: Food;

  beforeEach(() => {
    grid = new Grid(20, 20, 20);
    food = new Food(grid);
  });

  describe('spawn', () => {
    it('유효한 위치에 먹이 생성', () => {
      food.spawn([]);
      const pos = food.getPosition();
      expect(grid.isValidPosition(pos)).toBe(true);
    });

    it('제외 목록의 위치를 피해서 생성', () => {
      const exclude = [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 2, y: 0 },
      ];

      for (let i = 0; i < 30; i++) {
        food.spawn(exclude);
        const pos = food.getPosition();
        const isExcluded = exclude.some(
          (e) => e.x === pos.x && e.y === pos.y,
        );
        expect(isExcluded).toBe(false);
      }
    });
  });

  describe('getPosition', () => {
    it('현재 먹이 위치 반환', () => {
      food.spawn([]);
      const pos = food.getPosition();
      expect(pos).toHaveProperty('x');
      expect(pos).toHaveProperty('y');
    });

    it('spawn 전에는 기본 위치 반환', () => {
      const pos = food.getPosition();
      expect(pos).toBeDefined();
    });
  });
});
