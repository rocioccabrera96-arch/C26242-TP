import { useEffect, useRef, useState } from "react";
import "./Cat.css";

const PupaMiniSvg = () => (
  <svg
    className="pupa-cat-svg"
    viewBox="0 0 140 140"
    width="76"
    height="76"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="furHead" cx="45%" cy="35%" r="60%">
        <stop offset="0%" stopColor="#c9a87c" />
        <stop offset="65%" stopColor="#9c784c" />
        <stop offset="100%" stopColor="#65492b" />
      </radialGradient>
      <radialGradient id="furBody" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#b89468" />
        <stop offset="70%" stopColor="#86643d" />
        <stop offset="100%" stopColor="#543b21" />
      </radialGradient>
      <radialGradient id="eyeIris" cx="40%" cy="35%" r="60%">
        <stop offset="0%" stopColor="#c5d46d" />
        <stop offset="65%" stopColor="#8fa33a" />
        <stop offset="100%" stopColor="#55661d" />
      </radialGradient>
      <linearGradient id="tailGrad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#65492b" />
        <stop offset="50%" stopColor="#9c784c" />
        <stop offset="100%" stopColor="#422d18" />
      </linearGradient>
    </defs>

    <g className="pupa-tail">
      <path
        d="M 98 98 Q 128 80 122 52 Q 118 38 106 48"
        fill="none"
        stroke="url(#tailGrad)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M 114 78 L 122 73 M 119 63 L 126 60"
        stroke="#362312"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </g>

    <g className="pupa-body-group">
      <ellipse
        cx="70"
        cy="96"
        rx="30"
        ry="26"
        fill="url(#furBody)"
        stroke="#3e2816"
        strokeWidth="2.2"
      />
      <ellipse cx="70" cy="100" rx="16" ry="17" fill="#f5eadc" />
      <path
        d="M 43 92 Q 50 90 54 94 M 97 92 Q 90 90 86 94"
        fill="none"
        stroke="#3b2614"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>

    <g className="pupa-head-group">
      <g className="pupa-ear-left">
        <polygon
          points="36,52 41,18 62,40"
          fill="#7d5d39"
          stroke="#3e2816"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polygon points="41,47 44,26 57,40" fill="#e2b49a" />
      </g>

      <g className="pupa-ear-right">
        <polygon
          points="104,52 99,18 78,40"
          fill="#7d5d39"
          stroke="#3e2816"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polygon points="99,47 96,26 83,40" fill="#e2b49a" />
      </g>

      <path
        d="M 35 60 Q 34 33 70 33 Q 106 33 105 60 Q 108 67 101 71 Q 103 77 94 79 Q 84 87 70 87 Q 56 87 46 79 Q 37 77 39 71 Q 32 67 35 60 Z"
        fill="url(#furHead)"
        stroke="#3e2816"
        strokeWidth="2.2"
      />

      <path
        d="M 55 46 L 60 38 L 65 44 L 70 37 L 75 44 L 80 38 L 85 46"
        fill="none"
        stroke="#362312"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M 37 58 L 48 60 M 38 66 L 47 66 M 103 58 L 92 60 M 102 66 L 93 66"
        stroke="#362312"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      <ellipse cx="70" cy="72" rx="15" ry="11" fill="#f7ede0" />

      <g className="pupa-eyes-open">
        <ellipse
          cx="55"
          cy="59"
          rx="7.5"
          ry="7"
          fill="url(#eyeIris)"
          stroke="#362312"
          strokeWidth="1.5"
        />
        <g className="pupa-eye-pupils">
          <ellipse cx="55" cy="59" rx="2.6" ry="5.5" fill="#1c140d" />
          <circle cx="52.5" cy="56.5" r="2" fill="#ffffff" />
        </g>

        <ellipse
          cx="85"
          cy="59"
          rx="7.5"
          ry="7"
          fill="url(#eyeIris)"
          stroke="#362312"
          strokeWidth="1.5"
        />
        <g className="pupa-eye-pupils">
          <ellipse cx="85" cy="59" rx="2.6" ry="5.5" fill="#1c140d" />
          <circle cx="82.5" cy="56.5" r="2" fill="#ffffff" />
        </g>
      </g>

      <g className="pupa-eyes-closed">
        <path
          d="M 48 60 Q 55 66 62 60"
          fill="none"
          stroke="#362312"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M 78 60 Q 85 66 92 60"
          fill="none"
          stroke="#362312"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>

      <path
        d="M 66 67 Q 70 66 74 67 L 70 72 Z"
        fill="#cf8378"
        stroke="#5c362e"
        strokeWidth="1.2"
      />

      <path
        d="M 63 75 Q 67 78 70 74 Q 73 78 77 75"
        fill="none"
        stroke="#3e2816"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <path
        d="M 24 68 L 50 70 M 23 74 L 50 73 M 26 80 L 51 76"
        stroke="#f5eadc"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M 116 68 L 90 70 M 117 74 L 90 73 M 114 80 L 89 76"
        stroke="#f5eadc"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </g>

    <g className="pupa-paw-left">
      <ellipse
        cx="54"
        cy="118"
        rx="9.5"
        ry="7"
        fill="#f5eadc"
        stroke="#5c4028"
        strokeWidth="2"
      />
      <path
        d="M 51 122 L 51 118 M 55 123 L 55 118 M 58 122 L 58 118"
        stroke="#7a583b"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </g>

    <g className="pupa-paw-right">
      <ellipse
        cx="86"
        cy="118"
        rx="9.5"
        ry="7"
        fill="#f5eadc"
        stroke="#5c4028"
        strokeWidth="2"
      />
      <path
        d="M 82 122 L 82 118 M 86 123 L 86 118 M 89 122 L 89 118"
        stroke="#7a583b"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </g>

    <g className="pupa-thinking-hand">
      <path
        d="M 48 108 Q 46 95 66 91"
        fill="none"
        stroke="#3e2816"
        strokeWidth="11.5"
        strokeLinecap="round"
      />
      <path
        d="M 48 108 Q 46 95 66 91"
        fill="none"
        stroke="#9c784c"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <ellipse
        cx="69"
        cy="91"
        rx="9.5"
        ry="6.5"
        transform="rotate(-12 69 91)"
        fill="#f5eadc"
        stroke="#3e2816"
        strokeWidth="2"
      />
      <path
        d="M 66 93 L 67 89 M 70 93 L 71 89 M 74 92 L 75 88"
        stroke="#7a583b"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </g>

    <g className="pupa-sleep-tail">
      <path
        d="M 96 105 Q 92 124 64 123 Q 40 122 39 109"
        fill="none"
        stroke="#3e2816"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 96 105 Q 92 124 64 123 Q 40 122 39 109"
        fill="none"
        stroke="url(#tailGrad)"
        strokeWidth="8.5"
        strokeLinecap="round"
      />
    </g>
  </svg>
);

