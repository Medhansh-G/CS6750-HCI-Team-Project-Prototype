// screens-b.jsx — Hybrid (AI + Polling), Custom Poll, Voting, Results

// ─── 6. HYBRID SCREEN — the core ──────────────
const HybridScreen = ({ go, recs, votes, setVotes, mode, setMode, anonymous, setAnonymous, multi, setMulti, contentType, T }) => {
  const top = recs[0];
  const others = recs.slice(1);
  const isMusic = contentType === 'Music';
  const verbed = isMusic ? 'listening' : 'watching';

  const toggleVote = (id) => {
    if (multi) {
      setVotes(votes.includes(id) ? votes.filter(v => v !== id) : [...votes, id]);
    } else {
      setVotes(votes.includes(id) ? [] : [id]);
    }
  };

  return (
    <div className="page page-enter">
      <Topbar
        onBack={() => go('processing')}
        title="GROUP MATCHES"
        right={<div className="pill"><span className="ping"/>LIVE</div>}
      />
      <div className="scroll">
        {/* Mode toggle */}
        <div className="section">
          <div className="seg">
            <button className={mode === 'ai' ? 'on' : ''} onClick={() => setMode('ai')}>{T.label || 'AI'} picks</button>
            <button className={mode === 'custom' ? 'on' : ''} onClick={() => { setMode('custom'); go('custom-poll'); }}>Create custom poll</button>
          </div>
        </div>

        {/* Voting controls */}
        <div className="section">
          <div style={{ display: 'flex', gap: 8 }}>
            <button className={'tpill ' + (anonymous ? 'on' : '')} onClick={() => setAnonymous(!anonymous)}>
              <span className="dot" /> Anonymous
            </button>
          </div>
        </div>

        {/* Top match — featured */}
        <div className="section">
          <div className="kicker" style={{ marginBottom: 10, color: 'var(--accent)' }}>★ Top match · highest group compatibility</div>
          <div
            className={'rec-card top ' + (votes.includes(top.id) ? 'selected-vote' : '')}
            onClick={() => toggleVote(top.id)}
            style={{ cursor: 'pointer' }}
          >
            <Poster rec={top} big />
            <div style={{ padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="h2" style={{ fontSize: 22, marginBottom: 4 }}>{top.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 12 }}>
                    {top.year} · {top.runtime} · {top.genres.join(', ')}
                  </div>
                </div>
                <div onClick={(e) => { e.stopPropagation(); toggleVote(top.id); }}>
                  <Checkbox on={votes.includes(top.id)} />
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-3)' }}>GROUP MATCH</span>
                    <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--accent)' }}>{top.match}%</span>
                  </div>
                  <div className="match-bar"><div style={{ width: top.match + '%' }} /></div>
                </div>
              </div>
              <div className="chip-row" style={{ marginBottom: 10 }}>
                <span className="tag ok">ON {top.services[0].toUpperCase()}</span>
                <span className="tag">{top.rating}</span>
                <span className="tag">4 OF 4 GENRES</span>
              </div>
              <div style={{
                fontSize: 12, color: 'var(--text-2)',
                background: 'var(--surface-3)',
                padding: '10px 12px',
                borderRadius: 10,
                lineHeight: 1.5,
              }}>
                <span style={{ color: 'var(--accent)', fontWeight: 700, letterSpacing: '0.04em', fontSize: 11, textTransform: 'uppercase' }}>Why · </span>
                {top.why}
              </div>
            </div>
          </div>
        </div>

        {/* Other recs */}
        <div className="section">
          <div className="kicker" style={{ marginBottom: 10 }}>Also good · tap to add to vote</div>
          {others.map(r => (
            <div
              key={r.id}
              className={'rec-card ' + (votes.includes(r.id) ? 'selected-vote' : '')}
              onClick={() => toggleVote(r.id)}
              style={{ padding: 12, marginBottom: 10, cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ width: 64, flexShrink: 0 }}>
                  <Poster rec={r} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>{r.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 8 }}>
                    {r.year} · {r.runtime} · {r.genres[0]}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <div style={{ flex: 1 }} className="match-bar"><div style={{ width: r.match + '%' }} /></div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-2)' }}>{r.match}%</span>
                  </div>
                  <div className="chip-row">
                    <span className="tag" style={{ fontSize: 9 }}>{r.services[0].toUpperCase()}</span>
                    <span className="tag" style={{ fontSize: 9 }}>{r.rating}</span>
                  </div>
                </div>
                <div onClick={(e) => { e.stopPropagation(); toggleVote(r.id); }}>
                  <Checkbox on={votes.includes(r.id)} />
                </div>
              </div>
              {T.showTopMatchExplanation && (
                <div style={{
                  fontSize: 11, color: 'var(--text-2)',
                  background: 'var(--surface-3)',
                  padding: '8px 10px',
                  borderRadius: 8,
                  lineHeight: 1.5,
                  marginTop: 10,
                }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700, letterSpacing: '0.04em', fontSize: 10, textTransform: 'uppercase' }}>Why · </span>
                  {r.why}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="action-bar">
        <button
          className={'btn primary ' + (votes.length === 0 ? 'dim' : '')}
          onClick={() => go('voting')}
        >
          Open vote with {votes.length || 0} option{votes.length === 1 ? '' : 's'} →
        </button>
      </div>
    </div>
  );
};

// ─── 6b. CUSTOM POLL CREATION ──────────────────
const CustomPollScreen = ({ go, customOptions, setCustomOptions, customTitle, setCustomTitle, anonymous, setAnonymous, multi, setMulti }) => {
  const update = (i, v) => setCustomOptions(customOptions.map((o, j) => j === i ? v : o));
  const remove = (i) => setCustomOptions(customOptions.filter((_, j) => j !== i));
  const add = () => setCustomOptions([...customOptions, '']);

  return (
    <div className="page page-enter">
      <Topbar onBack={() => go('hybrid')} title="NEW POLL" right={<div className="pill">CUSTOM</div>} />
      <div className="scroll">
        <div className="section">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <span style={{ color: 'var(--accent)', fontSize: 18, fontWeight: 700 }}>+</span>
            <h2 className="h2">Create a new poll</h2>
          </div>
        </div>

        <div className="section">
          <div className="kicker" style={{ marginBottom: 8 }}>Title</div>
          <input
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder="What should we watch right now?"
            style={{
              width: '100%',
              background: 'var(--surface)',
              border: '1px solid var(--line-soft)',
              borderRadius: 12,
              padding: '14px',
              color: 'var(--text)',
              fontSize: 15,
              outline: 'none',
            }}
          />
        </div>

        <div className="section">
          <div className="kicker" style={{ marginBottom: 8 }}>Options</div>
          {customOptions.map((opt, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <input
                value={opt}
                onChange={(e) => update(i, e.target.value)}
                placeholder={`Option ${i + 1}`}
                style={{
                  flex: 1,
                  background: 'var(--surface)',
                  border: '1px solid var(--line-soft)',
                  borderRadius: 12,
                  padding: '12px 14px',
                  color: 'var(--text)',
                  fontSize: 14,
                  outline: 'none',
                }}
              />
              <button
                onClick={() => remove(i)}
                style={{
                  width: 36, height: 36,
                  borderRadius: 10,
                  display: 'grid', placeItems: 'center',
                  color: 'var(--accent)',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 4h8M5 4V3a1 1 0 011-1h2a1 1 0 011 1v1M4 4l1 8h4l1-8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          ))}
          <button
            onClick={add}
            style={{
              color: 'var(--accent)',
              fontSize: 14,
              fontWeight: 600,
              padding: '8px 4px',
              display: 'flex', alignItems: 'center', gap: 6,
            }}
          >+ Add option</button>
        </div>

        <div className="section">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 4px' }} onClick={() => setAnonymous(!anonymous)}>
            <Checkbox on={anonymous} />
            <div style={{ fontSize: 14 }}>Anonymous results <span style={{ color: 'var(--text-3)', fontSize: 12 }}>ⓘ</span></div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 4px' }} onClick={() => setMulti(!multi)}>
            <Checkbox on={multi} />
            <div style={{ fontSize: 14 }}>Allow multiple selections</div>
          </div>
        </div>
      </div>
      <div className="action-bar" style={{ display: 'flex', gap: 10 }}>
        <button className="btn ghost" style={{ flex: 1 }} onClick={() => go('hybrid')}>Cancel</button>
        <button className="btn primary" style={{ flex: 2 }} onClick={() => go('voting')}>
          Open poll →
        </button>
      </div>
    </div>
  );
};

// ─── 7. VOTING SCREEN ─────────────────────────
const VotingScreen = ({ go, recs, votes, setVotes, anonymous, multi, customTitle, customOptions, mode, T, finalTallies, setFinalTallies }) => {
  const items = mode === 'custom'
    ? customOptions.filter(Boolean).map((t, i) => ({ id: 'c' + i, title: t, custom: true }))
    : (votes.length ? recs.filter(r => votes.includes(r.id)) : recs.slice(0, 3));

  const [myVote, setMyVote] = React.useState([items[0]?.id]);
  // Start everyone at 0 — votes only come in once user submits.
  const [tallies, setTallies] = React.useState(() => {
    const t = {};
    items.forEach(it => t[it.id] = 0);
    return t;
  });
  const [voterCount, setVoterCount] = React.useState(0); // how many of the 4 have voted
  const [submitted, setSubmitted] = React.useState(false);

  // Live tally simulation: user is voter 1, then 3 other members vote.
  // Other members favor user's first choice ~50% of the time.
  React.useEffect(() => {
    if (!submitted) return;
    // Plan 3 votes from the other 3 members. Bias toward user's first pick.
    const myFirst = myVote[0];
    const otherIds = items.map(i => i.id).filter(id => id !== myFirst);
    // 2 of the 3 vote with user; 1 votes for someone else
    const plan = [
      myFirst,
      myFirst,
      otherIds[0] || myFirst,
    ].filter(Boolean);

    const timers = plan.map((id, idx) => setTimeout(() => {
      setTallies(t => ({ ...t, [id]: (t[id] || 0) + 1 }));
      setVoterCount(c => c + 1);
    }, 700 + idx * 700));

    const finalT = setTimeout(() => {
      // Snapshot final tallies for the result screen
      setFinalTallies(t => {
        const final = { ...t };
        // Apply the plan additively in case state hadn't flushed
        const base = { ...tallies };
        // Add user's vote(s)
        myVote.forEach(v => { base[v] = (base[v] || 0) + 1; });
        plan.forEach(p => { base[p] = (base[p] || 0) + 1; });
        return base;
      });
      go('result');
    }, 700 + plan.length * 700 + 600);

    return () => { timers.forEach(t => clearTimeout(t)); clearTimeout(finalT); };
  }, [submitted]);

  // User's own vote(s) added to display tallies on submit
  React.useEffect(() => {
    if (!submitted) return;
    setTallies(t => {
      const next = { ...t };
      myVote.forEach(v => { next[v] = (next[v] || 0) + 1; });
      return next;
    });
    setVoterCount(1);
  }, [submitted]);

  const totalVotes = voterCount;

  const toggle = (id) => {
    if (submitted) return;
    if (multi) setMyVote(myVote.includes(id) ? myVote.filter(v => v !== id) : [...myVote, id]);
    else setMyVote([id]);
  };

  return (
    <div className="page page-enter">
      <Topbar onBack={() => go(mode === 'custom' ? 'custom-poll' : 'hybrid')} title="LIVE VOTE" right={
        <div className="pill live"><span className="ping" />{submitted ? `${totalVotes}/4` : 'OPEN'}</div>
      } />
      <div className="scroll">
        <div className="section">
          <div className="open-poll-badge" style={{ marginBottom: 10 }}>● OPEN POLL</div>
          <h2 className="h2" style={{ marginBottom: 14 }}>
            {mode === 'custom' && customTitle ? customTitle : 'What should we watch right now?'}
          </h2>
          <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
            <span className="tpill on" style={{ pointerEvents: 'none' }}>
              {anonymous ? '🕶 Anonymous' : '👁 Public'}
            </span>
            <span className="tpill on" style={{ pointerEvents: 'none' }}>
              Select one
            </span>
          </div>
        </div>

        <div className="section">
          {items.map((it) => {
            const selected = myVote.includes(it.id);
            const count = tallies[it.id] || 0;
            const pct = totalVotes ? (count / Math.max(totalVotes, items.length)) * 100 : 0;
            return (
              <div
                key={it.id}
                className={'vote-card ' + (selected ? 'selected' : '')}
                style={{ marginBottom: 10, alignItems: 'center' }}
                onClick={() => toggle(it.id)}
              >
                {submitted && (
                  <div className="vote-progress" style={{ width: pct + '%' }} />
                )}
                <Checkbox on={selected} />
                {!it.custom && (
                  <div style={{ width: 40, flexShrink: 0 }}>
                    <Poster rec={it} mini />
                  </div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{it.title}</div>
                  {!it.custom && (
                    <div className="vote-meta" style={{ fontSize: 11, color: selected ? undefined : 'var(--text-3)', marginTop: 2 }}>
                      {it.year} · {it.genres[0]} · {it.match}% match
                    </div>
                  )}
                </div>
                {submitted && (
                  <div style={{ fontSize: 14, fontWeight: 700, color: selected ? '#1a0d08' : 'var(--text-2)' }}>
                    {count} {count === 1 ? 'vote' : 'votes'}
                  </div>
                )}
                {!submitted && (
                  <div style={{
                    width: 22, height: 22,
                    borderRadius: '50%',
                    border: '1.5px solid ' + (selected ? 'var(--accent-deep)' : 'var(--line)'),
                    display: 'grid', placeItems: 'center',
                    color: selected ? 'var(--accent-deep)' : 'var(--text-3)',
                    fontSize: 12, fontWeight: 700,
                  }}>›</div>
                )}
              </div>
            );
          })}
        </div>

        {submitted && (
          <div className="section fade-in">
            <div className="kicker" style={{ marginBottom: 10 }}>Group · live</div>
            {MEMBERS.map((m, i) => (
              <div className="member-row" key={m.id}>
                <Avatar m={m} size="sm" />
                <div style={{ fontSize: 13, fontWeight: 600 }}>{anonymous && m.id !== 'yo' ? 'Anonymous' : m.name}</div>
                <div className="ready" style={{ color: i <= totalVotes - 1 ? 'var(--good)' : 'var(--text-3)' }}>
                  {i <= totalVotes - 1 ? '✓ Voted' : 'Voting…'}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="action-bar">
        <button
          className={'btn primary ' + (myVote.length === 0 || submitted ? 'dim' : '')}
          onClick={() => setSubmitted(true)}
        >
          {submitted ? 'Vote submitted · waiting for group…' : 'Submit vote →'}
        </button>
      </div>
    </div>
  );
};

// ─── 8. RESULT SCREEN ────────────────────────
const ResultScreen = ({ go, recs, T, finalTallies, mode, customOptions, customTitle, votes }) => {
  // Build breakdown from actual finalTallies. Fallback if user jumped here directly.
  let breakdown;
  if (finalTallies && Object.keys(finalTallies).length) {
    const lookup = mode === 'custom'
      ? Object.fromEntries(customOptions.filter(Boolean).map((t, i) => ['c' + i, { title: t, custom: true }]))
      : Object.fromEntries(recs.map(r => [r.id, r]));
    breakdown = Object.entries(finalTallies)
      .map(([id, count]) => ({ id, ...(lookup[id] || { title: 'Option' }), votes: count }))
      .sort((a, b) => b.votes - a.votes);
  } else {
    // Default fallback (e.g. when jumped via Tweaks)
    breakdown = [
      { ...recs[0], votes: 3 },
      { ...recs[1], votes: 1 },
      { ...recs[2], votes: 0 },
    ];
  }

  const winner = breakdown[0];
  const totalVotes = breakdown.reduce((sum, b) => sum + b.votes, 0) || 1;
  const consensusPct = Math.round((winner.votes / totalVotes) * 100);
  const isCustom = !!winner.custom;

  // confetti
  const dots = React.useMemo(() => Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.8,
    color: ['oklch(0.7 0.16 30)', 'oklch(0.78 0.14 60)', 'oklch(0.74 0.12 230)', 'oklch(0.78 0.14 155)'][i % 4],
  })), []);

  return (
    <div className="page page-enter">
      <Topbar title="WINNER" right={<div className="pill" style={{ background: 'var(--good)', color: '#0a1f12' }}>DECIDED</div>} />

      <div style={{ position: 'relative', overflow: 'hidden' }}>
        {dots.map(d => (
          <span key={d.id} className="confetti-dot" style={{
            left: d.left + '%', top: 60,
            background: d.color,
            animationDelay: d.delay + 's',
          }} />
        ))}
      </div>

      <div className="scroll">
        <div className="section" style={{ textAlign: 'center', paddingTop: 8 }}>
          <div className="kicker" style={{ color: 'var(--accent)', marginBottom: 10 }}>
            ★ Tonight's pick · {consensusPct}% group consensus
          </div>
        </div>

        <div className="section">
          <div className="rec-card top" style={{ overflow: 'hidden' }}>
            {!isCustom && <Poster rec={winner} big />}
            <div style={{ padding: '20px 18px' }}>
              <div className="h1" style={{ fontSize: 30, marginBottom: 4 }}>{winner.title}</div>
              {!isCustom && (
                <>
                  <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 14 }}>
                    {winner.year} · {winner.runtime} · {winner.genres.join(', ')} · {winner.rating}
                  </div>
                  <div className="chip-row">
                    <span className="tag ok">▶ ON {winner.services[0].toUpperCase()}</span>
                    <span className="tag accent">{winner.match}% MATCH</span>
                  </div>
                </>
              )}
              {isCustom && (
                <div style={{ fontSize: 13, color: 'var(--text-3)' }}>{winner.votes} of {totalVotes} votes</div>
              )}
            </div>
          </div>
        </div>

        <div className="section">
          <div className="kicker" style={{ marginBottom: 10 }}>Vote breakdown</div>
          <div className="card" style={{ padding: 14 }}>
            {breakdown.map((b, i) => {
              const max = breakdown[0].votes || 1;
              return (
                <div key={b.id} style={{ marginBottom: i === breakdown.length - 1 ? 0 : 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: i === 0 ? 'var(--accent)' : 'var(--text-2)' }}>
                      {i === 0 ? '★ ' : ''}{b.title}
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-3)' }}>
                      {b.votes} {b.votes === 1 ? 'vote' : 'votes'}
                    </span>
                  </div>
                  <div className="match-bar"><div style={{ width: (b.votes / max) * 100 + '%', background: i === 0 ? 'var(--accent)' : 'var(--surface-3)' }} /></div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="section">
          <div className="kicker" style={{ marginBottom: 10 }}>Group · final</div>
          {MEMBERS.map(m => (
            <div className="member-row" key={m.id}>
              <Avatar m={m} size="sm" />
              <div style={{ fontSize: 13, fontWeight: 600 }}>{m.name}</div>
              <div className="ready yes">✓ Voted</div>
            </div>
          ))}
        </div>
      </div>

      <div className="action-bar" style={{ display: 'flex', gap: 10 }}>
        <button className="btn ghost" style={{ flex: 1 }} onClick={() => go('lobby')}>Restart</button>
        <button className="btn primary" style={{ flex: 2 }}>
          ▶ Start watching
        </button>
      </div>
    </div>
  );
};

Object.assign(window, { HybridScreen, CustomPollScreen, VotingScreen, ResultScreen });
