/**
 * 기본 렌더러
 * 캔버스에 게임 요소를 그리는 렌더링 시스템
 * 라이트 테마 (흰색 배경) 기반
 * M4: 부드러운 뱀 렌더링, 무적 이펙트, 파워업 펄스, 게임오버 플래시
 */

import { GameState, Position, PowerUpType } from '../types';
import { COLORS } from '../data/constants';
import { POWERUP_CONFIGS } from '../data/powerups';
import { Grid } from '../core/Grid';

export class Renderer {
  /** 캔버스 2D 컨텍스트 */
  private ctx: CanvasRenderingContext2D;
  /** 그리드 참조 */
  private grid: Grid;
  /** 캔버스 너비 */
  private width: number;
  /** 캔버스 높이 */
  private height: number;
  /** 무적 상태 여부 */
  private _isInvincible: boolean;
  /** 게임오버 플래시 투명도 (0~1) */
  private _gameOverFlash: number;
  /** 현재 프레임 타임스탬프 (애니메이션용) */
  private _frameTime: number;

  /**
   * 렌더러 생성
   * @param canvas - 렌더링 대상 캔버스
   * @param grid - 게임 그리드
   */
  constructor(canvas: HTMLCanvasElement, grid: Grid) {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D 컨텍스트를 가져올 수 없습니다.');
    }
    this.ctx = ctx;
    this.grid = grid;
    this.width = canvas.width;
    this.height = canvas.height;
    this._isInvincible = false;
    this._gameOverFlash = 0;
    this._frameTime = 0;
  }

  /**
   * 무적 상태 설정
   * @param value - 무적 상태 여부
   */
  setInvincible(value: boolean): void {
    this._isInvincible = value;
  }

  /**
   * 게임오버 플래시 설정
   * @param alpha - 플래시 투명도 (0~1)
   */
  setGameOverFlash(alpha: number): void {
    this._gameOverFlash = alpha;
  }

  /**
   * 프레임 타임스탬프 설정 (애니메이션용)
   * @param time - 현재 타임스탬프 (밀리초)
   */
  setFrameTime(time: number): void {
    this._frameTime = time;
  }

  /**
   * 캔버스를 흰색 배경으로 초기화
   */
  clear(): void {
    this.ctx.fillStyle = COLORS.background;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  /**
   * 연한 그리드 라인 그리기
   */
  drawGrid(): void {
    this.ctx.strokeStyle = COLORS.grid;
    this.ctx.lineWidth = 0.5;

    // 수직선
    for (let x = 0; x <= this.grid.cols; x++) {
      const px = x * this.grid.cellSize;
      this.ctx.beginPath();
      this.ctx.moveTo(px, 0);
      this.ctx.lineTo(px, this.height);
      this.ctx.stroke();
    }

    // 수평선
    for (let y = 0; y <= this.grid.rows; y++) {
      const py = y * this.grid.cellSize;
      this.ctx.beginPath();
      this.ctx.moveTo(0, py);
      this.ctx.lineTo(this.width, py);
      this.ctx.stroke();
    }
  }

  /**
   * 뱀 그리기
   * M4: 모든 세그먼트를 둥근 사각형으로 렌더링
   * 머리는 약간 더 크고 진한 색으로 구분
   * 무적 상태에서는 펄스 글로우 이펙트 적용
   * @param segments - 뱀 세그먼트 배열 (인덱스 0 = 머리)
   */
  drawSnake(segments: Position[]): void {
    // 무적 이펙트: 펄스 글로우
    const invinciblePulse = this._isInvincible
      ? 0.5 + 0.5 * Math.sin(this._frameTime * 0.008)
      : 0;

    segments.forEach((segment, index) => {
      const pixel = this.grid.toPixel(segment);
      const isHead = index === 0;

      // 무적 상태 글로우 이펙트
      if (this._isInvincible) {
        this.ctx.save();
        this.ctx.globalAlpha = invinciblePulse * 0.4;
        this.ctx.fillStyle = COLORS.invincible;
        this.ctx.beginPath();
        this.ctx.roundRect(
          pixel.x - 1,
          pixel.y - 1,
          this.grid.cellSize + 2,
          this.grid.cellSize + 2,
          6,
        );
        this.ctx.fill();
        this.ctx.restore();
      }

      // 머리는 더 진한 색, 몸체는 기본 색
      this.ctx.fillStyle = isHead ? COLORS.snakeHead : COLORS.snake;

      // 머리: 약간 더 큰 둥근 사각형
      const padding = isHead ? 0 : 1;
      const radius = isHead ? 5 : 3;

      this.ctx.beginPath();
      this.ctx.roundRect(
        pixel.x + padding,
        pixel.y + padding,
        this.grid.cellSize - padding * 2,
        this.grid.cellSize - padding * 2,
        radius,
      );
      this.ctx.fill();
    });
  }

  /**
   * 먹이 그리기
   * @param position - 먹이 위치
   */
  drawFood(position: Position): void {
    const pixel = this.grid.toPixel(position);
    const centerX = pixel.x + this.grid.cellSize / 2;
    const centerY = pixel.y + this.grid.cellSize / 2;
    const radius = this.grid.cellSize / 2 - 2;

    // 원형 먹이
    this.ctx.fillStyle = COLORS.food;
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  /**
   * 장애물 그리기
   * @param obstacles - 장애물 위치 배열
   */
  drawObstacles(obstacles: Position[]): void {
    this.ctx.fillStyle = COLORS.obstacle;
    obstacles.forEach((obstacle) => {
      const pixel = this.grid.toPixel(obstacle);
      this.ctx.fillRect(
        pixel.x + 1,
        pixel.y + 1,
        this.grid.cellSize - 2,
        this.grid.cellSize - 2,
      );
    });
  }

  /**
   * 파워업 아이템 그리기
   * M4: 크기 진동(펄스) 이펙트 추가
   * 타입별 고유 색상으로 다이아몬드 형태 렌더링
   * @param position - 파워업 위치
   * @param type - 파워업 타입
   */
  drawPowerUp(position: Position, type: PowerUpType): void {
    const pixel = this.grid.toPixel(position);
    const centerX = pixel.x + this.grid.cellSize / 2;
    const centerY = pixel.y + this.grid.cellSize / 2;

    // 크기 진동 이펙트: sin 함수로 부드러운 펄스
    const pulse = 1.0 + 0.15 * Math.sin(this._frameTime * 0.005);
    const halfSize = (this.grid.cellSize / 2 - 2) * pulse;

    // 파워업 타입별 색상 적용
    const config = POWERUP_CONFIGS.get(type);
    const color = config ? config.color : COLORS.text;

    // 다이아몬드 형태로 그리기
    this.ctx.fillStyle = color;
    this.ctx.beginPath();
    this.ctx.moveTo(centerX, centerY - halfSize);
    this.ctx.lineTo(centerX + halfSize, centerY);
    this.ctx.lineTo(centerX, centerY + halfSize);
    this.ctx.lineTo(centerX - halfSize, centerY);
    this.ctx.closePath();
    this.ctx.fill();
  }

  /**
   * 텍스트 오버레이 그리기 (메뉴, 게임 오버 등)
   * @param text - 표시할 텍스트
   * @param subText - 보조 텍스트 (선택)
   */
  drawOverlay(text: string, subText?: string): void {
    // 반투명 오버레이
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    // 메인 텍스트
    this.ctx.fillStyle = COLORS.text;
    this.ctx.font = 'bold 28px -apple-system, BlinkMacSystemFont, sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(text, this.width / 2, this.height / 2 - 20);

    // 보조 텍스트
    if (subText) {
      this.ctx.fillStyle = COLORS.textSecondary;
      this.ctx.font = '16px -apple-system, BlinkMacSystemFont, sans-serif';
      this.ctx.fillText(subText, this.width / 2, this.height / 2 + 20);
    }
  }

  /**
   * 전체 화면 렌더링
   * @param gameState - 현재 게임 상태 정보
   */
  /** 캔버스 2D 컨텍스트 접근자 (UI 렌더링용) */
  getContext(): CanvasRenderingContext2D {
    return this.ctx;
  }

  /** 캔버스 너비 접근자 */
  getWidth(): number {
    return this.width;
  }

  /** 캔버스 높이 접근자 */
  getHeight(): number {
    return this.height;
  }

  /**
   * 게임 플레이 요소만 렌더링 (배경, 그리드, 장애물, 먹이, 뱀, 파워업)
   * UI 오버레이는 Game.ts에서 별도로 처리
   * @param gameState - 현재 게임 상태 정보
   */
  render(gameState: {
    state: GameState;
    segments: Position[];
    foodPosition: Position;
    obstacles: Position[];
    score: number;
    powerUp?: { position: Position; type: PowerUpType } | null;
  }): void {
    this.clear();
    this.drawGrid();
    this.drawObstacles(gameState.obstacles);
    this.drawFood(gameState.foodPosition);

    // 파워업 아이템 렌더링
    if (gameState.powerUp) {
      this.drawPowerUp(gameState.powerUp.position, gameState.powerUp.type);
    }

    this.drawSnake(gameState.segments);

    // 게임오버 플래시 이펙트
    if (this._gameOverFlash > 0) {
      this.ctx.save();
      this.ctx.globalAlpha = this._gameOverFlash;
      this.ctx.fillStyle = '#FFFFFF';
      this.ctx.fillRect(0, 0, this.width, this.height);
      this.ctx.restore();
    }
  }
}
