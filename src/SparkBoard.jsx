import { useState, useEffect, useRef, useMemo } from "react";

const TAGS = [
  "AI",
  "SaaS",
  "Content",
  "Startup",
  "Automation",
  "EdTech",
  "FinTech",
  "Health",
];
const TAG_COLORS = {
  AI: { bg: "#2d1b69", text: "#c4b5fd" },
  SaaS: { bg: "#0c3150", text: "#7dd3fc" },
  Content: { bg: "#1a3a2a", text: "#6ee7b7" },
  Startup: { bg: "#3b1f00", text: "#fcd34d" },
  Automation: { bg: "#3b1000", text: "#fb923c" },
  EdTech: { bg: "#1e1b4b", text: "#a5b4fc" },
  FinTech: { bg: "#064e3b", text: "#34d399" },
  Health: { bg: "#4c0519", text: "#fda4af" },
};
const STATUSES = ["Idea", "Planning", "Building", "Testing", "Done", "Dropped"];
const STATUS_META = {
  Idea: { color: "#60a5fa", bg: "#0c2340", emoji: "💡" },
  Planning: { color: "#fbbf24", bg: "#3b2500", emoji: "📋" },
  Building: { color: "#a78bfa", bg: "#2d1b69", emoji: "🔨" },
  Testing: { color: "#34d399", bg: "#064e3b", emoji: "🧪" },
  Done: { color: "#4ade80", bg: "#052e16", emoji: "✅" },
  Dropped: { color: "#f87171", bg: "#450a0a", emoji: "🗑️" },
};
const EMOJIS = [
  "🧠",
  "🚀",
  "💡",
  "⚡",
  "🔥",
  "🌟",
  "🎯",
  "🛠️",
  "📱",
  "🤖",
  "💰",
  "🌍",
  "🎨",
  "📊",
  "🔗",
];

const SAMPLE_IDEAS = [
  {
    id: 1,
    title: "AI Study Coach",
    desc: "Turns notes into quizzes automatically",
    tags: ["AI", "EdTech"],
    status: "Building",
    emoji: "🧠",
    demand: 4,
    difficulty: 3,
    profit: 4,
    problem: "Students waste hours rewriting notes manually.",
    solution:
      "Auto-convert lecture transcripts into flashcards and quizzes using AI.",
    features: [
      "Lecture upload",
      "AI flashcards",
      "Quiz generator",
      "Progress tracking",
    ],
    progress: { Research: true, Design: true, Prototype: false, Launch: false },
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: 2,
    title: "Habit AI Tracker",
    desc: "Predicts habit failures before they happen",
    tags: ["AI", "Health"],
    status: "Planning",
    emoji: "🔥",
    demand: 5,
    difficulty: 2,
    profit: 4,
    problem: "People break habits because they don't see warning signs.",
    solution: "ML model that analyzes patterns and sends proactive nudges.",
    features: ["Habit logging", "Failure prediction", "Smart reminders"],
    progress: {
      Research: true,
      Design: false,
      Prototype: false,
      Launch: false,
    },
    createdAt: Date.now() - 86400000 * 10,
  },
  {
    id: 3,
    title: "Prompt Marketplace",
    desc: "Buy and sell high-converting AI prompts",
    tags: ["SaaS", "AI"],
    status: "Idea",
    emoji: "💰",
    demand: 4,
    difficulty: 2,
    profit: 5,
    problem: "No good marketplace for vetted AI prompts.",
    solution: "Curated marketplace with ratings, previews and one-click use.",
    features: [
      "Prompt store",
      "Creator payouts",
      "Live preview",
      "Rating system",
    ],
    progress: {
      Research: false,
      Design: false,
      Prototype: false,
      Launch: false,
    },
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 4,
    title: "YT Shorts Generator",
    desc: "Turn long videos into viral short clips",
    tags: ["Content", "AI"],
    status: "Building",
    emoji: "🎨",
    demand: 5,
    difficulty: 3,
    profit: 5,
    problem: "Creators spend hours editing clips manually.",
    solution:
      "Auto-detect highlight moments and generate ready-to-post Shorts.",
    features: ["Video upload", "AI clipping", "Caption gen", "Auto-export"],
    progress: { Research: true, Design: true, Prototype: true, Launch: false },
    createdAt: Date.now() - 86400000 * 15,
  },
  {
    id: 5,
    title: "Smart Invoice AI",
    desc: "Invoice extraction and accounting automation",
    tags: ["FinTech", "Automation"],
    status: "Done",
    emoji: "📊",
    demand: 4,
    difficulty: 3,
    profit: 5,
    problem: "SMBs waste days on manual invoice processing.",
    solution:
      "OCR + AI that reads, categorizes and books invoices automatically.",
    features: ["PDF scanning", "Auto-categorize", "Accounting sync"],
    progress: { Research: true, Design: true, Prototype: true, Launch: true },
    createdAt: Date.now() - 86400000 * 30,
  },
  {
    id: 6,
    title: "Cold Email Writer",
    desc: "Hyper-personalized outreach at scale",
    tags: ["SaaS", "Startup"],
    status: "Dropped",
    emoji: "📱",
    demand: 3,
    difficulty: 2,
    profit: 3,
    problem: "Generic cold emails get ignored.",
    solution: "Scrape prospect LinkedIn + news and generate tailored emails.",
    features: ["Lead import", "Personalization engine", "A/B testing"],
    progress: {
      Research: true,
      Design: false,
      Prototype: false,
      Launch: false,
    },
    createdAt: Date.now() - 86400000 * 45,
  },
];

