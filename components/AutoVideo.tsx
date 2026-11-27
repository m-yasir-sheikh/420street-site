"use client";

import { useEffect, useRef, type ComponentProps, type RefObject } from "react";

/**
 * Makes an autoplaying video behave like the static site: always muted on load (React
 * doesn't reliably render the `muted` attribute), and paused for visitors who prefer
 * reduced motion.
 */
export function useAutoplayVideo(ref: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    video.muted = true;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      video.removeAttribute("autoplay");
      return;
    }

    video.play()?.catch(() => {});
  }, [ref]);
}

export default function AutoVideo(props: ComponentProps<"video">) {
  const ref = useRef<HTMLVideoElement>(null);
  useAutoplayVideo(ref);
  return <video ref={ref} {...props} />;
}
