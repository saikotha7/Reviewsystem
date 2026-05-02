import { useState, useEffect, useRef } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const BRANCHES = [
  { id: 1, name: "Hashtag India", location: "Overland Park, KS", manager: "Priya Sharma", rating: 3.8, reviews: 89, alerts: 3, trend: "down" },
  { id: 2, name: "Edison NJ", location: "Edison, NJ", manager: "Ravi Kumar", rating: 3.5, reviews: 142, alerts: 5, trend: "down" },
  { id: 3, name: "Jersey City", location: "Jersey City, NJ", manager: "Priya Shah", rating: 4.2, reviews: 98, alerts: 1, trend: "up" },
  { id: 4, name: "Queens NY", location: "Queens, NY", manager: "Arjun Mehta", rating: 4.5, reviews: 211, alerts: 0, trend: "up" },
  { id: 5, name: "Parsippany NJ", location: "Parsippany, NJ", manager: "Sunita Patel", rating: 3.5, reviews: 67, alerts: 4, trend: "down" },
];

const REVIEWS = [
  { id: 1, name: "Tyler Brooks", handle: null, branch: "Hashtag India", location: "Overland Park, KS", source: "google", rating: 1, time: "19 hours ago", text: "Worst experience ever. Waited an hour, food came out wrong, and when I told the server she shrugged. The mango lassi was the only good thing. Management needs a complete overhaul.", dishes: ["Mango Lassi"], sentiment: "negative", urgency: "critical", responded: false, daysOld: 0 },
  { id: 2, name: "Sanjay Verma", handle: null, branch: "Edison NJ", location: "Edison, NJ", source: "google", rating: 1, time: "2 days ago", text: "Used to come here every week. The butter chicken has completely changed — it's watery and tasteless now. Really disappointed. Won't be back until something changes.", dishes: ["Butter Chicken"], sentiment: "negative", urgency: "critical", responded: false, daysOld: 2 },
  { id: 3, name: "Preethi Nair", handle: null, branch: "Edison NJ", location: "Edison, NJ", source: "google", rating: 1, time: "21 hours ago", text: "The chicken tikka masala was absolutely tasteless. Cold rice, oily curry, and the waiter was rude when I complained. Never coming back.", dishes: ["Chicken Tikka Masala"], sentiment: "negative", urgency: "critical", responded: false, daysOld: 0 },
  { id: 4, name: "Tanya Sharma", handle: null, branch: "Parsippany NJ", location: "Parsippany, NJ", source: "google", rating: 1, time: "22 hours ago", text: "Wrong order delivered twice in the same month. When I called, nobody picked up for 20 minutes. The food itself is decent but the service is a disaster. Will not order again.", dishes: [], sentiment: "negative", urgency: "critical", responded: false, daysOld: 0 },
  { id: 5, name: "Amy Chen", handle: null, branch: "Parsippany NJ", location: "Parsippany, NJ", source: "google", rating: 1, time: "4 days ago", text: "Waited 50 minutes for our food. No one came to check on us. When we asked the waiter he was very rude and dismissive. Food eventually came but the experience was ruined.", dishes: [], sentiment: "negative", urgency: "critical", responded: false, daysOld: 4 },
  { id: 6, name: "Simone Davis", handle: null, branch: "Queens NY", location: "Queens, NY", source: "google", rating: 5, time: "20 hours ago", text: "Absolutely perfect from start to finish. The chicken tikka masala was rich, creamy and spiced just right. The garlic naan was pillowy and fresh. Best Indian in Queens no contest.", dishes: ["Chicken Tikka Masala", "Garlic Naan"], sentiment: "positive", urgency: "low", responded: true, daysOld: 0 },
  { id: 7, name: "Carlos Reyes", handle: null, branch: "Jersey City", location: "Jersey City, NJ", source: "google", rating: 5, time: "21 hours ago", text: "The palak paneer here is life-changing. Creamy, deeply flavoured, perfectly spiced. The staff are welcoming and attentive. Jersey City is lucky to have this restaurant.", dishes: ["Palak Paneer"], sentiment: "positive", urgency: "low", responded: true, daysOld: 0 },
  { id: 8, name: "Deepa Krishnan", handle: null, branch: "Edison NJ", location: "Edison, NJ", source: "google", rating: 2, time: "2 days ago", text: "Food was okay but the naan came out cold. By the time the curry arrived the naan was already cold and tough. The dal makhani was good though!", dishes: ["Garlic Naan", "Dal Makhani"], sentiment: "negative", urgency: "medium", responded: false, daysOld: 2 },
  { id: 9, name: "kansascityeats", handle: "@kansascityeats", branch: "Hashtag India", location: "Overland Park, KS", source: "instagram", rating: null, time: "24 hours ago", text: "just discovered Hashtag India in Overland Park and I'm SHOOK 🔥 the butter chicken is so rich and the naan is perfectly crispy on the outside. KC Indian food scene is finally stepping up #OverlandPark #KCFood", dishes: ["Butter Chicken", "Garlic Naan"], sentiment: "positive", urgency: "low", responded: false, daysOld: 0 },
  { id: 10, name: "edisionfoodies", handle: "@edisionfoodies", branch: "Edison NJ", location: "Edison, NJ", source: "instagram", rating: null, time: "1 day ago", text: "this dal makhani is EVERYTHING 🤌🏽 so creamy and rich!! Edison NJ people you are sleeping on this place fr #EdisonNJ #IndianFood #DalMakhani", dishes: ["Dal Makhani"], sentiment: "positive", urgency: "low", responded: false, daysOld: 1 },
  { id: 11, name: "foodie_nj_life", handle: "@foodie_nj_life", branch: "Edison NJ", location: "Edison, NJ", source: "instagram", rating: null, time: "2 days ago", text: "ok but the butter chicken at Edison location is NOT it lately 😤 used to be my fav but last 2 visits it tasted completely different. bring back the old recipe plss #SpiceRoute #EdisonNJ #IndianFood", dishes: ["Butter Chicken"], sentiment: "negative", urgency: "high", responded: false, daysOld: 2 },
  { id: 12, name: "op_eats_daily", handle: "@op_eats_daily", branch: "Hashtag India", location: "Overland Park, KS", source: "instagram", rating: null, time: "1 day ago", text: "ok hashtag india is SERIOUSLY underrated 😩 the palak paneer and garlic naan combo is sending me. obsessed. why did it take me so long to try this place?? #OverlandPark #KansasFoodies #IndianCuisine", dishes: ["Palak Paneer", "Garlic Naan"], sentiment: "positive", urgency: "low", responded: false, daysOld: 1 },
  { id: 13, name: "Derek Mills", handle: null, branch: "Hashtag India", location: "Overland Park, KS", source: "google", rating: 2, time: "3 days ago", text: "Second time ordering butter chicken and both times the spice level was completely different. First time too mild, this time way too spicy for my family. Kitchen needs to standardize.", dishes: ["Butter Chicken"], sentiment: "negative", urgency: "medium", responded: false, daysOld: 3 },
  { id: 14, name: "harpreet.eats", handle: "@harpreet.eats", branch: "Jersey City", location: "Jersey City, NJ", source: "instagram", rating: null, time: "3 days ago", text: "ok the wait here on Friday evenings is honestly unacceptable 😤 45 minutes for a table with NO reservation system?? food was ok but not worth the stress. #Parsippany #JCFoodie", dishes: [], sentiment: "negative", urgency: "medium", responded: false, daysOld: 3 },
  { id: 15, name: "Karen Mitchell", handle: null, branch: "Edison NJ", location: "Edison, NJ", source: "google", rating: 1, time: "2 days ago", text: "Waited 50 minutes for our food on a weekday. When it finally arrived the naan was cold and hard. The manager didn't seem to care. Very disappointing.", dishes: ["Garlic Naan"], sentiment: "negative", urgency: "high", responded: false, daysOld: 2 },
];

