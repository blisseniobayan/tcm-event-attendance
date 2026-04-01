import { useState } from "react";

// ── CONFIG ────────────────────────────────────────────────────────────
const APPS_SCRIPT_URL = ""; // Paste your Google Apps Script Web App URL here
const ADMIN_PASSWORD  = "TCMGlobal2620!";

const TCM_EVENTS = [
  "LinkedIn in Practice",
  "TCM Monthly Webinar — Personal Brand Identity",
  "TCM Monthly Webinar — LinkedIn Profile Mastery",
  "TCM Monthly Webinar — Content Strategy 101",
  "TCM Monthly Webinar — Networking & Visibility",
  "TCM Monthly Webinar — CV & Career Positioning",
  "TCM Monthly Webinar — Job Search Strategy",
  "TCM Monthly Webinar — Freelancing & Income",
  "TCM Monthly Webinar — Personal Brand Design",
  "TCM Monthly Webinar — International Opportunities",
  "TCM Monthly Webinar — Negotiation & Salary",
  "TCM University — Cohort 1 Kickoff",
  "TCM University — Week 1",
  "TCM University — Week 2",
  "TCM University — Week 3",
  "TCM University — Week 4",
  "TCM University — Week 5",
  "TCM University — Week 6 Graduation",
  "Other",
];

const BRAND = {
  red:   "#C10020",
  pink:  "#FF1477",
  navy:  "#0D1B2A",
  cream: "#FFF8F0",
  white: "#FFFFFF",
};

// ── GLOBAL CSS (matching original exactly) ────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  ::placeholder{color:#bbb}
  input:focus,textarea:focus,select:focus{outline:none}
  .btn{transition:all .18s ease;cursor:pointer}
  .btn:hover{opacity:.88;transform:translateY(-1px)}
  .btn:active{transform:translateY(0)}
  .path-card{transition:all .2s ease;cursor:pointer}
  .path-card:hover{transform:translateY(-3px);box-shadow:0 8px 32px rgba(193,0,32,0.15)}
  .entry-row:hover{background:#fffaf0}
`;

// ── SHARED COMPONENTS ─────────────────────────────────────────────────
const Label = ({ children, required }) => (
  <label style={{ display:"block", fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:600, color:BRAND.navy, letterSpacing:"0.07em", textTransform:"uppercase", marginBottom:7 }}>
    {children}{required && <span style={{ color:BRAND.red }}> *</span>}
  </label>
);

const Err = ({ msg }) => msg
  ? <p style={{ color:BRAND.red, fontSize:12, marginTop:5, fontFamily:"'DM Sans',sans-serif" }}>{msg}</p>
  : null;

const Input = ({ value, onChange, placeholder, type="text" }) => (
  <input
    type={type}
    value={value}
    onChange={e => onChange(e.target.value)}
    placeholder={placeholder}
    style={{ width:"100%", padding:"11px 14px", border:"1.5px solid #e2e2e2", borderRadius:10, fontFamily:"'DM Sans',sans-serif", fontSize:14, color:BRAND.navy, background:BRAND.white }}
    onFocus={e  => e.target.style.borderColor = BRAND.red}
    onBlur={e   => e.target.style.borderColor = "#e2e2e2"}
  />
);

const SelectField = ({ value, onChange, children, placeholder }) => (
  <select
    value={value}
    onChange={e => onChange(e.target.value)}
    style={{
      width:"100%", padding:"11px 14px", border:"1.5px solid #e2e2e2", borderRadius:10,
      fontFamily:"'DM Sans',sans-serif", fontSize:14,
      color: value ? BRAND.navy : "#bbb",
      background: BRAND.white, appearance:"none",
      backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23C10020' fill='none' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`,
      backgroundRepeat:"no-repeat", backgroundPosition:"right 14px center",
      cursor:"pointer",
    }}
    onFocus={e => e.target.style.borderColor = BRAND.red}
    onBlur={e  => e.target.style.borderColor = "#e2e2e2"}
  >
    {placeholder && <option value="" disabled>{placeholder}</option>}
    {children}
  </select>
);

