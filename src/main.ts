/**
 * 게임 엔트리 포인트
 * DOM 로드 후 게임 인스턴스를 생성하고 시작
 */

import { Game } from './core/Game';
import { InputSystem } from './systems/InputSystem';
import { GameState } from './types';

/**
 * 게임 초기화 및 시작
 */
function bootstrap(): void {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  if (!canvas) {
    throw new Error('game-canvas 요소를 찾할 수 없습니다.');
  }

  const game = new Game(canvas);

  // 디버깅/테스트용 전역 참조
  (window as unknown as Record<string, unknown>).__game = game;

  // 입력 시스템: 방향 키 처리
  const inputSystem = new InputSystem((direction) => {
    game.handleInput(direction);
  });

  // Escape 키: 일시정지 / 재개 토글
  inputSystem.onEscape = (): void => {
    if (game.state === GameState.PLAYING) {
      game.pause();
    } else if (game.state === GameState.PAUSED) {
      game.resume();
    }
  };

  // Space 키: 게임 시작 / 재시작
  window.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === ' ' || event.key === 'Space') {
      event.preventDefault();
      if (game.state === GameState.MENU || game.state === GameState.GAME_OVER) {
        game.start();
      }
    }
  });

  // 캔버스 클릭 이벤트: UI 버튼 처리
  canvas.addEventListener('click', (event: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;
    game.handleClick(x, y);
  });

  // 점수 표시 업데이트
  const scoreDisplay = document.getElementById('score-display');

  /**
   * 메인 게임 루프
   */
  function mainLoop(timestamp: number): void {
    game.gameLoop(timestamp);

    // 점수 표시 갱신
    if (scoreDisplay) {
      scoreDisplay.textContent = `Score: ${game.score}`;
    }

    requestAnimationFrame(mainLoop);
  }

  // 게임 루프 시작
  requestAnimationFrame(mainLoop);
}

// DOM 로드 완료 후 초기화
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
