import { useCallback, useEffect, useState } from 'react';

interface WebkitDocument extends Document {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
  webkitFullscreenEnabled?: boolean;
}

interface WebkitHTMLElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
}

function getFullscreenElement(): Element | null {
  const doc = document as WebkitDocument;
  return doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
}

function checkFullscreenSupported(): boolean {
  const doc = document as WebkitDocument;
  const el = document.documentElement as WebkitHTMLElement;
  const hasApi = Boolean(el.requestFullscreen || el.webkitRequestFullscreen);
  const enabled =
    doc.fullscreenEnabled !== undefined
      ? doc.fullscreenEnabled
      : doc.webkitFullscreenEnabled !== undefined
        ? doc.webkitFullscreenEnabled
        : hasApi;
  return hasApi && Boolean(enabled);
}

export function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() => Boolean(getFullscreenElement()));
  const [isSupported] = useState<boolean>(() => checkFullscreenSupported());
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const onChange = () => {
      const active = Boolean(getFullscreenElement());
      setIsFullscreen(active);
      if (active) setNotice(null);
    };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange);
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      const doc = document as WebkitDocument;
      const el = document.documentElement as WebkitHTMLElement;
      if (!getFullscreenElement()) {
        if (el.requestFullscreen) {
          await el.requestFullscreen({ navigationUI: 'hide' } as FullscreenOptions);
        } else if (el.webkitRequestFullscreen) {
          await el.webkitRequestFullscreen();
        } else {
          setNotice('Fullscreen is not supported by this browser.');
          return;
        }
        // Optional mobile landscape hint when entering fullscreen on phones
        try {
          const orient = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
          if (window.innerWidth < 900 && orient?.lock) {
            await orient.lock('landscape').catch(() => {});
          }
        } catch {
          // Ignore orientation lock failures on desktop or unsupported Android browsers
        }
        setNotice(null);
      } else {
        if (doc.exitFullscreen) {
          await doc.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
        setNotice(null);
      }
    } catch {
      setNotice('Browser or embedded preview blocked fullscreen. Open in a direct tab on Android/PC for fullscreen.');
    }
  }, []);

  return { isFullscreen, isSupported, notice, clearNotice: () => setNotice(null), toggleFullscreen };
}
