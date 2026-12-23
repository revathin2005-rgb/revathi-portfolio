// Original illustrations (not screenshots). Replace with `image` in data/profile.js any time.
const P = 'rgba(255,255,255,'

const scenes = {
  waste: (
    <g>
      <path d="M40 170 Q110 90 190 130 T360 70" fill="none" stroke="#5eead4" strokeWidth="3" strokeDasharray="7 8" />
      {[[70, 150, 40], [175, 122, 70], [300, 92, 55]].map(([x, y, f]) => (
        <g key={x} transform={`translate(${x - 24} ${y - 44})`}>
          <rect x="-3" width="54" height="9" rx="4" fill="#e6e8ff" />
          <rect y="13" width="48" height="58" rx="9" fill={`${P}.12)`} stroke={`${P}.5)`} />
          <rect x="6" y={65 - f * 0.65} width="36" height={f * 0.65} rx="4" fill="#34d399" />
        </g>
      ))}
    </g>
  ),
  shop: (
    <g>
      {[40, 150, 260].map((x, i) => (
        <g key={x} transform={`translate(${x} 45)`}>
          <rect width="100" height="140" rx="14" fill={`${P}.09)`} stroke={`${P}.25)`} />
          <rect x="10" y="10" width="80" height="70" rx="10" fill={['#8b5cf6', '#3b82f6', '#ec4899'][i]} />
          <circle cx="50" cy="45" r="19" fill={`${P}.7)`} />
          <rect x="10" y="92" width="66" height="8" rx="4" fill={`${P}.6)`} />
          <rect x="10" y="114" width="80" height="16" rx="8" fill={`${P}.22)`} />
        </g>
      ))}
    </g>
  ),
  money: (
    <g>
      <rect x="40" y="35" width="320" height="160" rx="18" fill={`${P}.07)`} stroke={`${P}.22)`} />
      {[[50, 70], [85, 45], [65, 95], [105, 60], [120, 80]].map(([a, b], i) => (
        <g key={i} transform={`translate(${70 + i * 56} 0)`}>
          <rect y={175 - a} width="14" height={a} rx="5" fill="#34d399" />
          <rect x="19" y={175 - b} width="14" height={b} rx="5" fill="#a78bfa" />
        </g>
      ))}
    </g>
  ),
  tasks: (
    <g fontFamily="ui-monospace, monospace" fontSize="13">
      <rect x="45" y="30" width="310" height="170" rx="16" fill="#05061299" stroke={`${P}.22)`} />
      {['#ff6b6b', '#fbbf24', '#34d399'].map((c, i) => <circle key={c} cx={68 + i * 18} cy="50" r="5" fill={c} />)}
      <g transform="translate(68 90)">
        <text fill="#34d399" fontWeight="700">GET</text><text x="40" fill="#dfe3ff">/api/tasks</text>
      </g>
      {[210, 170, 235, 140].map((w, i) => (
        <rect key={w} x={i === 0 || i === 3 ? 68 : 90} y={108 + i * 20} width={w} height="8" rx="4" fill={i % 2 ? '#60a5fa' : '#a78bfa'} opacity=".55" />
      ))}
    </g>
  ),
}

export default function ProjectArt({ type, title }) {
  return (
    <svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMid meet" role="img" aria-label={`Illustration for ${title}`}>
      {scenes[type] ?? <circle cx="200" cy="115" r="60" fill="#8b5cf6" />}
    </svg>
  )
}
