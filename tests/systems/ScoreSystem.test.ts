import { describe, it, expect, beforeEach } from 'vitest';
import { ScoreSystem } from '../../src/systems/ScoreSystem';

describe('ScoreSystem', () => {
  let scoreSystem: ScoreSystem;

  beforeEach(() => {
    scoreSystem = new ScoreSystem();
  });

  describe('초기 상태', () => {
    it('초기 점수는 0', () => {
      expect(scoreSystem.getScore()).toBe(0);
    });

    it('초기 배율은 1.0', () => {
      // 배율은 내부 상태이므로 addScore 결과로 간접 확인
      scoreSystem.addScore(10, 1);
      // 최종 점수 = (기본점수 + 레벨보너스) * 배율 = (10 + 1*2) * 1.0 = 12
      expect(scoreSystem.getScore()).toBe(12);
    });
  });

  describe('addScore', () => {
    it('기본 점수와 레벨 보너스를 합산하여 추가', () => {
      // 레벨 1: (10 + 1*2) * 1.0 = 12
      scoreSystem.addScore(10, 1);
      expect(scoreSystem.getScore()).toBe(12);
    });

    it('레벨이 높을수록 보너스 증가', () => {
      // 레벨 3: (10 + 3*2) * 1.0 = 16
      scoreSystem.addScore(10, 3);
      expect(scoreSystem.getScore()).toBe(16);
    });

    it('점수가 누적됨', () => {
      scoreSystem.addScore(10, 1); // +12
      scoreSystem.addScore(10, 1); // +12
      expect(scoreSystem.getScore()).toBe(24);
    });

    it('배율이 적용됨', () => {
      scoreSystem.setMultiplier(2.0);
      // 레벨 1: (10 + 1*2) * 2.0 = 24
      scoreSystem.addScore(10, 1);
      expect(scoreSystem.getScore()).toBe(24);
    });

    it('다양한 기본 점수 지원', () => {
      // 기본 점수 20, 레벨 2: (20 + 2*2) * 1.0 = 24
      scoreSystem.addScore(20, 2);
      expect(scoreSystem.getScore()).toBe(24);
    });
  });

  describe('setMultiplier', () => {
    it('배율을 설정할 수 있음', () => {
      scoreSystem.setMultiplier(1.5);
      // 레벨 1: (10 + 1*2) * 1.5 = 18
      scoreSystem.addScore(10, 1);
      expect(scoreSystem.getScore()).toBe(18);
    });

    it('배율 2.0 적용', () => {
      scoreSystem.setMultiplier(2.0);
      // 레벨 1: (10 + 1*2) * 2.0 = 24
      scoreSystem.addScore(10, 1);
      expect(scoreSystem.getScore()).toBe(24);
    });
  });

  describe('resetMultiplier', () => {
    it('배율을 1.0으로 초기화', () => {
      scoreSystem.setMultiplier(2.0);
      scoreSystem.resetMultiplier();
      // 레벨 1: (10 + 1*2) * 1.0 = 12
      scoreSystem.addScore(10, 1);
      expect(scoreSystem.getScore()).toBe(12);
    });
  });

  describe('reset', () => {
    it('점수를 0으로 초기화', () => {
      scoreSystem.addScore(10, 1);
      scoreSystem.reset();
      expect(scoreSystem.getScore()).toBe(0);
    });

    it('배율도 1.0으로 초기화', () => {
      scoreSystem.setMultiplier(2.0);
      scoreSystem.addScore(10, 1);
      scoreSystem.reset();
      // 리셋 후 새로운 점수 추가
      scoreSystem.addScore(10, 1);
      // 배율이 1.0으로 돌아갔으므로: (10 + 2) * 1.0 = 12
      expect(scoreSystem.getScore()).toBe(12);
    });
  });

  describe('highScore', () => {
    it('최고 점수 추적', () => {
      scoreSystem.addScore(10, 1); // 12점
      scoreSystem.reset();
      expect(scoreSystem.highScore).toBe(12);
    });

    it('리셋해도 최고 점수는 유지', () => {
      scoreSystem.addScore(10, 3); // 16점
      scoreSystem.reset();
      scoreSystem.addScore(10, 1); // 12점
      expect(scoreSystem.highScore).toBe(16);
    });
  });

  describe('isHighScore', () => {
    it('리더보드 항목들보다 높으면 true', () => {
      scoreSystem.addScore(10, 5); // (10 + 10) * 1.0 = 20
      const entries = [
        { name: 'A', score: 15, level: 1, date: '2026-01-01' },
        { name: 'B', score: 10, level: 1, date: '2026-01-01' },
      ];
      expect(scoreSystem.isHighScore(entries)).toBe(true);
    });

    it('빈 리더보드에서는 항상 true (점수 > 0)', () => {
      scoreSystem.addScore(10, 1);
      expect(scoreSystem.isHighScore([])).toBe(true);
    });

    it('모든 항목보다 낮으면 false', () => {
      scoreSystem.addScore(10, 1); // 12점
      const entries = [
        { name: 'A', score: 100, level: 5, date: '2026-01-01' },
        { name: 'B', score: 50, level: 3, date: '2026-01-01' },
      ];
      expect(scoreSystem.isHighScore(entries)).toBe(false);
    });

    it('점수가 0이면 false', () => {
      expect(scoreSystem.isHighScore([])).toBe(false);
    });
  });
});
