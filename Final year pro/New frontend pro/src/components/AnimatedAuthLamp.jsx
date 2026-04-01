// src/components/AnimatedAuthLamp.jsx
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

export default function AnimatedAuthLamp({ className = "" }) {
  const bulbRef = useRef(null);
  const leftWireRef = useRef(null);
  const rightWireRef = useRef(null);
  const glowRef = useRef(null);
  const tlRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    // prepare wires for "draw" animation
    const prepare = (el) => {
      if (!el) return;
      const len = el.getTotalLength ? el.getTotalLength() : 120;
      el.style.strokeDasharray = len;
      el.style.strokeDashoffset = len;
    };

    prepare(leftWireRef.current);
    prepare(rightWireRef.current);

    // initial lamp off state
    gsap.set(bulbRef.current, { attr: { fill: "#222" } });
    gsap.set(glowRef.current, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" });

    // cleanup on unmount
    return () => {
      if (tlRef.current) {
        tlRef.current.kill();
      }
    };
  }, []);

  // Generic wire click handler
  const handleClick = (side) => {
    // stop previous timeline if running
    if (tlRef.current) {
      tlRef.current.kill();
    }

    // select which wire
    const wire = side === "left" ? leftWireRef.current : rightWireRef.current;
    const targetPathLen = wire.getTotalLength ? wire.getTotalLength() : 120;

    // timeline: draw wire -> flash glow -> steady glow -> navigate
    const tl = gsap.timeline({
      onComplete: () => {
        // small delay then navigate
        setTimeout(() => {
          navigate(side === "left" ? "/signup" : "/login");
        }, 160);
      },
    });

    // draw the wire (stroke dashoffset -> 0)
    tl.to(wire, {
      strokeDashoffset: 0,
      duration: 0.6,
      ease: "power2.out",
    });

    // quick bulb flash (bright then settle)
    tl.to(
      bulbRef.current,
      {
        attr: { fill: "#ffd166" }, // bright warm
        duration: 0.12,
      },
      "-=0.15"
    );

    // glow pop
    tl.to(
      glowRef.current,
      {
        opacity: 1,
        scale: 1,
        duration: 0.35,
        ease: "back.out(1.2)",
      },
      "-=0.08"
    );

    // small pulsate loop to keep lamp ON
    tl.to(
      glowRef.current,
      {
        scale: 1.06,
        duration: 0.7,
        yoyo: true,
        repeat: 3,
        ease: "sine.inOut",
      },
      "+=0"
    );

    // final: steady warm bulb color and steady glow
    tl.to(
      bulbRef.current,
      {
        attr: { fill: "#ffb703" },
        duration: 0.2,
        ease: "power1.out",
      },
      "-=0.6"
    );

    // after animation, keep a subtle breathing glow indefinitely
    tl.call(() => {
      // remove previous idle tween, then create a subtle infinite pulse
      gsap.killTweensOf(glowRef.current);
      gsap.to(glowRef.current, {
        scale: 1.03,
        opacity: 0.95,
        duration: 1.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    });

    tlRef.current = tl;
  };

  // small reset function (optional) — used by consumer if they want to turn off lamp
  const turnOff = () => {
    if (tlRef.current) tlRef.current.kill();
    gsap.set(leftWireRef.current, { strokeDashoffset: leftWireRef.current.getTotalLength() });
    gsap.set(rightWireRef.current, { strokeDashoffset: rightWireRef.current.getTotalLength() });
    gsap.to(bulbRef.current, { attr: { fill: "#222" }, duration: 0.25 });
    gsap.to(glowRef.current, { opacity: 0, scale: 0.6, duration: 0.3, ease: "power1.out" });
  };

  return (
    <div className={`inline-block ${className}`}>
      {/* SVG Lamp + Wires */}
      <svg
        width="220"
        height="120"
        viewBox="0 0 220 120"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: "visible", display: "block" }}
      >
        {/* Left wire (clickable area) */}
        <g style={{ cursor: "pointer" }} onClick={() => handleClick("left")}>
          <path
            ref={leftWireRef}
            d="M10 20 C45 10, 70 10, 100 30"
            stroke="#6b7280"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          {/* small clickable circle to make it easier to click */}
          <circle cx="10" cy="20" r="8" fill="#e5e7eb" stroke="#c7c9cc" />
          <text x="10" y="18" fontSize="8" textAnchor="middle" fill="#334155">
            Sign
          </text>
        </g>

        {/* Right wire (clickable area) */}
        <g style={{ cursor: "pointer" }} onClick={() => handleClick("right")}>
          <path
            ref={rightWireRef}
            d="M210 20 C175 10, 150 10, 120 30"
            stroke="#6b7280"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="510" cy="60" r="18" fill="#e5e7eb" stroke="#c7c9cc" />
          <text x="210" y="18" fontSize="8" textAnchor="middle" fill="#334155">
            Login
          </text>
        </g>

        {/* Lamp hanging */}
        {/* cord */}
        <path d="M100 30 L100 46" stroke="#374151" strokeWidth="2" strokeLinecap="round" />

        {/* lamp body */}
        <g transform="translate(80,46)">
          {/* bulb glow (blur simulated by semi-transparent circle) */}
          <g ref={glowRef}>
            <circle cx="30" cy="20" r="28" fill="#ffd166" opacity="0.0" />
          </g>

          {/* lamp bowl */}
          <ellipse cx="50" cy="50" rx="48" ry="28" fill="#111827" opacity="0.06" />

          {/* bulb */}
          <circle ref={bulbRef} cx="60" cy="34" r="24" fill="#222" stroke="#111827" strokeWidth="1" />

          {/* lamp cap */}
          <rect x="32" y="-3" width="26" height="22" rx="2" fill="#374151" />
        </g>
      </svg>

      {/* small helper UI below the svg */}
      <div style={{ marginTop: 6, textAlign: "center" }}>
        <small style={{ color: "#4b5563" }}>Click a wire → lamp lights & navigates</small>
        <div style={{ height: 6 }} />
        <button
          onClick={turnOff}
          style={{
            fontSize: 12,
            padding: "6px 10px",
            borderRadius: 8,
            border: "1px solid #e5e7eb",
            background: "white",
            cursor: "pointer",
          }}
        >
          Turn Off
        </button>
      </div>
    </div>
  );
}
