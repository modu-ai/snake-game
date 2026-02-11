/**
 * 스토리지 유틸리티
 * localStorage를 이용한 리더보드 저장/불러오기 기능
 */

import { LeaderboardEntry } from '../types';
import { MAX_LEADERBOARD_SIZE } from '../data/constants';

/** localStorage 저장 키 */
export const STORAGE_KEY = 'snake-game-2026-leaderboard';

/**
 * 리더보드 데이터를 localStorage에 저장
 * @param entries - 리더보드 항목 배열
 */
export function saveLeaderboard(entries: LeaderboardEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // localStorage 오류 시 무시 (QuotaExceededError 등)
  }
}

/**
 * localStorage에서 리더보드 데이터 불러오기
 * @returns 리더보드 항목 배열 (오류 시 빈 배열)
 */
export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      return [];
    }
    const parsed = JSON.parse(data);
    // 배열이 아닌 데이터는 빈 배열로 처리
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed;
  } catch {
    // JSON 파싱 오류 또는 localStorage 접근 오류 시 빈 배열 반환
    return [];
  }
}

/**
 * 리더보드에 새 항목 추가 (점수 내림차순 정렬)
 * 최대 MAX_LEADERBOARD_SIZE개까지만 유지
 * @param entry - 추가할 리더보드 항목
 * @returns 갱신된 리더보드 항목 배열
 */
export function addLeaderboardEntry(
  entry: LeaderboardEntry,
): LeaderboardEntry[] {
  const entries = loadLeaderboard();

  // 점수 내림차순으로 삽입 위치 결정
  let insertIndex = entries.length;
  for (let i = 0; i < entries.length; i++) {
    if (entry.score > entries[i].score) {
      insertIndex = i;
      break;
    }
  }

  // 삽입
  entries.splice(insertIndex, 0, entry);

  // 최대 크기 제한
  const trimmed = entries.slice(0, MAX_LEADERBOARD_SIZE);

  // 저장
  saveLeaderboard(trimmed);

  return trimmed;
}

/**
 * 리더보드 데이터 삭제
 */
export function clearLeaderboard(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // localStorage 오류 시 무시
  }
}
