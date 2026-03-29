import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";


function EventDiagram() {
  const { t } = useTranslation();
  const [log, setLog] = useState([]);
  
  const addLog = (msg) => setLog(prev => [msg, ...prev].slice(0, 4));

  return (
    <div style={{ background: "#0a0f1e", border: "1px solid #1e3a5f", borderRadius: 14, padding: 24, marginTop: 20 }}>
      <div style={{ fontSize: 11, color: "#4a9eff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontFamily: "monospace" }}>
        {t('page2.diagrams.eventTitle')}
      </div>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace", marginBottom: 10 }}>{t('page2.diagrams.eventTrigger')}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <button onClick={() => addLog(t('page2.diagrams.eventBtnClickLog'))} style={{ padding: "10px 16px", background: "#FF6B3522", border: "1px solid #FF6B35", borderRadius: 8, color: "#FF6B35", cursor: "pointer", fontFamily: "monospace", fontSize: 13, textAlign: "left" }}>
              {t('page2.diagrams.eventBtnClick')}
            </button>
            <input
              onFocus={() => addLog(t('page2.diagrams.eventInputFocusLog'))}
              onBlur={() => addLog(t('page2.diagrams.eventInputBlurLog'))}
              onChange={e => addLog(`${t('page2.diagrams.eventInputChangeLog')} "${e.target.value}"`)}
              placeholder={t('page2.diagrams.eventInputPlaceholder')}
              style={{ padding: "10px 14px", background: "#0d1b2e", border: "1px solid #1e3a5f", borderRadius: 8, color: "#e2e8f0", fontFamily: "monospace", fontSize: 13 }}
            />
            <div
              onMouseEnter={() => addLog(t('page2.diagrams.eventHoverEnterLog'))}
              onMouseLeave={() => addLog(t('page2.diagrams.eventHoverLeaveLog'))}
              style={{ padding: "10px 16px", background: "#34D39922", border: "1px solid #34D399", borderRadius: 8, color: "#34D399", fontFamily: "monospace", fontSize: 13, cursor: "default", textAlign: "center" }}
            >
              {t('page2.diagrams.eventHoverText')}
            </div>
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace", marginBottom: 10 }}>{t('page2.diagrams.eventLogLabel')}</div>
          <div style={{ background: "#060d16", borderRadius: 8, padding: 12, minHeight: 120, border: "1px solid #0f172a" }}>
            {log.length === 0 && <div style={{ fontSize: 12, color: "#1e293b", fontFamily: "monospace" }}>{t('page2.diagrams.eventNoLog')}</div>}
            {log.map((l, i) => (
              <div key={i} style={{ fontSize: 12, color: i === 0 ? "#e2e8f0" : "#334155", fontFamily: "monospace", marginBottom: 4, transition: "color 0.3s" }}>{l}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ConditionalDiagram() {
  const { t } = useTranslation();
  const [durum, setDurum] = useState("yukleniyor");
  return (
    <div style={{ background: "#0a0f1e", border: "1px solid #1e3a5f", borderRadius: 14, padding: 24, marginTop: 20 }}>
      <div style={{ fontSize: 11, color: "#4a9eff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontFamily: "monospace" }}>
        {t('page2.diagrams.condTitle')}
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {["yukleniyor", "hata", "bos", "dolu"].map(d => (
          <button key={d} onClick={() => setDurum(d)} style={{ padding: "6px 14px", background: durum === d ? "#A78BFA22" : "#0d1b2e", border: `1px solid ${durum === d ? "#A78BFA" : "#1e3a5f"}`, borderRadius: 6, color: durum === d ? "#A78BFA" : "#4a5568", cursor: "pointer", fontFamily: "monospace", fontSize: 12 }}>
            {t(`page2.diagrams.condBtn_${d}`)}
          </button>
        ))}
      </div>
      <div style={{ background: "#060d16", borderRadius: 10, padding: 20, border: "1px solid #0f172a", minHeight: 80, display: "flex", alignItems: "center" }}>
        {durum === "yukleniyor" && <div style={{ color: "#f59e0b", fontFamily: "monospace", fontSize: 14 }}>{t('page2.diagrams.condStateLoad')}</div>}
        {durum === "hata" && <div style={{ color: "#ef4444", fontFamily: "monospace", fontSize: 14 }}>{t('page2.diagrams.condStateErr')}</div>}
        {durum === "bos" && <div style={{ color: "#4a5568", fontFamily: "monospace", fontSize: 14 }}>{t('page2.diagrams.condStateEmpty')}</div>}
        {durum === "dolu" && (
          <div>
            <div style={{ color: "#34d399", fontFamily: "monospace", fontSize: 14, marginBottom: 8 }}>{t('page2.diagrams.condStateSucc')}</div>
            {["Ahmet Yılmaz", "Zeynep Kaya", "Can Demir"].map(u => (
              <div key={u} style={{ fontSize: 13, color: "#94a3b8", fontFamily: "system-ui", padding: "4px 0", borderBottom: "1px solid #0f172a" }}>{u}</div>
            ))}
          </div>
        )}
      </div>
      <div style={{ fontSize: 11, color: "#334155", marginTop: 10, fontFamily: "monospace" }}>
        {t('page2.diagrams.condFooter')}
      </div>
    </div>
  );
}

function ListsDiagram() {
  const { t } = useTranslation();
  const [items, setItems] = useState([
    { id: 1, isim: "React" },
    { id: 2, isim: "JavaScript" },
    { id: 3, isim: "CSS" },
  ]);
  const [sonrakiId, setSonrakiId] = useState(4);

  const ekle = () => {
    setItems(prev => [...prev, { id: sonrakiId, isim: `${t('page2.diagrams.listNewItem')} ${sonrakiId}` }]);
    setSonrakiId(n => n + 1);
  };

  const sil = (id) => setItems(prev => prev.filter(i => i.id !== id));

  return (
    <div style={{ background: "#0a0f1e", border: "1px solid #1e3a5f", borderRadius: 14, padding: 24, marginTop: 20 }}>
      <div style={{ fontSize: 11, color: "#4a9eff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontFamily: "monospace" }}>
        {t('page2.diagrams.listTitle')}
      </div>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace", marginBottom: 8 }}>{t('page2.diagrams.listManage')}</div>
          {items.map(item => (
            <div key={item.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", background: "#0d1b2e", borderRadius: 6, marginBottom: 6, border: "1px solid #1e3a5f" }}>
              <div>
                <span style={{ fontSize: 10, color: "#4a9eff", fontFamily: "monospace", background: "#4a9eff18", padding: "1px 6px", borderRadius: 3, marginRight: 8 }}>key={item.id}</span>
                <span style={{ fontSize: 13, color: "#e2e8f0", fontFamily: "system-ui" }}>{item.isim}</span>
              </div>
              <button onClick={() => sil(item.id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 14 }}>✕</button>
            </div>
          ))}
          <button onClick={ekle} style={{ width: "100%", padding: "8px", background: "#4a9eff18", border: "1px dashed #4a9eff55", borderRadius: 6, color: "#4a9eff", cursor: "pointer", fontFamily: "monospace", fontSize: 12, marginTop: 4 }}>
            {t('page2.diagrams.listAddBtn')}
          </button>
        </div>
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace", marginBottom: 8 }}>{t('page2.diagrams.listReactSees')}</div>
          <pre style={{ background: "#060d16", borderRadius: 8, padding: 12, fontSize: 11, color: "#64748b", fontFamily: "monospace", margin: 0, border: "1px solid #0f172a", lineHeight: 1.8 }}>
{t('page2.diagrams.listCode')}
          </pre>
        </div>
      </div>
    </div>
  );
}

function FormsDiagram() {
  const { t } = useTranslation();
  const [deger, setDeger] = useState("");
  const maxLen = 30;
  return (
    <div style={{ background: "#0a0f1e", border: "1px solid #1e3a5f", borderRadius: 14, padding: 24, marginTop: 20 }}>
      <div style={{ fontSize: 11, color: "#4a9eff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontFamily: "monospace" }}>
        {t('page2.diagrams.formsTitle')}
      </div>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace", marginBottom: 8 }}>{t('page2.diagrams.formsInputLabel')}</div>
          <input
            value={deger}
            onChange={e => setDeger(e.target.value.slice(0, maxLen))}
            placeholder={t('page2.diagrams.formsPlaceholder')}
            style={{ width: "100%", padding: "12px 14px", background: "#0d1b2e", border: `1px solid ${deger.length === maxLen ? "#ef4444" : "#1e3a5f"}`, borderRadius: 8, color: "#e2e8f0", fontFamily: "system-ui", fontSize: 14, boxSizing: "border-box", outline: "none" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span style={{ fontSize: 11, color: deger.length === maxLen ? "#ef4444" : "#334155", fontFamily: "monospace" }}>
              {deger.length === maxLen ? t('page2.diagrams.formsLimitWarn') : `${deger.length}/${maxLen} ${t('page2.diagrams.formsCharCount')}`}
            </span>
            <button onClick={() => setDeger("")} style={{ fontSize: 11, color: "#4a5568", background: "none", border: "none", cursor: "pointer", fontFamily: "monospace" }}>{t('page2.diagrams.formsClearBtn')}</button>
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace", marginBottom: 8 }}>{t('page2.diagrams.formsStateLabel')}</div>
          <div style={{ background: "#060d16", borderRadius: 8, padding: 12, border: "1px solid #0f172a", minHeight: 60, wordBreak: "break-all" }}>
            <span style={{ fontSize: 11, color: "#4a9eff", fontFamily: "monospace" }}>value = </span>
            <span style={{ fontSize: 13, color: "#34d399", fontFamily: "monospace" }}>"{deger}"</span>
          </div>
          <div style={{ fontSize: 11, color: "#334155", marginTop: 8, fontFamily: "monospace", lineHeight: 1.6, whiteSpace: "pre-line" }}>
            {t('page2.diagrams.formsFooter')}
          </div>
        </div>
      </div>
    </div>
  );
}

function LifecycleDiagram() {
  const { t } = useTranslation();
  return (
    <div style={{ background: "#0a0f1e", border: "1px solid #1e3a5f", borderRadius: 14, padding: 24, marginTop: 20 }}>
      <div style={{ fontSize: 11, color: "#4a9eff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontFamily: "monospace" }}>
        {t('page2.diagrams.lcTitle')}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {[
          {
            phase: "MOUNT", label: t('page2.diagrams.lcMountPhase'), color: "#34d399", bg: "#0a1f17",
            steps: [
              { icon: "1", text: t('page2.diagrams.lcMount1'), sub: t('page2.diagrams.lcMount1Sub') },
              { icon: "2", text: t('page2.diagrams.lcMount2'), sub: t('page2.diagrams.lcMount2Sub') },
            ]
          },
          {
            phase: "UPDATE", label: t('page2.diagrams.lcUpdatePhase'), color: "#f59e0b", bg: "#1f1200",
            steps: [
              { icon: "3", text: t('page2.diagrams.lcUpdate1'), sub: t('page2.diagrams.lcUpdate1Sub') },
              { icon: "4", text: t('page2.diagrams.lcUpdate2'), sub: t('page2.diagrams.lcUpdate2Sub') },
              { icon: "5", text: t('page2.diagrams.lcUpdate3'), sub: t('page2.diagrams.lcUpdate3Sub') },
            ]
          },
          {
            phase: "UNMOUNT", label: t('page2.diagrams.lcUnmountPhase'), color: "#ef4444", bg: "#1f0a0a",
            steps: [
              { icon: "6", text: t('page2.diagrams.lcUnmount1'), sub: t('page2.diagrams.lcUnmount1Sub') },
              { icon: "7", text: t('page2.diagrams.lcUnmount2'), sub: t('page2.diagrams.lcUnmount2Sub') },
            ]
          }
        ].map(({ phase, label, color, bg, steps }, pi) => (
          <div key={phase}>
            <div style={{ display: "flex", alignItems: "stretch", gap: 0 }}>
              <div style={{ width: 100, background: bg, border: `1px solid ${color}44`, borderRadius: pi === 0 ? "8px 0 0 0" : pi === 2 ? "0 0 0 8px" : "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "14px 8px", flexShrink: 0 }}>
                <div style={{ fontSize: 10, color, fontFamily: "monospace", fontWeight: "bold", letterSpacing: "0.1em" }}>{phase}</div>
                <div style={{ fontSize: 12, color: color + "99", fontFamily: "system-ui", marginTop: 4 }}>{label}</div>
              </div>
              <div style={{ flex: 1, background: "#060d16", border: `1px solid #0f172a`, borderLeft: "none", borderRadius: pi === 0 ? "0 8px 0 0" : pi === 2 ? "0 0 8px 0" : "0", padding: "14px 16px" }}>
                {steps.map(({ icon, text, sub }) => (
                  <div key={icon} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 8 }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: `${color}22`, border: `1px solid ${color}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color, fontFamily: "monospace", flexShrink: 0, marginTop: 1 }}>{icon}</div>
                    <div>
                      <div style={{ fontSize: 13, color: "#cbd5e1", fontFamily: "system-ui" }}>{text}</div>
                      <div style={{ fontSize: 11, color: "#334155", fontFamily: "monospace", marginTop: 2 }}>{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {pi < 2 && <div style={{ height: 1, background: "#0f172a" }} />}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── KOD BLOĞU ─────────────────────────────────────────────────────────────

function CodeBlock({ code }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ position: "relative", marginTop: 16 }}>
      <pre style={{ background: "#060d16", border: "1px solid #1a2744", borderRadius: 12, padding: "20px", overflowX: "auto", fontSize: 13, lineHeight: 1.8, color: "#e2e8f0", fontFamily: "'Courier New', monospace", margin: 0 }}>
        {code.split("\n").map((line, i) => (
          <div key={i} style={{ color: line.trim().startsWith("//") || line.trim().startsWith("{/*") ? "#4a5568" : "#e2e8f0", fontStyle: line.trim().startsWith("//") || line.trim().startsWith("{/*") ? "italic" : "normal" }}>
            {line}
          </div>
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

export default function ReactRehberi2() {
  const { t } = useTranslation();
  const [activeId, setActiveId] = useState(6);

  // ─── KONU VERİLERİ ─────────
  const topics = [
    {
      id: 6,
      number: "06",
      title: t('page2.t6.title'),
      color: "#FF6B35",
      diagram: <EventDiagram />,
      sections: [
        {
          heading: t('page2.t6.s1h'),
          body: t('page2.t6.s1b')
        },
        {
          heading: t('page2.t6.s2h'),
          body: t('page2.t6.s2b'),
          code: t('page2.t6.s2c')
        },
        {
          heading: t('page2.t6.s3h'),
          body: t('page2.t6.s3b'),
          code: t('page2.t6.s3c')
        }
      ]
    },
    {
      id: 7,
      number: "07",
      title: t('page2.t7.title'),
      color: "#A78BFA",
      diagram: <ConditionalDiagram />,
      sections: [
        {
          heading: t('page2.t7.s1h'),
          body: t('page2.t7.s1b')
        },
        {
          heading: t('page2.t7.s2h'),
          body: t('page2.t7.s2b'),
          code: t('page2.t7.s2c')
        },
        {
          heading: t('page2.t7.s3h'),
          body: t('page2.t7.s3b'),
          code: t('page2.t7.s3c')
        }
      ]
    },
    {
      id: 8,
      number: "08",
      title: t('page2.t8.title'),
      color: "#34D399",
      diagram: <ListsDiagram />,
      sections: [
        {
          heading: t('page2.t8.s1h'),
          body: t('page2.t8.s1b')
        },
        {
          heading: t('page2.t8.s2h'),
          body: t('page2.t8.s2b'),
          code: t('page2.t8.s2c')
        },
        {
          heading: t('page2.t8.s3h'),
          body: t('page2.t8.s3b'),
          code: t('page2.t8.s3c')
        }
      ]
    },
    {
      id: 9,
      number: "09",
      title: t('page2.t9.title'),
      color: "#F59E0B",
      diagram: <FormsDiagram />,
      sections: [
        {
          heading: t('page2.t9.s1h'),
          body: t('page2.t9.s1b')
        },
        {
          heading: t('page2.t9.s2h'),
          body: t('page2.t9.s2b'),
          code: t('page2.t9.s2c')
        },
        {
          heading: t('page2.t9.s3h'),
          body: t('page2.t9.s3b'),
          code: t('page2.t9.s3c')
        }
      ]
    },
    {
      id: 10,
      number: "10",
      title: t('page2.t10.title'),
      color: "#4a9eff",
      diagram: <LifecycleDiagram />,
      sections: [
        {
          heading: t('page2.t10.s1h'),
          body: t('page2.t10.s1b')
        },
        {
          heading: t('page2.t10.s2h'),
          body: t('page2.t10.s2b'),
          code: t('page2.t10.s2c')
        },
        {
          heading: t('page2.t10.s3h'),
          body: t('page2.t10.s3b'),
          code: t('page2.t10.s3c')
        }
      ]
    }
  ];

  const active = topics.find(t => t.id === activeId);

  return (
    <div style={{ minHeight: "100vh", background: "#030712", color: "#e2e8f0", fontFamily: "'Georgia', serif", display: "flex", flexDirection: "column" }}>
      {/* HEADER */}
      <div style={{ borderBottom: "1px solid #0f172a", padding: "16px 28px", display: "flex", alignItems: "center", gap: 14, background: "#040b14" }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg, #61DAFB22, #21a1c422)", border: "1px solid #61DAFB44", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>⚛</div>
        <div>
          <div style={{ fontSize: 16, fontWeight: "700", color: "#f1f5f9", fontFamily: "system-ui", letterSpacing: "-0.02em" }}>{t('page2.title')}</div>
          <div style={{ fontSize: 11, color: "#334155", fontFamily: "monospace" }}>{t('page2.subtitle')}</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          {topics.map(topic => (
            <button key={topic.id} onClick={() => setActiveId(topic.id)} style={{ width: 8, height: 8, borderRadius: "50%", background: activeId === topic.id ? topic.color : "#1e293b", border: "none", cursor: "pointer", padding: 0, transition: "all 0.2s" }} />
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flex: 1 }}>
        {/* SIDEBAR */}
        <div style={{ width: 210, minWidth: 210, borderRight: "1px solid #0f172a", padding: "20px 12px", background: "#040b14", display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontSize: 9, color: "#334155", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "monospace", marginBottom: 8, padding: "0 6px" }}>{t('page2.topicsLabel')}</div>
          {topics.map(topic => (
            <button key={topic.id} onClick={() => setActiveId(topic.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: activeId === topic.id ? `${topic.color}12` : "transparent", border: `1px solid ${activeId === topic.id ? topic.color + "55" : "transparent"}`, borderRadius: 8, cursor: "pointer", textAlign: "left", transition: "all 0.2s", width: "100%" }}>
              <span style={{ fontSize: 10, fontFamily: "monospace", color: topic.color, minWidth: 20, fontWeight: "bold" }}>{topic.number}</span>
              <span style={{ fontSize: 13, color: activeId === topic.id ? "#f1f5f9" : "#475569", fontFamily: "system-ui", fontWeight: activeId === topic.id ? "600" : "400" }}>{topic.title}</span>
            </button>
          ))}

          <div style={{ marginTop: "auto", padding: 12, background: "#060d16", borderRadius: 10, border: "1px solid #0f172a" }}>
            <div style={{ fontSize: 9, color: "#334155", fontFamily: "monospace", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>{t('page2.completedText')}</div>
            {t('page2.completedItems', { returnObjects: true }).map(tStr => (
              <div key={tStr} style={{ fontSize: 11, color: "#22c55e55", fontFamily: "system-ui", marginBottom: 4 }}>✓ {tStr}</div>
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
              {section.body.split("\n\n").map((para, j) => (
                <p key={j} style={{ fontSize: 15, lineHeight: 1.85, color: "#94a3b8", margin: "0 0 16px 0", fontFamily: "system-ui", whiteSpace: "pre-wrap" }}>
                  {para.trim()}
                </p>
              ))}
              {section.code && <CodeBlock code={section.code} />}
            </div>
          ))}

          {/* Navigasyon */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 48, paddingTop: 24, borderTop: "1px solid #0f172a" }}>
            <button
              onClick={() => setActiveId(p => Math.max(6, p - 1))}
              disabled={activeId === 6}
              style={{ padding: "10px 22px", background: activeId === 6 ? "transparent" : "#0f172a", border: `1px solid ${activeId === 6 ? "#0f172a" : "#1e293b"}`, borderRadius: 8, color: activeId === 6 ? "#1e293b" : "#64748b", cursor: activeId === 6 ? "not-allowed" : "pointer", fontSize: 13, fontFamily: "system-ui" }}
            >
              {t('page2.prev')}
            </button>
            <span style={{ fontSize: 12, color: "#334155", fontFamily: "monospace", alignSelf: "center" }}>{activeId - 5} / {topics.length}</span>
            {activeId < 10 ? (
              <button
                onClick={() => setActiveId(p => Math.min(10, p + 1))}
                style={{ padding: "10px 22px", background: `${active.color}22`, border: `1px solid ${active.color}88`, borderRadius: 8, color: active.color, cursor: "pointer", fontSize: 13, fontFamily: "system-ui", fontWeight: "600" }}
              >
                {t('page2.next')}
              </button>
            ) : (
              <div style={{ padding: "10px 22px", background: "#22c55e18", border: "1px solid #22c55e55", borderRadius: 8, color: "#22c55e", fontSize: 13, fontFamily: "system-ui", fontWeight: "600" }}>
                {t('page2.finishBtn')}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}