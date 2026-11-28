import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Smartphone } from 'lucide-react';

export function GameViewport({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const [portrait, setPortrait] = useState(false);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const element = frame.current!;
    const phone = window.matchMedia(
      '(pointer: coarse) and (max-width: 767px), (pointer: coarse) and (max-height: 767px)',
    );
    const isPortraitPhone = () => phone.matches && element.clientHeight > element.clientWidth;
    const resize = () => {
      const portraitPhone = isPortraitPhone();
      setPortrait(portraitPhone);
      // Fit the existing six-slot table and its controls into the available landscape area.
      setScale(phone.matches && !portraitPhone
        ? Math.min(1, element.clientWidth / 1120, element.clientHeight / 680)
        : 1);
    };
    const blockPortraitShortcuts = (event: KeyboardEvent) => {
      if (isPortraitPhone()) event.stopImmediatePropagation();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    phone.addEventListener('change', resize);
    window.addEventListener('keydown', blockPortraitShortcuts, true);
    return () => {
      observer.disconnect();
      phone.removeEventListener('change', resize);
      window.removeEventListener('keydown', blockPortraitShortcuts, true);
    };
  }, []);

  return (
    <div ref={frame} className="viewport-frame">
      <div
        className="game-viewport"
        hidden={portrait}
        style={scale < 1 ? {
          width: `${100 / scale}%`,
          height: `${100 / scale}%`,
          transform: `scale(${scale})`,
        } : undefined}
      >
        {children}
      </div>
      {portrait && (
        <div className="rotate-prompt" role="status">
          <Smartphone size={40} aria-hidden="true" />
          <strong>请将手机横过来游玩</strong>
          <span>若画面没有旋转，请开启系统自动旋转。</span>
        </div>
      )}
    </div>
  );
}
