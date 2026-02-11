/**
 * 게임 상수 정의
 * 그리드 크기, 속도, 색상 팔레트 등 전역 상수
 */

import { GameConfig } from '../types';

/** 그리드 열 수 */
export const GRID_COLS = 20;

/** 그리드 행 수 */
export const GRID_ROWS = 20;

/** 셀 크기 (픽셀) */
export const CELL_SIZE = 20;

/** 캔버스 너비 (픽셀) */
export const CANVAS_WIDTH = GRID_COLS * CELL_SIZE;

/** 캔버스 높이 (픽셀) */
export const CANVAS_HEIGHT = GRID_ROWS * CELL_SIZE;

/** 기본 이동 속도 (밀리초) */
export const BASE_SPEED = 150;

/** 초기 뱀 길이 */
export const INITIAL_SNAKE_LENGTH = 3;

/** 리더보드 최대 항목 수 */
export const MAX_LEADERBOARD_SIZE = 10;

/** 라이트 테마 색상 팔레트 */
export const COLORS = {
  /** 흰색 배경 */
  background: '#FFFFFF',
  /** 연한 그리드 라인 */
  grid: '#F0F0F0',
  /** 진한 녹색 (뱀 몸체) */
  snake: '#2D5A27',
  /** 더 진한 녹색 (뱀 머리) */
  snakeHead: '#1B3A17',
  /** 빨간색 (먹이) */
  food: '#E74C3C',
  /** 회색 (장애물) */
  obstacle: '#7F8C8D',
  /** 진한 남색 (텍스트) */
  text: '#2C3E50',
  /** 회색 (보조 텍스트) */
  textSecondary: '#7F8C8D',
  /** 연한 회색 (테두리) */
  border: '#BDC3C7',
  /** 주황 (속도 부스트) */
  speedBoost: '#F39C12',
  /** 보라 (무적) */
  invincible: '#9B59B6',
  /** 파랑 (점수 2배) */
  doubleScore: '#3498DB',
} as const;

/** 기본 게임 설정 */
export const DEFAULT_GAME_CONFIG: GameConfig = {
  gridCols: GRID_COLS,
  gridRows: GRID_ROWS,
  cellSize: CELL_SIZE,
  baseSpeed: BASE_SPEED,
  initialSnakeLength: INITIAL_SNAKE_LENGTH,
  maxLeaderboardSize: MAX_LEADERBOARD_SIZE,
};
