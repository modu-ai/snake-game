import { describe, it, expect, beforeEach } from 'vitest';
import { LevelSystem } from '../../src/systems/LevelSystem';
import { Grid } from '../../src/core/Grid';

describe('LevelSystem', () => {
  let levelSystem: LevelSystem;

  beforeEach(() => {
    levelSystem = new LevelSystem();
  });

  describe('초기 상태', () => {
    it('초기 레벨은 1', () => {
      expect(levelSystem.getCurrentLevel()).toBe(1);
    });

    it('레벨 1의 목표 점수는 50', () => {
      expect(levelSystem.getTargetScore()).toBe(50);
    });
  });

  describe('checkLevelUp', () => {
    it('점수가 목표에 도달하면 true 반환', () => {
      expect(levelSystem.checkLevelUp(50)).toBe(true);
    });

    it('점수가 목표를 초과해도 true 반환', () => {
      expect(levelSystem.checkLevelUp(100)).toBe(true);
    });

    it('점수가 목표 미달이면 false 반환', () => {
      expect(levelSystem.checkLevelUp(49)).toBe(false);
    });

    it('점수 0이면 false 반환', () => {
      expect(levelSystem.checkLevelUp(0)).toBe(false);
    });
  });

  describe('levelUp', () => {
    it('레벨이 1 증가', () => {
      levelSystem.levelUp();
      expect(levelSystem.getCurrentLevel()).toBe(2);
    });

    it('연속 레벨업 가능', () => {
      levelSystem.levelUp();
      levelSystem.levelUp();
      expect(levelSystem.getCurrentLevel()).toBe(3);
    });

    it('레벨업 후 목표 점수 변경', () => {
      levelSystem.levelUp();
      // 레벨 2의 목표 점수는 120
      expect(levelSystem.getTargetScore()).toBe(120);
    });
  });

  describe('getSpeedMultiplier', () => {
    it('레벨 1의 속도 배율은 1.0', () => {
      expect(levelSystem.getSpeedMultiplier()).toBe(1.0);
    });

    it('레벨 2의 속도 배율은 1.2', () => {
      levelSystem.levelUp();
      expect(levelSystem.getSpeedMultiplier()).toBe(1.2);
    });

    it('레벨 3의 속도 배율은 1.4', () => {
      levelSystem.levelUp();
      levelSystem.levelUp();
      expect(levelSystem.getSpeedMultiplier()).toBe(1.4);
    });
  });

  describe('getObstacles', () => {
    it('레벨 1에서는 장애물 없음', () => {
      const grid = new Grid(20, 20, 20);
      const obstacles = levelSystem.getObstacles(grid, [], { x: 10, y: 10 });
      expect(obstacles).toHaveLength(0);
    });

    it('레벨 2에서는 장애물 2개', () => {
      levelSystem.levelUp();
      const grid = new Grid(20, 20, 20);
      const snakeSegments = [{ x: 10, y: 10 }, { x: 9, y: 10 }];
      const obstacles = levelSystem.getObstacles(grid, snakeSegments, { x: 5, y: 5 });
      expect(obstacles).toHaveLength(2);
    });

    it('장애물은 뱀 위치를 피함', () => {
      levelSystem.levelUp();
      const grid = new Grid(20, 20, 20);
      const snakeSegments = [{ x: 10, y: 10 }, { x: 9, y: 10 }];
      const obstacles = levelSystem.getObstacles(grid, snakeSegments, { x: 5, y: 5 });

      for (const obstacle of obstacles) {
        for (const segment of snakeSegments) {
          expect(obstacle.x === segment.x && obstacle.y === segment.y).toBe(false);
        }
      }
    });

    it('장애물은 먹이 위치를 피함', () => {
      levelSystem.levelUp();
      const grid = new Grid(20, 20, 20);
      const foodPosition = { x: 5, y: 5 };
      const obstacles = levelSystem.getObstacles(grid, [{ x: 10, y: 10 }], foodPosition);

      for (const obstacle of obstacles) {
        expect(obstacle.x === foodPosition.x && obstacle.y === foodPosition.y).toBe(false);
      }
    });

    it('장애물은 그리드 범위 내에 위치', () => {
      levelSystem.levelUp();
      levelSystem.levelUp(); // 레벨 3, 장애물 4개
      const grid = new Grid(20, 20, 20);
      const obstacles = levelSystem.getObstacles(grid, [{ x: 10, y: 10 }], { x: 5, y: 5 });

      for (const obstacle of obstacles) {
        expect(grid.isValidPosition(obstacle)).toBe(true);
      }
    });
  });

  describe('reset', () => {
    it('레벨을 1로 초기화', () => {
      levelSystem.levelUp();
      levelSystem.levelUp();
      levelSystem.reset();
      expect(levelSystem.getCurrentLevel()).toBe(1);
    });

    it('리셋 후 목표 점수도 레벨 1로 복원', () => {
      levelSystem.levelUp();
      levelSystem.reset();
      expect(levelSystem.getTargetScore()).toBe(50);
    });
  });

  describe('레벨 6 이상 동적 생성', () => {
    it('레벨 6의 설정이 규칙에 따라 생성됨', () => {
      // 레벨 5까지 올림
      for (let i = 0; i < 5; i++) {
        levelSystem.levelUp();
      }
      // 레벨 6: targetScore = 420 + 140 = 560
      expect(levelSystem.getTargetScore()).toBe(560);
      // 레벨 6: speedMultiplier = 1.8 + 0.2 = 2.0
      expect(levelSystem.getSpeedMultiplier()).toBe(2.0);
    });
  });
});
