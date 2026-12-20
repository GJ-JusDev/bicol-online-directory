export function DemoWatermark() {
  const svg = encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="260" height="220" viewBox="0 0 260 220">
      <text
        x="50%"
        y="50%"
        fill="#0f2942"
        fill-opacity="0.13"
        font-family="system-ui, -apple-system, sans-serif"
        font-size="13"
        font-weight="600"
        text-anchor="middle"
        dominant-baseline="middle"
        transform="rotate(-35 130 110)"
      >
        This site is for demo purposes only
      </text>
    </svg>
  `);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none select-none overflow-hidden"
      style={{
        backgroundImage: `url("data:image/svg+xml,${svg}")`,
        backgroundRepeat: "repeat",
      }}
    />
  );
}
