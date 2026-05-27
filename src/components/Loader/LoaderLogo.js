import React from "react";
import "./LoaderLogo.css";

class LogoLoader extends React.Component {
  render() {
    return (
      <svg
        className="raw_logo"
        width="320"
        height="320"
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer hexagon / shield */}
        <polygon
          className="hex-outer"
          points="160,20 275,80 275,200 160,260 45,200 45,80"
          stroke="#00D4AA"
          strokeWidth="3"
          fill="none"
        />
        {/* Inner hexagon */}
        <polygon
          className="hex-inner"
          points="160,50 245,95 245,185 160,230 75,185 75,95"
          stroke="#00D4AA"
          strokeWidth="2"
          fill="none"
          opacity="0.6"
        />
        {/* Horizontal circuit line */}
        <line
          className="circuit-h"
          x1="70"
          y1="140"
          x2="250"
          y2="140"
          stroke="#00D4AA"
          strokeWidth="1.5"
          opacity="0.4"
        />
        {/* Vertical circuit line */}
        <line
          className="circuit-v"
          x1="160"
          y1="30"
          x2="160"
          y2="250"
          stroke="#00D4AA"
          strokeWidth="1.5"
          opacity="0.4"
        />
        {/* Circuit dots */}
        <circle className="dot" cx="70" cy="140" r="3" fill="#00D4AA" />
        <circle className="dot" cx="250" cy="140" r="3" fill="#00D4AA" />
        <circle className="dot" cx="160" cy="30" r="3" fill="#00D4AA" />
        <circle className="dot" cx="160" cy="250" r="3" fill="#00D4AA" />
        {/* Center dots on hexagon vertices */}
        <circle className="dot" cx="160" cy="20" r="2.5" fill="#00D4AA" />
        <circle className="dot" cx="275" cy="80" r="2.5" fill="#00D4AA" />
        <circle className="dot" cx="275" cy="200" r="2.5" fill="#00D4AA" />
        <circle className="dot" cx="160" cy="260" r="2.5" fill="#00D4AA" />
        <circle className="dot" cx="45" cy="200" r="2.5" fill="#00D4AA" />
        <circle className="dot" cx="45" cy="80" r="2.5" fill="#00D4AA" />
        {/* Letter E */}
        <path
          className="letter-e"
          d="M125 120 L125 175 L155 175 M125 120 L155 120 M125 147 L147 147"
          stroke="#00D4AA"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Letter I */}
        <path
          className="letter-i"
          d="M185 120 L185 175 M185 110 L185 113"
          stroke="#00D4AA"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Letter D */}
        <path
          className="letter-d"
          d="M210 120 L210 175 M210 120 L230 120 Q248 120 248 147 Q248 175 230 175 L210 175"
          stroke="#00D4AA"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Small tagline */}
        <text
          className="tagline"
          x="160"
          y="285"
          textAnchor="middle"
          fill="#64748B"
          fontSize="11"
          fontFamily="monospace"
          letterSpacing="3"
        >
          BACKEND . SECURITY
        </text>
      </svg>
    );
  }
}

export default LogoLoader;
