import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { InputSystem } from '../../src/systems/InputSystem';
import { Direction } from '../../src/types';

describe('InputSystem', () => {
  let inputSystem: InputSystem;
  let mockCallback: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockCallback = vi.fn();
    inputSystem = new InputSystem(mockCallback);
  });

  afterEach(() => {
    inputSystem.destroy();
  });

  describe('키보드 이벤트 처리', () => {
    it('ArrowUp 키를 누르면 UP 방향 콜백 호출', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      window.dispatchEvent(event);
      expect(mockCallback).toHaveBeenCalledWith(Direction.UP);
    });

    it('ArrowDown 키를 누르면 DOWN 방향 콜백 호출', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      window.dispatchEvent(event);
      expect(mockCallback).toHaveBeenCalledWith(Direction.DOWN);
    });

    it('ArrowLeft 키를 누르면 LEFT 방향 콜백 호출', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowLeft' });
      window.dispatchEvent(event);
      expect(mockCallback).toHaveBeenCalledWith(Direction.LEFT);
    });

    it('ArrowRight 키를 누르면 RIGHT 방향 콜백 호출', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowRight' });
      window.dispatchEvent(event);
      expect(mockCallback).toHaveBeenCalledWith(Direction.RIGHT);
    });
  });

  describe('WASD 키 지원', () => {
    it('w 키를 누르면 UP 방향 콜백 호출', () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'w' }));
      expect(mockCallback).toHaveBeenCalledWith(Direction.UP);
    });

    it('s 키를 누르면 DOWN 방향 콜백 호출', () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 's' }));
      expect(mockCallback).toHaveBeenCalledWith(Direction.DOWN);
    });

    it('a 키를 누르면 LEFT 방향 콜백 호출', () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
      expect(mockCallback).toHaveBeenCalledWith(Direction.LEFT);
    });

    it('d 키를 누르면 RIGHT 방향 콜백 호출', () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
      expect(mockCallback).toHaveBeenCalledWith(Direction.RIGHT);
    });
  });

  describe('대문자 WASD 키 지원', () => {
    it('W 키를 누르면 UP 방향 콜백 호출', () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'W' }));
      expect(mockCallback).toHaveBeenCalledWith(Direction.UP);
    });
  });

  describe('Escape 키', () => {
    it('Escape 키에 대해 onEscape 콜백 호출', () => {
      const escapeCb = vi.fn();
      inputSystem.onEscape = escapeCb;
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      expect(escapeCb).toHaveBeenCalled();
    });
  });

  describe('관련 없는 키', () => {
    it('관련 없는 키는 콜백을 호출하지 않음', () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'x' }));
      expect(mockCallback).not.toHaveBeenCalled();
    });
  });

  describe('destroy', () => {
    it('이벤트 리스너 제거 후 키 입력 무시', () => {
      inputSystem.destroy();
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
      expect(mockCallback).not.toHaveBeenCalled();
    });
  });
});
