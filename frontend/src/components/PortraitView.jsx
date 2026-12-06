import { useEffect, useRef } from "react";
import { DEFAULT_PORTRAIT_SETTINGS, PORTRAITS } from "../data/portraits";
import { mountAsciiPortrait } from "../lib/animatedAscii";

export default function PortraitView({ portrait }) {
  const canvasRef = useRef(null);
  const toastRef = useRef(null);

  const index = PORTRAITS.findIndex((p) => p.id === portrait.id);
  const prevPortrait = index > 0 ? PORTRAITS[index - 1] : null;
  const nextPortrait = index < PORTRAITS.length - 1 ? PORTRAITS[index + 1] : null;

  useEffect(() => {
    document.title = `For Sreeparna — ${portrait.title}`;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const destroy = mountAsciiPortrait(canvas, {
      src: portrait.src,
      settings: portrait.settings || DEFAULT_PORTRAIT_SETTINGS,
      toastEl: toastRef.current,
    });

    return () => {
      destroy();
    };
  }, [portrait]);

  return (
    <div className="portrait-page">
      <canvas
        id="portrait"
        ref={canvasRef}
        aria-label={`An animated ASCII portrait for ${portrait.title}`}
      />

      <a className="back-link" href="#/">
        ← Back
      </a>

      <div className="portrait-nav" aria-label="Switch portrait">
        {prevPortrait && (
          <a className="nav-pill" href={`#/image/${prevPortrait.id}`}>
            ← {prevPortrait.title}
          </a>
        )}
        {nextPortrait && (
          <a className="nav-pill" href={`#/image/${nextPortrait.id}`}>
            {nextPortrait.title} →
          </a>
        )}
      </div>

      <div id="toast" ref={toastRef} hidden />
    </div>
  );
}
