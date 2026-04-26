// app.jsx — Root + state + tweaks

const { useState } = React;

function PickrApp() {
  const [tweaks, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "label": "AI",
    "accentHue": 30,
    "showTopMatchExplanation": true
  }/*EDITMODE-END*/);

  const [screen, setScreen] = useState('lobby');
  const [sessionCode, setSessionCode] = useState('A4X9K2');
  const [contentType, setContentType] = useState('Movies');
  const [members, setMembers] = useState(MEMBERS);
  const [prefs, setPrefs] = useState({
    genres: ['Comedy', 'Drama'],
    dealbreakers: ['Heavy Violence', 'Animals in Peril'],
    intensity: 4,
    time: 4, // -> ~ 1h 42m
    services: ['Netflix', 'Hulu'],
    maxRating: 'PG-13',
    newness: 7,
  });
  const [mode, setMode] = useState('ai');
  const [votes, setVotes] = useState(['r1']); // pre-selected top match
  const [anonymous, setAnonymous] = useState(true);
  const [multi, setMulti] = useState(true);
  const [customTitle, setCustomTitle] = useState('What should we watch right now?');
  const [customOptions, setCustomOptions] = useState(['Inception', 'Breaking Bad', 'Stranger Things']);
  const [finalTallies, setFinalTallies] = useState({});

  // simulate other members becoming ready when entering waiting room
  React.useEffect(() => {
    if (screen === 'waiting') {
      const t1 = setTimeout(() => setMembers(m => m.map(x => x.id === 'cb' ? { ...x, ready: true } : x)), 900);
      const t2 = setTimeout(() => setMembers(m => m.map(x => x.id === 'mg' ? { ...x, ready: true } : x)), 1900);
      const t3 = setTimeout(() => setMembers(m => m.map(x => x.id === 'jp' ? { ...x, ready: true } : x)), 2700);
      return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    }
  }, [screen]);

  // Reset tallies on a fresh session
  React.useEffect(() => {
    if (screen === 'lobby') setFinalTallies({});
  }, [screen]);

  const T = tweaks;
  const go = setScreen;

  // Apply accent hue
  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', `oklch(0.7 0.16 ${tweaks.accentHue})`);
    document.documentElement.style.setProperty('--accent-soft', `oklch(0.88 0.06 ${tweaks.accentHue})`);
    document.documentElement.style.setProperty('--accent-deep', `oklch(0.55 0.18 ${tweaks.accentHue})`);
    document.documentElement.style.setProperty('--accent-tint', `oklch(0.32 0.08 ${tweaks.accentHue})`);
  }, [tweaks.accentHue]);

  // Derive content-type-specific data each render
  const recs = RECS_BY_TYPE[contentType] || RECS_BY_TYPE.Movies;
  const genreOptions = GENRES_BY_TYPE[contentType] || GENRES_BY_TYPE.Movies;
  const dealbreakerOptions = DEALBREAKERS_BY_TYPE[contentType] || DEALBREAKERS_BY_TYPE.Movies;
  const serviceOptions = SERVICES_BY_TYPE[contentType] || SERVICES_BY_TYPE.Movies;
  const ratingOptions = RATINGS_BY_TYPE[contentType] || RATINGS_BY_TYPE.Movies;

  // When content type changes, prune prefs so stale selections from a previous type don't leak through
  React.useEffect(() => {
    setPrefs(p => ({
      ...p,
      genres: (p.genres || []).filter(g => genreOptions.includes(g)),
      dealbreakers: (p.dealbreakers || []).filter(d => dealbreakerOptions.includes(d)),
      services: (p.services || []).filter(s => serviceOptions.includes(s)),
      maxRating: ratingOptions.includes(p.maxRating) ? p.maxRating : ratingOptions[Math.min(1, ratingOptions.length - 1)],
    }));
    // Pre-select the new top rec; clear any stale vote IDs
    setVotes([recs[0]?.id].filter(Boolean));
    setFinalTallies({});
  }, [contentType]);

  const screens = {
    lobby:        <LobbyScreen go={go} T={T} sessionCode={sessionCode} setSessionCode={setSessionCode} />,
    waiting:      <WaitingRoom go={go} members={members} contentType={contentType} setContentType={setContentType} sessionCode={sessionCode} />,
    constraints:  <ConstraintsScreen go={go} prefs={prefs} setPrefs={setPrefs} contentType={contentType} genreOptions={genreOptions} dealbreakerOptions={dealbreakerOptions} serviceOptions={serviceOptions} ratingOptions={ratingOptions} />,
    processing:   <ProcessingScreen go={go} members={members.map(m => ({...m, ready: true}))} prefs={prefs} contentType={contentType} T={T} />,
    hybrid:       <HybridScreen go={go} recs={recs} votes={votes} setVotes={setVotes} mode={mode} setMode={setMode} anonymous={anonymous} setAnonymous={setAnonymous} multi={multi} setMulti={setMulti} contentType={contentType} T={T} />,
    'custom-poll':<CustomPollScreen go={go} customOptions={customOptions} setCustomOptions={setCustomOptions} customTitle={customTitle} setCustomTitle={setCustomTitle} anonymous={anonymous} setAnonymous={setAnonymous} multi={multi} setMulti={setMulti} />,
    voting:       <VotingScreen go={go} recs={recs} votes={votes} setVotes={setVotes} anonymous={anonymous} multi={false} customTitle={customTitle} customOptions={customOptions} mode={mode} T={T} finalTallies={finalTallies} setFinalTallies={setFinalTallies} />,
    result:       <ResultScreen go={go} recs={recs} T={T} finalTallies={finalTallies} mode={mode} customOptions={customOptions} customTitle={customTitle} votes={votes} />,
  };

  return (
    <>
      <IOSDevice width={402} height={874} dark>
        <div className="app" data-screen-label={screenLabel(screen)}>
          {screens[screen]}
        </div>
      </IOSDevice>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Branding">
          <TweakText label="AI assistant label" value={tweaks.label} onChange={(v) => setTweak('label', v)} />
        </TweakSection>
        <TweakSection label="Accent">
          <TweakSlider label="Hue" min={0} max={360} step={5} value={tweaks.accentHue} onChange={(v) => setTweak('accentHue', v)} />
        </TweakSection>
        <TweakSection label="Behavior">
          <TweakToggle label="Top-match explainer" value={tweaks.showTopMatchExplanation} onChange={(v) => setTweak('showTopMatchExplanation', v)} />
        </TweakSection>
        <TweakSection label="Jump to screen">
          <TweakSelect
            label="Screen"
            value={screen}
            onChange={setScreen}
            options={[
              { value: 'lobby',        label: '1 · Lobby' },
              { value: 'waiting',      label: '2 · Waiting Room' },
              { value: 'constraints',  label: '3 · Preferences' },
              { value: 'processing',   label: '4 · AI Processing' },
              { value: 'hybrid',       label: '5 · AI + Vote' },
              { value: 'custom-poll',  label: '6 · Custom Poll' },
              { value: 'voting',       label: '7 · Live Vote' },
              { value: 'result',       label: '8 · Winner' },
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

function screenLabel(s) {
  return ({
    lobby: '01 Lobby',
    waiting: '02 Waiting Room',
    constraints: '03 Preferences',
    processing: '04 AI Processing',
    hybrid: '05 Hybrid AI + Vote',
    'custom-poll': '06 Custom Poll',
    voting: '07 Live Vote',
    result: '08 Winner',
  })[s] || s;
}

ReactDOM.createRoot(document.getElementById('root')).render(<PickrApp />);
