/**
 * 메인 게임 로직
 * 게임 루프, 상태 관리, 엔티티 조율, UI 통합을 담당
 * M3: UI 컴포넌트 통합, 마우스 이벤트, 리더보드 연동
 * M4: 파티클 시스템, 애니메이션 매니저, 시각 이펙트 통합
 */

import { Direction, GameState, LeaderboardEntry, Position, PowerUpType } from '../types';
import {
  GRID_COLS,
  GRID_ROWS,
  CELL_SIZE,
  BASE_SPEED,
  INITIAL_SNAKE_LENGTH,
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
} from '../data/constants';
import { Grid } from './Grid';
import { Snake } from './Snake';
import { Food } from './Food';
import {
  checkWallCollision,
  checkSelfCollision,
  checkFoodCollision,
  checkObstacleCollision,
  checkPowerUpCollision,
} from './Collision';
import { ScoreSystem } from '../systems/ScoreSystem';
import { LevelSystem } from '../systems/LevelSystem';
import { PowerUpSystem } from '../systems/PowerUpSystem';
import { Renderer } from '../rendering/Renderer';
import { ParticleSystem } from '../rendering/ParticleSystem';
import { AnimationManager, Easing } from '../rendering/AnimationManager';
import { HUD } from '../ui/HUD';
import { Menu } from '../ui/Menu';
import { GameOverScreen } from '../ui/GameOverScreen';
import { PauseMenu } from '../ui/PauseMenu';
import { LeaderboardScreen } from '../ui/Leaderboard';
import { loadLeaderboard, addLeaderboardEntry } from '../utils/storage';
import { POWERUP_CONFIGS } from '../data/powerups';

export class Game {
  /** 그리드 시스템 */
  private grid: Grid;
  /** 뱀 엔티티 */
  private snake!: Snake;
  /** 먹이 관리자 */
  private food!: Food;
  /** 장애물 위치 배열 */
  private obstacles: Position[];
  /** 현재 게임 상태 */
  private _state: GameState;
  /** 마지막 업데이트 시간 (밀리초) */
  private lastUpdateTime: number;
  /** 현재 이동 속도 (밀리초) */
  private speed: number;

  /** 점수 시스템 */
  private scoreSystem: ScoreSystem;
  /** 레벨 시스템 */
  private levelSystem: LevelSystem;
  /** 파워업 시스템 */
  private powerUpSystem: PowerUpSystem;

  /** 렌더러 */
  private renderer: Renderer | null;
  /** HUD */
  private hud: HUD;
  /** 메인 메뉴 */
  private menu: Menu;
  /** 게임 오버 화면 */
  private gameOverScreen: GameOverScreen;
  /** 일시정지 메뉴 */
  private pauseMenu: PauseMenu;
  /** 리더보드 화면 */
  private leaderboardScreen: LeaderboardScreen;

  /** 리더보드 표시 중 여부 */
  private _showLeaderboard: boolean;
  /** 리더보드 데이터 */
  private leaderboardEntries: LeaderboardEntry[];

  /** M4: 파티클 시스템 */
  private particleSystem: ParticleSystem;
  /** M4: 애니메이션 매니저 */
  private animationManager: AnimationManager;

  /**
   * 게임 생성
   * @param canvas - 렌더링할 캔버스 요소
   */
  constructor(canvas: HTMLCanvasElement) {
    this.grid = new Grid(GRID_COLS, GRID_ROWS, CELL_SIZE);
    this.obstacles = [];
    this._state = GameState.MENU;
    this.lastUpdateTime = 0;
    this.speed = BASE_SPEED;

    this.scoreSystem = new ScoreSystem();
    this.levelSystem = new LevelSystem();
    this.powerUpSystem = new PowerUpSystem();

    // 렌더러 초기화 (2D 컨텍스트 취득 가능한 경우)
    try {
      this.renderer = new Renderer(canvas, this.grid);
    } catch {
      this.renderer = null;
    }

    // UI 컴포넌트 초기화
    this.hud = new HUD(CANVAS_WIDTH, CANVAS_HEIGHT);
    this.menu = new Menu(CANVAS_WIDTH, CANVAS_HEIGHT);
    this.gameOverScreen = new GameOverScreen(CANVAS_WIDTH, CANVAS_HEIGHT);
    this.pauseMenu = new PauseMenu(CANVAS_WIDTH, CANVAS_HEIGHT);
    this.leaderboardScreen = new LeaderboardScreen(CANVAS_WIDTH, CANVAS_HEIGHT);

    this._showLeaderboard = false;
    this.leaderboardEntries = loadLeaderboard();

    // M4: 파티클 시스템 및 애니메이션 매니저 초기화
    this.particleSystem = new ParticleSystem();
    this.animationManager = new AnimationManager();

    this.initEntities();
  }

