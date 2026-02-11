import { describe, it, expect, beforeEach } from 'vitest';
import { Snake } from '../../src/core/Snake';
import { Direction } from '../../src/types';

describe('Snake', () => {
  let snake: Snake;

  beforeEach(() => {
    // 시작 위치 (5, 5), 초기 길이 3, 기본 방향 RIGHT
    snake = new Snake({ x: 5, y: 5 }, 3);
  });

  describe('생성자', () => {
    it('초기 길이만큼의 세그먼트 생성', () => {
      expect(snake.getSegments()).toHaveLength(3);
    });

    it('머리가 시작 위치에 위치', () => {
      expect(snake.head).toEqual({ x: 5, y: 5 });
    });

    it('세그먼트가 왼쪽으로 이어짐 (기본 방향 RIGHT)', () => {
      const segments = snake.getSegments();
      expect(segments[0]).toEqual({ x: 5, y: 5 }); // 머리
      expect(segments[1]).toEqual({ x: 4, y: 5 }); // 몸통
      expect(segments[2]).toEqual({ x: 3, y: 5 }); // 꼬리
    });

    it('기본 방향은 RIGHT', () => {
      expect(snake.direction).toBe(Direction.RIGHT);
    });
  });

  describe('move', () => {
    it('현재 방향(RIGHT)으로 이동', () => {
      snake.move();
      expect(snake.head).toEqual({ x: 6, y: 5 });
      expect(snake.getSegments()).toHaveLength(3);
    });

    it('UP으로 방향 변경 후 이동', () => {
      snake.setDirection(Direction.UP);
      snake.move();
      expect(snake.head).toEqual({ x: 5, y: 4 });
    });

    it('DOWN으로 이동', () => {
      snake.setDirection(Direction.DOWN);
      snake.move();
      expect(snake.head).toEqual({ x: 5, y: 6 });
    });

    it('LEFT로 이동 (반대 방향 - 무시됨)', () => {
      // 현재 RIGHT이므로 LEFT는 반대 방향 -> 무시
      snake.setDirection(Direction.LEFT);
      snake.move();
      expect(snake.head).toEqual({ x: 6, y: 5 });
    });

    it('이동 후 꼬리가 제거됨', () => {
      const tailBefore = snake.getSegments()[2];
      snake.move();
      const segments = snake.getSegments();
      const containsOldTail = segments.some(
        (s) => s.x === tailBefore.x && s.y === tailBefore.y,
      );
      expect(containsOldTail).toBe(false);
    });
  });

  describe('grow', () => {
    it('성장 플래그 설정 후 이동하면 길이 증가', () => {
      snake.grow();
      snake.move();
      expect(snake.getSegments()).toHaveLength(4);
    });

    it('성장 없이 이동하면 길이 유지', () => {
      snake.move();
      expect(snake.getSegments()).toHaveLength(3);
    });
  });

  describe('setDirection', () => {
    it('유효한 방향 변경 (직교)', () => {
      snake.setDirection(Direction.UP);
      expect(snake.direction).toBe(Direction.UP);
    });

    it('반대 방향 변경 무시 (RIGHT -> LEFT)', () => {
      snake.setDirection(Direction.LEFT);
      expect(snake.direction).toBe(Direction.RIGHT);
    });

    it('반대 방향 변경 무시 (UP -> DOWN)', () => {
      snake.setDirection(Direction.UP);
      snake.move(); // UP으로 한 번 이동
      snake.setDirection(Direction.DOWN);
      expect(snake.direction).toBe(Direction.UP);
    });
  });

  describe('containsPosition', () => {
    it('뱀 몸체에 포함된 위치는 true 반환', () => {
      expect(snake.containsPosition({ x: 5, y: 5 })).toBe(true); // 머리
      expect(snake.containsPosition({ x: 4, y: 5 })).toBe(true); // 몸통
      expect(snake.containsPosition({ x: 3, y: 5 })).toBe(true); // 꼬리
    });

    it('뱀 몸체 외부 위치는 false 반환', () => {
      expect(snake.containsPosition({ x: 0, y: 0 })).toBe(false);
      expect(snake.containsPosition({ x: 10, y: 10 })).toBe(false);
    });
  });

  describe('getSegments', () => {
    it('세그먼트 배열의 복사본을 반환 (원본 보호)', () => {
      const segments = snake.getSegments();
      segments.push({ x: 99, y: 99 });
      expect(snake.getSegments()).toHaveLength(3);
    });
  });
});
