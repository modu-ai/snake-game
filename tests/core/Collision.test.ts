import { describe, it, expect } from 'vitest';
import {
  checkWallCollision,
  checkSelfCollision,
  checkFoodCollision,
  checkObstacleCollision,
  checkPowerUpCollision,
} from '../../src/core/Collision';
import { Grid } from '../../src/core/Grid';

describe('Collision', () => {
  const grid = new Grid(20, 20, 20);

  describe('checkWallCollision', () => {
    it('벽 안에 있으면 false 반환', () => {
      expect(checkWallCollision({ x: 0, y: 0 }, grid)).toBe(false);
      expect(checkWallCollision({ x: 10, y: 10 }, grid)).toBe(false);
      expect(checkWallCollision({ x: 19, y: 19 }, grid)).toBe(false);
    });

    it('왼쪽 벽 충돌 감지', () => {
      expect(checkWallCollision({ x: -1, y: 5 }, grid)).toBe(true);
    });

    it('오른쪽 벽 충돌 감지', () => {
      expect(checkWallCollision({ x: 20, y: 5 }, grid)).toBe(true);
    });

    it('위쪽 벽 충돌 감지', () => {
      expect(checkWallCollision({ x: 5, y: -1 }, grid)).toBe(true);
    });

    it('아래쪽 벽 충돌 감지', () => {
      expect(checkWallCollision({ x: 5, y: 20 }, grid)).toBe(true);
    });
  });

  describe('checkSelfCollision', () => {
    it('머리가 몸체와 겹치면 true 반환', () => {
      const head = { x: 5, y: 5 };
      const segments = [
        { x: 5, y: 5 }, // 머리 (자기 자신 - 충돌 아님으로 처리)
        { x: 4, y: 5 },
        { x: 3, y: 5 },
        { x: 5, y: 5 }, // 몸체가 머리와 같은 위치 (충돌)
      ];
      expect(checkSelfCollision(head, segments)).toBe(true);
    });

    it('머리가 몸체와 겹치지 않으면 false 반환', () => {
      const head = { x: 5, y: 5 };
      const segments = [
        { x: 5, y: 5 }, // 머리 자신
        { x: 4, y: 5 },
        { x: 3, y: 5 },
      ];
      expect(checkSelfCollision(head, segments)).toBe(false);
    });
  });

  describe('checkFoodCollision', () => {
    it('머리가 먹이 위치에 있으면 true 반환', () => {
      expect(checkFoodCollision({ x: 5, y: 5 }, { x: 5, y: 5 })).toBe(true);
    });

    it('머리가 먹이 위치에 없으면 false 반환', () => {
      expect(checkFoodCollision({ x: 5, y: 5 }, { x: 10, y: 10 })).toBe(
        false,
      );
    });
  });

  describe('checkObstacleCollision', () => {
    it('머리가 장애물과 겹치면 true 반환', () => {
      const obstacles = [
        { x: 3, y: 3 },
        { x: 7, y: 7 },
        { x: 5, y: 5 },
      ];
      expect(checkObstacleCollision({ x: 5, y: 5 }, obstacles)).toBe(true);
    });

    it('머리가 장애물과 겹치지 않으면 false 반환', () => {
      const obstacles = [
        { x: 3, y: 3 },
        { x: 7, y: 7 },
      ];
      expect(checkObstacleCollision({ x: 5, y: 5 }, obstacles)).toBe(false);
    });

    it('장애물이 없으면 false 반환', () => {
      expect(checkObstacleCollision({ x: 5, y: 5 }, [])).toBe(false);
    });
  });

  describe('checkPowerUpCollision', () => {
    it('머리가 파워업 위치에 있으면 true 반환', () => {
      expect(checkPowerUpCollision({ x: 5, y: 5 }, { x: 5, y: 5 })).toBe(
        true,
      );
    });

    it('머리가 파워업 위치에 없으면 false 반환', () => {
      expect(checkPowerUpCollision({ x: 5, y: 5 }, { x: 10, y: 10 })).toBe(
        false,
      );
    });

    it('파워업 위치가 null이면 false 반환', () => {
      expect(checkPowerUpCollision({ x: 5, y: 5 }, null)).toBe(false);
    });
  });
});
