import React from "react";

function lines(count, draw) {
  return Array.from({ length: count }, (_, i) => draw(i / (count - 1), i));
}

export function Plot() {
  return (
    <svg
      className="plot"
      viewBox="0 0 840 520"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      aria-hidden="true"
    >
      {lines(34, (t, i) => (
        <path
          key={i}
          d={`M0 ${302 + 132 * t}
            C145 ${340 + 180 * t} 185 ${22 + 415 * t} 369 ${182 + 150 * t}
            S655 ${-40 + 310 * t} 850 ${110 - 90 * t}`}
        />
      ))}
    </svg>
  );
}