function scoreIdea(idea) {
  const s =
    (idea.demand * 2 + (5 - idea.difficulty) * 1.5 + idea.profit * 2) / 5.5;
  return Math.min(10, Math.round(s * 10) / 10);
}

function useLocalStorage(key, init) {
  const [val, setVal] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : init;
    } catch {
      return init;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }, [key, val]);
  return [val, setVal];
}

function StarRating({ val, onChange }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} style={{ fontSize: 16, cursor: "pointer", color: n <= val ? "#fbbf24" : "#2a2a3e" }} onClick={() => onChange(n)}>
          ★
        </span>
      ))}
    </div>
  );
}

  
  function IdeaCard({ idea, setSelected, s }) {
    const score = scoreIdea(idea);
    return (
      <div
        style={{ ...s.card }}
        onClick={() => setSelected(idea)}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "#a78bfa50";
          e.currentTarget.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "#1e1e2e";
          e.currentTarget.style.transform = "none";
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: `linear-gradient(90deg,${STATUS_META[idea.status]?.color}40,${STATUS_META[idea.status]?.color})`,
          }}
        />
        <div style={{ fontSize: 28, marginBottom: 10 }}>{idea.emoji}</div>
        <div
          style={{
            fontWeight: 600,
            fontSize: 15,
            marginBottom: 6,
            color: "#f1f5f9",
          }}
        >
          {idea.title}
        </div>
        <div
          style={{
            fontSize: 13,
            color: "#64748b",
            lineHeight: 1.5,
            marginBottom: 12,
          }}
        >
          {idea.desc}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            marginBottom: 10,
          }}
        >
          {idea.tags.map((t) => (
            <span key={t} style={s.tag(t)}>
              {t}
            </span>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={s.statusBadge(idea.status)}>
            {STATUS_META[idea.status]?.emoji} {idea.status}
          </span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color:
                score >= 7 ? "#4ade80" : score >= 5 ? "#fbbf24" : "#f87171",
            }}
          >
            🔥 {score}
          </span>
        </div>
      </div>
    );
  }

  