// ── PAGE HEADER ───────────────────────────────────────────────────────
function PageHeader({ subtitle }) {
  return (
    <div style={{ textAlign:"center", padding:"32px 24px 0" }}>
      <div style={{ fontSize:20, marginBottom:4 }}>🔴</div>
      <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:27, fontWeight:700, color:BRAND.navy, lineHeight:1.2 }}>
        The Career Multiverse
      </h1>
      {subtitle && (
        <p style={{ fontSize:12, color:"#888", letterSpacing:"0.08em", textTransform:"uppercase", marginTop:8, fontFamily:"'DM Sans',sans-serif" }}>
          {subtitle}
        </p>
      )}
      <div style={{ width:40, height:3, background:`linear-gradient(90deg,${BRAND.red},${BRAND.pink})`, margin:"14px auto 0", borderRadius:2 }} />
    </div>
  );
}

// ── EVENT FIELDS (shared by both forms) ───────────────────────────────
function EventFields({ eventName, setEventName, customEvent, setCustomEvent, dateAttended, setDateAttended, reflection, setReflection, errors }) {
  const today = new Date().toISOString().split("T")[0];

  return (
    <>
      <div style={{ marginBottom:22 }}>
        <Label required>Event Name</Label>
        <SelectField value={eventName} onChange={setEventName} placeholder="Select the event you attended…">
          {TCM_EVENTS.map(ev => <option key={ev} value={ev}>{ev}</option>)}
        </SelectField>
        <Err msg={errors.eventName} />
      </div>

      {eventName === "Other" && (
        <div style={{ marginBottom:22 }}>
          <Label required>Event Name (specify)</Label>
          <Input value={customEvent} onChange={setCustomEvent} placeholder="Enter the event name" />
          <Err msg={errors.customEvent} />
        </div>
      )}

      <div style={{ marginBottom:22 }}>
        <Label required>Date Attended</Label>
        <Input type="date" value={dateAttended} onChange={setDateAttended} />
        <Err msg={errors.dateAttended} />
      </div>

      <div style={{ marginBottom:32 }}>
        <Label required>Your Reflection</Label>
        <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#999", marginBottom:8, lineHeight:1.55 }}>
          One thing you learned today, or one thing you're committing to implement this week.
        </p>
        <textarea
          value={reflection}
          onChange={e => setReflection(e.target.value)}
          placeholder="e.g. I'm going to rewrite my LinkedIn headline using the formula Bliss shared and post it before Friday."
          rows={4}
          style={{ width:"100%", padding:"11px 14px", border:"1.5px solid #e2e2e2", borderRadius:10, fontFamily:"'DM Sans',sans-serif", fontSize:14, color:BRAND.navy, background:BRAND.white, resize:"vertical", lineHeight:1.6 }}
          onFocus={e => e.target.style.borderColor = BRAND.red}
          onBlur={e  => e.target.style.borderColor = "#e2e2e2"}
        />
        <Err msg={errors.reflection} />
      </div>
    </>
  );
}

// ── SUBMIT HELPER ─────────────────────────────────────────────────────
async function submitRecord(record) {
  if (!APPS_SCRIPT_URL) {
    const key = "tcm_dev_attendance";
    const existing = JSON.parse(sessionStorage.getItem(key) || "[]");
    existing.push(record);
    sessionStorage.setItem(key, JSON.stringify(existing));
    return;
  }
  const res  = await fetch(APPS_SCRIPT_URL, { method:"POST", body: JSON.stringify(record) });
  const json = await res.json();
  if (!json.success) throw new Error(json.error || "Submission failed");
}

