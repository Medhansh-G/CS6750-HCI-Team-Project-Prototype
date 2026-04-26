// ui.jsx — small reusable UI bits

const Avatar = ({ m, size = 'md', dim = false }) => {
  const cls = size === 'sm' ? 'avatar sm' : size === 'lg' ? 'avatar lg' : 'avatar';
  if (!m) return <div className={cls + ' empty'}>+</div>;
  return (
    <div className={cls} style={{ background: m.color, opacity: dim ? 0.45 : 1 }}>
      {m.initials}
    </div>
  );
};

const Chip = ({ on, bad, onClick, children }) => (
  <button
    className={'chip ' + (on ? (bad ? 'on bad' : 'on') : '')}
    onClick={onClick}
    type="button"
  >
    {children}
  </button>
);

const Slider = ({ value, onChange, min = 0, max = 10, leftLabel, rightLabel, format }) => {
  const trackRef = React.useRef(null);
  const [drag, setDrag] = React.useState(false);
  const pct = ((value - min) / (max - min)) * 100;

  const updateFromX = (clientX) => {
    const r = trackRef.current.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    const raw = min + p * (max - min);
    onChange(Math.round(raw));
  };
  const onDown = (e) => {
    setDrag(true);
    updateFromX(e.touches ? e.touches[0].clientX : e.clientX);
  };
  React.useEffect(() => {
    if (!drag) return;
    const move = (e) => updateFromX(e.touches ? e.touches[0].clientX : e.clientX);
    const up = () => setDrag(false);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    window.addEventListener('touchmove', move);
    window.addEventListener('touchend', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('touchmove', move);
      window.removeEventListener('touchend', up);
    };
  }, [drag]);

  return (
    <div>
      <div className="slider-labels">
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
      <div
        ref={trackRef}
        className="slider-track"
        onMouseDown={onDown}
        onTouchStart={onDown}
        style={{ touchAction: 'none' }}
      >
        <div className="slider-fill" style={{ width: pct + '%' }}></div>
        <div className="slider-thumb" style={{ left: pct + '%' }}></div>
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-2)' }}>
        {format ? format(value) : value}
      </div>
    </div>
  );
};

const Checkbox = ({ on }) => <div className={'checkbox ' + (on ? 'on' : '')} />;

// Stylized poster — color-keyed placeholder, never tries to be a real movie poster.
const Poster = ({ rec, big = false, mini = false }) => {
  const h = rec.posterHue;
  const bg1 = `oklch(0.32 0.10 ${h})`;
  const bg2 = `oklch(0.55 0.14 ${h})`;
  return (
    <div
      className="poster"
      style={{
        background: `linear-gradient(160deg, ${bg1}, ${bg2})`,
        aspectRatio: big ? '16 / 9' : '2 / 3',
      }}
    >
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'repeating-linear-gradient(135deg, transparent 0 14px, rgba(255,255,255,0.04) 14px 15px)',
      }} />
      {/* Stylized initial mark — not a real poster */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'grid', placeItems: 'center',
        fontFamily: "'Inter', sans-serif",
        fontWeight: 800,
        fontSize: big ? 60 : (mini ? 16 : 28),
        letterSpacing: '-0.04em',
        color: `oklch(0.92 0.05 ${h})`,
        textShadow: '0 2px 12px rgba(0,0,0,0.3)',
      }}>
        {rec.title.split(' ').map(w => w[0]).slice(0, 2).join('')}
      </div>
    </div>
  );
};

const Topbar = ({ onBack, title, right }) => (
  <div className="topbar">
    {onBack ? (
      <button className="back" onClick={onBack}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    ) : <div style={{ width: 38 }} />}
    <div className="title">{title}</div>
    <div>{right || <div style={{ width: 38 }} />}</div>
  </div>
);

const Logo = ({ size = 18 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <div style={{
      width: size, height: size,
      borderRadius: 6,
      background: 'var(--accent)',
      display: 'grid', placeItems: 'center',
      color: '#1a0d08',
      fontWeight: 800,
      fontSize: size * 0.6,
    }}>P</div>
    <div style={{
      fontWeight: 700,
      fontSize: size * 0.85,
      letterSpacing: '-0.01em',
    }}>Pickr</div>
  </div>
);

Object.assign(window, { Avatar, Chip, Slider, Checkbox, Poster, Topbar, Logo });
