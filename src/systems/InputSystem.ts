/**
 * 입력 시스템
 * 키보드/터치 이벤트를 감지하여 게임 방향 입력으로 변환
 * 화살표 키, WASD, Escape 키, 스와이프 제스처를 지원
 * M4: 터치 입력 추가
 */

import { Direction } from '../types';

/** 키 이름을 방향으로 매핑 */
const KEY_DIRECTION_MAP: Record<string, Direction> = {
  ArrowUp: Direction.UP,
  ArrowDown: Direction.DOWN,
  ArrowLeft: Direction.LEFT,
  ArrowRight: Direction.RIGHT,
  w: Direction.UP,
  W: Direction.UP,
  s: Direction.DOWN,
  S: Direction.DOWN,
  a: Direction.LEFT,
  A: Direction.LEFT,
  d: Direction.RIGHT,
  D: Direction.RIGHT,
};

/** 방향 입력 콜백 타입 */
type DirectionCallback = (direction: Direction) => void;

/** 스와이프 최소 거리 임계값 (픽셀) */
const SWIPE_THRESHOLD = 30;

export class InputSystem {
  /** 방향 입력 콜백 */
  private directionCallback: DirectionCallback;
  /** Escape 키 콜백 */
  onEscape: (() => void) | null;
  /** 바인딩된 키보드 이벤트 핸들러 참조 (제거용) */
  private boundHandler: (event: KeyboardEvent) => void;
  /** 바인딩된 터치 시작 핸들러 (제거용) */
  private boundTouchStart: (event: TouchEvent) => void;
  /** 바인딩된 터치 종료 핸들러 (제거용) */
  private boundTouchEnd: (event: TouchEvent) => void;
  /** 터치 시작 위치 */
  private touchStartX: number;
  /** 터치 시작 위치 */
  private touchStartY: number;

  /**
   * 입력 시스템 생성
   * @param directionCallback - 방향 입력 시 호출할 콜백
   */
  constructor(directionCallback: DirectionCallback) {
    this.directionCallback = directionCallback;
    this.onEscape = null;
    this.touchStartX = 0;
    this.touchStartY = 0;

    // 키보드 이벤트 바인딩
    this.boundHandler = this.handleKeyDown.bind(this);
    window.addEventListener('keydown', this.boundHandler);

    // M4: 터치 이벤트 바인딩
    this.boundTouchStart = this.handleTouchStart.bind(this);
    this.boundTouchEnd = this.handleTouchEnd.bind(this);
    window.addEventListener('touchstart', this.boundTouchStart, { passive: false });
    window.addEventListener('touchend', this.boundTouchEnd, { passive: false });
  }

  /**
   * 키보드 이벤트 핸들러
   * @param event - 키보드 이벤트
   */
  private handleKeyDown(event: KeyboardEvent): void {
    // 방향 키 처리
    const direction = KEY_DIRECTION_MAP[event.key];
    if (direction !== undefined) {
      event.preventDefault();
      this.directionCallback(direction);
      return;
    }

    // Escape 키 처리
    if (event.key === 'Escape' && this.onEscape) {
      event.preventDefault();
      this.onEscape();
    }
  }

  /**
   * M4: 터치 시작 이벤트 핸들러
   * @param event - 터치 이벤트
   */
  private handleTouchStart(event: TouchEvent): void {
    if (event.touches.length > 0) {
      this.touchStartX = event.touches[0].clientX;
      this.touchStartY = event.touches[0].clientY;
    }
  }

  /**
   * M4: 터치 종료 이벤트 핸들러
   * 스와이프 방향을 감지하여 방향 입력으로 변환
   * @param event - 터치 이벤트
   */
  private handleTouchEnd(event: TouchEvent): void {
    if (event.changedTouches.length === 0) {
      return;
    }

    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;
    const deltaX = endX - this.touchStartX;
    const deltaY = endY - this.touchStartY;

    // 최소 스와이프 거리 확인
    if (Math.abs(deltaX) < SWIPE_THRESHOLD && Math.abs(deltaY) < SWIPE_THRESHOLD) {
      return;
    }

    event.preventDefault();

    // 수평 이동이 더 큰 경우
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      this.directionCallback(deltaX > 0 ? Direction.RIGHT : Direction.LEFT);
    } else {
      this.directionCallback(deltaY > 0 ? Direction.DOWN : Direction.UP);
    }
  }

  /**
   * 이벤트 리스너 정리
   */
  destroy(): void {
    window.removeEventListener('keydown', this.boundHandler);
    window.removeEventListener('touchstart', this.boundTouchStart);
    window.removeEventListener('touchend', this.boundTouchEnd);
  }
}