export const Cat = () => {
  const landingX = window.innerWidth * 0.16;
  const landingY = window.innerHeight * 0.86;

  const [phase, setPhase] = useState("meteor");
  const [showCrater, setShowCrater] = useState(false);
  const [catPos, setCatPos] = useState({
    x: landingX,
    y: landingY,
  });
  const [isMoving, setIsMoving] = useState(false);
  const [isSleeping, setIsSleeping] = useState(false);
  const [interaction, setInteraction] = useState("none");
  const [facingLeft, setFacingLeft] = useState(true);

  const targetRef = useRef({
    x: landingX,
    y: landingY,
  });
  const currentRef = useRef({
    x: landingX,
    y: landingY,
  });
  const lockedDirectionRef = useRef(false);
  const sleepTimerRef = useRef(null);

  useEffect(() => {
    const landTimer = setTimeout(() => {
      setPhase("landing");
      setShowCrater(true);
    }, 4000);

    const activeTimer = setTimeout(() => {
      setPhase("active");
    }, 4750);

    const craterTimer = setTimeout(() => {
      setShowCrater(false);
    }, 9500);

    return () => {
      clearTimeout(landTimer);
      clearTimeout(activeTimer);
      clearTimeout(craterTimer);
    };
  }, []);

  useEffect(() => {
    if (phase !== "active") return;

    const resetSleepTimer = () => {
      setIsSleeping(false);
      if (sleepTimerRef.current) {
        clearTimeout(sleepTimerRef.current);
      }
      sleepTimerRef.current = setTimeout(() => {
        setIsSleeping(true);
      }, 5000);
    };

    resetSleepTimer();

    const handleMouseMove = (e) => {
      resetSleepTimer();

      const targetEl =
        e.target instanceof Element ? e.target : e.target?.parentElement;
      if (!targetEl) return;

      const pawButton = targetEl.closest(".detail-qty-btn, .qty-btn");
      const actionButton = targetEl.closest("button, .nav-cart-link");
      const isDeleteAction =
        Boolean(targetEl.closest('[data-cat="think"], .bg-delete')) ||
        Boolean(actionButton && actionButton.textContent.includes("Eliminar"));
      const productCard = targetEl.closest(".card");

      if (pawButton) {
        const rect = pawButton.getBoundingClientRect();
        const isRightButton = pawButton.textContent.trim() === "+";

        lockedDirectionRef.current = true;
        setInteraction("scratching");
        setFacingLeft(isRightButton);

        targetRef.current = {
          x: isRightButton ? rect.right + 38 : rect.left - 38,
          y: rect.top + rect.height * 0.4,
        };
      } else if (isDeleteAction && actionButton) {
        const rect = actionButton.getBoundingClientRect();

        lockedDirectionRef.current = true;
        setInteraction("thinking");
        setFacingLeft(true);

        targetRef.current = {
          x: rect.right + 44,
          y: rect.top + rect.height * 0.45,
        };
      } else if (actionButton) {
        const rect = actionButton.getBoundingClientRect();

        lockedDirectionRef.current = true;
        setInteraction("excited");
        setFacingLeft(true);

        targetRef.current = {
          x: rect.right + 44,
          y: rect.top + rect.height * 0.45,
        };
      } else if (productCard) {
        const rect = productCard.getBoundingClientRect();

        lockedDirectionRef.current = true;
        setInteraction("perched");
        setFacingLeft(true);

        targetRef.current = {
          x: rect.right - 26,
          y: rect.top - 24,
        };
      } else {
        lockedDirectionRef.current = false;
        setInteraction("none");

        targetRef.current = {
          x: e.clientX + 44,
          y: e.clientY + 36,
        };
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (sleepTimerRef.current) {
        clearTimeout(sleepTimerRef.current);
      }
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "active") return;

    let animationFrameId;

    const followCursor = () => {
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      const distance = Math.hypot(dx, dy);

      if (distance > 6) {
        const ease = 0.16;
        currentRef.current = {
          x: currentRef.current.x + dx * ease,
          y: currentRef.current.y + dy * ease,
        };
        setCatPos({ ...currentRef.current });
        setIsMoving(true);

        if (!lockedDirectionRef.current && Math.abs(dx) > 1.5) {
          setFacingLeft(dx < 0);
        }
      } else {
        setIsMoving(false);
      }

      animationFrameId = requestAnimationFrame(followCursor);
    };

    animationFrameId = requestAnimationFrame(followCursor);
    return () => cancelAnimationFrame(animationFrameId);
  }, [phase]);

  if (phase === "meteor") {
    return (
      <div className="cat-meteor-entry" aria-hidden="true">
        <div className="meteor-aura">
          <div className="meteor-outer-glow" />
          <div className="meteor-flame-tail" />
          <div className="meteor-core-tail" />
          <span className="meteor-spark spark-1" />
          <span className="meteor-spark spark-2" />
          <span className="meteor-spark spark-3" />
          <div className="meteor-fire-shield" />
          <div className="cat-left">
            <PupaMiniSvg />
          </div>
        </div>
      </div>
    );
  }

  let stateClass = "cat-idle";
  if (phase === "landing") {
    stateClass = "cat-landing";
  } else if (isSleeping && !isMoving) {
    stateClass = "cat-sleeping";
  } else if (interaction === "scratching") {
    stateClass = "cat-scratching";
  } else if (interaction === "thinking") {
    stateClass = "cat-thinking";
  } else if (interaction === "excited") {
    stateClass = "cat-excited";
  } else if (interaction === "perched" && !isMoving) {
    stateClass = "cat-perched";
  } else if (isMoving) {
    stateClass = "cat-running";
  }

  return (
    <>
      {showCrater && (
        <div className="meteor-crater-container" aria-hidden="true">
          <span className="crater-smoke smoke-1" />
          <span className="crater-smoke smoke-2" />
          <svg
            className="meteor-crater-svg"
            viewBox="0 0 220 90"
            width="190"
            height="78"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="craterPit" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#2b1b14" stopOpacity="0.92" />
                <stop offset="55%" stopColor="#4e342e" stopOpacity="0.78" />
                <stop offset="85%" stopColor="#8d6e63" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#8d6e63" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="craterEmber" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ff9800" stopOpacity="0.7" />
                <stop offset="65%" stopColor="#e65100" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#e65100" stopOpacity="0" />
              </radialGradient>
            </defs>

            <ellipse cx="110" cy="48" rx="94" ry="32" fill="url(#craterPit)" />

            <path
              d="M 32 45 L 10 38 M 44 62 L 22 72 M 176 44 L 204 37 M 168 62 L 194 74 M 90 73 L 82 86 M 132 73 L 142 85 M 74 24 L 62 14 M 148 24 L 160 14"
              stroke="#4e342e"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.65"
            />

            <ellipse cx="110" cy="48" rx="58" ry="18" fill="#23150f" opacity="0.75" />
            <ellipse
              className="crater-ember-glow"
              cx="110"
              cy="48"
              rx="44"
              ry="13"
              fill="url(#craterEmber)"
            />

            <circle cx="38" cy="34" r="3" fill="#5d4037" opacity="0.75" />
            <circle cx="182" cy="54" r="3.5" fill="#4e342e" opacity="0.7" />
            <circle cx="62" cy="72" r="2.5" fill="#6d4c41" opacity="0.7" />
            <circle cx="156" cy="28" r="2.5" fill="#5d4037" opacity="0.65" />
          </svg>
        </div>
      )}

      <div
        className={`cat-follower ${stateClass} ${facingLeft ? "cat-left" : ""}`}
        style={{
          transform: `translate(${catPos.x}px, ${catPos.y}px)`,
        }}
        aria-hidden="true"
      >
        {phase === "landing" && <span className="landing-ring" />}
        {!isSleeping && interaction === "excited" && (
          <span className="cat-heart">🧡</span>
        )}
        {!isSleeping && interaction === "thinking" && (
          <span className="cat-think">💭❓</span>
        )}
        {isSleeping && !isMoving && <span className="cat-zzz">💤</span>}
        <PupaMiniSvg />
      </div>
    </>
  );
};