// ── MEMBER FORM ───────────────────────────────────────────────────────
function MemberForm({ onDone }) {
  const today = new Date().toISOString().split("T")[0];
  const [f, setF] = useState({ memberId:"", name:"", email:"", eventName:"", customEvent:"", dateAttended:today, reflection:"" });
  const [err, setErr] = useState({});
  const [sub, setSub] = useState(false);
  const set = (k, v) => setF(x => ({ ...x, [k]: v }));

  const validate = () => {
    const e = {};
    if (!f.memberId.trim() || !f.memberId.toUpperCase().startsWith("TCM-"))
      e.memberId = "Enter your Member ID — it starts with TCM- (e.g. TCM-001)";
    if (!f.name.trim())     e.name      = "Please enter your full name.";
    if (!f.eventName)       e.eventName = "Please select the event you attended.";
    if (f.eventName === "Other" && !f.customEvent.trim())
      e.customEvent = "Please enter the event name.";
    if (!f.dateAttended)    e.dateAttended = "Please select the date you attended.";
    if (!f.reflection.trim() || f.reflection.trim().length < 15)
      e.reflection = "Please write at least 15 characters.";
    return e;
  };

  const submit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErr(e); return; }
    setErr({}); setSub(true);
    try {
      const resolvedEvent = f.eventName === "Other" ? f.customEvent.trim() : f.eventName;
      await submitRecord({
        id: `tcm-${Date.now()}`, type:"member", timestamp: new Date().toISOString(),
        memberId: f.memberId.trim().toUpperCase(), fullName: f.name.trim(),
        email: f.email.trim().toLowerCase(), eventName: resolvedEvent,
        dateAttended: f.dateAttended, reflection: f.reflection.trim(),
      });
      onDone(f.name.split(" ")[0]);
    } catch (_) { alert("Something went wrong. Please try again."); }
    setSub(false);
  };

  return (
    <div style={{ maxWidth:520, margin:"0 auto", padding:"28px 20px 0" }}>
      <div style={{ background:BRAND.navy, borderRadius:14, padding:"16px 20px", marginBottom:28 }}>
        <p style={{ color:BRAND.cream, fontFamily:"'DM Sans',sans-serif", fontSize:13, lineHeight:1.65 }}>
          Your Member ID is in your onboarding email — it looks like <strong>TCM-001</strong>.
        </p>
      </div>

      <div style={{ marginBottom:22 }}>
        <Label required>Your Member ID</Label>
        <Input value={f.memberId} onChange={v => set("memberId", v)} placeholder="e.g. TCM-001" />
        <Err msg={err.memberId} />
      </div>
      <div style={{ marginBottom:22 }}>
        <Label required>Your Full Name</Label>
        <Input value={f.name} onChange={v => set("name", v)} placeholder="e.g. Chisom Adeyemi" />
        <Err msg={err.name} />
      </div>
      <div style={{ marginBottom:22 }}>
        <Label>Email Address <span style={{ color:"#aaa", fontSize:10, fontWeight:400, textTransform:"none" }}>(optional)</span></Label>
        <Input type="email" value={f.email} onChange={v => set("email", v)} placeholder="your@email.com" />
      </div>

      <EventFields
        eventName={f.eventName}       setEventName={v   => set("eventName", v)}
        customEvent={f.customEvent}   setCustomEvent={v  => set("customEvent", v)}
        dateAttended={f.dateAttended} setDateAttended={v => set("dateAttended", v)}
        reflection={f.reflection}     setReflection={v   => set("reflection", v)}
        errors={err}
      />

      <button className="btn" onClick={submit} disabled={sub}
        style={{ width:"100%", padding:"15px", background: sub ? "#aaa" : BRAND.red, border:"none", borderRadius:12, color:BRAND.white, fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:15 }}>
        {sub ? "Submitting…" : "Mark My Attendance 🔴"}
      </button>
    </div>
  );
}

