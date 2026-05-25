// ─────────────────────────────────────────────────────────
//  store.js  —  GA Wing Data Layer
//
//  Abhi:  localStorage  (browser mein save)
//  Baad mein: sirf neeche ke functions ko API calls se
//             replace karo — baaki sab same rahega!
//
//  Future replacement example:
//  getForms() → fetch('/api/forms').then(r => r.json())
// ─────────────────────────────────────────────────────────

const KEYS = {
  FORMS:           "gawing_forms",
  CUSTOM_SECTIONS: "gawing_custom_sections",
  RESPONSES:       "gawing_responses",
  DRAFT_RESPONSES: "gawing_draft_responses",
};

// ── Seed Data (first time only) ──────────────────────────
const SEED_FORMS = [
  {
    id: 1,
    name: "IT Systems Survey 2026-27",
    sections: ["ifmis", "ehrms", "wamis", "evoucher"],
    states: ["Maharashtra", "Karnataka", "Uttar Pradesh"],
    status: "published",
    surveyYear: "2026-27",
    description: "Annual IT systems access survey for all A&E offices.",
    savedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    formId: "GAW-2026-001",
  },
  {
    id: 2,
    name: "WAMIS Status Check",
    sections: ["wamis", "evoucher"],
    states: [],
    status: "draft",
    surveyYear: "2026-27",
    description: "Focus survey on WAMIS rollout status.",
    savedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    formId: "GAW-2026-002",
  },
  {
    id: 3,
    name: "e-HRMS Access Review",
    sections: ["ehrms"],
    states: ["Telangana"],
    status: "review",
    surveyYear: "2025-26",
    description: "e-HRMS integration status across southern states.",
    savedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    formId: "GAW-2025-003",
  },
];

// ── Internal helpers ─────────────────────────────────────
function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

// ── Initialize (run once on app start) ──────────────────
export function initStore() {
  if (!localStorage.getItem(KEYS.FORMS)) {
    write(KEYS.FORMS, SEED_FORMS);
  }
  if (!localStorage.getItem(KEYS.CUSTOM_SECTIONS)) {
    write(KEYS.CUSTOM_SECTIONS, []);
  }
  if (!localStorage.getItem(KEYS.RESPONSES)) {
    write(KEYS.RESPONSES, []);
  }
  if (!localStorage.getItem(KEYS.DRAFT_RESPONSES)) {
    write(KEYS.DRAFT_RESPONSES, {});
  }
}

// ══════════════════════════════════════════════════════════
//  FORMS API
//  Future: replace with fetch('/api/forms', ...)
// ══════════════════════════════════════════════════════════

export function getForms() {
  return read(KEYS.FORMS, []);
}

export function saveForm(form) {
  const forms = getForms();
  const exists = forms.find(f => f.id === form.id);
  const updated = exists
    ? forms.map(f => f.id === form.id ? { ...form, savedAt: new Date().toISOString() } : f)
    : [{ ...form, savedAt: new Date().toISOString() }, ...forms];
  write(KEYS.FORMS, updated);
  return updated;
}

export function deleteForm(id) {
  const updated = getForms().filter(f => f.id !== id);
  write(KEYS.FORMS, updated);
  return updated;
}

export function publishForm(id, states) {
  const forms = getForms();
  // Supersede any existing published forms with overlapping states
  const updated = forms.map(f => {
    if (f.id === id) {
      return { ...f, status: "published", states, savedAt: new Date().toISOString() };
    }
    if (f.status === "published" && f.id !== id && f.states.some(s => states.includes(s))) {
      return { ...f, status: "superseded" };
    }
    return f;
  });
  write(KEYS.FORMS, updated);
  return updated;
}

// ══════════════════════════════════════════════════════════
//  CUSTOM SECTIONS API
// ══════════════════════════════════════════════════════════

export function getCustomSections() {
  return read(KEYS.CUSTOM_SECTIONS, []);
}

export function saveCustomSection(section) {
  const sections = getCustomSections();
  const updated = [...sections, section];
  write(KEYS.CUSTOM_SECTIONS, updated);
  return updated;
}

export function removeCustomSection(id) {
  const updated = getCustomSections().filter(s => s.id !== id);
  write(KEYS.CUSTOM_SECTIONS, updated);
  return updated;
}

// ══════════════════════════════════════════════════════════
//  RESPONSES API  (Officer form submissions)
//  Future: replace with fetch('/api/responses', ...)
// ══════════════════════════════════════════════════════════

export function getResponses() {
  return read(KEYS.RESPONSES, []);
}

export function saveResponse(response) {
  const responses = getResponses();
  const newResponse = {
    ...response,
    id: Date.now(),
    submittedAt: new Date().toISOString(),
  };
  write(KEYS.RESPONSES, [newResponse, ...responses]);
  // Clear draft for this form+state
  clearDraftResponse(response.formId, response.state);
  return newResponse;
}

export function getResponsesForForm(formId) {
  return getResponses().filter(r => r.formId === formId);
}

export function getResponseByStateAndForm(state, formId) {
  return getResponses().find(r => r.state === state && r.formId === formId);
}

// ══════════════════════════════════════════════════════════
//  DRAFT RESPONSES API  (auto-save while filling)
// ══════════════════════════════════════════════════════════

export function getDraftResponse(state, formId) {
  const drafts = read(KEYS.DRAFT_RESPONSES, {});
  return drafts[`${state}__${formId}`] || null;
}

export function saveDraftResponse(state, formId, data) {
  const drafts = read(KEYS.DRAFT_RESPONSES, {});
  drafts[`${state}__${formId}`] = { data, savedAt: new Date().toISOString() };
  write(KEYS.DRAFT_RESPONSES, drafts);
}

export function clearDraftResponse(state, formId) {
  const drafts = read(KEYS.DRAFT_RESPONSES, {});
  delete drafts[`${state}__${formId}`];
  write(KEYS.DRAFT_RESPONSES, drafts);
}

// ══════════════════════════════════════════════════════════
//  FUTURE API SWAP GUIDE
// ══════════════════════════════════════════════════════════
//
//  Jab backend ready ho, bas ye swap karo:
//
//  getForms()
//    → const res = await fetch('/api/forms');
//      return await res.json();
//
//  saveForm(form)
//    → await fetch('/api/forms', {
//        method: 'POST',
//        body: JSON.stringify(form)
//      });
//
//  saveResponse(response)
//    → await fetch('/api/responses', {
//        method: 'POST',
//        body: JSON.stringify(response)
//      });
//
//  Baaki sab App.jsx / AdminPortal / OfficerPortal same!
// ══════════════════════════════════════════════════════════
