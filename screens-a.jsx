// screens-a.jsx — Lobby, Waiting Room, Constraints, Processing

// ─── 1. LOBBY ───────────────────────────────
const LobbyScreen = ({ go, T, sessionCode, setSessionCode }) => {
  const [code, setCode] = React.useState('');
  const randomCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  };
  const onCreate = () => {
    setSessionCode(randomCode());
    go('waiting');
  };
  const onJoin = () => {
    if (code.length >= 4) {
      setSessionCode(code);
      go('waiting');
    }
  };
  return (
    <div className="page page-enter">
      <div className="topbar">
        <Logo size={20} />
        <div style={{
          fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
          color: 'var(--text-3)', fontWeight: 600,
        }}>v1.0</div>
      </div>

      <div className="scroll">
        <div style={{ padding: '40px 22px 24px' }}>
          <div className="kicker" style={{ marginBottom: 14, color: 'var(--accent)' }}>Group Media Selector</div>
          <h1 className="h1" style={{ fontSize: 34, marginBottom: 14 }}>
            What should<br/>we watch tonight?
          </h1>
          <p className="body" style={{ marginBottom: 6 }}>
            Decide together in 90 seconds. {T.label || 'AI'} narrows the pile, the group votes the winner.
          </p>
        </div>

        <div className="section">
          <button className="btn primary" onClick={onCreate}>
            <svg width="18" height="18" viewBox="0 0 16 16"><path d="M8 3v10M3 8h10" stroke="#1a0d08" strokeWidth="2" strokeLinecap="round" /></svg>
            Create new session
          </button>
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '0 22px', margin: '4px 0 14px',
          color: 'var(--text-3)', fontSize: 11, letterSpacing: '0.16em',
          textTransform: 'uppercase', fontWeight: 600,
        }}>
          <div style={{ flex: 1, height: 1, background: 'var(--line-soft)' }} />
          or join one
          <div style={{ flex: 1, height: 1, background: 'var(--line-soft)' }} />
        </div>

        <div className="section">
          <div className="card" style={{ padding: 14 }}>
            <div className="kicker" style={{ marginBottom: 10 }}>Session code</div>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase().slice(0, 6))}
              placeholder="A4X9K2"
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--text)',
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: '0.18em',
                fontFamily: "'JetBrains Mono', monospace",
                textTransform: 'uppercase',
              }}
            />
          </div>
          <div style={{ height: 10 }} />
          <button
            className={'btn ghost ' + (code.length < 4 ? 'dim' : '')}
            onClick={onJoin}
          >
            Join session →
          </button>
        </div>

        <div className="section" style={{ marginTop: 28 }}>
          <div className="kicker" style={{ marginBottom: 10 }}>Recent</div>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14 }}>
            <div style={{ display: 'flex' }}>
              <Avatar m={MEMBERS[1]} size="sm" />
              <div style={{ marginLeft: -8 }}><Avatar m={MEMBERS[2]} size="sm" /></div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Tuesday Movie Night</div>
              <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Picked: Slow Sunday · 3 days ago</div>
            </div>
            <div style={{ color: 'var(--text-3)' }}>›</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── 2. WAITING ROOM ────────────────────────