  /** 현재 게임 상태 */
  get state(): GameState {
    return this._state;
  }

  /** 현재 점수 (ScoreSystem에서 조회) */
  get score(): number {
    return this.scoreSystem.getScore();
  }

  /** 현재 레벨 */
  get currentLevel(): number {
    return this.levelSystem.getCurrentLevel();
  }

  /** 활성 파워업 정보 */
  get activePowerUp(): { type: PowerUpType; remainingTime: number } | null {
    return this.powerUpSystem.getActivePowerUp();
  }

  /** 스폰된 파워업 정보 */
  get spawnedPowerUp(): { position: Position; type: PowerUpType } | null {
    return this.powerUpSystem.getSpawnedItem();
  }

  /** 그리드 참조 */
  get gameGrid(): Grid {
    return this.grid;
  }

  /** 뱀 참조 */
  get gameSnake(): Snake {
    return this.snake;
  }

  /** 먹이 참조 */
  get gameFood(): Food {
    return this.food;
  }

  /** 장애물 배열 참조 */
  get gameObstacles(): Position[] {
    return [...this.obstacles];
  }

  /** 리더보드 표시 중 여부 */
  get showLeaderboard(): boolean {
    return this._showLeaderboard;
  }

  /**
   * 게임 엔티티 초기화
   */
  private initEntities(): void {
    // 뱀을 그리드 중앙에 배치
    const startX = Math.floor(GRID_COLS / 2);
    const startY = Math.floor(GRID_ROWS / 2);
    this.snake = new Snake({ x: startX, y: startY }, INITIAL_SNAKE_LENGTH);

    // 먹이 생성
    this.food = new Food(this.grid);
    this.food.spawn(this.snake.getSegments());
  }

  /**
   * 게임 시작
   */
  start(): void {
    this._state = GameState.PLAYING;
    this.lastUpdateTime = 0;
    this.speed = BASE_SPEED;
    this.obstacles = [];
    this._showLeaderboard = false;

    // 시스템 초기화
    this.scoreSystem.reset();
    this.levelSystem.reset();
    this.powerUpSystem.reset();

    // M4: 이펙트 초기화
    this.particleSystem.clear();
    this.animationManager.clear();

    this.initEntities();
  }

  /**
   * 게임 일시정지
   */
  pause(): void {
    if (this._state === GameState.PLAYING) {
      this._state = GameState.PAUSED;
    }
  }

  /**
   * 게임 재개
   */
  resume(): void {
    if (this._state === GameState.PAUSED) {
      this._state = GameState.PLAYING;
      this.lastUpdateTime = 0;
    }
  }

  /**
   * 게임 재시작
   */
  restart(): void {
    this.start();
  }

  /**
   * 메인 메뉴로 이동
   */
  goToMenu(): void {
    this._state = GameState.MENU;
    this._showLeaderboard = false;
    this.leaderboardEntries = loadLeaderboard();
  }

  /**
   * 방향 입력 처리
   * @param direction - 입력된 방향
   */
  handleInput(direction: Direction): void {
    if (this._state !== GameState.PLAYING) {
      return;
    }
    this.snake.setDirection(direction);
  }

  /**
   * 마우스 클릭 이벤트 처리
   * 현재 게임 상태에 따라 적절한 UI 클릭 처리
   * @param x - 클릭 X 좌표
   * @param y - 클릭 Y 좌표
   */
  handleClick(x: number, y: number): void {
    // 리더보드 표시 중
    if (this._showLeaderboard) {
      const result = this.leaderboardScreen.handleClick(x, y);
      if (result === 'back') {
        this._showLeaderboard = false;
      }
      return;
    }

    switch (this._state) {
      case GameState.MENU: {
        const menuResult = this.menu.handleClick(x, y);
        if (menuResult === 'start') {
          this.start();
        } else if (menuResult === 'leaderboard') {
          this.leaderboardEntries = loadLeaderboard();
          this._showLeaderboard = true;
        }
        break;
      }
      case GameState.PAUSED: {
        const pauseResult = this.pauseMenu.handleClick(x, y);
        if (pauseResult === 'resume') {
          this.resume();
        } else if (pauseResult === 'menu') {
          this.goToMenu();
        }
        break;
      }
      case GameState.GAME_OVER: {
        const overResult = this.gameOverScreen.handleClick(x, y);
        if (overResult === 'restart') {
          this.start();
        } else if (overResult === 'menu') {
          this.goToMenu();
        }
        break;
      }
    }
  }

