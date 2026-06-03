export function DiagonalBackground() {
  const strips = [
    { opacity: 0.0, delay: 0 },
    { opacity: 0.04, delay: 0.4 },
    { opacity: 0.10, delay: 0.8 },
    { opacity: 0.18, delay: 1.2 },
    { opacity: 0.28, delay: 0.6 },
    { opacity: 0.14, delay: 1.6 },
    { opacity: 0.07, delay: 0.2 },
    { opacity: 0.22, delay: 1.0 },
    { opacity: 0.30, delay: 1.4 },
    { opacity: 0.16, delay: 0.9 },
    { opacity: 0.08, delay: 1.8 },
    { opacity: 0.04, delay: 0.5 },
    { opacity: 0.0, delay: 0 },
  ];

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* base surface colour */}
      <div style={{ position: "absolute", inset: 0, background: "#fafaf9" }} />

      {/* diagonal strips */}
      {strips.map((s, i) => (
        <div
          key={i}
          className="diagonal-strip"
          style={
            {
              left: `${(i - 1) * 8.5}%`,
              "--strip-opacity": s.opacity,
              animationDelay: `${s.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}

      {/* subtle radial glow in the centre to add depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(20,184,166,0.07) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