function DetailModal({ idea, updateIdea, deleteIdea, expandWithAI, aiLoading, aiResult, onClose, s }) {
    const [tab, setTab] = useState("overview");
    const score = scoreIdea(idea);
    return (
      <div
        style={s.overlay}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div style={s.modal}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 20,
            }}
          >
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ fontSize: 36 }}>{idea.emoji}</span>
              <div>
                <div
                  style={{
                    fontFamily: "'Syne','DM Sans',sans-serif",
                    fontWeight: 700,
                    fontSize: 20,
                    color: "#f1f5f9",
                  }}
                >
                  {idea.title}
                </div>
                <span style={s.statusBadge(idea.status)}>
                  {STATUS_META[idea.status]?.emoji} {idea.status}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                background: "none",
                border: "none",
                color: "#64748b",
                fontSize: 22,
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>

          <div
            style={{
              display: "flex",
              gap: 8,
              marginBottom: 20,
              borderBottom: "1px solid #1e1e2e",
              paddingBottom: 12,
            }}
          >
            {["overview", "metrics", "ai"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{ ...s.viewBtn(tab === t), textTransform: "capitalize" }}
              >
                {t}
              </button>
            ))}
          </div>

          {tab === "overview" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={s.label}>Status</label>
                <select
                  value={idea.status}
                  onChange={(e) =>
                    updateIdea(idea.id, { status: e.target.value })
                  }
                  style={{ ...s.input, width: "auto" }}
                >
                  {STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={s.label}>Description</label>
                <div style={{ color: "#94a3b8", fontSize: 14 }}>
                  {idea.desc}
                </div>
              </div>
              {idea.problem && (
                <div>
                  <label style={s.label}>Problem</label>
                  <div
                    style={{
                      background: "#0a0a0f",
                      borderRadius: 8,
                      padding: "10px 14px",
                      fontSize: 14,
                      color: "#94a3b8",
                      borderLeft: "3px solid #ef4444",
                    }}
                  >
                    {idea.problem}
                  </div>
                </div>
              )}
              {idea.solution && (
                <div>
                  <label style={s.label}>Solution</label>
                  <div
                    style={{
                      background: "#0a0a0f",
                      borderRadius: 8,
                      padding: "10px 14px",
                      fontSize: 14,
                      color: "#94a3b8",
                      borderLeft: "3px solid #4ade80",
                    }}
                  >
                    {idea.solution}
                  </div>
                </div>
              )}
              {idea.features?.length > 0 && (
                <div>
                  <label style={s.label}>Features</label>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 4 }}
                  >
                    {idea.features.map((f, i) => (
                      <div
                        key={i}
                        style={{
                          fontSize: 14,
                          color: "#94a3b8",
                          padding: "4px 8px",
                          background: "#0a0a0f",
                          borderRadius: 6,
                        }}
                      >
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <label style={s.label}>Progress</label>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {Object.entries(idea.progress || {}).map(([step, done]) => (
                    <div
                      key={step}
                      onClick={() =>
                        updateIdea(idea.id, {
                          progress: { ...idea.progress, [step]: !done },
                        })
                      }
                      style={{
                        padding: "6px 14px",
                        borderRadius: 20,
                        fontSize: 13,
                        cursor: "pointer",
                        border: "1px solid",
                        borderColor: done ? "#4ade80" : "#2a2a3e",
                        color: done ? "#4ade80" : "#64748b",
                        background: done ? "#05200e" : "transparent",
                      }}
                    >
                      {done ? "✓" : "○"} {step}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {idea.tags.map((t) => (
                  <span key={t} style={s.tag(t)}>
                    {t}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <button
                  style={s.btn("danger")}
                  onClick={() => deleteIdea(idea.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          )}

          {tab === "metrics" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    background: "#0a0a0f",
                    borderRadius: 10,
                    padding: 14,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{ fontSize: 11, color: "#64748b", marginBottom: 6 }}
                  >
                    Demand
                  </div>
                  <StarRating
                    val={idea.demand}
                    onChange={(v) => updateIdea(idea.id, { demand: v })}
                  />
                </div>
                <div
                  style={{
                    background: "#0a0a0f",
                    borderRadius: 10,
                    padding: 14,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{ fontSize: 11, color: "#64748b", marginBottom: 6 }}
                  >
                    Difficulty
                  </div>
                  <StarRating
                    val={idea.difficulty}
                    onChange={(v) => updateIdea(idea.id, { difficulty: v })}
                  />
                </div>
                <div
                  style={{
                    background: "#0a0a0f",
                    borderRadius: 10,
                    padding: 14,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{ fontSize: 11, color: "#64748b", marginBottom: 6 }}
                  >
                    Profit
                  </div>
                  <StarRating
                    val={idea.profit}
                    onChange={(v) => updateIdea(idea.id, { profit: v })}
                  />
                </div>
              </div>
              <div
                style={{
                  background: "linear-gradient(135deg,#1a0a3e,#0a1a3e)",
                  borderRadius: 14,
                  padding: 20,
                  textAlign: "center",
                  border: "1px solid #a78bfa30",
                }}
              >
                <div
                  style={{ fontSize: 13, color: "#94a3b8", marginBottom: 4 }}
                >
                  Idea Score
                </div>
                <div
                  style={{
                    fontSize: 48,
                    fontWeight: 800,
                    background:
                      score >= 7
                        ? "linear-gradient(135deg,#4ade80,#22d3ee)"
                        : score >= 5
                          ? "linear-gradient(135deg,#fbbf24,#f97316)"
                          : "linear-gradient(135deg,#f87171,#ef4444)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  🔥 {score}
                </div>
                <div style={{ fontSize: 12, color: "#64748b" }}>out of 10</div>
              </div>
            </div>
          )}

          {tab === "ai" && (
            <div>
              <button
                style={{ ...s.btn("primary"), width: "100%", marginBottom: 16 }}
                onClick={() => expandWithAI(idea)}
                disabled={aiLoading}
              >
                {aiLoading ? "✨ Thinking..." : "✨ Expand with AI"}
              </button>
              {aiResult && !aiResult.error && (
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 14 }}
                >
                  {[
                    ["One-Liner", aiResult.oneLiner],
                    ["Target User", aiResult.targetUser],
                    ["MVP Timeline", aiResult.mvpTimeline],
                    ["Biggest Risk", aiResult.bigRisk],
                  ].map(
                    ([k, v]) =>
                      v && (
                        <div key={k}>
                          <label style={s.label}>{k}</label>
                          <div
                            style={{
                              fontSize: 14,
                              color: "#94a3b8",
                              background: "#0a0a0f",
                              borderRadius: 8,
                              padding: "9px 13px",
                            }}
                          >
                            {v}
                          </div>
                        </div>
                      ),
                  )}
                  {aiResult.mvpFeatures && (
                    <div>
                      <label style={s.label}>MVP Features</label>
                      <ul style={{ margin: 0, paddingLeft: 18 }}>
                        {aiResult.mvpFeatures.map((f, i) => (
                          <li
                            key={i}
                            style={{
                              fontSize: 14,
                              color: "#94a3b8",
                              marginBottom: 3,
                            }}
                          >
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {aiResult.techStack && (
                    <div>
                      <label style={s.label}>Tech Stack</label>
                      <div
                        style={{ display: "flex", gap: 6, flexWrap: "wrap" }}
                      >
                        {aiResult.techStack.map((t, i) => (
                          <span
                            key={i}
                            style={{
                              padding: "3px 10px",
                              borderRadius: 20,
                              background: "#1e1b4b",
                              color: "#a5b4fc",
                              fontSize: 12,
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {aiResult.monetization && (
                    <div>
                      <label style={s.label}>Monetization</label>
                      <ul style={{ margin: 0, paddingLeft: 18 }}>
                        {aiResult.monetization.map((m, i) => (
                          <li
                            key={i}
                            style={{
                              fontSize: 14,
                              color: "#94a3b8",
                              marginBottom: 3,
                            }}
                          >
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {aiResult.competitors && (
                    <div>
                      <label style={s.label}>Competitors</label>
                      <div
                        style={{ display: "flex", gap: 6, flexWrap: "wrap" }}
                      >
                        {aiResult.competitors.map((c, i) => (
                          <span
                            key={i}
                            style={{
                              padding: "3px 10px",
                              borderRadius: 20,
                              background: "#3b1000",
                              color: "#fb923c",
                              fontSize: 12,
                            }}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              {aiResult?.error && (
                <div style={{ color: "#f87171", fontSize: 14 }}>
                  {aiResult.error}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

function NewIdeaModal({ newIdea, setNewIdea, addIdea, setShowNew, s }) {
  const [feat, setFeat] = useState("");
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const problemRef = useRef(null);
  const featRef = useRef(null);
  return (
      <div
        style={s.overlay}
        onClick={(e) => e.target === e.currentTarget && setShowNew(false)}
      >
        <div style={{ ...s.modal, maxWidth: 520 }}>
          <div
            style={{
              fontFamily: "'Syne','DM Sans',sans-serif",
              fontWeight: 700,
              fontSize: 18,
              marginBottom: 20,
              color: "#f1f5f9",
            }}
          >
            ✨ New Idea
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", gap: 10 }}>
              <div>
                <label style={s.label}>Emoji</label>
                <select
                  value={newIdea.emoji}
                  onChange={(e) =>
                    setNewIdea((p) => ({ ...p, emoji: e.target.value }))
                  }
                  style={{ ...s.input, width: 70 }}
                >
                  {EMOJIS.map((e) => (
                    <option key={e} value={e}>
                      {e}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label style={s.label}>Title *</label>
                <input
                ref={titleRef}
                  style={s.input}
                  placeholder="e.g. AI Resume Analyzer"
                  value={newIdea.title}
                  onChange={(e) =>
                    setNewIdea((p) => ({ ...p, title: e.target.value }))
                  }
                />
              </div>
            </div>
            <div>
              <label style={s.label}>One-line description</label>
              <input
              ref={descRef}
                style={s.input}
                placeholder="What it does in one sentence"
                value={newIdea.desc}
                onChange={(e) =>
                  setNewIdea((p) => ({ ...p, desc: e.target.value }))
                }
              />
            </div>
            <div>
              <label style={s.label}>Problem it solves</label>
              <input
              ref={problemRef}
                style={s.input}
                placeholder="Pain point..."
                value={newIdea.problem}
                onChange={(e) =>
                  setNewIdea((p) => ({ ...p, problem: e.target.value }))
                }
              />
            </div>
            <div>
              <label style={s.label}>Tags</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {TAGS.map((t) => (
                  <span
                    key={t}
                    onClick={() =>
                      setNewIdea((p) => ({
                        ...p,
                        tags: p.tags.includes(t)
                          ? p.tags.filter((x) => x !== t)
                          : [...p.tags, t],
                      }))
                    }
                    style={{
                      ...s.chip(newIdea.tags.includes(t)),
                      fontSize: 12,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <label style={s.label}>Status</label>
              <select
                value={newIdea.status}
                onChange={(e) =>
                  setNewIdea((p) => ({ ...p, status: e.target.value }))
                }
                style={{ ...s.input }}
              >
                {STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={s.label}>Add Features (press Enter)</label>
              <input
              ref={featRef}
                style={s.input}
                placeholder="e.g. PDF upload"
                value={feat}
                onChange={(e) => setFeat(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && feat.trim()) {
                    setNewIdea((p) => ({
                      ...p,
                      features: [...(p.features || []), feat.trim()],
                    }));
                    setFeat("");
                  }
                }}
              />
              <div
                style={{
                  display: "flex",
                  gap: 6,
                  flexWrap: "wrap",
                  marginTop: 6,
                }}
              >
                {newIdea.features?.map((f, i) => (
                  <span
                    key={i}
                    style={{
                      padding: "3px 10px",
                      borderRadius: 20,
                      background: "#1e1b4b",
                      color: "#a5b4fc",
                      fontSize: 12,
                      cursor: "pointer",
                    }}
                    onClick={() =>
                      setNewIdea((p) => ({
                        ...p,
                        features: p.features.filter((_, j) => j !== i),
                      }))
                    }
                  >
                    {f} ✕
                  </span>
                ))}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                gap: 10,
                justifyContent: "flex-end",
                marginTop: 4,
              }}
            >
              <button style={s.btn()} onClick={() => setShowNew(false)}>
                Cancel
              </button>
              <button style={s.btn("primary")} onClick={addIdea}>
                Add Idea
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

export default function SparkBoard() {
  const [ideas, setIdeas] = useLocalStorage("sparkboard_ideas", SAMPLE_IDEAS);
  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");
  const [filterTag, setFilterTag] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selected, setSelected] = useState(null);
  const [showNew, setShowNew] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [dragId, setDragId] = useState(null);
  const [newIdea, setNewIdea] = useState({
    title: "",
    desc: "",
    tags: [],
    status: "Idea",
    emoji: "💡",
    demand: 3,
    difficulty: 3,
    profit: 3,
    problem: "",
    solution: "",
    features: [],
    progress: {
      Research: false,
      Design: false,
      Prototype: false,
      Launch: false,
    },
  });

  const filtered = useMemo(() => {
  return ideas.filter((i) => {
    const q = search.toLowerCase();
    const matchQ =
      !q ||
      i.title.toLowerCase().includes(q) ||
      i.desc.toLowerCase().includes(q);
    const matchTag = filterTag === "All" || i.tags.includes(filterTag);
    const matchStatus = filterStatus === "All" || i.status === filterStatus;
    return matchQ && matchTag && matchStatus;
  });
}, [ideas, search, filterTag, filterStatus]);

  function addIdea() {
    if (!newIdea.title.trim()) return;
    setIdeas((prev) => [
      { ...newIdea, id: Date.now(), createdAt: Date.now() },
      ...prev,
    ]);
    setNewIdea({
      title: "",
      desc: "",
      tags: [],
      status: "Idea",
      emoji: "💡",
      demand: 3,
      difficulty: 3,
      profit: 3,
      problem: "",
      solution: "",
      features: [],
      progress: {
        Research: false,
        Design: false,
        Prototype: false,
        Launch: false,
      },
    });
    setShowNew(false);
  }

function updateIdea(id, patch) {
  setIdeas((prev) =>
    prev.map((i) => (i.id === id ? { ...i, ...patch } : i))
  );

  setSelected((prev) =>
    prev && prev.id === id ? { ...prev, ...patch } : prev
  );
}

  function deleteIdea(id) {
    setIdeas((prev) => prev.filter((i) => i.id !== id));
    setSelected(null);
  }

  async function expandWithAI(idea) {
    setAiLoading(true);
    setAiResult(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: `Expand this startup idea into a structured plan. Respond ONLY in JSON, no markdown, no backticks.
Idea: "${idea.title}" - ${idea.desc}
Problem: ${idea.problem || "Not specified"}

JSON format:
{
  "oneLiner": "crisp 1-sentence pitch",
  "targetUser": "specific person this is for",
  "mvpFeatures": ["feature1","feature2","feature3"],
  "monetization": ["strategy1","strategy2"],
  "techStack": ["tech1","tech2","tech3"],
  "competitors": ["competitor1","competitor2"],
  "mvpTimeline": "X weeks to MVP",
  "bigRisk": "the #1 risk"
}`,
            },
          ],
        }),
      });
      const data = await res.json();
      const text = data.content?.map((c) => c.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      setAiResult(JSON.parse(clean));
    } catch (e) {
      setAiResult({ error: "AI expansion failed. Check API access." });
    }
    setAiLoading(false);
  }

  function onDragStart(id) {
    setDragId(id);
  }
  function onDropStatus(status) {
    if (dragId) {
      updateIdea(dragId, { status });
      setDragId(null);
    }
  }

  const s = {
    // styles
    app: {
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e2e8f0",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      paddingBottom: 80,
    },
    header: {
      borderBottom: "1px solid #1e1e2e",
      padding: "0 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 60,
      position: "sticky",
      top: 0,
      background: "#0a0a0fee",
      backdropFilter: "blur(12px)",
      zIndex: 100,
    },
    logo: {
      fontFamily: "'Syne', 'DM Sans', sans-serif",
      fontWeight: 800,
      fontSize: 22,
      background: "linear-gradient(135deg,#a78bfa,#60a5fa)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    viewBtn: (active) => ({
      padding: "6px 14px",
      borderRadius: 8,
      border: "1px solid",
      borderColor: active ? "#a78bfa" : "#2a2a3e",
      background: active ? "#2d1b6920" : "transparent",
      color: active ? "#a78bfa" : "#64748b",
      fontSize: 13,
      cursor: "pointer",
      transition: "all .2s",
    }),
    toolbar: {
      padding: "16px 24px",
      display: "flex",
      gap: 12,
      flexWrap: "wrap",
      alignItems: "center",
      borderBottom: "1px solid #1e1e2e",
    },
    search: {
      flex: 1,
      minWidth: 200,
      padding: "8px 14px",
      borderRadius: 10,
      border: "1px solid #2a2a3e",
      background: "#12121c",
      color: "#e2e8f0",
      fontSize: 14,
      outline: "none",
    },
    chip: (active) => ({
      padding: "5px 12px",
      borderRadius: 20,
      border: "1px solid",
      borderColor: active ? "#a78bfa" : "#2a2a3e",
      background: active ? "#2d1b6950" : "transparent",
      color: active ? "#a78bfa" : "#64748b",
      fontSize: 12,
      cursor: "pointer",
      whiteSpace: "nowrap",
    }),
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
      gap: 16,
      padding: 24,
    },
    card: {
      background: "#12121c",
      border: "1px solid #1e1e2e",
      borderRadius: 14,
      padding: 16,
      cursor: "pointer",
      transition: "all .2s",
      position: "relative",
      overflow: "hidden",
    },
    tag: (t) => ({
      padding: "2px 8px",
      borderRadius: 20,
      fontSize: 11,
      background: TAG_COLORS[t]?.bg || "#1e1e2e",
      color: TAG_COLORS[t]?.text || "#94a3b8",
    }),
    statusBadge: (st) => ({
      padding: "3px 10px",
      borderRadius: 20,
      fontSize: 11,
      background: STATUS_META[st]?.bg || "#1e1e2e",
      color: STATUS_META[st]?.color || "#94a3b8",
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
    }),
    fab: {
      position: "fixed",
      bottom: 28,
      right: 28,
      width: 56,
      height: 56,
      borderRadius: "50%",
      background: "linear-gradient(135deg,#7c3aed,#3b82f6)",
      border: "none",
      color: "#fff",
      fontSize: 26,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 4px 24px #7c3aed60",
      zIndex: 200,
      transition: "transform .15s",
    },
    overlay: {
      position: "fixed",
      inset: 0,
      background: "#000000cc",
      zIndex: 300,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 20,
    },
    modal: {
      background: "#12121c",
      border: "1px solid #2a2a3e",
      borderRadius: 18,
      width: "100%",
      maxWidth: 640,
      maxHeight: "88vh",
      overflowY: "auto",
      padding: 28,
    },
    input: {
      width: "100%",
      padding: "9px 13px",
      borderRadius: 8,
      border: "1px solid #2a2a3e",
      background: "#0a0a0f",
      color: "#e2e8f0",
      fontSize: 14,
      outline: "none",
      boxSizing: "border-box",
    },
    label: {
      fontSize: 12,
      color: "#64748b",
      marginBottom: 4,
      display: "block",
    },
    btn: (variant) => ({
      padding: "9px 18px",
      borderRadius: 9,
      border: "1px solid",
      cursor: "pointer",
      fontSize: 14,
      fontWeight: 500,
      ...(variant === "primary"
        ? {
            background: "linear-gradient(135deg,#7c3aed,#3b82f6)",
            borderColor: "transparent",
            color: "#fff",
          }
        : variant === "danger"
          ? {
              background: "transparent",
              borderColor: "#ef4444",
              color: "#ef4444",
            }
          : {
              background: "transparent",
              borderColor: "#2a2a3e",
              color: "#94a3b8",
            }),
    }),
    star: (filled) => ({
      fontSize: 16,
      cursor: "pointer",
      color: filled ? "#fbbf24" : "#2a2a3e",
    }),
    kanban: {
      display: "flex",
      gap: 16,
      padding: 24,
      overflowX: "auto",
      minHeight: "calc(100vh - 160px)",
    },
    kanbanCol: {
      minWidth: 220,
      background: "#0d0d17",
      border: "1px solid #1e1e2e",
      borderRadius: 14,
      padding: 14,
      flex: "0 0 220px",
    },
    gistRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px 16px",
      borderBottom: "1px solid #1a1a2e",
      cursor: "pointer",
      transition: "background .15s",
    },
  };

  


  const kanbanCols = ["Idea", "Planning", "Building", "Testing", "Done"];

  return (
    <div style={s.app}>
      <header style={s.header}>
        <div style={s.logo}>SparkBoard</div>
        <div style={{ display: "flex", gap: 6 }}>
          {["grid", "kanban", "gist"].map((v) => (
            <button
              key={v}
              style={s.viewBtn(view === v)}
              onClick={() => setView(v)}
            >
              {v === "grid" ? "⊞ Grid" : v === "kanban" ? "⊟ Kanban" : "≡ Gist"}
            </button>
          ))}
        </div>
        <div style={{ fontSize: 13, color: "#64748b" }}>
          {filtered.length} ideas
        </div>
      </header>

      <div style={s.toolbar}>
        <input
          style={s.search}
          placeholder="🔍 Search ideas..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div style={{ display: "flex", gap: 10 }}>
          {/* JSON Save / Upload */}
          <button
            style={s.btn()}
            onClick={() => {
              const blob = new Blob([JSON.stringify(ideas, null, 2)], {
                type: "application/json",
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "sparkboard_ideas.json";
              a.click();
              URL.revokeObjectURL(url);
            }}
          >
            💾 Export JSON
          </button>

          <input
            type="file"
            accept=".json"
            style={{ display: "none" }}
            id="upload-json"
            onChange={(e) => {
              const file = e.target.files[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = (ev) => {
                try {
                  const imported = JSON.parse(ev.target.result);
                  if (Array.isArray(imported)) setIdeas(imported);
                } catch {
                  alert("Invalid JSON file.");
                }
              };
              reader.readAsText(file);
            }}
          />
          <label htmlFor="upload-json" style={s.btn()}>
            📂 Upload JSON
          </label>
        </div>
        <span style={{ fontSize: 12, color: "#64748b" }}>Tags:</span>
        {["All", ...TAGS].map((t) => (
          <span
            key={t}
            style={s.chip(filterTag === t)}
            onClick={() => setFilterTag(t)}
          >
            {t}
          </span>
        ))}
        <span style={{ fontSize: 12, color: "#64748b", marginLeft: 8 }}>
          Status:
        </span>
        {["All", ...STATUSES].map((st) => (
          <span
            key={st}
            style={s.chip(filterStatus === st)}
            onClick={() => setFilterStatus(st)}
          >
            {st === "All" ? "All" : STATUS_META[st]?.emoji + " " + st}
          </span>
        ))}
      </div>

      {view === "grid" && (
        <div style={s.grid}>
          {filtered.map((i) => (
            <IdeaCard key={i.id} idea={i} setSelected={setSelected} s={s} />
          ))}
          {filtered.length === 0 && (
            <div
              style={{
                color: "#64748b",
                fontSize: 14,
                padding: 24,
                gridColumn: "1/-1",
              }}
            >
              No ideas found. Add one!
            </div>
          )}
        </div>
      )}

      {view === "kanban" && (
        <div style={s.kanban}>
          {kanbanCols.map((col) => (
            <div
              key={col}
              style={s.kanbanCol}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDropStatus(col)}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    fontWeight: 600,
                    fontSize: 13,
                    color: STATUS_META[col]?.color,
                  }}
                >
                  {STATUS_META[col]?.emoji} {col}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    color: "#64748b",
                    background: "#1e1e2e",
                    borderRadius: 10,
                    padding: "2px 8px",
                  }}
                >
                  {ideas.filter((i) => i.status === col).length}
                </span>
              </div>
              {ideas
                .filter((i) => i.status === col)
                .map((idea) => (
                  <div
                    key={idea.id}
                    draggable
                    onDragStart={() => onDragStart(idea.id)}
                    onClick={() => setSelected(idea)}
                    style={{
                      background: "#12121c",
                      border: "1px solid #1e1e2e",
                      borderRadius: 10,
                      padding: 12,
                      marginBottom: 10,
                      cursor: "grab",
                      transition: "border-color .15s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.borderColor = "#a78bfa40")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.borderColor = "#1e1e2e")
                    }
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        alignItems: "flex-start",
                      }}
                    >
                      <span style={{ fontSize: 20 }}>{idea.emoji}</span>
                      <div>
                        <div
                          style={{
                            fontWeight: 500,
                            fontSize: 13,
                            color: "#f1f5f9",
                            marginBottom: 3,
                          }}
                        >
                          {idea.title}
                        </div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>
                          {idea.desc}
                        </div>
                        <div
                          style={{
                            display: "flex",
                            gap: 4,
                            marginTop: 6,
                            flexWrap: "wrap",
                          }}
                        >
                          {idea.tags.map((t) => (
                            <span key={t} style={{ ...s.tag(t) }}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          ))}
        </div>
      )}

      {view === "gist" && (
        <div style={{ padding: "8px 24px" }}>
          <div
            style={{
              background: "#12121c",
              border: "1px solid #1e1e2e",
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            {filtered.map((idea, i) => (
              <div
                key={idea.id}
                style={{
                  ...s.gistRow,
                  background: i % 2 === 0 ? "transparent" : "#0d0d17",
                }}
                onClick={() => setSelected(idea)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#1e1e2e")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background =
                    i % 2 === 0 ? "transparent" : "#0d0d17")
                }
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    flex: 1,
                  }}
                >
                  <span style={{ fontSize: 18, width: 28 }}>{idea.emoji}</span>
                  <span
                    style={{
                      fontWeight: 500,
                      fontSize: 14,
                      color: "#f1f5f9",
                      minWidth: 180,
                    }}
                  >
                    {idea.title}
                  </span>
                  <span style={{ fontSize: 13, color: "#64748b" }}>
                    {idea.desc}
                  </span>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  {idea.tags.slice(0, 2).map((t) => (
                    <span key={t} style={s.tag(t)}>
                      {t}
                    </span>
                  ))}
                  <span style={s.statusBadge(idea.status)}>
                    {STATUS_META[idea.status]?.emoji} {idea.status}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#fbbf24",
                      minWidth: 40,
                      textAlign: "right",
                    }}
                  >
                    🔥 {scoreIdea(idea)}
                  </span>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ padding: 24, color: "#64748b", fontSize: 14 }}>
                No ideas yet.
              </div>
            )}
          </div>
        </div>
      )}

      <button
        style={s.fab}
        onClick={() => setShowNew(true)}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        +
      </button>

      {selected && (
  <DetailModal
    idea={selected}
    updateIdea={updateIdea}
    deleteIdea={deleteIdea}
    expandWithAI={expandWithAI}
    aiLoading={aiLoading}
    aiResult={aiResult}
    s={s}
          onClose={() => {
            setSelected(null);
            setAiResult(null);
          }}
        />
      )}
      {showNew && (
  <NewIdeaModal
    newIdea={newIdea}
    setNewIdea={setNewIdea}
    addIdea={addIdea}
    setShowNew={setShowNew}
    s={s}
  />
)}
    </div>
  );
}
