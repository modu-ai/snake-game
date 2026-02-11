/**
 * 뱀 엔티티
 * 뱀의 이동, 성장, 방향 변경을 관리
 */

import { Direction, Position } from '../types';
import { vectorEquals } from '../utils/math';

/** 방향별 이동 벡터 매핑 */
const DIRECTION_VECTORS: Record<Direction, Position> = {
  [Direction.UP]: { x: 0, y: -1 },
  [Direction.DOWN]: { x: 0, y: 1 },
  [Direction.LEFT]: { x: -1, y: 0 },
  [Direction.RIGHT]: { x: 1, y: 0 },
};

/** 반대 방향 매핑 */
const OPPOSITE_DIRECTIONS: Record<Direction, Direction> = {
  [Direction.UP]: Direction.DOWN,
  [Direction.DOWN]: Direction.UP,
  [Direction.LEFT]: Direction.RIGHT,
  [Direction.RIGHT]: Direction.LEFT,
};

export class Snake {
  /** 뱀 세그먼트 배열 (인덱스 0 = 머리) */
  private segments: Position[];
  /** 현재 이동 방향 */
  private _direction: Direction;
  /** 성장 플래그 (다음 이동 시 꼬리 유지) */
  private shouldGrow: boolean;

  /**
   * 뱀 생성
   * @param startPosition - 머리의 시작 위치
   * @param initialLength - 초기 길이
   */
  constructor(startPosition: Position, initialLength: number) {
    this._direction = Direction.RIGHT;
    this.shouldGrow = false;
    this.segments = [];

    // 머리에서 왼쪽으로 초기 세그먼트 생성 (기본 방향 RIGHT)
    for (let i = 0; i < initialLength; i++) {
      this.segments.push({
        x: startPosition.x - i,
        y: startPosition.y,
      });
    }
  }

  /** 현재 이동 방향 */
  get direction(): Direction {
    return this._direction;
  }

  /** 뱀의 머리 위치 */
  get head(): Position {
    return { ...this.segments[0] };
  }

  /**
   * 뱀을 현재 방향으로 한 칸 이동
   * 성장 플래그가 설정되어 있으면 꼬리를 유지하여 길이 증가
   */
  move(): void {
    const velocity = DIRECTION_VECTORS[this._direction];
    const newHead: Position = {
      x: this.segments[0].x + velocity.x,
      y: this.segments[0].y + velocity.y,
    };

    // 새 머리를 배열 앞에 추가
    this.segments.unshift(newHead);

    // 성장 플래그가 없으면 꼬리 제거
    if (this.shouldGrow) {
      this.shouldGrow = false;
    } else {
      this.segments.pop();
    }
  }

  /**
   * 다음 이동 시 성장하도록 플래그 설정
   */
  grow(): void {
    this.shouldGrow = true;
  }

  /**
   * 이동 방향 변경 (반대 방향은 무시)
   * @param newDirection - 새로운 방향
   */
  setDirection(newDirection: Direction): void {
    if (OPPOSITE_DIRECTIONS[this._direction] === newDirection) {
      return;
    }
    this._direction = newDirection;
  }

  /**
   * 뱀 세그먼트 배열의 복사본 반환
   * @returns 세그먼트 위치 배열
   */
  getSegments(): Position[] {
    return this.segments.map((s) => ({ ...s }));
  }

  /**
   * 특정 위치가 뱀 몸체에 포함되는지 확인
   * @param pos - 확인할 위치
   * @returns 포함되면 true
   */
  containsPosition(pos: Position): boolean {
    return this.segments.some((s) => vectorEquals(s, pos));
  }
}