  /**
   * 닉네임 입력 후 리더보드에 등록
   * @param nickname - 플레이어 닉네임
   */
  submitHighScore(nickname: string): void {
    const entry: LeaderboardEntry = {
      name: nickname,
      score: this.scoreSystem.getScore(),
      level: this.levelSystem.getCurrentLevel(),
      date: new Date().toISOString().split('T')[0],
    };
    this.leaderboardEntries = addLeaderboardEntry(entry);
  }

  /**
   * 현재 점수가 리더보드에 등록 가능한지 확인
   * @returns 최고 점수에 해당하면 true
   */
  isHighScore(): boolean {
    return this.scoreSystem.isHighScore(this.leaderboardEntries);
  }

  /**
   * 게임 상태 업데이트 (한 틱)
   */
  update(): void {
    if (this._state !== GameState.PLAYING) {
      return;
    }

    try {
      // 뱀 이동
      this.snake.move();
      const head = this.snake.head;

      // 벽 충돌 검사
      if (checkWallCollision(head, this.grid)) {
        this.onGameOver();
        return;
      }

      // 자기 자신 충돌 검사
      if (checkSelfCollision(head, this.snake.getSegments())) {
        this.onGameOver();
        return;
      }

      // 장애물 충돌 검사 (무적 상태가 아닐 때만)
      if (
        !this.powerUpSystem.isInvincible() &&
        checkObstacleCollision(head, this.obstacles)
      ) {
        this.onGameOver();
        return;
      }

      // 파워업 충돌 검사
      const spawnedItem = this.powerUpSystem.getSpawnedItem();
      if (spawnedItem && checkPowerUpCollision(head, spawnedItem.position)) {
        // M4: 파워업 수집 파티클 이펙트
        const puPixel = this.grid.toPixel(spawnedItem.position);
        const puCenterX = puPixel.x + CELL_SIZE / 2;
        const puCenterY = puPixel.y + CELL_SIZE / 2;
        const puConfig = POWERUP_CONFIGS.get(spawnedItem.type);
        const puColor = puConfig ? puConfig.color : '#FFFFFF';
        this.particleSystem.emitPowerUpCollect(puCenterX, puCenterY, puColor);

        const collectedType = this.powerUpSystem.collect();

        // 점수 배율 업데이트
        if (collectedType === PowerUpType.DOUBLE_SCORE) {
          this.scoreSystem.setMultiplier(2.0);
        } else {
          this.scoreSystem.setMultiplier(this.powerUpSystem.getScoreMultiplier());
        }
      }

      // 먹이 충돌 검사
      if (checkFoodCollision(head, this.food.getPosition())) {
        // M4: 먹이 수집 파티클 이펙트
        const foodPixel = this.grid.toPixel(this.food.getPosition());
        const foodCenterX = foodPixel.x + CELL_SIZE / 2;
        const foodCenterY = foodPixel.y + CELL_SIZE / 2;
        this.particleSystem.emitFoodCollect(foodCenterX, foodCenterY);

        // ScoreSystem을 통한 점수 추가
        this.scoreSystem.addScore(10, this.levelSystem.getCurrentLevel());
        this.snake.grow();
        this.food.spawn(this.snake.getSegments());

        // 파워업 스폰 시도
        const excludePositions = [
          ...this.snake.getSegments(),
          this.food.getPosition(),
          ...this.obstacles,
        ];
        this.powerUpSystem.onFoodEaten(this.grid, excludePositions);

        // 레벨업 체크
        if (this.levelSystem.checkLevelUp(this.scoreSystem.getScore())) {
          this.levelSystem.levelUp();

          // 속도 조절: moveInterval = BASE_SPEED / speedMultiplier
          // 최소 속도 제한: 30ms (약 33fps)
          this.speed = Math.max(
            BASE_SPEED / this.levelSystem.getSpeedMultiplier(),
            30,
          );

          // 장애물 재배치
          this.obstacles = this.levelSystem.getObstacles(
            this.grid,
            this.snake.getSegments(),
            this.food.getPosition(),
          );

          // M4: 레벨업 파티클 이펙트 (화면 중앙)
          this.particleSystem.emitLevelUp(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);

          // M4: 레벨업 플래시 애니메이션
          if (this.renderer) {
            this.animationManager.add(
              'levelUpFlash',
              400,
              (progress) => {
                // 밝아졌다가 어두워지는 플래시
                const flash = progress < 0.5
                  ? progress * 2
                  : (1 - progress) * 2;
                this.renderer!.setGameOverFlash(flash * 0.3);
              },
              {
                easingFn: Easing.easeOut,
                onComplete: () => {
                  this.renderer!.setGameOverFlash(0);
                },
              },
            );
          }
        }
      }
    } catch (error) {
      // 에러 발생해도 게임 루프는 계속 진행
      console.error('게임 업데이트 중 오류:', error);
    }
  }