const WaitingRoom = ({ go, members, contentType, setContentType, sessionCode }) => {
  const ready = members.filter(m => m.ready).length;
  return (
    <div className="page page-enter">
      <Topbar onBack={() => go('lobby')} title={`SESSION ${sessionCode}`} right={
        <div className="pill live"><span className="ping" />{ready}/{members.length}</div>
      } />
      <div className="scroll">
        <div className="section">
          <div className="kicker" style={{ marginBottom: 12 }}>Group · 4 members</div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
            {members.map(m => (
              <div key={m.id} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Avatar m={m} size="lg" dim={!m.ready} />
                <div style={{ fontSize: 11, marginTop: 6, color: m.ready ? 'var(--good)' : 'var(--text-3)', fontWeight: 600, textAlign: 'center' }}>
                  {m.ready ? 'READY' : 'Joining…'}
                </div>
              </div>
            ))}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar size="lg" />
              <div style={{ fontSize: 11, marginTop: 6, color: 'var(--text-3)', fontWeight: 600, textAlign: 'center' }}>INVITE</div>
            </div>
          </div>
        </div>

        <div className="section">
          <div className="card" style={{ padding: 18, textAlign: 'center' }}>
            <div className="kicker" style={{ marginBottom: 14 }}>Share link / QR</div>
            <div style={{
              width: 140, height: 140,
              margin: '0 auto 14px',
              borderRadius: 12,
              background: '#fff',
              padding: 10,
              display: 'grid', placeItems: 'center',
            }}>
              {/* simple stylized QR */}
              <svg width="120" height="120" viewBox="0 0 21 21" shapeRendering="crispEdges">
                {[...Array(21)].map((_, y) =>
                  [...Array(21)].map((_, x) => {
                    // corner anchors
                    const corner = (cx, cy) => x>=cx&&x<cx+7&&y>=cy&&y<cy+7 && !(x>cx&&x<cx+6&&y>cy&&y<cy+6 && (x===cx+1||x===cx+5||y===cy+1||y===cy+5));
                    const isAnchor = corner(0,0) || corner(14,0) || corner(0,14);
                    const seed = (x*37 + y*53 + 7) % 11;
                    const isData = !isAnchor && seed < 4 && !(x<8&&y<8) && !(x>12&&y<8) && !(x<8&&y>12);
                    if (!isAnchor && !isData) return null;
                    return <rect key={x+','+y} x={x} y={y} width="1" height="1" fill="#0a0b10" />;
                  })
                )}
              </svg>
            </div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: 'var(--text-2)' }}>
              pickr.app/join/{sessionCode}
            </div>
          </div>
        </div>

        <div className="section">
          <div className="kicker" style={{ marginBottom: 10 }}>Content type</div>
          <div className="chip-row">
            {['Movies', 'TV Shows', 'Music', 'Documentaries'].map(t => (
              <Chip key={t} on={contentType === t} onClick={() => setContentType(t)}>{t}</Chip>
            ))}
          </div>
        </div>
      </div>
      <div className="action-bar">
        <button className="btn primary" onClick={() => go('constraints')}>
          Set my preferences →
        </button>
      </div>
    </div>
  );
};

// ─── 3-4. CONSTRAINTS (2 steps) ─────────────
const ConstraintsScreen = ({ go, prefs, setPrefs, contentType, genreOptions, dealbreakerOptions, serviceOptions, ratingOptions }) => {
  const [step, setStep] = React.useState(1);

  const toggle = (key, val) => {
    const arr = prefs[key];
    setPrefs({ ...prefs, [key]: arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val] });
  };

  return (
    <div className="page page-enter">
      <Topbar
        onBack={() => step === 1 ? go('waiting') : setStep(1)}
        title="MY PREFERENCES"
        right={<div className="pill">STEP {step}/2</div>}
      />
      <div className="step-bar">
        <div className={'step-seg ' + (step >= 1 ? 'on' : '')} />
        <div className={'step-seg ' + (step >= 2 ? 'on' : '')} />
      </div>
      <div className="scroll" key={step}>
        {step === 1
          ? <ConstraintsStep1 prefs={prefs} setPrefs={setPrefs} toggle={toggle} contentType={contentType} genreOptions={genreOptions} dealbreakerOptions={dealbreakerOptions} />
          : <ConstraintsStep2 prefs={prefs} setPrefs={setPrefs} toggle={toggle} contentType={contentType} serviceOptions={serviceOptions} ratingOptions={ratingOptions} />}
      </div>
      <div className="action-bar">
        <button className="btn primary" onClick={() => step === 1 ? setStep(2) : go('processing')}>
          {step === 1 ? 'Next: practical →' : 'Submit preferences →'}
        </button>
      </div>
    </div>
  );
};

