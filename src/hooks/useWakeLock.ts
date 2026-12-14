import { useEffect } from 'react';

/** Minimal structural types so we compile on TS configs whose lib.dom
 *  does not yet include the Screen Wake Lock API. */
interface WakeLockSentinelLike {
  release(): Promise<void>;
  addEventListener(type: 'release', listener: () => void): void;
}

interface WakeLockLike {
  request(type: 'screen'): Promise<WakeLockSentinelLike>;
}

function getWakeLock(): WakeLockLike | null {
  const nav = navigator as Navigator & { wakeLock?: WakeLockLike };
  return typeof nav.wakeLock?.request === 'function' ? nav.wakeLock : null;
}

/**
 * Keeps the screen awake while the app is open using the Screen Wake Lock
 * API. Re-acquires the lock when the page becomes visible again (the lock
 * is released automatically when the page is hidden) and silently no-ops
 * on browsers without support.
 */
export function useWakeLock(enabled: boolean = true): void {
  useEffect(() => {
    if (!enabled) return;
    const wakeLock = getWakeLock();
    if (!wakeLock) return;

    let sentinel: WakeLockSentinelLike | null = null;
    let disposed = false;

    const acquire = async () => {
      try {
        const lock = await wakeLock.request('screen');
        if (disposed) {
          void lock.release();
          return;
        }
        sentinel = lock;
        lock.addEventListener('release', () => {
          sentinel = null;
        });
      } catch {
        // Denied (e.g. battery saver) or unsupported: keep praying without it.
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && sentinel === null) {
        void acquire();
      }
    };

    void acquire();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      disposed = true;
      document.removeEventListener('visibilitychange', handleVisibility);
      void sentinel?.release();
    };
  }, [enabled]);
}