import { useEffect, useRef } from "react";
import Lenis from "lenis";

import "./scroll-stack.css";

type ScrollStackItemProps = {
  children: React.ReactNode;
  itemClassName?: string;
};

export function ScrollStackItem({ children, itemClassName = "" }: ScrollStackItemProps) {
  return <div className={`scroll-stack-card ${itemClassName}`.trim()}>{children}</div>;
}

type ScrollStackProps = {
  children: React.ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: string;
  scaleEndPosition?: string;
  baseScale?: number;
  rotationAmount?: number;
  blurAmount?: number;
};

const toPixels = (value: string, height: number) =>
  value.includes("%") ? (Number.parseFloat(value) / 100) * height : Number.parseFloat(value);

/**
 * A window-scroll stack adapted from React Bits. It intentionally falls back to
 * a normal card list for narrow screens and reduced-motion preferences.
 */
export default function ScrollStack({
  children,
  className = "",
  itemDistance = 88,
  itemScale = 0.035,
  itemStackDistance = 28,
  stackPosition = "18%",
  scaleEndPosition = "8%",
  baseScale = 0.86,
  rotationAmount = 0,
  blurAmount = 0.5,
}: ScrollStackProps) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    const cards = Array.from(stack.querySelectorAll<HTMLElement>(".scroll-stack-card"));
    const end = stack.querySelector<HTMLElement>(".scroll-stack-end");
    const shouldReduceMotion = window.matchMedia(
      "(max-width: 639px), (prefers-reduced-motion: reduce)",
    ).matches;

    const resetCards = () => {
      cards.forEach((card) => {
        card.style.marginBottom = "";
        card.style.transform = "";
        card.style.filter = "";
        card.style.transition = "";
        card.style.willChange = "";
      });
    };

    if (shouldReduceMotion || !end) {
      resetCards();
      return;
    }

    cards.forEach((card, index) => {
      if (index < cards.length - 1) card.style.marginBottom = `${itemDistance}px`;
      card.style.willChange = "transform, filter";
      card.style.transformOrigin = "top center";
      card.style.transition = "transform 450ms cubic-bezier(0.22, 1, 0.36, 1), filter 450ms ease";
    });

    const updateCards = () => {
      const viewportHeight = window.innerHeight;
      const scrollTop = window.scrollY;
      const pinPosition = toPixels(stackPosition, viewportHeight);
      const scaleEnd = toPixels(scaleEndPosition, viewportHeight);
      const endTop = end.getBoundingClientRect().top + scrollTop;
      const pinEnd = endTop - viewportHeight / 2;

      let topCardIndex = 0;
      cards.forEach((card, index) => {
        const cardTop = card.getBoundingClientRect().top + scrollTop;
        if (scrollTop >= cardTop - pinPosition - itemStackDistance * index) {
          topCardIndex = index;
        }
      });

      cards.forEach((card, index) => {
        const cardTop = card.getBoundingClientRect().top + scrollTop;
        const pinStart = cardTop - pinPosition - itemStackDistance * index;
        const scaleProgress = Math.min(
          1,
          Math.max(0, (scrollTop - pinStart) / Math.max(1, pinPosition - scaleEnd)),
        );
        const targetScale = baseScale + index * itemScale;
        const scale = 1 - scaleProgress * (1 - targetScale);
        const translateY =
          scrollTop >= pinStart
            ? Math.min(scrollTop, pinEnd) - cardTop + pinPosition + itemStackDistance * index
            : 0;
        const rotation = rotationAmount * index * scaleProgress;
        const blur = index < topCardIndex ? (topCardIndex - index) * blurAmount : 0;

        card.style.transform = `translate3d(0, ${Math.max(0, translateY)}px, 0) scale(${scale}) rotate(${rotation}deg)`;
        card.style.filter = blur ? `blur(${blur}px)` : "";
      });
    };

    const lenis = new Lenis({
      duration: 1.1,
      easing: (time) => Math.min(1, 1.001 - 2 ** (-10 * time)),
      smoothWheel: true,
      syncTouch: true,
    });
    let frameId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };

    lenis.on("scroll", updateCards);
    window.addEventListener("resize", updateCards);
    updateCards();
    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updateCards);
      lenis.destroy();
      resetCards();
    };
  }, [
    baseScale,
    blurAmount,
    itemDistance,
    itemScale,
    itemStackDistance,
    rotationAmount,
    scaleEndPosition,
    stackPosition,
  ]);

  return (
    <div className={`scroll-stack ${className}`.trim()} ref={stackRef}>
      <div className="scroll-stack-inner">
        {children}
        <div className="scroll-stack-end" aria-hidden="true" />
      </div>
    </div>
  );
}
