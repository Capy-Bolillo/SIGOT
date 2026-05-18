// app.jsx — SIGOT interactive flow diagram

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "teal",
  "autoplay": true,
  "speedMs": 3200,
  "showMockups": true,
  "showCenatra": true,
  "density": "regular"
}/*EDITMODE-END*/;

const PALETTES = {
  teal:  { name: "Verde-azul cálido", primary: "#0F6B6B", primary2: "#14B0AB", accent: "#F59E0B" },
  ocean: { name: "Océano profundo",   primary: "#0E4F7C", primary2: "#2E8DBE", accent: "#F97316" },
  sage:  { name: "Salvia clínica",    primary: "#3B6F4A", primary2: "#79A88A", accent: "#D97706" },
  ink:   { name: "Tinta institucional", primary: "#1F2937", primary2: "#475569", accent: "#0F766E" },
};

const STEPS = [
  {
    eyebrow: "PASO 1 · COORDINADOR SOLICITANTE",
    title: "Registro de la petición",
    desc: "El coordinador del hospital donante abre la app de SIGOT y registra el órgano disponible junto con toda la información clínica del donante.",
  },
  {
    eyebrow: "PASO 2 · PLATAFORMA SIGOT",
    title: "Análisis de compatibilidad con IA",
    desc: "La IA cruza la información contra la lista de espera y genera un ranking ordenado por porcentaje de compatibilidad exacto, respetando la jerarquía sin intervención humana.",
  },
  {
    eyebrow: "PASO 3 · NOTIFICACIÓN UNO A UNO",
    title: "Aviso al coordinador del candidato #1",
    desc: "SIGOT identifica al mejor candidato, ubica su hospital y notifica únicamente a su coordinador. Nunca avisa a varios coordinadores en paralelo.",
  },
  {
    eyebrow: "PASO 4 · COORDINADOR RECEPTOR",
    title: "Contacto con el paciente",
    desc: "El coordinador receptor habla directamente con el paciente fuera de la plataforma y regresa al chat con el agente de IA para reportar el resultado.",
  },
  {
    eyebrow: "PASO 5 · LOOP DE BÚSQUEDA",
    title: "Respuesta negativa · siguiente candidato",
    desc: "Si el paciente no está disponible, SIGOT lo descarta y avanza automáticamente al siguiente del ranking. El ciclo se repite hasta encontrar un match.",
  },
  {
    eyebrow: "PASO 6 · NUEVO INTENTO",
    title: "Aviso al coordinador del candidato #2",
    desc: "Si el siguiente candidato está en el mismo hospital se contacta al mismo coordinador; si está en otro, se contacta al coordinador correspondiente.",
  },
  {
    eyebrow: "PASO 7 · MATCH CONFIRMADO",
    title: "Receptor acepta · cierre del caso",
    desc: "La plataforma notifica al hospital donante con los datos del receptor y del hospital destino. Se genera un acta formal y el caso pasa a movimientos históricos.",
  },
  {
    eyebrow: "PASO 8 · SUPERVISIÓN CENATRA",
    title: "Trazabilidad completa en el portal",
    desc: "Durante todo el proceso, CENATRA observa en tiempo real desde el portal web: cada notificación, cada respuesta y cada descarte queda registrado y auditable.",
  },
];

const CANDIDATES = [
  { id: 1, name: "Mauricio T.", code: "RX-A129", pct: "99.998", hosp: "H. Esperanza · Toluca", coord: "Coord. J. Salas" },
  { id: 2, name: "Daniela R.", code: "RX-B044", pct: "95.342", hosp: "H. Centro Médico Sur · CDMX", coord: "Coord. M. Rivas" },
  { id: 3, name: "Antonio V.", code: "RX-C217", pct: "91.205", hosp: "H. Ángeles Puebla", coord: "Coord. L. Méndez" },
];