const ConstraintsStep1 = ({ prefs, setPrefs, toggle, contentType, genreOptions = GENRES, dealbreakerOptions = DEALBREAKERS }) => {
  const isMusic = contentType === 'Music';
  const verb = isMusic ? 'listen to' : 'watch';
  return (
  <div className="fade-in">
    <div className="section">
      <div className="kicker" style={{ marginBottom: 8 }}>Mood & {isMusic ? 'Genre' : 'Genre'}</div>
      <div className="h2" style={{ marginBottom: 14 }}>What are you in the mood for?</div>
      <div className="chip-row">
        {genreOptions.map(g => <Chip key={g} on={prefs.genres.includes(g)} onClick={() => toggle('genres', g)}>{g}</Chip>)}
      </div>
    </div>
    <div className="section">
      <div className="kicker" style={{ marginBottom: 8 }}>Deal-breakers</div>
      <div className="h3" style={{ marginBottom: 4, color: 'var(--text-2)' }}>I will <span style={{ color: 'var(--accent)' }}>not</span> {verb} anything with…</div>
      <div className="body" style={{ marginBottom: 14 }}>Tap to exclude.</div>
      <div className="chip-row">
        {dealbreakerOptions.map(g => <Chip key={g} on={prefs.dealbreakers.includes(g)} bad onClick={() => toggle('dealbreakers', g)}>{g}</Chip>)}
      </div>
    </div>
    <div className="section">
      <div className="kicker" style={{ marginBottom: 14 }}>{isMusic ? 'Energy level' : 'Mood intensity'}</div>
      <Slider
        value={prefs.intensity}
        onChange={(v) => setPrefs({ ...prefs, intensity: v })}
        leftLabel={isMusic ? 'Mellow · chill' : 'Light · fun'}
        rightLabel={isMusic ? 'High energy' : 'Heavy · serious'}
        format={(v) => `${isMusic ? 'Energy' : 'Mood'}: ${v} / 10`}
      />
    </div>
  </div>
  );
};

const ConstraintsStep2 = ({ prefs, setPrefs, toggle, contentType, serviceOptions = SERVICES, ratingOptions = RATINGS }) => {
  const isTV = contentType === 'TV Shows';
  const isMusic = contentType === 'Music';
  const fmtTime = (v) => {
    const m = 30 + v * 18; // 30 .. 210
    if (m >= 180) return '3+ hrs';
    const h = Math.floor(m / 60), min = m % 60;
    return `Up to: ${h ? h + 'h ' : ''}${min}m`;
  };
  const timeLabel = isTV ? 'Episode length' : isMusic ? 'Session length' : 'Available time';
  const servicesLabel = isMusic ? 'Music services I have' : 'Streaming services I have';
  const ratingLabel = isMusic ? 'Lyrics' : 'Max content rating';
  return (
    <div className="fade-in">
      <div className="section">
        <div className="kicker" style={{ marginBottom: 14 }}>{timeLabel}</div>
        <Slider
          value={prefs.time}
          onChange={(v) => setPrefs({ ...prefs, time: v })}
          leftLabel={isMusic ? '20 min' : '30 min'}
          rightLabel={isMusic ? '90+ min' : '3+ hrs'}
          format={fmtTime}
        />
      </div>
      <div className="section">
        <div className="kicker" style={{ marginBottom: 12 }}>{servicesLabel}</div>
        <div className="chip-row">
          {serviceOptions.map(s => <Chip key={s} on={prefs.services.includes(s)} onClick={() => toggle('services', s)}>{s}</Chip>)}
        </div>
      </div>
      <div className="section">
        <div className="kicker" style={{ marginBottom: 12 }}>{ratingLabel}</div>
        <div className="chip-row">
          {ratingOptions.map(r => <Chip key={r} on={prefs.maxRating === r} onClick={() => setPrefs({ ...prefs, maxRating: r })}>{r}</Chip>)}
        </div>
      </div>
      <div className="section">
        <div className="kicker" style={{ marginBottom: 14 }}>Familiarity</div>
        <Slider
          value={prefs.newness}
          onChange={(v) => setPrefs({ ...prefs, newness: v })}
          leftLabel="Comfort rewatch"
          rightLabel="Something new"
          format={(v) => `Newness: ${v} / 10`}
        />
      </div>
      <div style={{ padding: '0 18px 14px', fontSize: 11, color: 'var(--text-3)', textAlign: 'center', letterSpacing: '0.06em' }}>
        Submitted anonymously — group only sees the combined result.
      </div>
    </div>
  );
};