// ── GUEST FORM ────────────────────────────────────────────────────────
function GuestForm({ onDone }) {
  const today = new Date().toISOString().split("T")[0];
  const [f, setF] = useState({ name:"", email:"", phone:"", does:"", source:"", eventName:"", customEvent:"", dateAttended:today, reflection:"" });
  const [err, setErr] = useState({});
  const [sub, setSub] = useState(false);
  const set = (k, v) => setF(x => ({ ...x, [k]: v }));

  const validate = () => {
    const e = {};
    if (!f.name.trim())  e.name  = "Please enter your full name.";
    if (!f.email.trim()) e.email = "Email is required — we'll use it to share community details.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
      e.email = "Please enter a valid email address.";
    if (!f.does.trim())  e.does  = "Please fill this in.";
    if (!f.eventName)    e.eventName = "Please select the event you attended.";
    if (f.eventName === "Other" && !f.customEvent.trim())
      e.customEvent = "Please enter the event name.";
    if (!f.dateAttended) e.dateAttended = "Please select the date you attended.";
    if (!f.reflection.trim() || f.reflection.trim().length < 15)
      e.reflection = "Please write at least 15 characters.";
    return e;
  };

  const submit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErr(e); return; }
    setErr({}); setSub(true);
    try {
      const resolvedEvent = f.eventName === "Other" ? f.customEvent.trim() : f.eventName;
      await submitRecord({
        id: `tcm-${Date.now()}`, type:"guest", timestamp: new Date().toISOString(),
        fullName: f.name.trim(), email: f.email.trim().toLowerCase(),
        phone: f.phone.trim(), does: f.does.trim(), source: f.source,
        eventName: resolvedEvent, dateAttended: f.dateAttended, reflection: f.reflection.trim(),
      });
      onDone(f.name.split(" ")[0]);
    } catch (_) { alert("Something went wrong. Please try again."); }
    setSub(false);
  };

  return (
    <div style={{ maxWidth:520, margin:"0 auto", padding:"28px 20px 0" }}>
      <div style={{ background:BRAND.navy, borderRadius:14, padding:"16px 20px", marginBottom:28 }}>
        <p style={{ color:BRAND.cream, fontFamily:"'DM Sans',sans-serif", fontSize:13, lineHeight:1.65 }}>
          Glad you're here. We'll use your email to let you know when TCM community applications open.
        </p>
      </div>

      <div style={{ marginBottom:22 }}>
        <Label required>Your Full Name</Label>
        <Input value={f.name} onChange={v => set("name", v)} placeholder="e.g. Emeka Okafor" />
        <Err msg={err.name} />
      </div>
      <div style={{ marginBottom:22 }}>
        <Label required>Email Address</Label>
        <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#999", marginBottom:8 }}>We'll email you when applications to TCM open.</p>
        <Input type="email" value={f.email} onChange={v => set("email", v)} placeholder="your@email.com" />
        <Err msg={err.email} />
      </div>
      <div style={{ marginBottom:22 }}>
        <Label>WhatsApp Number <span style={{ color:"#aaa", fontSize:10, fontWeight:400, textTransform:"none" }}>(optional)</span></Label>
        <Input value={f.phone} onChange={v => set("phone", v)} placeholder="+234 801 234 5678" />
      </div>
      <div style={{ marginBottom:22 }}>
        <Label required>What do you do or study?</Label>
        <Input value={f.does} onChange={v => set("does", v)} placeholder="e.g. Final year – Economics / Marketing Executive" />
        <Err msg={err.does} />
      </div>
      <div style={{ marginBottom:22 }}>
        <Label>How did you hear about this event?</Label>
        <SelectField value={f.source} onChange={v => set("source", v)} placeholder="Select an option">
          {["LinkedIn","Instagram","WhatsApp","A TCM member","Referral from a friend","Other"].map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </SelectField>
      </div>

      <EventFields
        eventName={f.eventName}       setEventName={v   => set("eventName", v)}
        customEvent={f.customEvent}   setCustomEvent={v  => set("customEvent", v)}
        dateAttended={f.dateAttended} setDateAttended={v => set("dateAttended", v)}
        reflection={f.reflection}     setReflection={v   => set("reflection", v)}
        errors={err}
      />

      <button className="btn" onClick={submit} disabled={sub}
        style={{ width:"100%", padding:"15px", background: sub ? "#aaa" : BRAND.red, border:"none", borderRadius:12, color:BRAND.white, fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:15 }}>
        {sub ? "Submitting…" : "Submit Attendance 🔴"}
      </button>
    </div>
  );
}

