import { describe, it, expect } from 'vitest';
import { clamp, lerp, distance, vectorAdd, vectorEquals } from '../../src/utils/math';

describe('math 유틸리티', () => {
  describe('clamp', () => {
    it('값이 범위 내에 있으면 그대로 반환', () => {
      expect(clamp(5, 0, 10)).toBe(5);
    });

    it('값이 최솟값보다 작으면 최솟값 반환', () => {
      expect(clamp(-5, 0, 10)).toBe(0);
    });

    it('값이 최댓값보다 크면 최댓값 반환', () => {
      expect(clamp(15, 0, 10)).toBe(10);
    });

    it('경계값에서 정확히 동작', () => {
      expect(clamp(0, 0, 10)).toBe(0);
      expect(clamp(10, 0, 10)).toBe(10);
    });
  });

  describe('lerp', () => {
    it('t=0일 때 시작값 반환', () => {
      expect(lerp(0, 10, 0)).toBe(0);
    });

    it('t=1일 때 끝값 반환', () => {
      expect(lerp(0, 10, 1)).toBe(10);
    });

    it('t=0.5일 때 중간값 반환', () => {
      expect(lerp(0, 10, 0.5)).toBe(5);
    });

    it('음수 범위에서도 동작', () => {
      expect(lerp(-10, 10, 0.5)).toBe(0);
    });
  });

  describe('distance', () => {
    it('같은 위치의 거리는 0', () => {
      expect(distance({ x: 5, y: 5 }, { x: 5, y: 5 })).toBe(0);
    });

    it('수평 거리 계산', () => {
      expect(distance({ x: 0, y: 0 }, { x: 3, y: 0 })).toBe(3);
    });

    it('수직 거리 계산', () => {
      expect(distance({ x: 0, y: 0 }, { x: 0, y: 4 })).toBe(4);
    });

    it('대각선 거리 계산 (3-4-5 삼각형)', () => {
      expect(distance({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
    });
  });

  describe('vectorAdd', () => {
    it('두 벡터의 합 계산', () => {
      const result = vectorAdd({ x: 1, y: 2 }, { x: 3, y: 4 });
      expect(result).toEqual({ x: 4, y: 6 });
    });

    it('영벡터 더하기', () => {
      const result = vectorAdd({ x: 5, y: 7 }, { x: 0, y: 0 });
      expect(result).toEqual({ x: 5, y: 7 });
    });

    it('음수 벡터 더하기', () => {
      const result = vectorAdd({ x: 5, y: 5 }, { x: -3, y: -2 });
      expect(result).toEqual({ x: 2, y: 3 });
    });
  });

  describe('vectorEquals', () => {
    it('같은 좌표는 true 반환', () => {
      expect(vectorEquals({ x: 1, y: 2 }, { x: 1, y: 2 })).toBe(true);
    });

    it('다른 좌표는 false 반환', () => {
      expect(vectorEquals({ x: 1, y: 2 }, { x: 3, y: 4 })).toBe(false);
    });

    it('x만 다른 경우 false 반환', () => {
      expect(vectorEquals({ x: 1, y: 2 }, { x: 2, y: 2 })).toBe(false);
    });

    it('y만 다른 경우 false 반환', () => {
      expect(vectorEquals({ x: 1, y: 2 }, { x: 1, y: 3 })).toBe(false);
    });
  });
});
