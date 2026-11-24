import { useId } from "react";

interface LogoProps {
  width?: number;
  className?: string;
}

export default function Logo({ width = 36, className }: LogoProps) {
  const id = useId().replace(/:/g, "");
  const height = (width * 613) / 1003;
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 1003 613"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id={`${id}a`} x1="21.4%" y1="96.9%" x2="54%" y2="23.9%">
          <stop stopColor="#699AD7" offset="0%" />
          <stop stopColor="#7EB1DD" offset="24.3%" />
          <stop stopColor="#7EBAE4" offset="100%" />
        </linearGradient>
        <linearGradient
          id={`${id}b`}
          x1="81.5%"
          y1="96.9%"
          x2="48.5%"
          y2="23.9%"
        >
          <stop stopColor="#699AD7" offset="0%" />
          <stop stopColor="#7EB1DD" offset="24.3%" />
          <stop stopColor="#7EBAE4" offset="100%" />
        </linearGradient>
        <linearGradient
          id={`${id}c`}
          x1="75.3%"
          y1="0.7%"
          x2="43.2%"
          y2="73.9%"
        >
          <stop stopColor="#415E9A" offset="0%" />
          <stop stopColor="#4A6BAF" offset="23.2%" />
          <stop stopColor="#5277C3" offset="100%" />
        </linearGradient>
        <linearGradient
          id={`${id}d`}
          x1="24.7%"
          y1="0.7%"
          x2="56.8%"
          y2="73.9%"
        >
          <stop stopColor="#415E9A" offset="0%" />
          <stop stopColor="#4A6BAF" offset="23.2%" />
          <stop stopColor="#5277C3" offset="100%" />
        </linearGradient>
      </defs>
      <polygon
        fill={`url(#${id}a)`}
        points="501.9 612 854 2.5 692.2 1 598.2 164.7 503.6 1.9 423.2 1.9 382 73 516.9 304.8 421.1 471.3"
      />
      <polygon
        fill={`url(#${id}b)`}
        points="408.2 447 156 0 312.1 0 489 306.3"
      />
      <polygon
        fill={`url(#${id}c)`}
        points="883.1 2 531 611.5 692.8 613 786.8 449.3 881.4 612.1 961.8 612.1 1003 541 868.1 309.2 963.9 142.7"
      />
      <polygon
        fill={`url(#${id}d)`}
        points="119.9 2 472 611.5 310.2 613 216.2 449.3 121.6 612.1 41.2 612.1 0 541 134.9 309.2 39.1 142.7"
      />
    </svg>
  );
}