const DISHES = [
  { name: "Chicken Tikka Masala", mentions: 31, positive: 90, negative: 3, neutral: 7, trend: "up", topBranch: "Queens NY" },
  { name: "Butter Chicken", mentions: 28, positive: 33, negative: 56, neutral: 11, trend: "down", topBranch: "Hashtag India" },
  { name: "Palak Paneer", mentions: 18, positive: 93, negative: 0, neutral: 7, trend: "up", topBranch: "Queens NY" },
  { name: "Garlic Naan", mentions: 16, positive: 67, negative: 25, neutral: 8, trend: "stable", topBranch: "Queens NY" },
  { name: "Dal Makhani", mentions: 12, positive: 80, negative: 12, neutral: 8, trend: "up", topBranch: "Edison NJ" },
  { name: "Lamb Biryani", mentions: 11, positive: 56, negative: 44, neutral: 0, trend: "down", topBranch: "Jersey City" },
  { name: "Samosa", mentions: 9, positive: 64, negative: 27, neutral: 9, trend: "stable", topBranch: "Parsippany NJ" },
  { name: "Mango Lassi", mentions: 8, positive: 75, negative: 12, neutral: 13, trend: "up", topBranch: "Hashtag India" },
  { name: "Chicken Biryani", mentions: 7, positive: 40, negative: 51, neutral: 9, trend: "down", topBranch: "Edison NJ" },
];

const ALERTS = [
  { id: 1, branch: "Edison NJ", issue: "Butter Chicken consistently watery — 4 complaints this week", urgency: "critical", status: "open", time: "2 hours ago" },
  { id: 2, branch: "Parsippany NJ", issue: "Wait times exceeding 45 minutes on weekends", urgency: "high", status: "open", time: "5 hours ago" },
  { id: 3, branch: "Parsippany NJ", issue: "Rude staff interaction — server on Sunday shift", urgency: "critical", status: "open", time: "1 day ago" },
  { id: 4, branch: "Hashtag India", issue: "Butter Chicken spice inconsistency — 3 complaints", urgency: "high", status: "open", time: "3 hours ago" },
  { id: 5, branch: "Hashtag India", issue: "Critical 1-star review — management complaint", urgency: "critical", status: "open", time: "19 hours ago" },
  { id: 6, branch: "Edison NJ", issue: "Cold naan on delivery — recurring complaint", urgency: "medium", status: "in-progress", time: "2 days ago" },
  { id: 7, branch: "Jersey City", issue: "Friday evening wait times — no reservation system", urgency: "high", status: "open", time: "3 days ago" },
  { id: 8, branch: "Queens NY", issue: "Positive viral Instagram post — @queens_eats_nyc", urgency: "low", status: "resolved", time: "1 day ago" },
];

// ─── HELPERS ────────────────────────────────────────────────────────────────

const ratingColor = r => r >= 4.2 ? "#22c55e" : r >= 3.7 ? "#f59e0b" : "#ef4444";
const urgencyColor = u => ({ critical: "#ef4444", high: "#f97316", medium: "#f59e0b", low: "#22c55e" }[u]);
const urgencyBg = u => ({ critical: "rgba(239,68,68,0.1)", high: "rgba(249,115,22,0.1)", medium: "rgba(245,158,11,0.1)", low: "rgba(34,197,94,0.1)" }[u]);
const sentimentColor = s => ({ positive: "#22c55e", negative: "#ef4444", neutral: "#94a3b8" }[s]);

