// mockups.jsx — Phone mockup (donor + receiver) and CENATRA portal pieces.
// Exposes components on window for other Babel scripts.

const Icon = ({ name, size = 18, stroke = 1.8, color = "currentColor" }) => {
  const s = size;
  const p = { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "hospital":
      return (<svg {...p}><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M10 21v-5h4v5"/><path d="M12 7v6"/><path d="M9 10h6"/></svg>);
    case "brain":
      return (<svg {...p}><path d="M9.5 4.5a2.5 2.5 0 0 0-2.5 2.5v1A2 2 0 0 0 5 10a2.5 2.5 0 0 0 .5 4A2.5 2.5 0 0 0 7 18a2 2 0 0 0 2 2 2.5 2.5 0 0 0 3-2.5V5a.5.5 0 0 0-.5-.5"/><path d="M14.5 4.5a2.5 2.5 0 0 1 2.5 2.5v1A2 2 0 0 1 19 10a2.5 2.5 0 0 1-.5 4A2.5 2.5 0 0 1 17 18a2 2 0 0 1-2 2 2.5 2.5 0 0 1-3-2.5V5a.5.5 0 0 1 .5-.5"/></svg>);
    case "person":
      return (<svg {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>);
    case "phone":
      return (<svg {...p}><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>);
    case "bell":
      return (<svg {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>);
    case "check":
      return (<svg {...p}><path d="M20 6 9 17l-5-5"/></svg>);
    case "x":
      return (<svg {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>);
    case "play":
      return (<svg viewBox="0 0 24 24" width={s} height={s} fill={color}><path d="M8 5v14l11-7z"/></svg>);
    case "pause":
      return (<svg viewBox="0 0 24 24" width={s} height={s} fill={color}><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>);
    case "skip-back":
      return (<svg {...p}><polygon points="19 20 9 12 19 4 19 20" fill={color}/><line x1="5" x2="5" y1="19" y2="5"/></svg>);
    case "skip-fwd":
      return (<svg {...p}><polygon points="5 4 15 12 5 20 5 4" fill={color}/><line x1="19" x2="19" y1="5" y2="19"/></svg>);
    case "eye":
      return (<svg {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>);
    case "shield":
      return (<svg {...p}><path d="M12 2 4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>);
    case "doc":
      return (<svg {...p}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/></svg>);
    case "send":
      return (<svg {...p}><path d="m22 2-7 20-4-9-9-4 20-7Z"/></svg>);
    case "search":
      return (<svg {...p}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>);
    case "heart":
      return (<svg {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/></svg>);
    case "battery":
      return (<svg viewBox="0 0 26 12" width="22" height="10" fill="none" stroke={color} strokeWidth="1.5"><rect x="1" y="1" width="20" height="10" rx="2"/><rect x="3" y="3" width="14" height="6" fill={color} stroke="none"/><rect x="22" y="4" width="2" height="4" rx="1" fill={color} stroke="none"/></svg>);
    case "signal":
      return (<svg viewBox="0 0 18 12" width="14" height="10" fill={color}><rect x="0" y="8" width="3" height="4" rx=".5"/><rect x="5" y="5" width="3" height="7" rx=".5"/><rect x="10" y="2" width="3" height="10" rx=".5"/><rect x="15" y="0" width="3" height="12" rx=".5"/></svg>);
    case "wifi":
      return (<svg viewBox="0 0 16 12" width="14" height="10" fill="none" stroke={color} strokeWidth="1.5"><path d="M1 5a11 11 0 0 1 14 0"/><path d="M3.5 8a7 7 0 0 1 9 0"/><circle cx="8" cy="11" r="1" fill={color}/></svg>);
    case "lock":
      return (<svg {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>);
    case "calendar":
      return (<svg {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>);
    case "spark":
      return (<svg {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></svg>);
    case "chevron-r":
      return (<svg {...p}><path d="m9 6 6 6-6 6"/></svg>);
    case "alert-pulse":
      return (<svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h0"/></svg>);
    default: return null;
  }
};

/* ──────────────── StatusBar ──────────────── */
const StatusBar = ({ time = "10:47" }) => (
  <div className="statusbar">
    <span>{time}</span>
    <div className="statusbar-r">
      <Icon name="signal" size={11} />
      <Icon name="wifi" size={11} />
      <Icon name="battery" size={11} />
    </div>
  </div>
);

/* ──────────────── DonorPhone ──────────────── */
// Shows registro / status screen depending on step
function DonorPhone({ step, caseId, time }) {
  return (
    <div className="phone">
      <div className="phone-notch" />
      <div className="phone-screen">
        <StatusBar time={time} />
        <div className="app-hd">
          <div style={{ width: 26, height: 26, borderRadius: 8, background: "var(--teal-100)", display: "grid", placeItems: "center", color: "var(--teal-700)" }}>
            <Icon name="heart" size={14} />
          </div>
          <div style={{ flex: 1 }}>
            <div className="app-hd-title">Nueva petición</div>
            <div className="app-hd-sub">SIGOT · {caseId}</div>
          </div>
          {step === 0 ? (
            <div className="kbd" style={{ width: "auto", padding: "0 6px", color: "var(--amber-700)", borderColor: "#FBD896", background: "var(--amber-100)" }}>Borrador</div>
          ) : (
            <div className="kbd" style={{ width: "auto", padding: "0 6px", color: "var(--green-700)", borderColor: "#BBE5C8", background: "var(--green-100)" }}>Enviado</div>
          )}
        </div>
        <div className="app-body">
          <div style={{ fontSize: 9.5, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".1em", fontWeight: 600, marginTop: 2 }}>
            Datos del donante
          </div>
          <div className={`form-row ${step === 0 ? "pulse" : ""}`}>
            <div className="lbl">Tipo de órgano</div>
            <div className="val">Riñón izquierdo</div>
          </div>
          <div className={`form-row ${step === 0 ? "pulse" : ""}`}>
            <div className="lbl">Grupo sanguíneo · HLA</div>
            <div className="val">O+ · A*02 B*07 DR*15</div>
          </div>
          <div className="form-row">
            <div className="lbl">Hospital</div>
            <div className="val">H. Gral. Norte · CDMX</div>
          </div>
          <div className="form-row">
            <div className="lbl">Ventana de viabilidad</div>
            <div className="val">18 h restantes</div>
          </div>

          {step >= 5 && (
            <div className="fade-swap" style={{ background: "var(--green-100)", border: "1px solid #BBE5C8", borderRadius: 10, padding: 10, marginTop: 4 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: "var(--green-700)", textTransform: "uppercase", letterSpacing: ".1em" }}>Receptor confirmado</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink)", marginTop: 3 }}>Daniela R. · H. Centro Médico Sur</div>
              <div style={{ fontSize: 9.5, color: "var(--muted)", marginTop: 2 }}>Enviar órgano · Coord. M. Rivas</div>
            </div>
          )}

          <div className={`cta ${step === 0 ? "amber" : ""}`}>
            {step === 0 ? "Enviar petición" : step >= 5 ? "Coordinar traslado" : "Petición en curso"}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────── ReceiverPhone ──────────────── */
function ReceiverPhone({ step, candidate, time }) {
  // step controls what view the chat is in:
  // 0,1: idle / waiting for notification (lock screen feel)
  // 2: notification arrives
  // 3: chat with AI agent
  // 4: user reports NO -> chat
  // 5: notification arrives for candidate #2
  // 6: user reports YES -> match
  const showLock = step <= 1;
  const showNotif = step === 2 || step === 5;
  const showChatNeg = step === 3 || step === 4;
  const showChatPos = step >= 6;

  return (
    <div className="phone">
      <div className="phone-notch" />
      <div className="phone-screen">
        {/* Lock screen view */}
        {showLock && (
          <div style={{ flex: 1, background: "linear-gradient(180deg, #5E9A99 0%, #0F4F52 100%)", color: "#fff", position: "relative", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "6px 14px", display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 600, paddingTop: 10 }}>
              <span>{time}</span>
              <div style={{ display: "flex", gap: 4 }}><Icon name="signal" size={11} color="#fff"/><Icon name="wifi" size={11} color="#fff"/><Icon name="battery" size={11} color="#fff"/></div>
            </div>
            <div style={{ marginTop: 36, textAlign: "center" }}>
              <div style={{ fontSize: 36, fontWeight: 300, letterSpacing: "-.03em" }}>10:47</div>
              <div style={{ fontSize: 10.5, opacity: .85, marginTop: 2 }}>jueves 14 de mayo</div>
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ display: "grid", placeItems: "center", marginBottom: 18 }}>
              <Icon name="lock" size={16} color="#fff" />
            </div>
          </div>
        )}

        {/* Notification screen */}
        {showNotif && (
          <div style={{ flex: 1, background: "linear-gradient(180deg, #5E9A99 0%, #0F4F52 100%)", color: "#fff", position: "relative", display: "flex", flexDirection: "column", padding: "0 10px" }}>
            <div style={{ padding: "10px 4px 0", display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 600 }}>
              <span>{time}</span>
              <div style={{ display: "flex", gap: 4 }}><Icon name="signal" size={11} color="#fff"/><Icon name="wifi" size={11} color="#fff"/><Icon name="battery" size={11} color="#fff"/></div>
            </div>
            <div style={{ textAlign: "center", margin: "16px 0 6px" }}>
              <div style={{ fontSize: 30, fontWeight: 300, letterSpacing: "-.03em" }}>10:47</div>
            </div>
            <div className="notif fade-swap" style={{ background: "rgba(255,255,255,.92)", border: "0" }}>
              <div className="notif-icon"><Icon name="bell" size={14} /></div>
              <div className="notif-body">
                <div className="notif-app"><span>SIGOT · Notificación prioritaria</span><span style={{opacity:.6}}>ahora</span></div>
                <div className="notif-title">Trasplante disponible</div>
                <div className="notif-msg">
                  Tienes un posible match para <b style={{color:"var(--ink)"}}>{candidate.name}</b>. Comunícate con tu paciente lo antes posible.
                </div>
              </div>
            </div>
            <div style={{ fontSize: 9.5, color: "rgba(255,255,255,.7)", textAlign: "center", marginTop: 10 }}>desliza para abrir</div>
            <div style={{ flex: 1 }} />
          </div>
        )}

        {/* Chat: negative path or in-progress */}
        {(showChatNeg || showChatPos) && (
          <React.Fragment>
            <StatusBar time={time} />
            <div className="app-hd">
              <div style={{ width: 26, height: 26, borderRadius: 8, background: "var(--teal-100)", display: "grid", placeItems: "center", color: "var(--teal-700)" }}>
                <Icon name="spark" size={14} />
              </div>
              <div style={{ flex: 1 }}>
                <div className="app-hd-title">Agente SIGOT</div>
                <div className="app-hd-sub">Caso #{candidate.case} · {candidate.name}</div>
              </div>
              <div className="kbd" style={{ width: "auto", padding: "0 6px", color: "var(--teal-700)", borderColor: "var(--teal-200)", background: "var(--teal-50)" }}>en vivo</div>
            </div>
            <div className="app-body" style={{ gap: 6, paddingBottom: 8 }}>
              <div className="chat">
                <div className="bubble-meta">SIGOT · 10:47</div>
                <div className="bubble ai">
                  Hola Dra. Rivas. Tienes un órgano disponible compatible con <b>{candidate.name}</b> (riñón izq., {candidate.pct}%). Contacta al paciente y confírmame su disponibilidad.
                </div>
                {showChatNeg && step >= 4 && (
                  <React.Fragment>
                    <div className="bubble user neg fade-swap">No disponible — el paciente está fuera de la ciudad y no puede llegar a tiempo.</div>
                    <div className="bubble-meta" style={{ textAlign: "right" }}>tú · 10:51</div>
                    <div className="bubble ai fade-swap">
                      Entendido. Descarto a {candidate.name} y paso al siguiente candidato. Te aviso si surge otra coincidencia.
                    </div>
                  </React.Fragment>
                )}
                {showChatPos && (
                  <React.Fragment>
                    <div className="bubble user pos fade-swap">Confirmado. {candidate.name} acepta y está en camino al hospital.</div>
                    <div className="bubble-meta" style={{ textAlign: "right" }}>tú · 11:02</div>
                    <div className="bubble ai fade-swap">
                      ¡Excelente! He notificado al hospital donante y generado el acta del caso. Coordina el traslado del órgano.
                    </div>
                  </React.Fragment>
                )}
              </div>
              {showChatNeg && step === 3 && (
                <div className="reply-row fade-swap">
                  <div className="reply-btn pos">Sí, acepta</div>
                  <div className="reply-btn neg">No disponible</div>
                </div>
              )}
              <div className="chat-input">
                <Icon name="send" size={11} color="var(--muted)" />
                <span>Escribir respuesta…</span>
              </div>
            </div>
          </React.Fragment>
        )}
      </div>
    </div>
  );
}

/* ──────────────── CenatraTimeline ──────────────── */
function CenatraTimeline({ step }) {
  // Each node represents an event; 8 events laid across the axis
  const nodes = [
    { label: "Petición registrada", time: "10:42", at: 0,  doneAt: 1 },
    { label: "Análisis IA · 3 candidatos", time: "10:43", at: 1, doneAt: 2 },
    { label: "Notif. al coord. de Cand. #1", time: "10:46", at: 2, doneAt: 3 },
    { label: "Coord. contacta paciente", time: "10:48", at: 3, doneAt: 4 },
    { label: "Descarte: no disponible", time: "10:52", at: 4, doneAt: 5 },
    { label: "Notif. al coord. de Cand. #2", time: "10:54", at: 5, doneAt: 6 },
    { label: "Match confirmado", time: "11:02", at: 6, doneAt: 7 },
    { label: "Acta · caso cerrado", time: "11:04", at: 7, doneAt: 99 },
  ];
  const completed = step;
  // axis fill width as percent based on completed
  const positions = nodes.map((_, i) => (i / (nodes.length - 1)) * 100);
  const fill = positions[Math.min(completed, nodes.length - 1)];

  return (
    <div className="timeline">
      <div className="timeline-axis" />
      <div className="timeline-axis-fill" style={{ width: `${fill}%` }} />
      {nodes.map((n, i) => {
        const isMatch = i === 6 && step >= 7;
        const isDone = step > n.at;
        const isActive = step === n.at && !isMatch;
        return (
          <div key={i} className={`tl-node ${isDone ? "done" : ""} ${isActive ? "active" : ""} ${isMatch ? "match" : ""}`} style={{ left: `${positions[i]}%` }}>
            <div className="tl-dot" />
            <div className="tl-label">{n.label}</div>
            <div className="tl-time">{n.time}</div>
          </div>
        );
      })}
    </div>
  );
}

/* Export */
Object.assign(window, { Icon, DonorPhone, ReceiverPhone, CenatraTimeline, StatusBar });
