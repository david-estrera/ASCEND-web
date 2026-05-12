"use client";

import { ReactNode, useId, useState } from "react";

type FlipCardProps = {
  title: string;
  kicker?: string;
  frontContent: ReactNode;
  backContent: ReactNode;
};

export default function FlipCard({ title, kicker, frontContent, backContent }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardId = useId();

  return (
    <button
      type="button"
      className={`flipCard ${isFlipped ? "isFlipped" : ""}`}
      onClick={() => setIsFlipped((prev) => !prev)}
      onBlur={() => setIsFlipped(false)}
      aria-expanded={isFlipped}
      aria-controls={`${cardId}-back`}
      aria-label={`${title}: toggle card`}
    >
      <span className="flipCardInner">
        <span className="flipCardFace flipCardFront">
          {kicker ? <span className="kicker">{kicker}</span> : null}
          <span className="cardTitle">{title}</span>
          <span className="cardCopy">{frontContent}</span>
        </span>
        <span id={`${cardId}-back`} className="flipCardFace flipCardBack">
          {kicker ? <span className="kicker">{kicker}</span> : null}
          <span className="cardTitle">{title}</span>
          <span className="cardCopy">{backContent}</span>
        </span>
      </span>
    </button>
  );
}