function Stars({ rating, size = 11 }) {
  if (!rating) return null;
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width={size} height={size} viewBox="0 0 12 12">
          <path d="M6 1l1.2 3.3H11L8.2 6.5l1.1 3.3L6 8l-3.3 1.8 1.1-3.3L1 4.3h3.8z"
            fill={i <= rating ? "#f59e0b" : "#2d3748"} />
        </svg>
      ))}
    </span>
  );
}

function Badge({ label, color, bg }) {
  return (
    <span style={{ background: bg || urgencyBg(label), color: color || urgencyColor(label), border: `1px solid ${color || urgencyColor(label)}30`, borderRadius: 6, fontSize: 10, fontWeight: 700, padding: "2px 8px", textTransform: "uppercase", letterSpacing: 0.8, whiteSpace: "nowrap" }}>
      {label}
    </span>
  );
}

function MiniBar({ pct, color, height = 4 }) {
  return (
    <div style={{ height, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden", flex: 1 }}>
      <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 2, transition: "width 1s ease" }} />
    </div>
  );
}

// ─── REPLY GENERATOR ────────────────────────────────────────────────────────

const REPLY_TEMPLATES = [
  (r, offer) => `${r.name.split(" ")[0]} — ${r.dishes[0] ? `that ${r.dishes[0]} experience` : "what you went through"} is not okay and not us at our best. ${offer || "Come back and let us make it right personally."} — The ${r.branch} Team`,
  (r, offer) => `${r.name.split(" ")[0]}, reading this is genuinely embarrassing for us. ${offer || "Please reach out directly — I want to fix this myself."} We're better than what you experienced.`,
  (r, offer) => `This is the owner at ${r.branch}. ${r.name.split(" ")[0]} — I saw your review personally. ${offer || "Can you DM us? I want to hear exactly what happened and make it right."}`,
  (r, offer) => `${r.name.split(" ")[0]}, no excuses. ${r.dishes[0] ? `The ${r.dishes[0]} you got was not good enough.` : "That experience was not acceptable."} ${offer || "Come back this week — ask for the manager and your meal is on us."}`,
  (r, offer) => `We let you down ${r.name.split(" ")[0]} and we know it. ${offer || "Please give us one more chance — next visit is completely on the house."} — ${r.branch}`,
];

function generateReply(review, ownerContext = "") {
  const idx = (review.id + review.branch.length) % REPLY_TEMPLATES.length;
  return REPLY_TEMPLATES[idx](review, ownerContext);
}

// ─── APP ────────────────────────────────────────────────────────────────────