// ── SUCCESS SCREEN ────────────────────────────────────────────────────
function SuccessScreen({ firstName, type, onReset }) {
  return (
    <div style={{ minHeight:"100vh", background:BRAND.cream }}>
      <style>{css}</style>
      <div style={{ textAlign:"center", padding:"64px 24px" }}>
        <div style={{ width:68, height:68, borderRadius:"50%", background:BRAND.red, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px", fontSize:28, color:BRAND.white }}>✓</div>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:28, color:BRAND.navy, marginBottom:12 }}>
          Attendance recorded.
        </h2>
        <p style={{ fontFamily:"'DM Sans',sans-serif", color:"#666", fontSize:14, lineHeight:1.8, maxWidth:340, margin:"0 auto" }}>
          {type === "member"
            ? <>Thanks for showing up, {firstName}. Your attendance has been logged. 🔴</>
            : <>Welcome, {firstName}. Your details are saved — we'll reach out when TCM applications open. 🔴</>
          }
        </p>
        <p style={{ fontFamily:"'DM Sans',sans-serif", color:"#aaa", fontSize:12, marginTop:12, fontStyle:"italic" }}>
          Now go implement that reflection.
        </p>
        <button className="btn" onClick={onReset}
          style={{ marginTop:36, padding:"13px 32px", background:"transparent", border:`2px solid ${BRAND.red}`, borderRadius:10, color:BRAND.red, fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:14 }}>
          Submit for someone else
        </button>
      </div>
    </div>
  );
}

// ── ATTENDANCE FORM WRAPPER ───────────────────────────────────────────
function AttendanceForm() {
  const [step,     setStep]     = useState("path");
  const [doneType, setDoneType] = useState("");
  const [doneName, setDoneName] = useState("");

  const handleDone = (name, type) => { setDoneName(name); setDoneType(type); setStep("done"); };

  if (step === "done") return <SuccessScreen firstName={doneName} type={doneType} onReset={() => setStep("path")} />;

  return (
    <div style={{ minHeight:"100vh", background:BRAND.cream, paddingBottom:52 }}>
      <style>{css}</style>
      <PageHeader subtitle="Event Attendance" />

      {step === "path" && (
        <div style={{ maxWidth:520, margin:"32px auto 0", padding:"0 20px" }}>
          <p style={{ textAlign:"center", fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"#666", marginBottom:28, lineHeight:1.7 }}>
            Are you an existing TCM member, or attending for the first time?
          </p>
          <div style={{ display:"grid", gap:14 }}>
            <div className="path-card" onClick={() => setStep("member")}
              style={{ background:BRAND.white, border:`2px solid ${BRAND.red}`, borderRadius:16, padding:"22px 24px", display:"flex", alignItems:"center", gap:18 }}>
              <div style={{ width:48, height:48, borderRadius:"50%", background:BRAND.red, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>👤</div>
              <div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20, fontWeight:700, color:BRAND.navy }}>I'm a TCM Member</h3>
                <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#888", marginTop:3 }}>I have a Member ID and I'm already in the community.</p>
              </div>
              <span style={{ marginLeft:"auto", color:BRAND.red, fontSize:20 }}>→</span>
            </div>

            <div className="path-card" onClick={() => setStep("guest")}
              style={{ background:BRAND.white, border:"2px solid #e2e2e2", borderRadius:16, padding:"22px 24px", display:"flex", alignItems:"center", gap:18 }}>
              <div style={{ width:48, height:48, borderRadius:"50%", background:BRAND.cream, border:"2px solid #e2e2e2", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>🌐</div>
              <div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20, fontWeight:700, color:BRAND.navy }}>First Time Here</h3>
                <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#888", marginTop:3 }}>I'm new — I don't have a Member ID yet.</p>
              </div>
              <span style={{ marginLeft:"auto", color:"#aaa", fontSize:20 }}>→</span>
            </div>
          </div>
        </div>
      )}

      {step === "member" && (
        <>
          <div style={{ maxWidth:520, margin:"20px auto 0", padding:"0 20px" }}>
            <button onClick={() => setStep("path")} style={{ background:"none", border:"none", color:BRAND.red, fontFamily:"'DM Sans',sans-serif", fontSize:13, cursor:"pointer", padding:0 }}>← Back</button>
          </div>
          <MemberForm onDone={name => handleDone(name, "member")} />
        </>
      )}

      {step === "guest" && (
        <>
          <div style={{ maxWidth:520, margin:"20px auto 0", padding:"0 20px" }}>
            <button onClick={() => setStep("path")} style={{ background:"none", border:"none", color:BRAND.red, fontFamily:"'DM Sans',sans-serif", fontSize:13, cursor:"pointer", padding:0 }}>← Back</button>
          </div>
          <GuestForm onDone={name => handleDone(name, "guest")} />
        </>
      )}
    </div>
  );
}

// ── ADMIN LOGIN ───────────────────────────────────────────────────────
function AdminLogin({ onAuth, onBack }) {
  const [pw,  setPw]  = useState("");
  const [err, setErr] = useState(false);
  const [busy,setBusy]= useState(false);

  const attempt = async () => {
    if (!pw.trim()) return;
    setBusy(true);
    await new Promise(r => setTimeout(r, 350));
    if (pw === ADMIN_PASSWORD) { onAuth(); } else { setErr(true); setPw(""); }
    setBusy(false);
  };

  return (
    <div style={{ minHeight:"100vh", background:BRAND.cream }}>
      <style>{css}</style>
      <div style={{ textAlign:"center", padding:"36px 24px 0" }}>
        <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26, color:BRAND.navy }}>Admin — Attendance</h1>
        <div style={{ width:40, height:3, background:BRAND.red, margin:"12px auto 0", borderRadius:2 }} />
      </div>
      <div style={{ maxWidth:380, margin:"36px auto", padding:"0 24px" }}>
        <div style={{ background:BRAND.white, borderRadius:16, padding:28, boxShadow:"0 4px 24px rgba(13,27,42,0.08)" }}>
          <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#666", marginBottom:20, lineHeight:1.6 }}>Enter admin password to view attendance data.</p>
          <input type="password" value={pw}
            onChange={e => { setPw(e.target.value); setErr(false); }}
            onKeyDown={e => e.key === "Enter" && attempt()}
            placeholder="Admin password"
            style={{ width:"100%", padding:"11px 14px", border:`1.5px solid ${err ? BRAND.red : "#e2e2e2"}`, borderRadius:10, fontFamily:"'DM Sans',sans-serif", fontSize:14, color:BRAND.navy, background:BRAND.white }}
          />
          {err && <p style={{ color:BRAND.red, fontSize:12, marginTop:6, fontFamily:"'DM Sans',sans-serif" }}>Incorrect password.</p>}
          <button className="btn" onClick={attempt} disabled={busy}
            style={{ width:"100%", marginTop:16, padding:"14px", background: busy ? "#aaa" : BRAND.navy, border:"none", borderRadius:10, color:BRAND.white, fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:14 }}>
            {busy ? "Verifying…" : "Enter"}
          </button>
          <p onClick={onBack} style={{ textAlign:"center", marginTop:16, fontFamily:"'DM Sans',sans-serif", fontSize:12, color:BRAND.red, cursor:"pointer" }}>← Back to form</p>
        </div>
      </div>
    </div>
  );
}

