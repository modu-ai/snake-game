import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import {
  saveLeaderboard,
  loadLeaderboard,
  addLeaderboardEntry,
  clearLeaderboard,
  STORAGE_KEY,
} from '../../src/utils/storage';
import { LeaderboardEntry } from '../../src/types';

/**
 * Storage 유틸리티 테스트
 * localStorage를 이용한 리더보드 저장/불러오기 검증
 */
describe('Storage 유틸리티', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe('saveLeaderboard', () => {
    it('리더보드 배열을 localStorage에 JSON으로 저장', () => {
      const entries: LeaderboardEntry[] = [
        { name: 'Alice', score: 100, level: 3, date: '2026-01-01' },
      ];
      saveLeaderboard(entries);

      const stored = localStorage.getItem(STORAGE_KEY);
      expect(stored).not.toBeNull();
      expect(JSON.parse(stored!)).toEqual(entries);
    });

    it('빈 배열 저장도 정상 동작', () => {
      saveLeaderboard([]);
      const stored = localStorage.getItem(STORAGE_KEY);
      expect(JSON.parse(stored!)).toEqual([]);
    });

    it('localStorage 오류 시 예외를 발생시키지 않음', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('QuotaExceededError');
      });
      expect(() =>
        saveLeaderboard([
          { name: 'Alice', score: 100, level: 3, date: '2026-01-01' },
        ]),
      ).not.toThrow();
    });
  });

  describe('loadLeaderboard', () => {
    it('저장된 리더보드를 올바르게 불러옴', () => {
      const entries: LeaderboardEntry[] = [
        { name: 'Alice', score: 200, level: 5, date: '2026-01-01' },
        { name: 'Bob', score: 100, level: 2, date: '2026-01-02' },
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));

      const loaded = loadLeaderboard();
      expect(loaded).toEqual(entries);
    });

    it('저장된 데이터가 없으면 빈 배열 반환', () => {
      const loaded = loadLeaderboard();
      expect(loaded).toEqual([]);
    });

    it('잘못된 JSON 데이터일 경우 빈 배열 반환', () => {
      localStorage.setItem(STORAGE_KEY, 'invalid-json{{{');
      const loaded = loadLeaderboard();
      expect(loaded).toEqual([]);
    });

    it('localStorage 오류 시 빈 배열 반환', () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('SecurityError');
      });
      const loaded = loadLeaderboard();
      expect(loaded).toEqual([]);
    });

    it('배열이 아닌 데이터일 경우 빈 배열 반환', () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ not: 'array' }));
      const loaded = loadLeaderboard();
      expect(loaded).toEqual([]);
    });
  });

  describe('addLeaderboardEntry', () => {
    it('새 항목을 점수 내림차순으로 삽입', () => {
      const entries: LeaderboardEntry[] = [
        { name: 'Alice', score: 200, level: 5, date: '2026-01-01' },
        { name: 'Bob', score: 100, level: 2, date: '2026-01-02' },
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));

      const newEntry: LeaderboardEntry = {
        name: 'Charlie',
        score: 150,
        level: 3,
        date: '2026-01-03',
      };

      const result = addLeaderboardEntry(newEntry);
      expect(result).toHaveLength(3);
      expect(result[0].name).toBe('Alice');
      expect(result[1].name).toBe('Charlie');
      expect(result[2].name).toBe('Bob');
    });

    it('최고 점수 항목이 첫 번째에 위치', () => {
      const entries: LeaderboardEntry[] = [
        { name: 'Alice', score: 100, level: 2, date: '2026-01-01' },
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));

      const newEntry: LeaderboardEntry = {
        name: 'Bob',
        score: 500,
        level: 5,
        date: '2026-01-02',
      };

      const result = addLeaderboardEntry(newEntry);
      expect(result[0].name).toBe('Bob');
      expect(result[0].score).toBe(500);
    });

    it('MAX_LEADERBOARD_SIZE를 초과하면 하위 항목 제거', () => {
      // 10개 항목 채우기
      const entries: LeaderboardEntry[] = Array.from({ length: 10 }, (_, i) => ({
        name: `Player${i}`,
        score: (10 - i) * 100,
        level: 5,
        date: '2026-01-01',
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));

      const newEntry: LeaderboardEntry = {
        name: 'NewPlayer',
        score: 550,
        level: 4,
        date: '2026-01-05',
      };

      const result = addLeaderboardEntry(newEntry);
      expect(result).toHaveLength(10);
      // 새 항목이 포함되어야 함 (550점은 상위권)
      expect(result.some((e) => e.name === 'NewPlayer')).toBe(true);
    });

    it('빈 리더보드에 첫 항목 추가', () => {
      const entry: LeaderboardEntry = {
        name: 'First',
        score: 50,
        level: 1,
        date: '2026-01-01',
      };

      const result = addLeaderboardEntry(entry);
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(entry);
    });

    it('localStorage에 결과가 저장됨', () => {
      const entry: LeaderboardEntry = {
        name: 'Saver',
        score: 300,
        level: 3,
        date: '2026-01-01',
      };

      addLeaderboardEntry(entry);

      const stored = localStorage.getItem(STORAGE_KEY);
      expect(stored).not.toBeNull();
      const parsed = JSON.parse(stored!);
      expect(parsed).toHaveLength(1);
      expect(parsed[0].name).toBe('Saver');
    });

    it('동일 점수일 때 기존 항목 뒤에 삽입', () => {
      const entries: LeaderboardEntry[] = [
        { name: 'Alice', score: 200, level: 5, date: '2026-01-01' },
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));

      const newEntry: LeaderboardEntry = {
        name: 'Bob',
        score: 200,
        level: 4,
        date: '2026-01-02',
      };

      const result = addLeaderboardEntry(newEntry);
      expect(result[0].name).toBe('Alice');
      expect(result[1].name).toBe('Bob');
    });
  });

  describe('clearLeaderboard', () => {
    it('저장된 리더보드 데이터 삭제', () => {
      const entries: LeaderboardEntry[] = [
        { name: 'Alice', score: 100, level: 2, date: '2026-01-01' },
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));

      clearLeaderboard();

      const stored = localStorage.getItem(STORAGE_KEY);
      expect(stored).toBeNull();
    });

    it('데이터가 없어도 오류 없이 동작', () => {
      expect(() => clearLeaderboard()).not.toThrow();
    });

    it('localStorage 오류 시 예외를 발생시키지 않음', () => {
      vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
        throw new Error('SecurityError');
      });
      expect(() => clearLeaderboard()).not.toThrow();
    });
  });
});
