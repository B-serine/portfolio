// The site's signature mark: wings veined like a small neural network.
export default function Butterfly({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const wing = (
    <g className="wing">
      <path d="M58 47C50 20 26 4 11 10C0 16 8 42 24 50C36 56 50 54 58 52Z" fill="#F2A6D5" fillOpacity=".75" />
      <path d="M58 54C40 52 20 60 22 76C24 92 44 92 52 80C57 72 58 62 58 58Z" fill="#B99AFF" fillOpacity=".8" />
      <path d="M58 50L36 34L16 16M36 34L24 46M36 34L40 16M58 56L40 70L30 80M40 70L50 80" stroke="#fff" strokeWidth=".9" strokeOpacity=".8" fill="none" />
      {[[36, 34], [16, 16], [24, 46], [40, 16], [40, 70], [30, 80], [50, 80]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" fill="#fff" />
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 120 100" className={className} style={style} aria-hidden="true">
      {wing}
      <g transform="translate(120 0) scale(-1 1)">{wing}</g>
      <path d="M60 38V76M60 40C56 28 50 24 46 22M60 40C64 28 70 24 74 22" stroke="#6C43B8" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}
