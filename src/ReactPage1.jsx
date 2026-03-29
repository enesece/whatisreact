import { useState } from "react";
import { useTranslation } from "react-i18next";


function ComponentDiagram() {
  const { t } = useTranslation();
  return (
    <div style={{ background: "#0a0f1e", border: "1px solid #1e3a5f", borderRadius: 14, padding: 24, marginTop: 20 }}>
      <div style={{ fontSize: 11, color: "#4a9eff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontFamily: "monospace" }}>
        {t('page1.diagrams.appTitle')}
      </div>
      {/* App */}
      <div style={{ border: "2px solid #4a9eff", borderRadius: 10, padding: "10px 14px", marginBottom: 8, background: "#0d1b2e" }}>
        <span style={{ color: "#4a9eff", fontFamily: "monospace", fontSize: 13 }}>{"<App />"}</span>
        <span style={{ color: "#5a7a9a", fontSize: 12, marginLeft: 12 }}>{t('page1.diagrams.appLabel')}</span>
        <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
          {/* Navbar */}
          <div style={{ flex: 1, border: "2px solid #34d399", borderRadius: 8, padding: "8px 12px", background: "#0a1f17" }}>
            <div style={{ color: "#34d399", fontFamily: "monospace", fontSize: 12 }}>{"<Navbar />"}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              <div style={{ border: "1px solid #22543d", borderRadius: 4, padding: "4px 8px", background: "#0a1f17" }}>
                <span style={{ color: "#6ee7b7", fontFamily: "monospace", fontSize: 11 }}>{"<Logo />"}</span>
              </div>
              <div style={{ border: "1px solid #22543d", borderRadius: 4, padding: "4px 8px", background: "#0a1f17" }}>
                <span style={{ color: "#6ee7b7", fontFamily: "monospace", fontSize: 11 }}>{"<Menu />"}</span>
              </div>
            </div>
          </div>
          {/* Main */}
          <div style={{ flex: 2, border: "2px solid #f59e0b", borderRadius: 8, padding: "8px 12px", background: "#1f1400" }}>
            <div style={{ color: "#f59e0b", fontFamily: "monospace", fontSize: 12 }}>{"<Main />"}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              {["<Card />", "<Card />", "<Card />"].map((c, i) => (
                <div key={i} style={{ flex: 1, border: "1px solid #78350f", borderRadius: 4, padding: "4px 6px", background: "#1f1400" }}>
                  <span style={{ color: "#fcd34d", fontFamily: "monospace", fontSize: 10 }}>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{ fontSize: 12, color: "#4a5568", marginTop: 10, fontStyle: "italic" }}>
        {t('page1.diagrams.appFooter')}
      </div>
    </div>
  );
}

function JSXDiagram() {
  const { t } = useTranslation();
  return (
    <div style={{ background: "#0a0f1e", border: "1px solid #1e3a5f", borderRadius: 14, padding: 24, marginTop: 20 }}>
      <div style={{ fontSize: 11, color: "#4a9eff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontFamily: "monospace" }}>
        {t('page1.diagrams.jsxTitle')}
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontSize: 11, color: "#4ECDC4", marginBottom: 6, fontFamily: "monospace" }}>{t('page1.diagrams.jsxWrite')}</div>
          <pre style={{ background: "#0d1b2e", borderRadius: 8, padding: 14, fontSize: 12, color: "#e2e8f0", margin: 0, border: "1px solid #1e3a5f", lineHeight: 1.7 }}>
{t('page1.diagrams.jsxCode1')}
          </pre>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", color: "#4a9eff", fontSize: 20 }}>
          <div style={{ fontSize: 11, color: "#4a5568", marginBottom: 4, whiteSpace: "nowrap", fontFamily: "monospace" }}>{t('page1.diagrams.jsxBabel')}</div>
          →
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontSize: 11, color: "#f59e0b", marginBottom: 6, fontFamily: "monospace" }}>{t('page1.diagrams.jsxSee')}</div>
          <pre style={{ background: "#1f1400", borderRadius: 8, padding: 14, fontSize: 12, color: "#fcd34d", margin: 0, border: "1px solid #78350f", lineHeight: 1.7 }}>
{t('page1.diagrams.jsxCode2')}
          </pre>
        </div>
      </div>
      <div style={{ fontSize: 12, color: "#4a5568", marginTop: 12, fontStyle: "italic" }}>
        {t('page1.diagrams.jsxFooter')}
      </div>
    </div>
  );
}

function PropsDiagram() {
  const { t } = useTranslation();
  return (
    <div style={{ background: "#0a0f1e", border: "1px solid #1e3a5f", borderRadius: 14, padding: 24, marginTop: 20 }}>
      <div style={{ fontSize: 11, color: "#4a9eff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontFamily: "monospace" }}>
        {t('page1.diagrams.propsTitle')}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 0, flexWrap: "wrap" }}>
        {/* Parent */}
        <div style={{ border: "2px solid #A78BFA", borderRadius: 10, padding: 16, background: "#12082e", minWidth: 160 }}>
          <div style={{ color: "#A78BFA", fontFamily: "monospace", fontSize: 13, marginBottom: 8 }}>{t('page1.diagrams.propsParent')}</div>
          <div style={{ background: "#1a0f3d", borderRadius: 6, padding: "8px 12px", fontSize: 12, fontFamily: "monospace", color: "#c4b5fd" }}>
            {t('page1.diagrams.propsCode1')}<br />
            {t('page1.diagrams.propsCode2')}<br />
            {t('page1.diagrams.propsCode3')}
          </div>
        </div>

        {/* Ok */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "0 16px" }}>
          <div style={{ fontSize: 11, color: "#A78BFA", fontFamily: "monospace", marginBottom: 4 }}>{t('page1.diagrams.propsArrowText')}</div>
          <div style={{ fontSize: 24, color: "#A78BFA" }}>→</div>
          <div style={{ fontSize: 10, color: "#4a5568", fontFamily: "monospace", marginTop: 4, textAlign: "center", whiteSpace: "pre-line" }}>{t('page1.diagrams.propsArrow')}</div>
        </div>

        {/* Child */}
        <div style={{ border: "2px solid #6d28d9", borderRadius: 10, padding: 16, background: "#0e0822", minWidth: 160 }}>
          <div style={{ color: "#8b5cf6", fontFamily: "monospace", fontSize: 13, marginBottom: 8 }}>{t('page1.diagrams.propsChild')}</div>
          <div style={{ background: "#120d2e", borderRadius: 6, padding: "8px 12px", fontSize: 12, fontFamily: "monospace", color: "#a78bfa" }}>
            {t('page1.diagrams.propsCode4')}<br />
            {t('page1.diagrams.propsCode5')}<br />
            {t('page1.diagrams.propsCode6')}
          </div>
          <div style={{ marginTop: 8, background: "#0e0822", borderRadius: 4, padding: "6px 10px", border: "1px solid #4a1d96", fontSize: 11, color: "#7c3aed", whiteSpace: "pre-line" }}>
            {t('page1.diagrams.propsError')}
          </div>
        </div>
      </div>
    </div>
  );
}

function StateDiagram() {
  const { t } = useTranslation();
  const [val, setVal] = useState(0);
  return (
    <div style={{ background: "#0a0f1e", border: "1px solid #1e3a5f", borderRadius: 14, padding: 24, marginTop: 20 }}>
      <div style={{ fontSize: 11, color: "#4a9eff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontFamily: "monospace" }}>
        {t('page1.diagrams.stateTitle')}
      </div>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#1f1200", border: "2px solid #f59e0b", borderRadius: 10, padding: 16 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "#92400e", fontFamily: "monospace", marginBottom: 8 }}>state: {t('page1.diagrams.stateLabel')}</div>
              <div style={{ fontSize: 40, fontWeight: 900, color: "#f59e0b", fontFamily: "monospace", lineHeight: 1 }}>{val}</div>
            </div>
            <div style={{ flex: 1, borderLeft: "1px solid #78350f", paddingLeft: 12 }}>
              <button onClick={() => setVal(v => v + 1)} style={{ display: "block", width: "100%", marginBottom: 8, padding: "8px 12px", background: "#f59e0b22", border: "1px solid #f59e0b", borderRadius: 6, color: "#f59e0b", cursor: "pointer", fontFamily: "monospace", fontSize: 13 }}>
                {t('page1.diagrams.stateBtn1')}
              </button>
              <button onClick={() => setVal(v => v - 1)} style={{ display: "block", width: "100%", marginBottom: 8, padding: "8px 12px", background: "#ef444422", border: "1px solid #ef4444", borderRadius: 6, color: "#ef4444", cursor: "pointer", fontFamily: "monospace", fontSize: 13 }}>
                {t('page1.diagrams.stateBtn2')}
              </button>
              <button onClick={() => setVal(0)} style={{ display: "block", width: "100%", padding: "8px 12px", background: "#6b728022", border: "1px solid #6b7280", borderRadius: 6, color: "#9ca3af", cursor: "pointer", fontFamily: "monospace", fontSize: 13 }}>
                {t('page1.diagrams.stateBtn3')}
              </button>
            </div>
          </div>
          <div style={{ fontSize: 11, color: "#4a5568", marginTop: 8, fontStyle: "italic" }}>
            {t('page1.diagrams.stateFooter')}
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{ fontSize: 11, color: "#f59e0b", fontFamily: "monospace", marginBottom: 8 }}>{t('page1.diagrams.stateCycle')}</div>
          {t('page1.diagrams.stateSteps', { returnObjects: true }).map((label, i) => {
            const color = ["#4a9eff", "#A78BFA", "#f59e0b", "#34d399", "#f87171"][i];
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: `${color}22`, border: `1px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color, fontWeight: "bold", flexShrink: 0 }}>{i + 1}</div>
                <div style={{ fontSize: 12, color: "#94a3b8" }}>{label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function UseEffectDiagram() {
  const { t } = useTranslation();
  return (
    <div style={{ background: "#0a0f1e", border: "1px solid #1e3a5f", borderRadius: 14, padding: 24, marginTop: 20 }}>
      <div style={{ fontSize: 11, color: "#4a9eff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontFamily: "monospace" }}>
        {t('page1.diagrams.effectTitle')}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {t('page1.diagrams.effectBoxes', { returnObjects: true }).map((box, i) => {
          const color = ["#ef4444", "#34d399", "#4a9eff"][i];
          return (
            <div key={i} style={{ background: "#0d1117", borderRadius: 10, padding: 14, border: `1px solid ${color}44` }}>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-start" }}>
                <div style={{ flex: 2, minWidth: 200 }}>
                  <pre style={{ margin: 0, fontSize: 12, color, fontFamily: "monospace", background: `${color}11`, borderRadius: 6, padding: "6px 10px" }}>{box.code}</pre>
                  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 6 }}>{box.when}</div>
                  <div style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>{box.usage}</div>
                </div>
                <div style={{ flex: 1, minWidth: 140 }}>
                  <div style={{ fontSize: 10, color: "#4a5568", fontFamily: "monospace", marginBottom: 6 }}>{t('page1.diagrams.effectWhen')}</div>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                    {box.timeline.map((tItem, idx) => (
                      <span key={idx} style={{ fontSize: 10, background: `${color}18`, border: `1px solid ${color}44`, color, borderRadius: 4, padding: "2px 6px", fontFamily: "monospace" }}>{tItem}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── KOD KISMI ────────────────────────────────────────────────────

function CodeBlock({ code }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const colorize = (line) => {
    if (line.trim().startsWith("//") || line.trim().startsWith("{/*")) {
      return <span style={{ color: "#4a5568", fontStyle: "italic" }}>{line}</span>;
    }
    return <span style={{ color: "#e2e8f0" }}>{line}</span>;
  };

  return (
    <div style={{ position: "relative", marginTop: 16 }}>
      <pre style={{ background: "#060d16", border: "1px solid #1a2744", borderRadius: 12, padding: "20px 20px 20px 20px", overflowX: "auto", fontSize: 13, lineHeight: 1.8, color: "#e2e8f0", fontFamily: "'Courier New', monospace", margin: 0 }}>
        {code.split("\n").map((line, i) => (
          <div key={i}>{colorize(line)}</div>
        ))}
      </pre>
      <button
        onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
        style={{ position: "absolute", top: 12, right: 12, background: copied ? "#22c55e22" : "#1a2744", border: `1px solid ${copied ? "#22c55e" : "#2d3f6b"}`, borderRadius: 6, color: copied ? "#22c55e" : "#64748b", fontSize: 11, padding: "4px 12px", cursor: "pointer", fontFamily: "monospace", transition: "all 0.2s" }}
      >
        {copied ? t('page1.code.copied') : t('page1.code.copy')}
      </button>
    </div>
  );
}

// ─── ANA UYGULAMA ───────────────────────────────────────────────────────────

export default function ReactRehberi() {
  const { t } = useTranslation();
  const [activeId, setActiveId] = useState(1);

  // ─── KONU VERİLERİ ─────────
  const topics = [
    {
      id: 1,
      number: "01",
      title: t('page1.t1.title'),
      color: "#4a9eff",
      diagram: <ComponentDiagram />,
      sections: [
        {
          heading: t('page1.t1.s1h'),
          body: t('page1.t1.s1b')
        },
        {
          heading: t('page1.t1.s2h'),
          body: t('page1.t1.s2b'),
          code: t('page1.t1.s2c')
        },
        {
          heading: t('page1.t1.s3h'),
          body: t('page1.t1.s3b'),
          code: t('page1.t1.s3c')
        }
      ]
    },
    {
      id: 2,
      number: "02",
      title: t('page1.t2.title'),
      color: "#4ECDC4",
      diagram: <JSXDiagram />,
      sections: [
        {
          heading: t('page1.t2.s1h'),
          body: t('page1.t2.s1b')
        },
        {
          heading: t('page1.t2.s2h'),
          body: t('page1.t2.s2b'),
          code: t('page1.t2.s2c')
        },
        {
          heading: t('page1.t2.s3h'),
          body: t('page1.t2.s3b'),
          code: t('page1.t2.s3c')
        }
      ]
    },
    {
      id: 3,
      number: "03",
      title: t('page1.t3.title'),
      color: "#A78BFA",
      diagram: <PropsDiagram />,
      sections: [
        {
          heading: t('page1.t3.s1h'),
          body: t('page1.t3.s1b')
        },
        {
          heading: t('page1.t3.s2h'),
          body: t('page1.t3.s2b'),
          code: t('page1.t3.s2c')
        },
        {
          heading: t('page1.t3.s3h'),
          body: t('page1.t3.s3b'),
          code: t('page1.t3.s3c')
        }
      ]
    },
    {
      id: 4,
      number: "04",
      title: t('page1.t4.title'),
      color: "#F59E0B",
      diagram: <StateDiagram />,
      sections: [
        {
          heading: t('page1.t4.s1h'),
          body: t('page1.t4.s1b')
        },
        {
          heading: t('page1.t4.s2h'),
          body: t('page1.t4.s2b'),
          code: t('page1.t4.s2c')
        },
        {
          heading: t('page1.t4.s3h'),
          body: t('page1.t4.s3b'),
          code: t('page1.t4.s3c')
        }
      ]
    },
    {
      id: 5,
      number: "05",
      title: t('page1.t5.title'),
      color: "#34D399",
      diagram: <UseEffectDiagram />,
      sections: [
        {
          heading: t('page1.t5.s1h'),
          body: t('page1.t5.s1b')
        },
        {
          heading: t('page1.t5.s2h'),
          body: t('page1.t5.s2b'),
          code: t('page1.t5.s2c')
        },
        {
          heading: t('page1.t5.s3h'),
          body: t('page1.t5.s3b'),
          code: t('page1.t5.s3c')
        }
      ]
    }
  ];

  const active = topics.find(topic => topic.id === activeId);

  return (
    <div style={{ minHeight: "100vh", background: "#030712", color: "#e2e8f0", fontFamily: "'Georgia', serif", display: "flex", flexDirection: "column" }}>
      {/* HEADER */}
      <div style={{ borderBottom: "1px solid #0f172a", padding: "16px 28px", display: "flex", alignItems: "center", gap: 14, background: "#040b14" }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg, #61DAFB22, #21a1c422)", border: "1px solid #61DAFB44", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>⚛</div>
        <div>
          <div style={{ fontSize: 16, fontWeight: "700", color: "#f1f5f9", fontFamily: "system-ui", letterSpacing: "-0.02em" }}>{t('page1.title')}</div>
          <div style={{ fontSize: 11, color: "#334155", fontFamily: "monospace" }}>{t('page1.subtitle')}</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          {topics.map(topic => (
            <button key={topic.id} onClick={() => setActiveId(topic.id)} style={{ width: 8, height: 8, borderRadius: "50%", background: activeId === topic.id ? topic.color : "#1e293b", border: "none", cursor: "pointer", padding: 0, transition: "all 0.2s" }} />
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        {/* SIDEBAR */}
        <div style={{ width: 210, minWidth: 210, borderRight: "1px solid #0f172a", padding: "20px 12px", background: "#040b14", display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontSize: 9, color: "#334155", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "monospace", marginBottom: 8, padding: "0 6px" }}>{t('page1.topicsLabel')}</div>
          {topics.map(topic => (
            <button key={topic.id} onClick={() => setActiveId(topic.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: activeId === topic.id ? `${topic.color}12` : "transparent", border: `1px solid ${activeId === topic.id ? topic.color + "55" : "transparent"}`, borderRadius: 8, cursor: "pointer", textAlign: "left", transition: "all 0.2s", width: "100%" }}>
              <span style={{ fontSize: 10, fontFamily: "monospace", color: topic.color, minWidth: 20, fontWeight: "bold" }}>{topic.number}</span>
              <span style={{ fontSize: 13, color: activeId === topic.id ? "#f1f5f9" : "#475569", fontFamily: "system-ui", fontWeight: activeId === topic.id ? "600" : "400" }}>{topic.title}</span>
            </button>
          ))}

          <div style={{ marginTop: "auto", padding: 12, background: "#060d16", borderRadius: 10, border: "1px solid #0f172a" }}>
            <div style={{ fontSize: 9, color: "#334155", fontFamily: "monospace", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>{t('page1.inPart2')}</div>
            {t('page1.part2Topics', { returnObjects: true }).map(tStr => (
              <div key={tStr} style={{ fontSize: 11, color: "#1e3a5f", fontFamily: "system-ui", marginBottom: 4 }}>{tStr}</div>
            ))}
          </div>
        </div>

        {/* İÇERİK */}
        <div style={{ flex: 1, overflowY: "auto", padding: "36px 40px" }}>
          {/* Başlık */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ fontFamily: "monospace", fontSize: 11, color: active.color, background: `${active.color}15`, border: `1px solid ${active.color}44`, borderRadius: 5, padding: "2px 10px" }}>{active.number}</span>
            </div>
            <h1 style={{ fontSize: 30, fontWeight: "700", color: "#f8fafc", margin: 0, letterSpacing: "-0.03em", fontFamily: "system-ui" }}>
              {active.title}
            </h1>
            <div style={{ height: 3, width: 60, background: `linear-gradient(90deg, ${active.color}, transparent)`, borderRadius: 2, marginTop: 12 }} />
          </div>

          {/* Diyagram */}
          {active.diagram}

          {/* Bölümler */}
          {active.sections.map((section, i) => (
            <div key={i} style={{ marginTop: 36 }}>
              <h2 style={{ fontSize: 17, fontWeight: "700", color: "#cbd5e1", margin: "0 0 14px 0", fontFamily: "system-ui", paddingLeft: 14, borderLeft: `3px solid ${active.color}` }}>
                {section.heading}
              </h2>
              <div style={{ paddingLeft: 0 }}>
                {section.body.split("\n\n").map((para, j) => (
                  <p key={j} style={{ fontSize: 15, lineHeight: 1.85, color: "#94a3b8", margin: "0 0 16px 0", fontFamily: "system-ui" }}>
                    {para.trim()}
                  </p>
                ))}
              </div>
              {section.code && <CodeBlock code={section.code} />}
            </div>
          ))}

          {/* Navigasyon */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 48, paddingTop: 24, borderTop: "1px solid #0f172a" }}>
            <button
              onClick={() => setActiveId(p => Math.max(1, p - 1))}
              disabled={activeId === 1}
              style={{ padding: "10px 22px", background: activeId === 1 ? "transparent" : "#0f172a", border: `1px solid ${activeId === 1 ? "#0f172a" : "#1e293b"}`, borderRadius: 8, color: activeId === 1 ? "#1e293b" : "#64748b", cursor: activeId === 1 ? "not-allowed" : "pointer", fontSize: 13, fontFamily: "system-ui" }}
            >
              {t('page1.prev')}
            </button>
            <span style={{ fontSize: 12, color: "#334155", fontFamily: "monospace", alignSelf: "center" }}>{activeId} / {topics.length}</span>
            <button
              onClick={() => setActiveId(p => Math.min(5, p + 1))}
              disabled={activeId === 5}
              style={{ padding: "10px 22px", background: activeId === 5 ? "transparent" : `${active.color}22`, border: `1px solid ${activeId === 5 ? "#0f172a" : active.color + "88"}`, borderRadius: 8, color: activeId === 5 ? "#1e293b" : active.color, cursor: activeId === 5 ? "not-allowed" : "pointer", fontSize: 13, fontFamily: "system-ui", fontWeight: "600" }}
            >
              {t('page1.next')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}