// ── ADMIN DASHBOARD ───────────────────────────────────────────────────
function AdminDashboard({ onBack }) {
  const [records,     setRecords]     = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [filterEvent, setFilterEvent] = useState("All");
  const [filterDate,  setFilterDate]  = useState("All");
  const [copied,      setCopied]      = useState(false);

  useState(() => {
    (async () => {
      setLoading(true);
      try {
        if (!APPS_SCRIPT_URL) {
          setRecords(JSON.parse(sessionStorage.getItem("tcm_dev_attendance") || "[]"));
        } else {
          const res  = await fetch(`${APPS_SCRIPT_URL}?key=${encodeURIComponent(ADMIN_PASSWORD)}`);
          const json = await res.json();
          if (json.success) setRecords(json.records || []);
          else alert("Error: " + (json.error || "Unknown"));
        }
      } catch (e) { alert("Could not load data. Check your Apps Script URL."); }
      setLoading(false);
    })();
  }, []);

  const getF = (r, ...keys) => { for (const k of keys) if (r[k]) return r[k]; return "—"; };

  const allEvents = ["All", ...new Set(records.map(r => getF(r,"eventName","Event Name")).filter(v => v !== "—"))];
  const allDates  = ["All", ...new Set(records.map(r => getF(r,"dateAttended","Date Attended")).filter(v => v !== "—"))].sort((a,b) => a==="All"?-1:b==="All"?1:b.localeCompare(a));

  const filtered = records
    .filter(r => filterEvent === "All" || getF(r,"eventName","Event Name") === filterEvent)
    .filter(r => filterDate  === "All" || getF(r,"dateAttended","Date Attended") === filterDate)
    .sort((a,b) => new Date(b.timestamp||b.Timestamp||0) - new Date(a.timestamp||a.Timestamp||0));

  const members      = records.filter(r => (r.type||r.Type) === "member");
  const guests       = records.filter(r => (r.type||r.Type) === "guest");
  const uniqueEmails = [...new Set(records.map(r => (r.email||r.Email||"").toLowerCase()).filter(Boolean))];

  const copyEmails = () => {
    navigator.clipboard.writeText(uniqueEmails.join(", "))
      .then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); })
      .catch(() => alert(uniqueEmails.join(", ")));
  };

  if (loading) return (
    <div style={{ minHeight:"100vh", background:BRAND.cream, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <style>{css}</style>
      <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20, color:BRAND.navy }}>Loading attendance data…</p>
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", background:BRAND.cream, paddingBottom:52 }}>
      <style>{css}</style>

      <div style={{ background:BRAND.navy, padding:"20px 24px" }}>
        <div style={{ maxWidth:800, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", color:BRAND.white, fontSize:22, fontWeight:700 }}>Attendance Dashboard</h2>
            <p style={{ fontFamily:"'DM Sans',sans-serif", color:"#aaa", fontSize:12, marginTop:2 }}>TCM Event Tracker</p>
          </div>
          <p onClick={onBack} style={{ fontFamily:"'DM Sans',sans-serif", color:"#aaa", fontSize:12, cursor:"pointer" }}>← Exit</p>
        </div>
      </div>

      <div style={{ maxWidth:800, margin:"0 auto", padding:"24px 20px 0" }}>

        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:12, marginBottom:24 }}>
          {[
            { label:"Total Submissions", value: records.length },
            { label:"Unique Attendees",  value: uniqueEmails.length },
            { label:"TCM Members",       value: members.length },
            { label:"First-Time Guests", value: guests.length },
          ].map(s => (
            <div key={s.label} style={{ background:BRAND.white, borderRadius:12, padding:"16px 14px", textAlign:"center", boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:34, fontWeight:700, color:BRAND.red }}>{s.value}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#888", marginTop:2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Copy emails */}
        {uniqueEmails.length > 0 && (
          <div style={{ marginBottom:20 }}>
            <button className="btn" onClick={copyEmails}
              style={{ padding:"10px 20px", background: copied ? "#2e7d32" : BRAND.red, border:"none", borderRadius:8, color:BRAND.white, fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:13, transition:"background 0.3s ease" }}>
              {copied ? "✓ Copied!" : `📋 Copy all ${uniqueEmails.length} emails — export to mailing list`}
            </button>
          </div>
        )}

        {/* Filters */}
        <div style={{ display:"flex", gap:10, marginBottom:16, flexWrap:"wrap", alignItems:"center" }}>
          <select value={filterEvent} onChange={e => setFilterEvent(e.target.value)}
            style={{ padding:"8px 14px", border:"1.5px solid #e2e2e2", borderRadius:8, fontFamily:"'DM Sans',sans-serif", fontSize:13, color:BRAND.navy, background:BRAND.white, cursor:"pointer" }}>
            {allEvents.map(ev => <option key={ev} value={ev}>{ev === "All" ? "All Events" : ev}</option>)}
          </select>
          <select value={filterDate} onChange={e => setFilterDate(e.target.value)}
            style={{ padding:"8px 14px", border:"1.5px solid #e2e2e2", borderRadius:8, fontFamily:"'DM Sans',sans-serif", fontSize:13, color:BRAND.navy, background:BRAND.white, cursor:"pointer" }}>
            {allDates.map(d => <option key={d} value={d}>{d === "All" ? "All Dates" : d}</option>)}
          </select>
        </div>

        <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#aaa", marginBottom:14 }}>
          Showing {filtered.length} record{filtered.length !== 1 ? "s" : ""}
          {filterEvent !== "All" ? ` · ${filterEvent}` : ""}
          {filterDate  !== "All" ? ` · ${filterDate}` : ""}
        </p>

        {/* Table */}
        <div style={{ background:BRAND.white, borderRadius:14, overflow:"hidden", boxShadow:"0 2px 12px rgba(0,0,0,0.05)" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1.2fr 1fr 1fr 1.4fr 0.8fr 0.7fr", gap:0, background:BRAND.navy, padding:"12px 16px" }}>
            {["Name","ID / Type","Email","Event","Date","Submitted"].map(h => (
              <span key={h} style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:600, color:BRAND.white, letterSpacing:"0.06em", textTransform:"uppercase" }}>{h}</span>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign:"center", padding:40 }}>
              <p style={{ fontFamily:"'DM Sans',sans-serif", color:"#bbb", fontSize:14 }}>No records found.</p>
            </div>
          ) : filtered.map((r, i) => {
            const type       = r.type  || r.Type  || "guest";
            const name       = getF(r,"fullName","Full Name");
            const email      = getF(r,"email","Email");
            const memberId   = r.memberId || r["Member ID"] || "";
            const eventName  = getF(r,"eventName","Event Name");
            const dateAtt    = getF(r,"dateAttended","Date Attended");
            const ts         = r.timestamp || r.Timestamp;
            const submitted  = ts ? new Date(ts).toLocaleDateString("en-GB",{ day:"numeric", month:"short" }) : "—";
            const reflection = getF(r,"reflection","Reflection");

            return (
              <details key={r.id||r.ID||i} className="entry-row" style={{ borderBottom:"1px solid #f0f0f0", background: i%2===0 ? BRAND.white : BRAND.cream }}>
                <summary style={{ display:"grid", gridTemplateColumns:"1.2fr 1fr 1fr 1.4fr 0.8fr 0.7fr", padding:"13px 16px", gap:0, cursor:"pointer", listStyle:"none", alignItems:"center" }}>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:BRAND.navy, fontWeight:500 }}>{name}</span>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color: type==="member" ? BRAND.red : "#888", fontWeight: type==="member" ? 600 : 400 }}>
                    {type === "member" ? memberId : "Guest"}
                  </span>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#555", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{email}</span>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#666", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{eventName}</span>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#888" }}>{dateAtt}</span>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#bbb" }}>{submitted}</span>
                </summary>
                <div style={{ padding:"8px 16px 14px", borderTop:"1px dashed #f0ece8" }}>
                  <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:600, color:BRAND.red, letterSpacing:"0.07em", textTransform:"uppercase", marginBottom:5 }}>Reflection</p>
                  <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#555", lineHeight:1.7, fontStyle:"italic" }}>"{reflection}"</p>
                </div>
              </details>
            );
          })}
        </div>

        {filtered.length > 0 && (
          <p style={{ fontFamily:"'DM Sans',sans-serif", marginTop:12, fontSize:11, color:"#ccc", textAlign:"center" }}>
            Click any row to read the member's reflection.
          </p>
        )}
      </div>
    </div>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("form");

  if (view === "admin-login") return <AdminLogin onAuth={() => setView("admin")} onBack={() => setView("form")} />;
  if (view === "admin")       return <AdminDashboard onBack={() => setView("form")} />;

  return (
    <div>
      <AttendanceForm />
      <p onClick={() => setView("admin-login")}
        style={{ textAlign:"center", padding:"8px 0 32px", fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#ccc", cursor:"pointer", userSelect:"none" }}>
        Admin
      </p>
    </div>
  );
}