// ─── 5. AI PROCESSING ───────────────────────
const ProcessingScreen = ({ go, members, prefs, contentType, T }) => {
  const isMusic = contentType === 'Music';
  const serviceWord = isMusic ? 'music service' : 'streaming service';
  const [progress, setProgress] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(id); setTimeout(() => go('hybrid'), 600); return 100; }
        return p + 4;
      });
    }, 110);
    return () => clearInterval(id);
  }, []);

  // Convert time slider (0–10) into a human-readable runtime cap
  const timeLabel = (() => {
    if (prefs.time == null) return null;
    // 0=30m, 5=90m, 10=180m
    const minutes = Math.round(30 + (prefs.time / 10) * 150);
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h === 0) return `≤ ${m}m`;
    if (m === 0) return `≤ ${h}hr`;
    return `≤ ${h}h ${m}m`;
  })();

  const intensityLabel =
    prefs.intensity <= 3 ? 'Light · fun' :
    prefs.intensity >= 7 ? 'Heavy · serious' : 'Balanced mood';

  const newnessLabel =
    prefs.newness >= 7 ? 'Something new' :
    prefs.newness <= 3 ? 'Comfort rewatch' : null;

  const summaryChips = [
    ...(prefs.genres || []),
    ...(prefs.services || []),
    ...((prefs.dealbreakers || []).map(d => 'No ' + d)),
  ];
  const neutralChips = [
    timeLabel,
    prefs.maxRating,
    intensityLabel,
    newnessLabel,
  ].filter(Boolean);

  return (
    <div className="page page-enter">
      <Topbar title="Generating matches" right={<button className="back" onClick={() => go('hybrid')} style={{ width: 'auto', padding: '0 12px', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em' }}>SKIP →</button>} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 22px' }}>
        <div style={{ position: 'relative', width: 140, height: 140, marginTop: 16 }}>
          <div className="ring" />
          <div style={{
            position: 'absolute', inset: 0,
            display: 'grid', placeItems: 'center',
            fontSize: 28, fontWeight: 700,
            color: 'var(--accent)',
          }}>{progress}%</div>
        </div>
        <div style={{ marginTop: 28, textAlign: 'center' }}>
          <div className="kicker" style={{ color: 'var(--accent)', marginBottom: 8 }}>{T.label || 'AI'} is thinking</div>
          <div className="h2" style={{ marginBottom: 6 }}>Finding common ground</div>
          <div className="body" style={{ maxWidth: 280, margin: '0 auto' }}>
            Cross-referencing 4 preference sets across {prefs.services.length || 1} {serviceWord}{prefs.services.length !== 1 ? 's' : ''}.
          </div>
        </div>

        <div style={{ width: '100%', marginTop: 32 }}>
          <div className="kicker" style={{ marginBottom: 10, paddingLeft: 4 }}>Member readiness</div>
          {members.map(m => (
            <div className="member-row" key={m.id}>
              <Avatar m={m} size="sm" />
              <div style={{ fontSize: 14, fontWeight: 600 }}>{m.name}</div>
              <div className="ready yes">✓ Submitted</div>
            </div>
          ))}
        </div>

        <div style={{ width: '100%', marginTop: 22 }}>
          <div className="kicker" style={{ marginBottom: 10, paddingLeft: 4 }}>Combined constraints</div>
          <div className="chip-row" style={{ paddingLeft: 4 }}>
            {summaryChips.map((c, i) => <span className="tag accent" key={'a' + i}>{c}</span>)}
            {neutralChips.map((c, i) => <span className="tag" key={'n' + i}>{c}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { LobbyScreen, WaitingRoom, ConstraintsScreen, ProcessingScreen });
