export function LeafDecoration({
  size = 24,
  opacity = 0.15,
  className = "",
  style = {},
}: {
  size?: number;
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
      style={{
        width: size,
        height: size,
        opacity,
        ...style,
      }}
      aria-hidden="true"
    >
      {/* Outer circle */}
      <circle cx="20" cy="20" r="19" stroke="#229966" strokeWidth="2.5" fill="none" />
      
      {/* Leaf shape - elegant botanical design */}
      <path 
        d="M 20 8 C 20 8, 12 14, 12 20 C 12 26, 15 30, 20 32 C 25 30, 28 26, 28 20 C 28 14, 20 8, 20 8 Z" 
        fill="#229966"
      />
      
      {/* Leaf vein detail */}
      <path 
        d="M 20 10 Q 20 20, 20 32" 
        stroke="white" 
        strokeWidth="1.5" 
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LeafPattern({ density = "medium" }: { density?: "low" | "medium" | "high" }) {
  const positions =
    density === "low"
      ? [
          { top: "5%", left: "10%", delay: 0 },
          { top: "80%", right: "15%", delay: 0.5 },
        ]
      : density === "high"
        ? [
            { top: "5%", left: "8%", delay: 0 },
            { top: "15%", right: "12%", delay: 0.2 },
            { top: "50%", left: "5%", delay: 0.4 },
            { top: "70%", right: "8%", delay: 0.6 },
            { top: "85%", left: "15%", delay: 0.8 },
            { top: "30%", right: "20%", delay: 1 },
          ]
        : [
            { top: "10%", left: "8%", delay: 0 },
            { top: "70%", right: "10%", delay: 0.3 },
            { top: "50%", left: "12%", delay: 0.6 },
          ];

  return (
    <>
      {positions.map((pos, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{
            top: pos.top,
            left: pos.left,
            right: pos.right,
            animation: `float 6s ease-in-out ${pos.delay}s infinite`,
          }}
        >
          <LeafDecoration size={32} opacity={0.20} />
        </div>
      ))}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
      `}</style>
    </>
  );
}