const CASE_ID = "TX-2026-00482";

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [step, setStep] = React.useState(0);
  const [playing, setPlaying] = React.useState(t.autoplay);

  // Auto-advance
  React.useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => {
      setStep(s => (s + 1) % STEPS.length);
    }, t.speedMs);
    return () => clearTimeout(id);
  }, [step, playing, t.speedMs]);

  // Apply palette CSS variables
  React.useEffect(() => {
    const p = PALETTES[t.palette] || PALETTES.teal;
    const root = document.documentElement.style;
    root.setProperty("--teal-700", p.primary);
    root.setProperty("--teal-600", p.primary2);
    root.setProperty("--teal-500", p.primary2);
    root.setProperty("--amber-500", p.accent);
    root.setProperty("--amber-600", p.accent);
  }, [t.palette]);

  const s = STEPS[step];
  const activeCandidate = step >= 5 && step <= 7 ? CANDIDATES[1] : CANDIDATES[0];

  // Determine column highlight
  const donorActive = step === 0 || step === 6 || step === 7;
  const aiActive = step === 1 || step === 4;
  const receiverActive = step === 2 || step === 3 || step === 5 || step === 6;
  const aiMatched = step === 6 || step === 7;

  // Ranking row states
  const rankState = (idx) => {
    if (step < 1) return "pending"; // not generated yet
    if (idx === 0) {
      if (step <= 3) return "active";
      return "discarded";
    }
    if (idx === 1) {
      if (step <= 3) return "queued";
      if (step >= 6) return "matched";
      return "active";
    }
    if (idx === 2) return "queued";
    return "pending";
  };

  const cur = STEPS[step];

  return (
    <div className="stage">
      <div className="canvas" data-screen-label="SIGOT flow diagram">
        {/* Top bar */}
        <div className="topbar">
          <div className="brand">
            <div className="brand-mark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18M3 12h18" />
                <circle cx="12" cy="12" r="9" />
              </svg>
            </div>
            <div>
              <div className="brand-name">SIGOT</div>
              <div className="brand-sub">Sistema Inteligente · Gestión de Órganos</div>
            </div>
          </div>
          <div className="topbar-divider" />
          <div className="topbar-title">Cómo funciona la plataforma</div>
          <div className="topbar-spacer" />
          <div className="step-pill">
            <span className="step-pill-num">{step + 1}</span>
            <span>de {STEPS.length}</span>
          </div>
          <div className="transport">
            <button className="btn btn-icon" onClick={() => { setStep(s => (s - 1 + STEPS.length) % STEPS.length); setPlaying(false); }} title="Anterior">
              <Icon name="skip-back" size={14} />
            </button>
            <button className="btn btn-primary" onClick={() => setPlaying(p => !p)}>
              <Icon name={playing ? "pause" : "play"} size={14} color="#fff" />
              {playing ? "Pausar" : "Reproducir"}
            </button>
            <button className="btn btn-icon" onClick={() => { setStep(s => (s + 1) % STEPS.length); setPlaying(false); }} title="Siguiente">
              <Icon name="skip-fwd" size={14} />
            </button>
          </div>
        </div>

        {/* Workarea */}
        <div className="workarea">
          {/* ── Donor column ── */}
          <div className="col">
            <div className="col-title donor">
              <span className="dot" /> Hospital del donante
            </div>
            <div className={`actor-card ${donorActive ? "active" : ""}`}>
              <div className="actor-head">
                <div className="hospital-icon donor">
                  <Icon name="hospital" size={22} />
                </div>
                <div>
                  <div className="actor-title">Coordinador solicitante</div>
                  <div className="actor-sub">Dr. R. Ortega · H. Gral. Norte, CDMX</div>
                </div>
              </div>
              {t.showMockups && (step <= 4 ? (
                <DonorPhone step={step} caseId={CASE_ID} time="10:42" />
              ) : (
                // Step 5+ : acta document shows up on donor side once matched
                step >= 6 ? (
                  <div className="phone fade-swap" key="acta">
                    <div className="phone-notch" />
                    <div className="phone-screen">
                      <StatusBar time="11:04" />
                      <div className="app-hd">
                        <div style={{ width: 26, height: 26, borderRadius: 8, background: "var(--green-100)", display: "grid", placeItems: "center", color: "var(--green-700)" }}>
                          <Icon name="doc" size={14} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div className="app-hd-title">Receptor confirmado</div>
                          <div className="app-hd-sub">Acta · {CASE_ID}</div>
                        </div>
                        <div className="kbd" style={{ width: "auto", padding: "0 6px", color: "var(--green-700)", borderColor: "#BBE5C8", background: "var(--green-100)" }}>cerrado</div>
                      </div>
                      <div className="app-body">
                        <div className="notif" style={{ background: "var(--green-100)", border: "1px solid #BBE5C8" }}>
                          <div className="notif-icon" style={{ background: "var(--green-500)" }}><Icon name="check" size={14} /></div>
                          <div className="notif-body">
                            <div className="notif-app" style={{ color: "var(--green-700)" }}><span>RECEPTOR LOCALIZADO</span></div>
                            <div className="notif-title">Daniela R. · 95.342%</div>
                            <div className="notif-msg">Enviar órgano a <b style={{color:"var(--ink)"}}>H. Centro Médico Sur</b>, coord. M. Rivas.</div>
                          </div>
                        </div>
                        <div className="acta">
                          <div className="acta-hd">
                            <div className="acta-hd-title">ACTA DE ASIGNACIÓN</div>
                            <div className="acta-hd-sub">SIGOT · {CASE_ID}</div>
                          </div>
                          <div className="acta-row"><span className="k">Órgano</span><span className="v">Riñón izq.</span></div>
                          <div className="acta-row"><span className="k">Donante</span><span className="v">ID D-7741</span></div>
                          <div className="acta-row"><span className="k">Receptor</span><span className="v">Daniela R.</span></div>
                          <div className="acta-row"><span className="k">Hospital</span><span className="v">CM Sur · CDMX</span></div>
                          <div className="acta-row"><span className="k">Compatibilidad</span><span className="v">95.342%</span></div>
                          {step === 7 && <div className="acta-stamp">REGISTRADO</div>}
                        </div>
                        <div className="cta" style={{ background: "var(--green-700)" }}>Coordinar traslado del órgano</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <DonorPhone step={4} caseId={CASE_ID} time="10:42" />
                )
              ))}
              <div className="hospital-name">Caso #{CASE_ID} · Riñón izquierdo · viabilidad 18 h</div>
            </div>
          </div>

          {/* ── AI center column ── */}
          <div className="col">
            <div className="col-title ai">
              <span className="dot" /> Plataforma SIGOT · IA
            </div>
            <div className={`ai-panel ${aiActive ? "" : ""}`}>
              <div className="ai-head">
                <div className="ai-orb">
                  <Icon name="spark" size={22} color="#0B3A3E" />
                </div>
                <div>
                  <div className="ai-title">Motor de compatibilidad</div>
                  <div className="ai-sub">Cruza donante × lista de espera · sin intervención humana</div>
                </div>
              </div>

              <div className="ai-section-label">Ranking de compatibilidad</div>
              <div className="ranking">
                {CANDIDATES.map((c, idx) => {
                  const st = rankState(idx);
                  const cls = ["rank-row"];
                  if (st === "active") cls.push("active");
                  if (st === "discarded") cls.push("discarded");
                  if (st === "matched") cls.push("matched");
                  return (
                    <div className={cls.join(" ")} key={c.id}>
                      <div className="rank-num">#{c.id}</div>
                      <div>
                        <div className="rank-name">{c.name}</div>
                        <div className="rank-meta">{c.code} · {c.hosp}</div>
                      </div>
                      <div className="rank-pct">{c.pct}%</div>
                    </div>
                  );
                })}
                {step >= 4 && step <= 5 && (
                  <div className="loop-badge on">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/>
                      <path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>
                    </svg>
                    Loop: descartar → siguiente candidato
                  </div>
                )}
              </div>

              <div className="ai-section-label" style={{ marginTop: 4 }}>Estado en vivo</div>
              <div className="ai-stats">
                <div className="ai-stat">
                  <div className="ai-stat-val">{step >= 1 ? "3" : "—"}</div>
                  <div className="ai-stat-lbl">candidatos</div>
                </div>
                <div className="ai-stat">
                  <div className="ai-stat-val">{step >= 4 ? "1" : "0"}</div>
                  <div className="ai-stat-lbl">descartados</div>
                </div>
                <div className="ai-stat">
                  <div className="ai-stat-val" style={{ color: aiMatched ? "#86EFAC" : "#fff" }}>
                    {aiMatched ? "MATCH" : step >= 2 ? "buscando" : "espera"}
                  </div>
                  <div className="ai-stat-lbl">estado</div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Receiver column ── */}
          <div className="col">
            <div className="col-title receiver">
              <span className="dot" /> Hospital del receptor
            </div>
            <div className={`actor-card ${receiverActive ? "active" : ""} ${aiMatched ? "success" : ""}`}>
              <div className="actor-head">
                <div className="hospital-icon receiver">
                  <Icon name="hospital" size={22} />
                </div>
                <div>
                  <div className="actor-title">Coordinador receptor</div>
                  <div className="actor-sub">
                    {step <= 4 ? "Dr. J. Salas · H. Esperanza, Toluca" : "Dra. M. Rivas · H. Centro Médico Sur"}
                  </div>
                </div>
              </div>
              {t.showMockups && (
                <ReceiverPhone
                  step={step}
                  candidate={{ name: activeCandidate.name, case: CASE_ID.split("-").pop(), pct: activeCandidate.pct }}
                  time={step === 2 ? "10:46" : step === 5 ? "10:54" : "10:51"}
                />
              )}
              <div className="hospital-name">
                {step <= 4 ? "Candidato #1 · Mauricio T. · 99.998%" : "Candidato #2 · Daniela R. · 95.342%"}
              </div>
            </div>
          </div>
        </div>

        {/* Flow connectors removed in responsive layout — loop badge inside AI panel conveys the loop */}

        {/* CENATRA strip */}
        {t.showCenatra && (
          <div className={`cenatra ${step === 7 ? "spotlight" : ""}`}>
            <div className="cenatra-left">
              <div className="cen-head">
                <div className="cen-badge">
                  <Icon name="shield" size={20} color="#fff" />
                </div>
                <div>
                  <div className="cen-title">CENATRA</div>
                  <div className="cen-sub">Portal de supervisión</div>
                </div>
              </div>
              <div className="cen-tag">
                <span className="pulse-dot" />
                Observa en tiempo real · no interviene
              </div>
            </div>
            <div className="cenatra-right">
              <div className="cen-portal-bar">
                <div className="cen-caseid">Línea de tiempo · caso <b>{CASE_ID}</b></div>
                <div className={`cen-status ${aiMatched ? "match" : ""}`}>
                  {aiMatched
                    ? <React.Fragment><Icon name="check" size={12} /> Caso cerrado · auditable</React.Fragment>
                    : <React.Fragment><Icon name="eye" size={12} /> En curso · {step + 1}/{STEPS.length} eventos</React.Fragment>}
                </div>
              </div>
              <CenatraTimeline step={step} />
            </div>
          </div>
        )}

        {/* Bottom step bar */}
        <div className="stepbar">
          <div className="stepbar-info">
            <div className="stepbar-eyebrow">{cur.eyebrow}</div>
            <div className="stepbar-desc"><b>{cur.title}.</b> {cur.desc}</div>
          </div>
          <div className="stepbar-dots">
            {STEPS.map((_, i) => (
              <button
                key={i}
                className={`stepdot ${i < step ? "done" : ""} ${i === step ? "active" : ""}`}
                onClick={() => { setStep(i); setPlaying(false); }}
                title={`Paso ${i + 1}`}
                aria-label={`Paso ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Tweaks panel */}
      <TweaksPanel title="Tweaks · SIGOT">
        <TweakSection label="Reproducción" />
        <TweakToggle label="Auto reproducir" value={playing} onChange={(v) => setPlaying(v)} />
        <TweakSlider label="Velocidad" value={t.speedMs} min={1500} max={6000} step={200} unit="ms"
                     onChange={(v) => setTweak('speedMs', v)} />
        <TweakSection label="Visuales" />
        <TweakSelect label="Paleta"
                     value={t.palette}
                     options={Object.entries(PALETTES).map(([k, v]) => ({ value: k, label: v.name }))}
                     onChange={(v) => setTweak('palette', v)} />
        <TweakToggle label="Mostrar mockups" value={t.showMockups}
                     onChange={(v) => setTweak('showMockups', v)} />
        <TweakToggle label="Mostrar CENATRA" value={t.showCenatra}
                     onChange={(v) => setTweak('showCenatra', v)} />
        <TweakSection label="Navegación" />
        <TweakButton label="← Anterior" onClick={() => { setStep(s => (s - 1 + STEPS.length) % STEPS.length); setPlaying(false); }} />
        <TweakButton label="Siguiente →" onClick={() => { setStep(s => (s + 1) % STEPS.length); setPlaying(false); }} />
        <TweakButton label="Reiniciar al paso 1" onClick={() => { setStep(0); }} />
      </TweaksPanel>
    </div>
  );
}

/* ──────────────── FlowConnectors ──────────────── */
function FlowConnectors({ step }) {
  // Lines between donor → AI and AI → receiver, plus loop back arrow.
  // Drawn over the workarea using absolute SVG.
  // Donor card right edge ~ 33% of canvas; AI card spans middle; Receiver card left edge ~ 67%.
  // Y for arrows: around the actor heads (~ 200-260 from top).
  const showDonor2Ai = step >= 0 && step <= 1; // upload + analyze
  const showAi2Recv = step === 2 || step === 5;
  const showRecvBack = step === 4 || step === 6;
  const showAi2Donor = step >= 6;

  return (
    <div className="flow-arrows">
      <svg viewBox="0 0 1600 716" preserveAspectRatio="none" style={{ top: 64, height: 716 }}>
        <defs>
          <marker id="ar-teal" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto">
            <path d="M0,0 L8,5 L0,10 Z" fill="var(--teal-600)" />
          </marker>
          <marker id="ar-green" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto">
            <path d="M0,0 L8,5 L0,10 Z" fill="var(--green-500)" />
          </marker>
          <marker id="ar-rose" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto">
            <path d="M0,0 L8,5 L0,10 Z" fill="var(--rose-500)" />
          </marker>
          <marker id="ar-amber" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto">
            <path d="M0,0 L8,5 L0,10 Z" fill="var(--amber-500)" />
          </marker>
        </defs>
        {/* Donor (~470px) → AI (~570px center) - top region */}
        <path
          d="M 470 220 Q 540 220 555 220"
          className={`flow-line ${showDonor2Ai ? "on" : ""}`}
          markerEnd="url(#ar-teal)"
        />
        {/* AI (~1010 right edge) → Receiver (~1080) */}
        <path
          d="M 1045 220 Q 1100 220 1130 220"
          className={`flow-line ${showAi2Recv ? "on" : ""}`}
          markerEnd="url(#ar-teal)"
        />
        {/* Receiver back to AI - negative */}
        <path
          d="M 1130 280 Q 1100 280 1045 280"
          className={`flow-line neg ${showRecvBack && step === 4 ? "on" : ""}`}
          markerEnd="url(#ar-rose)"
        />
        {/* Receiver back to AI - positive */}
        <path
          d="M 1130 280 Q 1100 280 1045 280"
          className={`flow-line success ${showRecvBack && step === 6 ? "on" : ""}`}
          markerEnd="url(#ar-green)"
        />
        {/* AI back to donor (acta) */}
        <path
          d="M 555 280 Q 540 280 470 280"
          className={`flow-line success ${showAi2Donor ? "on" : ""}`}
          markerEnd="url(#ar-green)"
        />
      </svg>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
