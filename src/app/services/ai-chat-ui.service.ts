import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AiChatUiService implements OnDestroy {
  readonly panelWidth = 380;
  readonly dockBreakpoint = 768;

  readonly isOpen$ = new BehaviorSubject(false);

  ngOnDestroy(): void {
    this.setOpen(false);
  }

  setOpen(open: boolean): void {
    this.isOpen$.next(open);
    this.syncBody(open);
  }

  onViewportChange(isOpen: boolean): void {
    if (isOpen) {
      this.syncBody(true);
    }
  }

  /** Always call when closing — clears scroll lock and layout classes */
  clearBodyState(): void {
    if (typeof document === 'undefined') return;
    document.body.classList.remove('ai-chat-docked', 'ai-chat-sheet-open');
    document.documentElement.classList.remove('ai-chat-sheet-open');
    document.documentElement.style.removeProperty('--ai-panel-width');
    document.body.style.removeProperty('overflow');
    document.body.style.removeProperty('touch-action');
  }

  private isDockedViewport(): boolean {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(`(min-width: ${this.dockBreakpoint}px)`).matches;
  }

  private syncBody(open: boolean): void {
    if (typeof document === 'undefined') return;

    if (!open) {
      this.clearBodyState();
      return;
    }

    const docked = this.isDockedViewport();
    document.body.classList.remove('ai-chat-docked', 'ai-chat-sheet-open');
    document.documentElement.classList.remove('ai-chat-sheet-open');

    if (docked) {
      document.body.classList.add('ai-chat-docked');
      document.documentElement.style.setProperty('--ai-panel-width', `${this.panelWidth}px`);
    } else {
      document.body.classList.add('ai-chat-sheet-open');
      document.documentElement.classList.add('ai-chat-sheet-open');
    }
  }
}
