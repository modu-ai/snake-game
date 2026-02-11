/**
 * 수학 유틸리티 함수
 * 게임 로직에 필요한 기본 수학 연산
 */

import { Position } from '../types';

/**
 * 값을 지정된 범위 내로 제한
 * @param value - 제한할 값
 * @param min - 최솟값
 * @param max - 최댓값
 * @returns 범위 내로 제한된 값
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * 두 값 사이의 선형 보간
 * @param start - 시작값
 * @param end - 끝값
 * @param t - 보간 비율 (0~1)
 * @returns 보간된 값
 */
export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

/**
 * 두 위치 사이의 유클리드 거리 계산
 * @param a - 첫 번째 위치
 * @param b - 두 번째 위치
 * @returns 두 위치 사이의 거리
 */
export function distance(a: Position, b: Position): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * 두 벡터(위치)의 합 계산
 * @param a - 첫 번째 벡터
 * @param b - 두 번째 벡터
 * @returns 합산된 벡터
 */
export function vectorAdd(a: Position, b: Position): Position {
  return { x: a.x + b.x, y: a.y + b.y };
}

/**
 * 두 벡터(위치)가 동일한지 비교
 * @param a - 첫 번째 벡터
 * @param b - 두 번째 벡터
 * @returns 동일하면 true
 */
export function vectorEquals(a: Position, b: Position): boolean {
  return a.x === b.x && a.y === b.y;
}
