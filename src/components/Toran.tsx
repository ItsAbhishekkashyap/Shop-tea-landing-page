const swags = Array.from({ length: 12 }, (_, i) => i);

export default function Toran() {
  return (
    <svg aria-hidden viewBox="0 0 1200 90" preserveAspectRatio="xMidYMin slice" className="pointer-events-none absolute inset-x-0 top-16 h-14 w-full">
      {swags.map((i) => (
        <g key={i} transform={`translate(${i * 100} 0)`}>
          {Array.from({ length: 11 }, (_, k) => {
            const u = k / 10;
            return <circle key={k} cx={u * 100} cy={6 + Math.sin(u * Math.PI) * 30} r="7" fill={k % 2 ? "#f59a1b" : "#f7c23c"} />;
          })}
          <path d="M0 8 C-10 30 -8 48 0 64 C8 48 10 30 0 8Z" fill="#4f7a3a" />
          <circle cx="0" cy="68" r="7" fill="#f59a1b" />
        </g>
      ))}
    </svg>
  );
}