export default function StorePulse() {
  const [tab, setTab] = useState("dashboard");
  const [role, setRole] = useState("owner");
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [reviewFilter, setReviewFilter] = useState({ sentiment: "all", source: "all", urgency: "all", date: "all" });
  const [replyState, setReplyState] = useState({});
  const [ownerInput, setOwnerInput] = useState({});

  const openAlerts = ALERTS.filter(a => a.status === "open").length;
  const unansweredOld = REVIEWS.filter(r => !r.responded && r.daysOld >= 2).length;

  const filteredReviews = REVIEWS.filter(r => {
    if (reviewFilter.sentiment !== "all" && r.sentiment !== reviewFilter.sentiment) return false;
    if (reviewFilter.source !== "all" && r.source !== reviewFilter.source) return false;
    if (reviewFilter.urgency !== "all" && r.urgency !== reviewFilter.urgency) return false;
    if (reviewFilter.date !== "all") {
      const days = { "today": 0, "7d": 7, "30d": 30, "90d": 90 };
      if (r.daysOld > (days[reviewFilter.date] ?? 999)) return false;
    }
    return true;
  });

  return (
    <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif", background: "#080c14", minHeight: "100vh", color: "#e2e8f0", display: "flex" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.3;} }
        @keyframes shimmer { 0%{background-position:-200% 0;} 100%{background-position:200% 0;} }
        .fu { animation: fadeUp 0.45s ease forwards; }
        .f1{animation-delay:.04s;opacity:0;} .f2{animation-delay:.1s;opacity:0;} .f3{animation-delay:.16s;opacity:0;} .f4{animation-delay:.22s;opacity:0;} .f5{animation-delay:.28s;opacity:0;}
        .nav-item:hover { background: rgba(255,255,255,0.06) !important; }
        .card:hover { border-color: rgba(255,255,255,0.12) !important; }
        .review-card:hover { border-color: rgba(249,115,22,0.3) !important; }
        .branch-card:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(0,0,0,0.4) !important; }
        .btn:hover { opacity: 0.85; }
        .tab-btn:hover { color: #e2e8f0 !important; }
        input:focus { outline: none; border-color: rgba(249,115,22,0.5) !important; }
        textarea:focus { outline: none; border-color: rgba(249,115,22,0.5) !important; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: #1e2d3d; border-radius: 2px; }
        select { appearance: none; -webkit-appearance: none; }
      `}</style>

      {/* ── SIDEBAR ── */}
      <div style={{ width: 220, background: "#0c1220", borderRight: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", position: "fixed", height: "100vh", zIndex: 50 }}>
        <div style={{ padding: "20px 18px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#f97316,#ea580c)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><polyline points="1,12 5,7.5 8,9.5 11,6 15,8.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: -0.3 }}>StorePulse</div>
              <div style={{ fontSize: 10, color: "#64748b" }}>AI Review Intelligence</div>
            </div>
          </div>
        </div>

        <nav style={{ padding: "12px 10px", flex: 1 }}>
          {[
            { id: "dashboard", label: "Dashboard", icon: "▦" },
            { id: "alerts", label: "Alerts", icon: "◎", badge: openAlerts },
            { id: "reviews", label: "Reviews", icon: "★" },
            { id: "branches", label: "Branches", icon: "◉" },
            { id: "dishes", label: "Dish Insights", icon: "✦" },
            { id: "digest", label: "Weekly Digest", icon: "◈" },
          ].map(item => (
            <button key={item.id} className="nav-item" onClick={() => { setTab(item.id); setSelectedBranch(null); }}
              style={{ width: "100%", display: "flex", alignItems: "center", gap: 9, padding: "8px 10px", borderRadius: 9, background: tab === item.id ? "rgba(249,115,22,0.12)" : "transparent", border: "none", color: tab === item.id ? "#f97316" : "#64748b", fontSize: 13, fontWeight: tab === item.id ? 600 : 400, cursor: "pointer", fontFamily: "inherit", textAlign: "left", marginBottom: 2, transition: "all 0.15s" }}>
              <span style={{ fontSize: 14, width: 18 }}>{item.icon}</span>
              {item.label}
              {item.badge ? <span style={{ marginLeft: "auto", background: "#ef4444", color: "#fff", borderRadius: 10, fontSize: 10, fontWeight: 700, padding: "1px 6px" }}>{item.badge}</span> : null}
            </button>
          ))}
        </nav>

        <div style={{ padding: "12px 10px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "6px 4px", marginBottom: 10 }}>
            {["owner", "manager"].map(r => (
              <button key={r} onClick={() => setRole(r)}
                style={{ width: "50%", padding: "5px", borderRadius: 6, border: "none", background: role === r ? "rgba(249,115,22,0.2)" : "transparent", color: role === r ? "#f97316" : "#64748b", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", textTransform: "capitalize" }}>
                {r === "owner" ? "Owner" : "Manager"}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 6px" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#f97316,#ea580c)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>
              {role === "owner" ? "O" : "M"}
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600 }}>{role === "owner" ? "Owner" : "Branch Manager"}</div>
              <div style={{ fontSize: 10, color: "#475569" }}>{role === "owner" ? "All branches" : "Edison NJ"}</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN ── */}
      <div style={{ marginLeft: 220, flex: 1, overflowY: "auto" }}>

        {/* Topbar */}
        <div style={{ background: "rgba(8,12,20,0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "0 28px", height: 52, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 40 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#94a3b8" }}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
            {selectedBranch && <span style={{ color: "#f97316" }}> — {selectedBranch.name}</span>}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {unansweredOld > 0 && (
              <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, padding: "4px 12px", fontSize: 11, color: "#ef4444", fontWeight: 600 }}>
                {unansweredOld} unanswered 48h+
              </div>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#475569" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", animation: "pulse 2s infinite" }} />
              Live
            </div>
          </div>
        </div>

        <div style={{ padding: "24px 28px" }}>

          {/* ══ DASHBOARD ══ */}
          {tab === "dashboard" && (
            <div>
              <div className="fu f1" style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5, marginBottom: 4 }}>
                  Welcome back, {role === "owner" ? "Owner" : "Manager"} 👋
                </div>
                <div style={{ fontSize: 13, color: "#64748b" }}>Here's what your customers are saying across your locations.</div>
              </div>

              {/* KPI row */}
              <div className="fu f2" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
                {[
                  { label: "Branches", val: role === "owner" ? BRANCHES.length : 1, icon: "◉", color: "#f97316" },
                  { label: "Open Alerts", val: openAlerts, icon: "◎", color: "#ef4444" },
                  { label: "Avg Rating", val: "4.0", icon: "★", color: "#f59e0b" },
                  { label: "Negative (Today)", val: REVIEWS.filter(r => r.sentiment==="negative" && r.daysOld===0).length, icon: "↘", color: "#ef4444" },
                ].map((k,i) => (
                  <div key={i} className="card" style={{ background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "18px 20px", transition: "border 0.2s" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <div style={{ fontSize: 11, fontWeight: 500, color: "#475569", textTransform: "uppercase", letterSpacing: 0.5 }}>{k.label}</div>
                      <span style={{ color: k.color, fontSize: 16 }}>{k.icon}</span>
                    </div>
                    <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -1, color: k.color, fontFamily: "'DM Mono', monospace" }}>{k.val}</div>
                  </div>
                ))}
              </div>

              {/* Unanswered banner */}
              {unansweredOld > 0 && (
                <div className="fu f3" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 12, padding: "12px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: "#ef4444", fontSize: 16 }}>⚠</span>
                  <div>
                    <span style={{ fontWeight: 600, color: "#ef4444", fontSize: 13 }}>{unansweredOld} Google reviews unanswered for 48h+</span>
                    <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>Unanswered reviews hurt your ranking. Go to Reviews to reply.</div>
                  </div>
                </div>
              )}

              <div className="fu f3" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                {/* Urgent Alerts */}
                <div className="card" style={{ background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>Urgent Alerts</div>
                    <button onClick={() => setTab("alerts")} style={{ background: "none", border: "none", color: "#f97316", fontSize: 11, cursor: "pointer", fontFamily: "inherit", fontWeight: 500 }}>View all →</button>
                  </div>
                  {ALERTS.filter(a => a.status === "open").slice(0,4).map((a,i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 2 }}>{a.issue}</div>
                        <div style={{ fontSize: 11, color: "#475569" }}>{a.branch}</div>
                      </div>
                      <Badge label={a.urgency} />
                    </div>
                  ))}
                </div>

                {/* Latest Reviews */}
                <div className="card" style={{ background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>Latest Reviews</div>
                    <button onClick={() => setTab("reviews")} style={{ background: "none", border: "none", color: "#f97316", fontSize: 11, cursor: "pointer", fontFamily: "inherit", fontWeight: 500 }}>View all →</button>
                  </div>
                  {REVIEWS.slice(0,5).map((r,i) => (
                    <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "flex-start" }}>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{r.name[0]}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                          <span style={{ fontSize: 12, fontWeight: 600 }}>{r.name}</span>
                          <span style={{ fontSize: 10, color: "#475569" }}>{r.time}</span>
                        </div>
                        <div style={{ fontSize: 11, color: "#64748b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.text}</div>
                      </div>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: sentimentColor(r.sentiment), marginTop: 4, flexShrink: 0 }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Sentiment trend + Best/Worst */}
              <div className="fu f4" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div className="card" style={{ background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Sentiment Trend</div>
                  <div style={{ fontSize: 11, color: "#475569", marginBottom: 16 }}>6-week rolling average across all branches</div>
                  <svg viewBox="0 0 300 80" width="100%" height="80">
                    <polyline points="0,65 50,58 100,62 150,45 200,50 250,38 300,30" fill="none" stroke="rgba(249,115,22,0.3)" strokeWidth="2"/>
                    <polyline points="0,65 50,58 100,62 150,45 200,50 250,38 300,30" fill="none" stroke="#f97316" strokeWidth="1.5" strokeDasharray="4,2"/>
                    {[0,50,100,150,200,250,300].map((x,i) => (
                      <circle key={i} cx={x} cy={[65,58,62,45,50,38,30][i]} r="2.5" fill="#f97316"/>
                    ))}
                    {["Mar 23","Mar 30","Apr 6","Apr 13","Apr 20","Apr 27","May 1"].map((l,i) => (
                      <text key={i} x={i*50} y={78} fontSize="7" fill="#475569" textAnchor="middle">{l}</text>
                    ))}
                  </svg>
                </div>

                <div className="card" style={{ background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Best & Worst Day</div>
                  <div style={{ fontSize: 11, color: "#475569", marginBottom: 16 }}>Based on avg Google ratings by day of week</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <div style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 10, padding: "12px 14px" }}>
                      <div style={{ fontSize: 10, color: "#22c55e", fontWeight: 600, marginBottom: 6 }}>★ Best Day</div>
                      <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>Saturday</div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>3.7 avg · 3 reviews</div>
                      <div style={{ fontSize: 10, color: "#22c55e", marginTop: 4 }}>Staff accordingly ↑</div>
                    </div>
                    <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 10, padding: "12px 14px" }}>
                      <div style={{ fontSize: 10, color: "#ef4444", fontWeight: 600, marginBottom: 6 }}>↓ Worst Day</div>
                      <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>Tuesday</div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>2.2 avg · 5 reviews</div>
                      <div style={{ fontSize: 10, color: "#ef4444", marginTop: 4 }}>Needs attention ↓</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ══ ALERTS ══ */}
          {tab === "alerts" && (
            <div>
              <div className="fu f1" style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5, marginBottom: 4 }}>Alerts</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>Issues surfaced from customer reviews and social mentions.</div>
              </div>
              <div className="fu f2" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
                {[
                  { label: "Open", val: ALERTS.filter(a=>a.status==="open").length, color: "#ef4444" },
                  { label: "In Progress", val: ALERTS.filter(a=>a.status==="in-progress").length, color: "#f59e0b" },
                  { label: "Resolved", val: ALERTS.filter(a=>a.status==="resolved").length, color: "#22c55e" },
                  { label: "Critical", val: ALERTS.filter(a=>a.urgency==="critical").length, color: "#ef4444" },
                ].map((s,i) => (
                  <div key={i} className="card" style={{ background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "16px 18px" }}>
                    <div style={{ fontSize: 11, color: "#475569", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>{s.label}</div>
                    <div style={{ fontSize: 28, fontWeight: 700, color: s.color, fontFamily: "'DM Mono', monospace" }}>{s.val}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {ALERTS.map((a,i) => (
                  <div key={i} className="fu card" style={{ animationDelay: `${i*0.05}s`, opacity:0, background: "#0d1525", border: `1px solid ${a.status==="open" ? urgencyColor(a.urgency)+"30" : "rgba(255,255,255,0.07)"}`, borderRadius: 14, padding: 18, transition: "border 0.2s" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>{a.issue}</div>
                        <div style={{ display: "flex", gap: 8 }}>
                          <Badge label={a.urgency} />
                          <span style={{ background: "rgba(255,255,255,0.06)", color: "#94a3b8", borderRadius: 6, fontSize: 10, fontWeight: 600, padding: "2px 8px", textTransform: "capitalize" }}>{a.status}</span>
                          <span style={{ fontSize: 11, color: "#475569" }}>{a.branch} · {a.time}</span>
                        </div>
                      </div>
                      {a.status === "open" && (
                        <button className="btn" style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)", color: "#f97316", borderRadius: 8, padding: "6px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                          Mark resolved
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══ REVIEWS ══ */}
          {tab === "reviews" && (
            <div>
              <div className="fu f1" style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5, marginBottom: 4 }}>Reviews</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>All customer reviews and social mentions, analyzed by AI.</div>
              </div>

              {/* Filters */}
              <div className="fu f2" style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                {/* Sentiment */}
                {["all","positive","neutral","negative"].map(f => (
                  <button key={f} onClick={() => setReviewFilter(p => ({...p, sentiment: f}))}
                    style={{ background: reviewFilter.sentiment===f ? "rgba(249,115,22,0.15)" : "rgba(255,255,255,0.04)", border: `1px solid ${reviewFilter.sentiment===f ? "rgba(249,115,22,0.4)" : "rgba(255,255,255,0.08)"}`, color: reviewFilter.sentiment===f ? "#f97316" : "#64748b", borderRadius: 8, padding: "6px 14px", fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit", textTransform: "capitalize" }}>
                    {f === "all" ? "All" : f}
                  </button>
                ))}
                <div style={{ width: 1, background: "rgba(255,255,255,0.08)" }} />
                {["all","google","instagram"].map(f => (
                  <button key={f} onClick={() => setReviewFilter(p => ({...p, source: f}))}
                    style={{ background: reviewFilter.source===f ? "rgba(249,115,22,0.15)" : "rgba(255,255,255,0.04)", border: `1px solid ${reviewFilter.source===f ? "rgba(249,115,22,0.4)" : "rgba(255,255,255,0.08)"}`, color: reviewFilter.source===f ? "#f97316" : "#64748b", borderRadius: 8, padding: "6px 14px", fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit", textTransform: "capitalize" }}>
                    {f === "all" ? "All Sources" : f === "google" ? "⭐ Google" : "📸 Instagram"}
                  </button>
                ))}
                <div style={{ width: 1, background: "rgba(255,255,255,0.08)" }} />
                {[["all","Any time"],["today","Today"],["7d","7 days"],["30d","30 days"],["90d","3 months"]].map(([f,l]) => (
                  <button key={f} onClick={() => setReviewFilter(p => ({...p, date: f}))}
                    style={{ background: reviewFilter.date===f ? "rgba(249,115,22,0.15)" : "rgba(255,255,255,0.04)", border: `1px solid ${reviewFilter.date===f ? "rgba(249,115,22,0.4)" : "rgba(255,255,255,0.08)"}`, color: reviewFilter.date===f ? "#f97316" : "#64748b", borderRadius: 8, padding: "6px 14px", fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>
                    {l}
                  </button>
                ))}
              </div>

              <div style={{ fontSize: 11, color: "#475569", marginBottom: 12 }}>{filteredReviews.length} reviews</div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {filteredReviews.map((r,i) => (
                  <div key={r.id} className="fu review-card" style={{ animationDelay: `${i*0.04}s`, opacity:0, background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 18, transition: "border 0.2s" }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <div style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{r.name[0]}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, flexWrap: "wrap", gap: 6 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{ fontSize: 13, fontWeight: 600 }}>{r.handle || r.name}</span>
                            <span style={{ fontSize: 11, color: "#475569", background: "rgba(255,255,255,0.04)", borderRadius: 6, padding: "2px 8px" }}>{r.branch}</span>
                            <span style={{ fontSize: 11, color: "#475569" }}>{r.source === "google" ? "⭐ Google" : "📸 Instagram"}</span>
                          </div>
                          <span style={{ fontSize: 11, color: "#475569" }}>{r.time}</span>
                        </div>
                        {r.rating && <div style={{ marginBottom: 8 }}><Stars rating={r.rating} /></div>}
                        <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.6, marginBottom: 10 }}>{r.text}</div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                          {r.dishes.map(d => <span key={d} style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.15)", color: "#f97316", borderRadius: 6, fontSize: 10, fontWeight: 500, padding: "2px 8px" }}>{d}</span>)}
                          <span style={{ color: sentimentColor(r.sentiment), background: `${sentimentColor(r.sentiment)}15`, borderRadius: 6, fontSize: 10, fontWeight: 600, padding: "2px 8px", textTransform: "capitalize" }}>{r.sentiment}</span>
                          {r.urgency !== "low" && <Badge label={r.urgency} />}
                          {r.responded
                            ? <span style={{ background: "rgba(34,197,94,0.1)", color: "#22c55e", borderRadius: 6, fontSize: 10, fontWeight: 600, padding: "2px 8px" }}>✓ Responded</span>
                            : <span style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444", borderRadius: 6, fontSize: 10, fontWeight: 600, padding: "2px 8px" }}>No response · {r.daysOld}d</span>
                          }
                        </div>

                        {/* Reply section */}
                        {r.sentiment === "negative" && !r.responded && (
                          <div>
                            {!replyState[r.id] ? (
                              <button className="btn" onClick={() => setReplyState(p => ({...p, [r.id]: "input"}))}
                                style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.2)", color: "#f97316", borderRadius: 8, padding: "6px 14px", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                ✦ Help me reply
                              </button>
                            ) : replyState[r.id] === "input" ? (
                              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: 14 }}>
                                <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 10 }}>Answer in your own words — we'll structure your reply:</div>
                                <div style={{ marginBottom: 8 }}>
                                  <div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }}>What went wrong?</div>
                                  <textarea rows={2} placeholder="e.g. Kitchen was overwhelmed, it was our fault..." value={ownerInput[`${r.id}_what`] || ""} onChange={e => setOwnerInput(p => ({...p, [`${r.id}_what`]: e.target.value}))}
                                    style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "#e2e8f0", fontFamily: "inherit", resize: "vertical" }} />
                                </div>
                                <div style={{ marginBottom: 12 }}>
                                  <div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }}>What do you want to offer?</div>
                                  <textarea rows={2} placeholder="e.g. Free meal next visit, personal call from me..." value={ownerInput[`${r.id}_offer`] || ""} onChange={e => setOwnerInput(p => ({...p, [`${r.id}_offer`]: e.target.value}))}
                                    style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "#e2e8f0", fontFamily: "inherit", resize: "vertical" }} />
                                </div>
                                <button className="btn" onClick={() => setReplyState(p => ({...p, [r.id]: "preview"}))}
                                  style={{ background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.3)", color: "#f97316", borderRadius: 8, padding: "7px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                  Generate my reply →
                                </button>
                              </div>
                            ) : (
                              <div style={{ background: "rgba(249,115,22,0.06)", border: "1px solid rgba(249,115,22,0.2)", borderRadius: 10, padding: 14 }}>
                                <div style={{ fontSize: 11, color: "#f97316", fontWeight: 600, marginBottom: 8 }}>Your reply — in your voice:</div>
                                <div style={{ fontSize: 13, color: "#e2e8f0", lineHeight: 1.6, marginBottom: 10, fontStyle: "italic" }}>
                                  "{generateReply(r, ownerInput[`${r.id}_offer`])}"
                                </div>
                                <div style={{ display: "flex", gap: 8 }}>
                                  <button className="btn" style={{ background: "#f97316", border: "none", color: "#fff", borderRadius: 8, padding: "7px 14px", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Copy & Post</button>
                                  <button className="btn" onClick={() => setReplyState(p => ({...p, [r.id]: "input"}))} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8", borderRadius: 8, padding: "7px 14px", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>Edit</button>
                                  <button className="btn" onClick={() => setReplyState(p => ({...p, [r.id]: null}))} style={{ background: "none", border: "none", color: "#475569", borderRadius: 8, padding: "7px 14px", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>Dismiss</button>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══ BRANCHES ══ */}
          {tab === "branches" && !selectedBranch && (
            <div>
              <div className="fu f1" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5, marginBottom: 4 }}>Branches</div>
                  <div style={{ fontSize: 13, color: "#64748b" }}>Manage your restaurant locations.</div>
                </div>
                <button className="btn" style={{ background: "rgba(249,115,22,0.12)", border: "1px solid rgba(249,115,22,0.25)", color: "#f97316", borderRadius: 9, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>+ Add Branch</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 14 }}>
                {BRANCHES.map((b,i) => (
                  <div key={i} className="fu branch-card" style={{ animationDelay: `${i*0.07}s`, opacity:0, background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: 20, cursor: "pointer", transition: "all 0.2s", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }}
                    onClick={() => setSelectedBranch(b)}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>{b.name}</div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: ratingColor(b.rating), fontFamily: "'DM Mono', monospace" }}>★ {b.rating}</div>
                    </div>
                    <div style={{ fontSize: 11, color: "#475569", marginBottom: 14 }}>{b.location} · Manager: {b.manager}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "8px 10px", textAlign: "center" }}>
                        <div style={{ fontSize: 16, fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>{b.reviews}</div>
                        <div style={{ fontSize: 10, color: "#475569" }}>Reviews</div>
                      </div>
                      <div style={{ background: b.alerts > 0 ? "rgba(239,68,68,0.08)" : "rgba(34,197,94,0.08)", borderRadius: 8, padding: "8px 10px", textAlign: "center" }}>
                        <div style={{ fontSize: 16, fontWeight: 700, color: b.alerts > 3 ? "#ef4444" : b.alerts > 1 ? "#f59e0b" : "#22c55e", fontFamily: "'DM Mono', monospace" }}>{b.alerts}</div>
                        <div style={{ fontSize: 10, color: "#475569" }}>Alerts</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Branch detail */}
          {tab === "branches" && selectedBranch && (
            <div>
              <button onClick={() => setSelectedBranch(null)} style={{ background: "none", border: "none", color: "#f97316", fontSize: 13, cursor: "pointer", fontFamily: "inherit", marginBottom: 16, display: "flex", alignItems: "center", gap: 4 }}>← All branches</button>
              <div className="fu f1" style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>{selectedBranch.name}</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>{selectedBranch.location} · Manager: {selectedBranch.manager}</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 20 }}>
                {[{l:"Rating",v:`★ ${selectedBranch.rating}`,c:ratingColor(selectedBranch.rating)},{l:"Reviews",v:selectedBranch.reviews,c:"#f97316"},{l:"Open Alerts",v:selectedBranch.alerts,c:"#ef4444"}].map((k,i) => (
                  <div key={i} className="card" style={{ background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "16px 18px" }}>
                    <div style={{ fontSize: 11, color: "#475569", marginBottom: 6 }}>{k.l}</div>
                    <div style={{ fontSize: 26, fontWeight: 700, color: k.c, fontFamily: "'DM Mono', monospace" }}>{k.v}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Reviews at this branch</div>
              {REVIEWS.filter(r => r.branch === selectedBranch.name).map((r,i) => (
                <div key={i} style={{ background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: 16, marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{r.name}</span>
                    <span style={{ fontSize: 11, color: "#475569" }}>{r.time}</span>
                  </div>
                  {r.rating && <Stars rating={r.rating} />}
                  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 6, lineHeight: 1.6 }}>{r.text}</div>
                  <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                    {r.dishes.map(d => <span key={d} style={{ background: "rgba(249,115,22,0.08)", color: "#f97316", borderRadius: 6, fontSize: 10, padding: "2px 8px" }}>{d}</span>)}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ══ DISH INSIGHTS ══ */}
          {tab === "dishes" && (
            <div>
              <div className="fu f1" style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5, marginBottom: 4 }}>Dish Insights</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>Which dishes your customers love — and which are causing problems.</div>
              </div>

              {/* Chart */}
              <div className="fu f2 card" style={{ background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 22, marginBottom: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Top Mentioned Dishes</div>
                {DISHES.map((d,i) => {
                  const maxMentions = 31;
                  return (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                      <div style={{ width: 140, fontSize: 11, color: "#94a3b8", textAlign: "right", flexShrink: 0 }}>{d.name}</div>
                      <div style={{ flex: 1, display: "flex", gap: 2 }}>
                        <div style={{ width: `${(d.mentions/maxMentions)*100}%`, display: "flex", gap: 2 }}>
                          <div style={{ height: 14, background: "#22c55e", borderRadius: "3px 0 0 3px", flex: d.positive }} />
                          <div style={{ height: 14, background: "#94a3b8", flex: d.neutral }} />
                          <div style={{ height: 14, background: "#ef4444", borderRadius: "0 3px 3px 0", flex: d.negative }} />
                        </div>
                      </div>
                      <div style={{ fontSize: 11, color: "#475569", width: 24, fontFamily: "'DM Mono', monospace" }}>{d.mentions}</div>
                    </div>
                  );
                })}
                <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
                  {[["#22c55e","Positive"],["#94a3b8","Neutral"],["#ef4444","Negative"]].map(([c,l]) => (
                    <span key={l} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#64748b" }}>
                      <span style={{ width: 8, height: 8, borderRadius: 2, background: c, display: "inline-block" }}/>
                      {l}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dish cards */}
              <div className="fu f3" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 12 }}>
                {DISHES.map((d,i) => (
                  <div key={i} className="card" style={{ background: "#0d1525", border: `1px solid ${d.negative > 40 ? "rgba(239,68,68,0.2)" : "rgba(255,255,255,0.07)"}`, borderRadius: 14, padding: 18, transition: "border 0.2s" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>{d.name}</div>
                      <span style={{ fontSize: 16 }}>{d.trend === "up" ? "📈" : d.trend === "down" ? "📉" : "➡️"}</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#475569", marginBottom: 12 }}>{d.topBranch} · {d.mentions} mentions</div>
                    <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                      <MiniBar pct={d.positive} color="#22c55e" height={5} />
                      <MiniBar pct={d.negative} color="#ef4444" height={5} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 12, color: "#22c55e", fontWeight: 600 }}>{d.positive}% positive</span>
                      <span style={{ fontSize: 12, color: "#ef4444", fontWeight: 600 }}>{d.negative}% negative</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══ WEEKLY DIGEST ══ */}
          {tab === "digest" && (
            <div>
              <div className="fu f1" style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 11, color: "#f97316", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>Week of April 27</div>
                <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5, marginBottom: 4 }}>Weekly Digest</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>Your restaurant network at a glance — May 1, 2026</div>
              </div>

              <div className="fu f2" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
                {[{l:"New Reviews",v:42,c:"#f97316"},{l:"Negative",v:16,c:"#ef4444"},{l:"Unresolved Alerts",v:18,c:"#f59e0b"},{l:"Branches",v:5,c:"#22c55e"}].map((k,i) => (
                  <div key={i} className="card" style={{ background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "16px 18px" }}>
                    <div style={{ fontSize: 11, color: "#475569", marginBottom: 6 }}>{k.l}</div>
                    <div style={{ fontSize: 28, fontWeight: 700, color: k.c, fontFamily: "'DM Mono', monospace" }}>{k.v}</div>
                  </div>
                ))}
              </div>

              <div className="fu f3 card" style={{ background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 22, marginBottom: 14 }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Key Insights</div>
                {[
                  { icon: "📉", label: "Worst Performing Dish", val: "Butter Chicken", sub: "10 negative mentions · Edison NJ", tag: "Needs Attention", tagColor: "#ef4444" },
                  { icon: "⚠️", label: "Most Complained Branch", val: "Edison NJ", sub: "5 unresolved alerts open", tag: "Action Required", tagColor: "#f59e0b" },
                  { icon: "🏆", label: "Best Performing Branch", val: "Queens NY", sub: "Avg rating 4.5 · 211 total reviews", tag: "Top Branch", tagColor: "#22c55e" },
                ].map((item,i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <span style={{ fontSize: 20 }}>{item.icon}</span>
                      <div>
                        <div style={{ fontSize: 11, color: "#475569", marginBottom: 2 }}>{item.label}</div>
                        <div style={{ fontSize: 14, fontWeight: 700 }}>{item.val}</div>
                        <div style={{ fontSize: 11, color: "#64748b", marginTop: 1 }}>{item.sub}</div>
                      </div>
                    </div>
                    <span style={{ background: `${item.tagColor}15`, color: item.tagColor, border: `1px solid ${item.tagColor}30`, borderRadius: 8, fontSize: 11, fontWeight: 600, padding: "4px 10px" }}>{item.tag}</span>
                  </div>
                ))}
              </div>

              {/* Branch ratings */}
              <div className="fu f4 card" style={{ background: "#0d1525", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 22 }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Branch Ratings</div>
                {[...BRANCHES].sort((a,b) => b.rating-a.rating).map((b,i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                    <div style={{ width: 120, fontSize: 12, color: "#94a3b8", flexShrink: 0 }}>{b.name}</div>
                    <div style={{ flex: 1, height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ width: `${(b.rating/5)*100}%`, height: "100%", background: ratingColor(b.rating), borderRadius: 3 }} />
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: ratingColor(b.rating), fontFamily: "'DM Mono', monospace", width: 32, textAlign: "right" }}>★{b.rating}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
