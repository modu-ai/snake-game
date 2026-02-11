/**
 * 랜덤 유틸리티 함수
 * 게임 내 무작위 값 생성에 사용
 */

/**
 * 지정 범위 내의 랜덤 정수 생성 (min, max 포함)
 * @param min - 최솟값 (포함)
 * @param max - 최댓값 (포함)
 * @returns min 이상 max 이하의 랜덤 정수
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 배열에서 랜덤 요소 선택
 * @param array - 선택할 배열
 * @returns 배열 내 랜덤 요소
 */
export function randomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * 가중치 기반 랜덤 선택
 * @param items - 선택할 항목 배열
 * @param weights - 각 항목의 가중치 배열
 * @returns 가중치에 따라 선택된 항목
 */
export function weightedRandom<T>(items: T[], weights: number[]): T {
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let random = Math.random() * totalWeight;

  for (let i = 0; i < items.length; i++) {
    random -= weights[i];
    if (random <= 0) {
      return items[i];
    }
  }

  // 부동소수점 오차 대비 마지막 항목 반환
  return items[items.length - 1];
}
