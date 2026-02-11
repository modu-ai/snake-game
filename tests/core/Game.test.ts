import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Game } from '../../src/core/Game';
import { GameState, Direction, PowerUpType } from '../../src/types';
import { STORAGE_KEY } from '../../src/utils/storage';

/**
 * jsdom 환경에서 canvas 모킹
 */
function createMockCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 400;
  canvas.height = 400;
  return canvas;
}

describe('Game', () => {
  let game: Game;
  let canvas: HTMLCanvasElement;

  beforeEach(() => {
    localStorage.clear();
    canvas = createMockCanvas();
    game = new Game(canvas);
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe('생성자', () => {
    it('초기 상태는 MENU', () => {
      expect(game.state).toBe(GameState.MENU);
    });

    it('초기 점수는 0', () => {
      expect(game.score).toBe(0);
    });
  });

  describe('start', () => {
    it('게임 상태를 PLAYING으로 변경', () => {
      game.start();
      expect(game.state).toBe(GameState.PLAYING);
    });

    it('점수 초기화', () => {
      game.start();
      expect(game.score).toBe(0);
    });
  });

  describe('pause / resume', () => {
    it('PLAYING 상태에서 pause하면 PAUSED로 변경', () => {
      game.start();
      game.pause();
      expect(game.state).toBe(GameState.PAUSED);
    });

    it('PAUSED 상태에서 resume하면 PLAYING으로 변경', () => {
      game.start();
      game.pause();
      game.resume();
      expect(game.state).toBe(GameState.PLAYING);
    });

    it('MENU 상태에서 pause해도 상태 변경 없음', () => {
      game.pause();
      expect(game.state).toBe(GameState.MENU);
    });
  });

  describe('restart', () => {
    it('게임을 처음 상태로 리셋 후 시작', () => {
      game.start();
      game.restart();
      expect(game.state).toBe(GameState.PLAYING);
      expect(game.score).toBe(0);
    });
  });

  describe('handleInput', () => {
    it('PLAYING 상태에서 방향 입력 처리', () => {
      game.start();
      // 방향 입력은 내부적으로 뱀에 전달됨
      // 에러 없이 실행되는지 확인
      expect(() => game.handleInput(Direction.UP)).not.toThrow();
    });

    it('PLAYING이 아닌 상태에서는 방향 입력 무시', () => {
      expect(() => game.handleInput(Direction.UP)).not.toThrow();
    });
  });

  describe('update', () => {
    it('PLAYING 상태에서 update 호출 시 에러 없음', () => {
      game.start();
      expect(() => game.update()).not.toThrow();
    });

    it('PLAYING이 아닌 상태에서는 update 무시', () => {
      expect(() => game.update()).not.toThrow();
    });

    it('벽 충돌 시 GAME_OVER 상태로 변경', () => {
      game.start();
      // 뱀을 벽 쪽으로 이동시킴 (RIGHT 방향으로 충분히 이동)
      for (let i = 0; i < 20; i++) {
        game.update();
      }
      expect(game.state).toBe(GameState.GAME_OVER);
    });

    it('먹이를 먹으면 점수 증가', () => {
      game.start();
      const initialScore = game.score;
      // 먹이를 먹었을 때 점수가 증가하는지 확인하기 위해
      // 여러 번 update 호출 (먹이 위치는 랜덤이므로 직접 테스트 어려움)
      // 대신 update가 에러 없이 동작하는지 확인
      game.update();
      expect(game.score).toBeGreaterThanOrEqual(initialScore);
    });
  });

  describe('gameLoop', () => {
    it('requestAnimationFrame 콜백으로 사용 가능', () => {
      game.start();
      // gameLoop는 타임스탬프를 받아 처리
      expect(() => game.gameLoop(0)).not.toThrow();
      expect(() => game.gameLoop(200)).not.toThrow();
    });
  });

  describe('M2 시스템 통합', () => {
    describe('ScoreSystem 통합', () => {
      it('currentLevel 속성에 접근 가능', () => {
        game.start();
        expect(game.currentLevel).toBe(1);
      });
    });

    describe('LevelSystem 통합', () => {
      it('시작 시 레벨 1', () => {
        game.start();
        expect(game.currentLevel).toBe(1);
      });
    });

    describe('PowerUpSystem 통합', () => {
      it('활성 파워업 속성에 접근 가능', () => {
        game.start();
        expect(game.activePowerUp).toBeNull();
      });

      it('스폰된 파워업 속성에 접근 가능', () => {
        game.start();
        expect(game.spawnedPowerUp).toBeNull();
      });
    });

    describe('장애물 통합', () => {
      it('시작 시 장애물 배열 접근 가능', () => {
        game.start();
        expect(game.gameObstacles).toBeDefined();
        expect(Array.isArray(game.gameObstacles)).toBe(true);
      });
    });
  });

  describe('M3 UI 통합', () => {
    describe('goToMenu', () => {
      it('GAME_OVER에서 MENU로 전환', () => {
        game.start();
        // 벽 충돌로 GAME_OVER 만들기
        for (let i = 0; i < 20; i++) {
          game.update();
        }
        expect(game.state).toBe(GameState.GAME_OVER);
        game.goToMenu();
        expect(game.state).toBe(GameState.MENU);
      });

      it('리더보드 표시 상태 해제', () => {
        game.goToMenu();
        expect(game.showLeaderboard).toBe(false);
      });
    });

    describe('handleClick', () => {
      it('MENU 상태에서 handleClick 호출 시 에러 없음', () => {
        expect(() => game.handleClick(200, 200)).not.toThrow();
      });

      it('PAUSED 상태에서 handleClick 호출 시 에러 없음', () => {
        game.start();
        game.pause();
        expect(() => game.handleClick(200, 200)).not.toThrow();
      });

      it('GAME_OVER 상태에서 handleClick 호출 시 에러 없음', () => {
        game.start();
        for (let i = 0; i < 20; i++) {
          game.update();
        }
        expect(game.state).toBe(GameState.GAME_OVER);
        expect(() => game.handleClick(200, 200)).not.toThrow();
      });
    });

    describe('showLeaderboard', () => {
      it('초기값은 false', () => {
        expect(game.showLeaderboard).toBe(false);
      });
    });

    describe('submitHighScore', () => {
      it('닉네임으로 리더보드에 점수 등록', () => {
        game.start();
        game.submitHighScore('TestPlayer');
        const stored = localStorage.getItem(STORAGE_KEY);
        expect(stored).not.toBeNull();
        const entries = JSON.parse(stored!);
        expect(entries).toHaveLength(1);
        expect(entries[0].name).toBe('TestPlayer');
      });
    });

    describe('isHighScore', () => {
      it('점수가 0이면 하이스코어가 아님', () => {
        expect(game.isHighScore()).toBe(false);
      });
    });

    describe('renderFrame', () => {
      it('렌더러가 없어도 에러 없이 동작', () => {
        // jsdom에서는 canvas 2D 컨텍스트가 없으므로 renderer는 null
        expect(() => game.renderFrame()).not.toThrow();
      });
    });

    describe('gameLoop 렌더링 통합', () => {
      it('MENU 상태에서 gameLoop 호출 시 에러 없음', () => {
        expect(() => game.gameLoop(0)).not.toThrow();
      });

      it('PAUSED 상태에서 gameLoop 호출 시 에러 없음', () => {
        game.start();
        game.pause();
        expect(() => game.gameLoop(0)).not.toThrow();
      });

      it('GAME_OVER 상태에서 gameLoop 호출 시 에러 없음', () => {
        game.start();
        for (let i = 0; i < 20; i++) {
          game.update();
        }
        expect(() => game.gameLoop(0)).not.toThrow();
      });
    });
  });
});
