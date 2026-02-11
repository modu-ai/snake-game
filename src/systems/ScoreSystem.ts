/**
 * 점수 시스템
 * 점수 계산, 배율 적용, 최고 점수 추적을 담당
 */

import { LeaderboardEntry } from '../types';

export class ScoreSystem {
  /** 현재 점수 */
  private _currentScore: number;
  /** 최고 점수 */
  private _highScore: number;
  /** 파워업 점수 배율 */
  private _multiplier: number;

  constructor() {
    this._currentScore = 0;
    this._highScore = 0;
    this._multiplier = 1.0;
  }

  /** 최고 점수 */
  get highScore(): number {
    return this._highScore;
  }

  /**
   * 점수 추가
   * 최종 점수 = (기본 점수 + 레벨 보너스) * 파워업 배율
   * 레벨 보너스 = 현재 레벨 * 2
   * @param basePoints - 기본 점수
   * @param currentLevel - 현재 레벨
   */
  addScore(basePoints: number, currentLevel: number): void {
    const levelBonus = currentLevel * 2;
    const finalScore = Math.floor((basePoints + levelBonus) * this._multiplier);
    this._currentScore += finalScore;

    // 최고 점수 갱신
    if (this._currentScore > this._highScore) {
      this._highScore = this._currentScore;
    }
  }

  /**
   * 점수 배율 설정 (파워업용)
   * @param multiplier - 새로운 배율
   */
  setMultiplier(multiplier: number): void {
    this._multiplier = multiplier;
  }

  /**
   * 배율을 1.0으로 초기화
   */
  resetMultiplier(): void {
    this._multiplier = 1.0;
  }

  /**
   * 현재 점수 반환
   * @returns 현재 점수
   */
  getScore(): number {
    return this._currentScore;
  }

  /**
   * 점수와 배율 초기화
   */
  reset(): void {
    this._currentScore = 0;
    this._multiplier = 1.0;
  }

  /**
   * 현재 점수가 리더보드에 등록 가능한지 확인
   * @param entries - 리더보드 항목 배열
   * @returns 최고 점수에 해당하면 true
   */
  isHighScore(entries: LeaderboardEntry[]): boolean {
    if (this._currentScore <= 0) {
      return false;
    }
    if (entries.length === 0) {
      return true;
    }
    const minScore = Math.min(...entries.map((e) => e.score));
    return this._currentScore > minScore;
  }
}