  /**
   * M4: 게임 오버 처리
   * 상태 변경 + 파티클/플래시 이펙트
   */
  private onGameOver(): void {
    this._state = GameState.GAME_OVER;

    // 게임오버 파티클 (뱀 머리 위치에서)
    const headPixel = this.grid.toPixel(this.snake.head);
    const headCenterX = headPixel.x + CELL_SIZE / 2;
    const headCenterY = headPixel.y + CELL_SIZE / 2;
    this.particleSystem.emitGameOver(headCenterX, headCenterY);

    // 게임오버 플래시 애니메이션
    if (this.renderer) {
      this.animationManager.add(
        'gameOverFlash',
        600,
        (progress) => {
          // 강한 플래시에서 서서히 사라짐
          this.renderer!.setGameOverFlash((1 - progress) * 0.8);
        },
        {
          easingFn: Easing.easeOut,
          onComplete: () => {
            this.renderer!.setGameOverFlash(0);
          },
        },
      );
    }
  }

  /**
   * 전체 화면 렌더링
   * 게임 상태에 따라 적절한 UI를 표시
   */
  renderFrame(): void {
    if (!this.renderer) {
      return;
    }

    const ctx = this.renderer.getContext();

    // 리더보드 표시 중이면 리더보드만 렌더링
    if (this._showLeaderboard) {
      this.leaderboardScreen.render(ctx, this.leaderboardEntries);
      return;
    }

    // M4: 렌더러에 무적 상태 전달
    this.renderer.setInvincible(this.powerUpSystem.isInvincible());

    // 게임 플레이 요소 렌더링
    this.renderer.render({
      state: this._state,
      segments: this.snake.getSegments(),
      foodPosition: this.food.getPosition(),
      obstacles: this.obstacles,
      score: this.scoreSystem.getScore(),
      powerUp: this.powerUpSystem.getSpawnedItem(),
    });

    // M4: 파티클 렌더링 (게임 요소 위에)
    this.particleSystem.render(ctx);

    // 상태별 UI 오버레이
    switch (this._state) {
      case GameState.MENU:
        this.menu.render(ctx);
        break;
      case GameState.PLAYING:
        this.hud.render(ctx, {
          score: this.scoreSystem.getScore(),
          level: this.levelSystem.getCurrentLevel(),
          activePowerUp: this.powerUpSystem.getActivePowerUp(),
        });
        break;
      case GameState.PAUSED:
        this.pauseMenu.render(ctx);
        break;
      case GameState.GAME_OVER:
        this.gameOverScreen.render(ctx, {
          score: this.scoreSystem.getScore(),
          level: this.levelSystem.getCurrentLevel(),
          isHighScore: this.isHighScore(),
        });
        break;
    }
  }

  /**
   * 게임 루프 (requestAnimationFrame 콜백)
   * 고정 타임스텝으로 update 호출 + 렌더링
   * @param timestamp - 현재 프레임 타임스탬프
   */
  gameLoop(timestamp: number): void {
    // M4: 프레임 타임 전달 (애니메이션용)
    if (this.renderer) {
      this.renderer.setFrameTime(timestamp);
    }

    // M4: 애니메이션 매니저 업데이트 (상태 무관하게 항상)
    // 게임오버 플래시 등은 비플레이 상태에서도 동작해야 함
    const animDelta = this.lastUpdateTime > 0
      ? timestamp - this.lastUpdateTime
      : 16; // 첫 프레임 기본값
    this.animationManager.update(Math.min(animDelta, 100));

    if (this._state !== GameState.PLAYING) {
      // M4: 파티클도 비플레이 상태에서 업데이트 (페이드아웃)
      this.particleSystem.update(Math.min(animDelta, 100) / 1000);

      // 게임 중이 아니어도 렌더링은 수행
      this.renderFrame();
      return;
    }

    if (this.lastUpdateTime === 0) {
      this.lastUpdateTime = timestamp;
    }

    const elapsed = timestamp - this.lastUpdateTime;

    if (elapsed >= this.speed) {
      // 파워업 시간 업데이트
      this.powerUpSystem.update(elapsed);

      // 파워업 만료 시 배율 초기화
      if (!this.powerUpSystem.getActivePowerUp()) {
        this.scoreSystem.resetMultiplier();
      }

      this.update();
      this.lastUpdateTime = timestamp;
    }

    // M4: 파티클 업데이트 (초 단위 변환)
    this.particleSystem.update(elapsed / 1000);

    // 매 프레임 렌더링
    this.renderFrame();
  }
}
