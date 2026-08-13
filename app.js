// ── Configuration ──────────────────────────────────────────────────────────
const GROQ_API_KEY = "YOUR_GROQ_API_KEY"; // Get from https://console.groq.com/keys
const MODEL = "llama-3.3-70b-versatile"; // Current fast and free model
const API_URL = "https://api.groq.com/openai/v1/chat/completions";

// ── Shared: Call Groq API ──────────────────────────────────────────────────
async function callGemini(systemPrompt, userMessage) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage }
      ],
      max_tokens: 2000,
      temperature: 0.7
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}

// ── Shared: Loading / Error helpers ─────────────────────────────────────────
function setLoading(outputId, btnId, isLoading, label) {
  const btn = document.getElementById(btnId);
  const output = document.getElementById(outputId);

  if (isLoading) {
    btn.disabled = true;
    output.innerHTML = `<div class="loading-indicator"><div class="spinner"></div><span>${label || "AI is thinking…"}</span></div>`;
  } else {
    btn.disabled = false;
  }
}

function showError(outputId, message) {
  document.getElementById(outputId).innerHTML = `<div class="error-message">❌ Error: ${message}</div>`;
}

function renderAI(text) {
  if (!text) return "No response received.";
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/###\s+(.*)/g, "<h3>$1</h3>")
    .replace(/##\s+(.*)/g, "<h2>$1</h2>")
    .replace(/^- (.*)/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>)/s, "<ul>$1</ul>")
    .replace(/\n/g, "<br>");
}

// ══════════════════════════════════════════════════════════════════════════════
// TOOL 1 — Resume Analyzer (Example of updated Tool call)
// ══════════════════════════════════════════════════════════════════════════════
async function analyzeResume() {
  const jd = document.getElementById("jd-input").value.trim();
  const resume = document.getElementById("resume-input").value.trim();

  if (!jd || !resume) return alert("Fill in JD and Resume fields.");

  setLoading("resume-output", "analyze-btn", true, "Analyzing resume…");

  const system = "You are an expert HR recruiter. Structure output with markdown headers (###).";
  const prompt = `Analyze this resume against the JD:\n\nJD: ${jd}\n\nResume: ${resume}\n\nProvide: Overall Match Score, Strengths, Gaps, Experience Alignment, Red Flags, Recommendation, and Interview Focus.`;

  try {
    const result = await callGemini(system, prompt);
    document.getElementById("resume-output").innerHTML = `<div class="ai-result">${renderAI(result)}</div>`;
  } catch (e) {
    showError("resume-output", e.message);
  } finally {
    setLoading("resume-output", "analyze-btn", false);
  }
}
// ══════════════════════════════════════════════════════════════════════════════
// TOOL 2 — Job Description Generator
// ══════════════════════════════════════════════════════════════════════════════
async function generateJD() {
  const info = document.getElementById("jdgen-input").value.trim();
  const seniority = document.getElementById("seniority").value;
  const workType = document.getElementById("work-type").value;

  if (!info) return alert("Describe the role and company.");

  setLoading("jdgen-output", "jdgen-btn", true, "Writing your JD…");

  const system = "You are a senior talent acquisition specialist.";
  const prompt = `Write a complete job description for a ${seniority} ${info} (${workType}). Include: Title, Company Overview, About Role, Responsibilities, Qualifications, Nice to Haves, Perks, and Diversity statement.`;

  try {
    const result = await callGemini(system, prompt);
    document.getElementById("jdgen-output").innerHTML = `<div class="ai-result">${renderAI(result)}</div>`;
  } catch (e) {
    showError("jdgen-output", e.message);
  } finally {
    setLoading("jdgen-output", "jdgen-btn", false);
  }
}

// ══════════════════════════════════════════════════════════════════════════════
// TOOL 3 — Candidate Screener
// ══════════════════════════════════════════════════════════════════════════════
async function screenCandidate() {
  const role = document.getElementById("role-input").value.trim();
  const reqs = document.getElementById("reqs-input").value.trim();
  const background = document.getElementById("cand-bg").value.trim();

  if (!role || !reqs) return alert("Fill in Role and Requirements.");

  setLoading("screen-output", "screen-btn", true, "Generating report…");

  const system = "You are an expert recruiter for structured interviews.";
  const prompt = `Create a screening report for ${role}.\nRequirements: ${reqs}\nCandidate: ${background || "General"}.\nInclude: Fit Snapshot, 10 Screening Questions (Technical/Behavioral/Situational/Culture), Evaluation Rubric, Concerns, and Next Steps.`;

  try {
    const result = await callGemini(system, prompt);
    document.getElementById("screen-output").innerHTML = `<div class="ai-result">${renderAI(result)}</div>`;
  } catch (e) {
    showError("screen-output", e.message);
  } finally {
    setLoading("screen-output", "screen-btn", false);
  }
}