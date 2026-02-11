/**
 * 스네이크 게임 타입 정의
 * 모든 게임 엔티티와 설정에 대한 인터페이스 및 열거형
 */

/** 이동 방향 열거형 */
export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
}

/** 게임 상태 열거형 */
export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER',
}

/** 파워업 타입 열거형 */
export enum PowerUpType {
  SPEED_BOOST = 'SPEED_BOOST',
  INVINCIBLE = 'INVINCIBLE',
  DOUBLE_SCORE = 'DOUBLE_SCORE',
}

/** 그리드 좌표 위치 */
export interface Position {
  x: number;
  y: number;
}

/** 레벨 설정 */
export interface LevelConfig {
  level: number;
  targetScore: number;
  speedMultiplier: number;
  obstacleCount: number;
}

/** 파워업 설정 */
export interface PowerUpConfig {
  type: PowerUpType;
  duration: number;
  spawnChance: number;
  color: string;
}

/** 리더보드 항목 */
export interface LeaderboardEntry {
  name: string;
  score: number;
  level: number;
  date: string;
}

/** UI 버튼 바운딩 영역 (클릭 감지용) */
export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** 게임 전역 설정 */
export interface GameConfig {
  gridCols: number;
  gridRows: number;
  cellSize: number;
  baseSpeed: number;
  initialSnakeLength: number;
  maxLeaderboardSize: number;
}
