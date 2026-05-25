// import { useState, useEffect, useRef } from "react";
// import {
//   getForms, getCustomSections,
//   getResponseByStateAndForm, saveResponse,
//   getDraftResponse, saveDraftResponse,
// } from "./store.js";

// // ── Constants ────────────────────────────────────────────
// const ALL_STATES = [
//   "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
//   "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
//   "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
//   "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
//   "Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
//   "Delhi (UT)","Jammu & Kashmir (UT)","Ladakh (UT)","Puducherry (UT)",
// ];

// const SECTIONS_META = {
//   ifmis:    { color: "#185FA5", bg: "#E6F1FB" },
//   ehrms:    { color: "#0F6E56", bg: "#E1F5EE" },
//   wamis:    { color: "#854F0B", bg: "#FAEEDA" },
//   evoucher: { color: "#533AB7", bg: "#EEEDFE" },
// };

// const SECTION_FIELDS = {
//   ifmis: [
//     { id: "ifmis_state",  label: "State",                 type: "dropdown", options: ALL_STATES,                                           required: true  },
//     { id: "ifmis_access", label: "IFMIS Access Available",type: "radio",    options: ["Yes","No","Partial"],                               required: true  },
//     { id: "ifmis_nature", label: "Nature / Remarks",      type: "textarea", placeholder: "Describe nature of access or any remarks…",     required: false },
//     { id: "ifmis_audit",  label: "Audit Action Required", type: "textarea", placeholder: "Mention any audit action required…",            required: false },
//   ],
//   ehrms: [
//     { id: "ehrms_impl",   label: "e-HRMS Implemented",    type: "radio",    options: ["Yes","No","Partial"],                               required: true  },
//     { id: "ehrms_access", label: "A&E Access Level",      type: "dropdown", options: ["Full Access","View Only","Partial Access","No Access","Request Placed","Data Dump Only"], required: false },
//     { id: "ehrms_nature", label: "Nature of Access / Remarks", type: "textarea", placeholder: "Describe nature of access…",              required: false },
//     { id: "ehrms_audit",  label: "Audit Action Required", type: "textarea", placeholder: "Mention any audit action required…",            required: false },
//   ],
//   wamis: [
//     { id: "wamis_status", label: "WAMIS Status",          type: "radio",    options: ["Implemented","Partial","Not Implemented","Trial"],  required: true  },
//     { id: "wamis_access", label: "A&E Access to WAMIS",   type: "dropdown", options: ["Full Access","View Only","Partial (Reports Only)","No Access","Data Dump Available"], required: false },
//     { id: "wamis_nature", label: "Nature of Data Available", type: "textarea", placeholder: "Describe data available…",                  required: false },
//   ],
//   evoucher: [
//     { id: "ev_status",    label: "Overall Voucher Status",type: "radio",    options: ["Fully e-Voucher","Mixed (Both)","Fully Physical"],  required: true  },
//     { id: "ev_type",      label: "Type Prevalent",        type: "checkbox", options: ["e-Voucher","Physical Voucher","Both"],              required: false },
//     { id: "ev_system",    label: "System / Portal Used",  type: "text",     placeholder: "eg; PFMS, State Treasury Portal…",             required: false },
//     { id: "ev_dsc",       label: "Digital Signature Status", type: "dropdown", options: ["Yes — All Vouchers","Yes — Partial","Not Implemented","Planned"], required: false },
//     { id: "ev_dsc_rem",   label: "Digital Signature Remarks", type: "textarea", placeholder: "Any remarks on digital signature…",        required: false },
//   ],
// };

// const SUBMISSION_FIELDS = [
//   { id: "sub_name",   label: "Officer Name",        type: "text",     placeholder: "eg; Rajesh Kumar",         required: true  },
//   { id: "sub_desig",  label: "Designation",         type: "text",     placeholder: "eg; Senior Audit Officer", required: false },
//   { id: "sub_office", label: "Office / A&E Branch", type: "text",     placeholder: "eg; O/o AG (A&E), Punjab", required: false },
//   { id: "sub_date",   label: "Date of Submission",  type: "date",     placeholder: "",                         required: true  },
//   { id: "sub_email",  label: "Email Address",       type: "email",    placeholder: "eg; officer@cag.gov.in",   required: false },
//   { id: "sub_phone",  label: "Phone / Extension",   type: "tel",      placeholder: "eg; +91 98765 43210",      required: false },
//   { id: "sub_rem",    label: "Additional Remarks",  type: "textarea", placeholder: "Any additional observations…", required: false },
// ];

// // ── Helpers ──────────────────────────────────────────────
// function ProgressBar({ pct, color }) {
//   return (
//     <div style={{ height: 6, background: "#E8E6DF", borderRadius: 10, overflow: "hidden" }}>
//       <div style={{ height: "100%", width: `${Math.min(pct, 100)}%`, background: color || "#185FA5", borderRadius: 10, transition: "width 0.4s ease" }} />
//     </div>
//   );
// }

// function FormField({ field, value, onChange, error, disabled }) {
//   const base = {
//     width: "100%", padding: "9px 13px",
//     border: `1.5px solid ${error ? "#A32D2D" : "#D3D1C7"}`,
//     borderRadius: 8, fontSize: 13, color: "#2C2C2A",
//     background: disabled ? "#F7F5EF" : "#fff",
//     boxSizing: "border-box", fontFamily: "inherit", outline: "none",
//     transition: "border-color 0.15s",
//   };

//   const today = new Date().toISOString().split("T")[0];

//   let input = null;
//   if (field.type === "text" || field.type === "email" || field.type === "tel") {
//     input = <input type={field.type} value={value || ""} onChange={e => onChange(e.target.value)} placeholder={field.placeholder} disabled={disabled} style={base} />;
//   } else if (field.type === "date") {
//     input = <input type="date" value={value || ""} max={today} onChange={e => onChange(e.target.value)} disabled={disabled} style={base} />;
//   } else if (field.type === "textarea") {
//     input = (
//       <div>
//         <textarea value={value || ""} onChange={e => onChange(e.target.value)} placeholder={field.placeholder} disabled={disabled} rows={3} maxLength={1000} style={{ ...base, resize: "vertical" }} />
//         <div style={{ fontSize: 10, color: "#B4B2A9", textAlign: "right", marginTop: 2 }}>{(value || "").length}/1000</div>
//       </div>
//     );
//   } else if (field.type === "dropdown") {
//     input = (
//       <select value={value || ""} onChange={e => onChange(e.target.value)} disabled={disabled}
//         style={{ ...base, appearance: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888780' stroke-width='1.5' fill='none'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", paddingRight: 32 }}>
//         <option value="">— Select —</option>
//         {field.options.map(o => <option key={o} value={o}>{o}</option>)}
//       </select>
//     );
//   } else if (field.type === "radio") {
//     input = (
//       <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
//         {field.options.map(o => {
//           const sel = value === o;
//           return (
//             <div key={o} onClick={() => !disabled && onChange(o)} style={{
//               padding: "7px 16px", borderRadius: 20, cursor: disabled ? "default" : "pointer",
//               border: `1.5px solid ${sel ? "#185FA5" : "#D3D1C7"}`,
//               background: sel ? "#E6F1FB" : "#FAFAF8",
//               fontSize: 12, fontWeight: sel ? 700 : 500,
//               color: sel ? "#185FA5" : "#5F5E5A",
//               transition: "all 0.13s",
//             }}>{sel ? "● " : "○ "}{o}</div>
//           );
//         })}
//       </div>
//     );
//   } else if (field.type === "checkbox") {
//     const vals = value || [];
//     input = (
//       <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
//         {field.options.map(o => {
//           const chk = vals.includes(o);
//           return (
//             <div key={o} onClick={() => { if (!disabled) onChange(chk ? vals.filter(x => x !== o) : [...vals, o]); }} style={{
//               padding: "7px 16px", borderRadius: 20, cursor: disabled ? "default" : "pointer",
//               border: `1.5px solid ${chk ? "#0F6E56" : "#D3D1C7"}`,
//               background: chk ? "#E1F5EE" : "#FAFAF8",
//               fontSize: 12, fontWeight: chk ? 700 : 500,
//               color: chk ? "#0F6E56" : "#5F5E5A",
//               transition: "all 0.13s", display: "flex", alignItems: "center", gap: 6,
//             }}><span>{chk ? "☑" : "☐"}</span>{o}</div>
//           );
//         })}
//       </div>
//     );
//   }

//   return (
//     <div style={{ marginBottom: 16 }}>
//       <div style={{ fontSize: 12, fontWeight: 700, color: "#5F5E5A", marginBottom: 6 }}>
//         {field.label}{field.required && <span style={{ color: "#A32D2D", marginLeft: 3 }}>*</span>}
//       </div>
//       {input}
//       {error && <div style={{ fontSize: 11, color: "#A32D2D", marginTop: 4 }}>⚠ {error}</div>}
//     </div>
//   );
// }

// // ── No Forms Window ──────────────────────────────────────
// function NoFormsWindow({ state, onLogout }) {
//   return (
//     <div style={{
//       flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
//       padding: 40,
//     }}>
//       <div style={{
//         maxWidth: 480, width: "100%", textAlign: "center",
//         background: "#fff", borderRadius: 20,
//         border: "1px solid #E8E6DF",
//         padding: "48px 40px",
//         boxShadow: "0 8px 32px rgba(0,0,0,0.06)",
//       }}>
//         {/* Official seal style icon */}
//         <div style={{
//           width: 80, height: 80, borderRadius: "50%", margin: "0 auto 24px",
//           background: "linear-gradient(135deg, #F1EFE8, #E8E6DF)",
//           border: "2px solid #D3D1C7",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           fontSize: 36,
//         }}>📭</div>

//         <div style={{
//           fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
//           textTransform: "uppercase", color: "#B4B2A9", marginBottom: 12,
//         }}>
//           Office of the Controller General of Accounts
//         </div>

//         <h2 style={{
//           fontSize: 20, fontWeight: 800, color: "#2C2C2A",
//           fontFamily: "Georgia, 'Times New Roman', serif",
//           margin: "0 0 12px", lineHeight: 1.3,
//         }}>
//           No Pending Survey Forms
//         </h2>

//         <div style={{
//           width: 40, height: 2, background: "#D3D1C7",
//           margin: "0 auto 20px", borderRadius: 2,
//         }} />

//         <p style={{
//           fontSize: 13, color: "#5F5E5A", lineHeight: 1.7,
//           marginBottom: 24,
//         }}>
//           At this time, no survey forms have been assigned to the <strong style={{ color: "#2C2C2A" }}>{state}</strong> office for completion.
//         </p>

//         <div style={{
//           background: "#F7F5EF", border: "1px solid #E8E6DF",
//           borderRadius: 10, padding: "14px 20px",
//           fontSize: 12, color: "#888780", lineHeight: 1.6,
//           marginBottom: 28, textAlign: "left",
//         }}>
//           <div style={{ fontWeight: 700, color: "#5F5E5A", marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
//             <span>ℹ</span> What this means
//           </div>
//           <ul style={{ margin: 0, paddingLeft: 16 }}>
//             <li>Your office has no active survey requirements at this time.</li>
//             <li>If you believe this is incorrect, please contact the GA Wing directly.</li>
//             <li>New forms will appear here once assigned by the administrator.</li>
//           </ul>
//         </div>

//         <div style={{
//           fontSize: 11, color: "#B4B2A9",
//           borderTop: "1px solid #F1EFE8", paddingTop: 20, marginBottom: 20,
//         }}>
//           GA Wing Information Management System · {new Date().getFullYear()}
//         </div>

//         <button onClick={onLogout} style={{
//           padding: "9px 24px", borderRadius: 8,
//           border: "1px solid #D3D1C7", background: "#F1EFE8",
//           fontSize: 12, fontWeight: 600, color: "#5F5E5A",
//           cursor: "pointer",
//         }}>← Change State</button>
//       </div>
//     </div>
//   );
// }

// // ── Submit Success Overlay ───────────────────────────────
// function SubmitSuccessOverlay({ form, state, onClose }) {
//   return (
//     <div style={{
//       position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
//       zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center",
//     }}>
//       <div style={{
//         background: "#fff", borderRadius: 20, padding: "40px 48px",
//         textAlign: "center", maxWidth: 440, width: "90%",
//         boxShadow: "0 24px 60px rgba(0,0,0,0.18)",
//       }}>
//         <div style={{
//           width: 72, height: 72, borderRadius: "50%",
//           background: "linear-gradient(135deg, #0F6E56, #185FA5)",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           fontSize: 32, color: "#fff", margin: "0 auto 20px",
//         }}>✓</div>
//         <div style={{ fontSize: 22, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, serif", marginBottom: 8 }}>
//           Response Submitted!
//         </div>
//         <div style={{ fontSize: 13, color: "#888780", lineHeight: 1.6, marginBottom: 24 }}>
//           Your response has been successfully recorded on behalf of <strong style={{ color: "#2C2C2A" }}>{state}</strong>.
//         </div>
//         <div style={{
//           background: "#F7F5EF", borderRadius: 10, padding: "14px 20px",
//           fontSize: 12, color: "#5F5E5A", marginBottom: 24, textAlign: "left",
//           border: "1px solid #E8E6DF",
//         }}>
//           <div style={{ fontWeight: 700, marginBottom: 8, color: "#2C2C2A" }}>Submission Receipt</div>
//           <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
//             <div><span style={{ color: "#888780" }}>Form:</span> {form?.name}</div>
//             <div><span style={{ color: "#888780" }}>Form ID:</span> {form?.formId}</div>
//             <div><span style={{ color: "#888780" }}>State:</span> {state}</div>
//             <div><span style={{ color: "#888780" }}>Survey Year:</span> {form?.surveyYear}</div>
//             <div><span style={{ color: "#888780" }}>Submitted:</span> {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</div>
//           </div>
//         </div>
//         <button onClick={onClose} style={{
//           width: "100%", padding: "12px", borderRadius: 10,
//           background: "linear-gradient(135deg, #185FA5, #0F6E56)",
//           color: "#fff", border: "none", fontSize: 14, fontWeight: 700, cursor: "pointer",
//         }}>Done ✓</button>
//       </div>
//     </div>
//   );
// }

// // ── Form View ────────────────────────────────────────────
// function FormView({ form, state, customSections, onBack }) {
//   const existing = getResponseByStateAndForm(state, form.formId);
//   const savedDraft = getDraftResponse(state, form.formId);

//   const [formData, setFormData] = useState(existing?.data || savedDraft?.data || {});
//   const [errors, setErrors]     = useState({});
//   const [submitted, setSubmitted] = useState(!!existing);
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [draftSavedAt, setDraftSavedAt] = useState(savedDraft?.savedAt || null);
//   const draftTimer = useRef();

//   const allSections = [...(Object.keys(SECTION_FIELDS).map(id => {
//     const meta = SECTIONS_META[id] || { color: "#5F5E5A", bg: "#F1EFE8" };
//     const labels = { ifmis: "IFMIS (Annexure I)", ehrms: "e-HRMS (Annexure III)", wamis: "WAMIS (Annexure IV)", evoucher: "e-Voucher (Annexure V)" };
//     return { id, label: labels[id], ...meta };
//   }).filter(s => form.sections.includes(s.id))), ...customSections.filter(s => form.sections.includes(s.id))];

//   const allFields = [
//     ...allSections.flatMap(s => s.isCustom
//       ? (s.columns || []).map((col, i) => ({ id: `${s.id}_col_${i}`, label: col.name, type: "text", placeholder: col.placeholder, required: false }))
//       : (SECTION_FIELDS[s.id] || [])
//     ),
//     ...SUBMISSION_FIELDS,
//   ];

//   const requiredFields = allFields.filter(f => f.required);
//   const filledCount = allFields.filter(f => { const v = formData[f.id]; return v !== undefined && v !== "" && (Array.isArray(v) ? v.length > 0 : true); }).length;
//   const filledRequired = requiredFields.filter(f => { const v = formData[f.id]; return v !== undefined && v !== "" && (Array.isArray(v) ? v.length > 0 : true); });
//   const progressPct = allFields.length > 0 ? Math.round((filledCount / allFields.length) * 100) : 0;
//   const requiredPct = requiredFields.length > 0 ? Math.round((filledRequired.length / requiredFields.length) * 100) : 100;

//   const setField = (id, val) => {
//     if (submitted) return;
//     const newData = { ...formData, [id]: val };
//     setFormData(newData);
//     setErrors(e => ({ ...e, [id]: undefined }));
//     clearTimeout(draftTimer.current);
//     draftTimer.current = setTimeout(() => {
//       saveDraftResponse(state, form.formId, newData);
//       setDraftSavedAt(new Date().toISOString());
//     }, 1500);
//   };

//   const validate = () => {
//     const errs = {};
//     requiredFields.forEach(f => {
//       const v = formData[f.id];
//       if (!v || v === "" || (Array.isArray(v) && v.length === 0)) errs[f.id] = "Ye field required hai";
//     });
//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   const handleSubmit = () => {
//     if (!validate()) return;
//     saveResponse({ formId: form.formId, formName: form.name, state, surveyYear: form.surveyYear, data: formData });
//     setSubmitted(true);
//     setShowSuccess(true);
//   };

//   const formatDraft = (iso) => {
//     if (!iso) return null;
//     const d = new Date(iso);
//     return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
//   };

//   return (
//     <div style={{ display: "flex", flex: 1, height: "100%", overflow: "hidden" }}>

//       {/* Left Panel */}
//       <div style={{
//         width: 220, minWidth: 220, background: "#fff",
//         borderRight: "1px solid #E8E6DF", padding: "18px 14px",
//         display: "flex", flexDirection: "column", overflowY: "auto",
//       }}>
//         <button onClick={onBack} style={{
//           display: "flex", alignItems: "center", gap: 6,
//           background: "none", border: "none", cursor: "pointer",
//           fontSize: 12, color: "#888780", fontWeight: 600, padding: "4px 0", marginBottom: 16,
//         }}>← All Forms</button>

//         <div style={{ fontSize: 12, fontWeight: 700, color: "#2C2C2A", marginBottom: 2, lineHeight: 1.3 }}>{form.name}</div>
//         <div style={{ fontSize: 11, color: "#888780", marginBottom: 16 }}>{form.formId} · {form.surveyYear}</div>

//         {/* Progress */}
//         <div style={{ background: "#F7F5EF", borderRadius: 10, padding: 12, border: "1px solid #E8E6DF", marginBottom: 16 }}>
//           <div style={{ fontSize: 10, fontWeight: 700, color: "#5F5E5A", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>Progress</div>
//           <div style={{ marginBottom: 8 }}>
//             <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888780", marginBottom: 3 }}>
//               <span>Overall</span><span style={{ fontWeight: 700, color: "#185FA5" }}>{progressPct}%</span>
//             </div>
//             <ProgressBar pct={progressPct} color="#185FA5" />
//           </div>
//           <div>
//             <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888780", marginBottom: 3 }}>
//               <span>Required</span>
//               <span style={{ fontWeight: 700, color: requiredPct === 100 ? "#0F6E56" : "#A32D2D" }}>
//                 {filledRequired.length}/{requiredFields.length}
//               </span>
//             </div>
//             <ProgressBar pct={requiredPct} color={requiredPct === 100 ? "#0F6E56" : "#A32D2D"} />
//           </div>
//           {draftSavedAt && !submitted && (
//             <div style={{ marginTop: 8, fontSize: 11, color: "#533AB7", fontWeight: 600 }}>
//               💾 Draft saved at {formatDraft(draftSavedAt)}
//             </div>
//           )}
//           {submitted && (
//             <div style={{ marginTop: 8, fontSize: 11, color: "#0F6E56", fontWeight: 600 }}>
//               ✓ Submitted
//             </div>
//           )}
//         </div>

//         {/* Jump links */}
//         <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 8 }}>Jump To</div>
//         {allSections.map(s => (
//           <div key={s.id} onClick={() => document.getElementById(`sec-${s.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })} style={{
//             fontSize: 12, color: s.color, fontWeight: 600, padding: "5px 8px",
//             borderRadius: 6, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
//           }}>
//             <div style={{ width: 7, height: 7, borderRadius: "50%", background: s.color, flexShrink: 0 }} />{s.label}
//           </div>
//         ))}
//         <div onClick={() => document.getElementById("sec-submission")?.scrollIntoView({ behavior: "smooth" })} style={{
//           fontSize: 12, color: "#185FA5", fontWeight: 600, padding: "5px 8px",
//           borderRadius: 6, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
//         }}>
//           <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#185FA5", flexShrink: 0 }} />Submission Details
//         </div>
//       </div>

//       {/* Form Canvas */}
//       <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px", maxWidth: 800 }}>

//         {/* Header */}
//         <div style={{ marginBottom: 22 }}>
//           <div style={{ fontSize: 11, color: "#888780", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
//             Filling on behalf of: <span style={{ color: "#185FA5" }}>{state}</span>
//           </div>
//           <h2 style={{ fontSize: 20, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, serif", margin: "0 0 6px" }}>{form.name}</h2>
//           {form.description && (
//             <div style={{ fontSize: 13, color: "#5F5E5A", lineHeight: 1.6, background: "#fff", border: "1px solid #E8E6DF", borderRadius: 10, padding: "10px 16px" }}>
//               {form.description}
//             </div>
//           )}
//           {submitted && (
//             <div style={{ marginTop: 10, background: "#E1F5EE", border: "1px solid #9FE1CB", borderRadius: 10, padding: "10px 16px", fontSize: 13, color: "#0F6E56", fontWeight: 600 }}>
//               ✓ Already submitted — Read-only mode
//             </div>
//           )}
//         </div>

//         {/* Sections */}
//         {allSections.map(s => {
//           const fields = s.isCustom
//             ? (s.columns || []).map((col, i) => ({ id: `${s.id}_col_${i}`, label: col.name, type: "text", placeholder: col.placeholder, required: false }))
//             : (SECTION_FIELDS[s.id] || []);
//           return (
//             <div key={s.id} id={`sec-${s.id}`} style={{ background: "#fff", border: `1px solid ${s.color}33`, borderRadius: 14, overflow: "hidden", marginBottom: 20 }}>
//               <div style={{ padding: "13px 22px", background: s.bg, borderBottom: `1px solid ${s.color}22`, display: "flex", alignItems: "center", gap: 10 }}>
//                 <div style={{ width: 11, height: 11, borderRadius: "50%", background: s.color }} />
//                 <span style={{ fontSize: 14, fontWeight: 700, color: s.color }}>{s.label}</span>
//                 {s.isCustom && <span style={{ fontSize: 9, fontWeight: 700, background: s.color, color: "#fff", padding: "1px 7px", borderRadius: 10 }}>CUSTOM</span>}
//               </div>
//               <div style={{ padding: "20px 22px" }}>
//                 {fields.map(f => (
//                   <FormField key={f.id} field={f} value={formData[f.id]} onChange={val => setField(f.id, val)} error={errors[f.id]} disabled={submitted} />
//                 ))}
//               </div>
//             </div>
//           );
//         })}

//         {/* Submission Details */}
//         <div id="sec-submission" style={{ background: "#fff", border: "1px solid #185FA533", borderRadius: 14, overflow: "hidden", marginBottom: 20 }}>
//           <div style={{ padding: "13px 22px", background: "#E6F1FB", borderBottom: "1px solid #185FA522", display: "flex", alignItems: "center", gap: 10 }}>
//             <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#185FA5" }} />
//             <span style={{ fontSize: 14, fontWeight: 700, color: "#185FA5" }}>Submission Details</span>
//           </div>
//           <div style={{ padding: "20px 22px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
//             {SUBMISSION_FIELDS.map(f => (
//               <div key={f.id} style={{ gridColumn: f.type === "textarea" ? "1 / -1" : "auto" }}>
//                 <FormField field={f} value={formData[f.id]} onChange={val => setField(f.id, val)} error={errors[f.id]} disabled={submitted} />
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Buttons */}
//         {!submitted ? (
//           <div style={{ display: "flex", gap: 12, marginBottom: 40 }}>
//             <button onClick={() => { saveDraftResponse(state, form.formId, formData); setDraftSavedAt(new Date().toISOString()); }} style={{
//               padding: "11px 22px", borderRadius: 10, background: "#EEEDFE", color: "#533AB7",
//               border: "1.5px solid #AFA9EC", fontSize: 13, fontWeight: 700, cursor: "pointer",
//             }}>💾 Save Draft</button>
//             <button onClick={handleSubmit} style={{
//               flex: 1, padding: "12px", borderRadius: 10,
//               background: "linear-gradient(135deg, #185FA5, #0F6E56)",
//               color: "#fff", border: "none", fontSize: 14, fontWeight: 700, cursor: "pointer",
//               boxShadow: "0 4px 16px rgba(24,95,165,0.25)",
//             }}>Submit Form →</button>
//           </div>
//         ) : (
//           <div style={{ marginBottom: 40 }}>
//             <button onClick={onBack} style={{
//               padding: "11px 22px", borderRadius: 10, background: "#F1EFE8", color: "#444441",
//               border: "1.5px solid #D3D1C7", fontSize: 13, fontWeight: 700, cursor: "pointer",
//             }}>← Back to Forms</button>
//           </div>
//         )}
//       </div>

//       {showSuccess && <SubmitSuccessOverlay form={form} state={state} onClose={() => setShowSuccess(false)} />}
//     </div>
//   );
// }

// // ── Forms List ───────────────────────────────────────────
// function FormsList({ state, forms, customSections, onLogout }) {
//   const [activeForm, setActiveForm] = useState(null);

//   const stateForms = forms.filter(f => f.status === "published" && f.states.includes(state));

//   if (activeForm) {
//     return <FormView form={activeForm} state={state} customSections={customSections} onBack={() => setActiveForm(null)} />;
//   }

//   if (stateForms.length === 0) {
//     return <NoFormsWindow state={state} onLogout={onLogout} />;
//   }

//   return (
//     <div style={{ flex: 1, overflowY: "auto", padding: "32px 40px" }}>
//       <div style={{ maxWidth: 720, margin: "0 auto" }}>
//         <div style={{ marginBottom: 28 }}>
//           <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 4 }}>
//             Pending Survey Forms
//           </div>
//           <h2 style={{ fontSize: 20, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, serif", margin: "0 0 6px" }}>
//             {state} — {stateForms.length} form{stateForms.length > 1 ? "s" : ""} assigned
//           </h2>
//           <div style={{ fontSize: 13, color: "#888780" }}>
//             Please complete all assigned survey forms at the earliest.
//           </div>
//         </div>

//         {stateForms.map(f => {
//           const existing = getResponseByStateAndForm(state, f.formId);
//           const draft = getDraftResponse(state, f.formId);
//           return (
//             <div key={f.id} style={{
//               background: "#fff", border: "1px solid #E8E6DF",
//               borderRadius: 14, padding: "20px 24px", marginBottom: 16,
//               boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
//               cursor: "pointer", transition: "all 0.15s",
//             }}
//               onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)"; e.currentTarget.style.borderColor = "#B5D4F4"; }}
//               onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = "#E8E6DF"; }}
//               onClick={() => setActiveForm(f)}
//             >
//               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
//                 <div style={{ flex: 1 }}>
//                   <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
//                     <span style={{ fontSize: 15, fontWeight: 700, color: "#2C2C2A" }}>{f.name}</span>
//                     {existing ? (
//                       <span style={{ fontSize: 10, fontWeight: 700, background: "#E1F5EE", color: "#0F6E56", padding: "2px 9px", borderRadius: 20 }}>✓ SUBMITTED</span>
//                     ) : draft ? (
//                       <span style={{ fontSize: 10, fontWeight: 700, background: "#EEEDFE", color: "#533AB7", padding: "2px 9px", borderRadius: 20 }}>💾 DRAFT SAVED</span>
//                     ) : (
//                       <span style={{ fontSize: 10, fontWeight: 700, background: "#FAEEDA", color: "#854F0B", padding: "2px 9px", borderRadius: 20 }}>⏳ PENDING</span>
//                     )}
//                   </div>
//                   <div style={{ fontSize: 12, color: "#888780", marginBottom: 8 }}>{f.formId} · Survey Year: {f.surveyYear}</div>
//                   {f.description && <div style={{ fontSize: 12, color: "#5F5E5A", lineHeight: 1.5 }}>{f.description}</div>}
//                   <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
//                     {f.sections.map(sid => {
//                       const meta = SECTIONS_META[sid];
//                       const labels = { ifmis: "IFMIS", ehrms: "e-HRMS", wamis: "WAMIS", evoucher: "e-Voucher" };
//                       if (!meta) return null;
//                       return (
//                         <span key={sid} style={{ fontSize: 10, fontWeight: 600, background: meta.bg, color: meta.color, padding: "2px 9px", borderRadius: 20 }}>
//                           {labels[sid]}
//                         </span>
//                       );
//                     })}
//                   </div>
//                 </div>
//                 <div style={{ fontSize: 22, color: "#D3D1C7", flexShrink: 0, paddingTop: 4 }}>›</div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// // ── State Login Screen ───────────────────────────────────
// function StateLoginScreen({ onLogin }) {
//   const [selected, setSelected] = useState("");
//   const [error, setError] = useState("");

//   const handleProceed = () => {
//     if (!selected) { setError("Please select your state to proceed."); return; }
//     onLogin(selected);
//   };

//   return (
//     <div style={{
//       minHeight: "100vh", background: "#F7F5EF",
//       display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
//       padding: 24,
//     }}>
//       {/* Header Logo */}
//       <div style={{ textAlign: "center", marginBottom: 36 }}>
//         <div style={{
//           width: 64, height: 64, borderRadius: 16, margin: "0 auto 16px",
//           background: "linear-gradient(135deg, #185FA5 0%, #0F6E56 100%)",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           color: "#fff", fontSize: 22, fontWeight: 800, fontFamily: "Georgia, serif",
//           boxShadow: "0 8px 24px rgba(24,95,165,0.3)",
//         }}>GA</div>
//         <div style={{ fontSize: 20, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, serif" }}>
//           GA Wing Survey Portal
//         </div>
//         <div style={{ fontSize: 12, color: "#888780", marginTop: 4 }}>
//           Office of the Controller General of Accounts · Ministry of Finance
//         </div>
//       </div>

//       {/* Login Card */}
//       <div style={{
//         background: "#fff", borderRadius: 20, padding: "36px 40px",
//         maxWidth: 420, width: "100%",
//         border: "1px solid #E8E6DF",
//         boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
//       }}>
//         <div style={{ marginBottom: 24 }}>
//           <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 6 }}>
//             State Officer Access
//           </div>
//           <h2 style={{ fontSize: 18, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, serif", margin: 0 }}>
//             Select Your State
//           </h2>
//           <p style={{ fontSize: 13, color: "#888780", marginTop: 6, lineHeight: 1.5 }}>
//             Please identify your office state to view assigned survey forms.
//           </p>
//         </div>

//         <div style={{ marginBottom: 8 }}>
//           <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>
//             State / UT *
//           </div>
//           <select
//             value={selected}
//             onChange={e => { setSelected(e.target.value); setError(""); }}
//             style={{
//               width: "100%", padding: "11px 36px 11px 14px",
//               border: `1.5px solid ${error ? "#A32D2D" : selected ? "#0F6E56" : "#D3D1C7"}`,
//               borderRadius: 10, fontSize: 13, color: selected ? "#2C2C2A" : "#888780",
//               background: "#fff", appearance: "none", cursor: "pointer",
//               backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888780' stroke-width='1.5' fill='none'/%3E%3C/svg%3E\")",
//               backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center",
//               boxSizing: "border-box", outline: "none",
//               transition: "border-color 0.15s",
//             }}
//           >
//             <option value="">— Select your state —</option>
//             {ALL_STATES.map(s => <option key={s} value={s}>{s}</option>)}
//           </select>
//           {error && <div style={{ fontSize: 11, color: "#A32D2D", marginTop: 4 }}>⚠ {error}</div>}
//         </div>

//         <div style={{ fontSize: 11, color: "#B4B2A9", marginBottom: 24, lineHeight: 1.5 }}>
//           Your state selection will filter survey forms assigned to your office.
//         </div>

//         <button onClick={handleProceed} style={{
//           width: "100%", padding: "13px", borderRadius: 10,
//           background: selected ? "linear-gradient(135deg, #185FA5, #0F6E56)" : "#D3D1C7",
//           color: selected ? "#fff" : "#888780",
//           border: "none", fontSize: 14, fontWeight: 700,
//           cursor: selected ? "pointer" : "not-allowed",
//           transition: "all 0.15s",
//           boxShadow: selected ? "0 4px 16px rgba(24,95,165,0.25)" : "none",
//         }}>
//           View My Forms →
//         </button>

//         <div style={{
//           marginTop: 24, paddingTop: 20, borderTop: "1px solid #F1EFE8",
//           fontSize: 11, color: "#B4B2A9", textAlign: "center", lineHeight: 1.5,
//         }}>
//           This is a secure government survey portal.<br />
//           For access issues, contact the GA Wing office.
//         </div>
//       </div>

//       <div style={{ fontSize: 11, color: "#B4B2A9", marginTop: 24, textAlign: "center" }}>
//         GA Wing IMS · Ministry of Finance · © {new Date().getFullYear()}
//       </div>
//     </div>
//   );
// }

// // ── Officer Portal (Top-level) ───────────────────────────
// export default function OfficerPortal({ onSwitchToAdmin }) {
//   const [state, setState] = useState(null);

//   // Re-read from localStorage on each render
//   const forms = getForms();
//   const customSections = getCustomSections();

//   const handleLogout = () => setState(null);

//   if (!state) {
//     return <StateLoginScreen onLogin={setState} />;
//   }

//   return (
//     <div style={{ display: "flex", flexDirection: "column", height: "100vh", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>
//       {/* Top Bar */}
//       <header style={{
//         height: 56, background: "#fff", borderBottom: "1px solid #E8E6DF",
//         display: "flex", alignItems: "center", justifyContent: "space-between",
//         padding: "0 24px", flexShrink: 0,
//       }}>
//         <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//           <div style={{
//             width: 32, height: 32, borderRadius: 8,
//             background: "linear-gradient(135deg, #185FA5, #0F6E56)",
//             display: "flex", alignItems: "center", justifyContent: "center",
//             color: "#fff", fontSize: 12, fontWeight: 800, fontFamily: "Georgia, serif",
//           }}>GA</div>
//           <div>
//             <div style={{ fontSize: 14, fontWeight: 700, color: "#2C2C2A", fontFamily: "Georgia, serif" }}>GA Wing Survey Portal</div>
//             <div style={{ fontSize: 10, color: "#888780" }}>State Officer View · {state}</div>
//           </div>
//         </div>
//         <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
//           <span style={{ fontSize: 12, background: "#E6F1FB", color: "#185FA5", fontWeight: 700, padding: "4px 12px", borderRadius: 20 }}>📍 {state}</span>
//           <button onClick={handleLogout} style={{
//             padding: "6px 14px", borderRadius: 7, border: "1px solid #D3D1C7",
//             background: "#F1EFE8", fontSize: 11, fontWeight: 600, color: "#5F5E5A", cursor: "pointer",
//           }}>Change State</button>
//           <button onClick={onSwitchToAdmin} style={{
//             padding: "6px 14px", borderRadius: 7, border: "1px solid #185FA5",
//             background: "#E6F1FB", fontSize: 11, fontWeight: 600, color: "#185FA5", cursor: "pointer",
//           }}>Admin →</button>
//         </div>
//       </header>

//       {/* Content */}
//       <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
//         <FormsList state={state} forms={forms} customSections={customSections} onLogout={handleLogout} />
//       </div>
//     </div>
//   );
// }





























































import { useState, useEffect, useRef } from "react";
import {
  getForms, getCustomSections,
  getResponseByStateAndForm, saveResponse,
  getDraftResponse, saveDraftResponse,
} from "./store.js";

// ── Constants ────────────────────────────────────────────
const ALL_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
  "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
  "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
  "Delhi (UT)","Jammu & Kashmir (UT)","Ladakh (UT)","Puducherry (UT)",
];

const SECTIONS_META = {
  ifmis:    { color: "#185FA5", bg: "#E6F1FB" },
  ehrms:    { color: "#0F6E56", bg: "#E1F5EE" },
  wamis:    { color: "#854F0B", bg: "#FAEEDA" },
  evoucher: { color: "#533AB7", bg: "#EEEDFE" },
};

const SECTION_FIELDS = {
  ifmis: [
    { id: "ifmis_state",  label: "State",                 type: "dropdown", options: ALL_STATES,                                           required: true  },
    { id: "ifmis_access", label: "IFMIS Access Available",type: "radio",    options: ["Yes","No","Partial"],                               required: true  },
    { id: "ifmis_nature", label: "Nature / Remarks",      type: "textarea", placeholder: "Describe nature of access or any remarks…",     required: false },
    { id: "ifmis_audit",  label: "Audit Action Required", type: "textarea", placeholder: "Mention any audit action required…",            required: false },
  ],
  ehrms: [
    { id: "ehrms_impl",   label: "e-HRMS Implemented",    type: "radio",    options: ["Yes","No","Partial"],                               required: true  },
    { id: "ehrms_access", label: "A&E Access Level",      type: "dropdown", options: ["Full Access","View Only","Partial Access","No Access","Request Placed","Data Dump Only"], required: false },
    { id: "ehrms_nature", label: "Nature of Access / Remarks", type: "textarea", placeholder: "Describe nature of access…",              required: false },
    { id: "ehrms_audit",  label: "Audit Action Required", type: "textarea", placeholder: "Mention any audit action required…",            required: false },
  ],
  wamis: [
    { id: "wamis_status", label: "WAMIS Status",          type: "radio",    options: ["Implemented","Partial","Not Implemented","Trial"],  required: true  },
    { id: "wamis_access", label: "A&E Access to WAMIS",   type: "dropdown", options: ["Full Access","View Only","Partial (Reports Only)","No Access","Data Dump Available"], required: false },
    { id: "wamis_nature", label: "Nature of Data Available", type: "textarea", placeholder: "Describe data available…",                  required: false },
  ],
  evoucher: [
    { id: "ev_status",    label: "Overall Voucher Status",type: "radio",    options: ["Fully e-Voucher","Mixed (Both)","Fully Physical"],  required: true  },
    { id: "ev_type",      label: "Type Prevalent",        type: "checkbox", options: ["e-Voucher","Physical Voucher","Both"],              required: false },
    { id: "ev_system",    label: "System / Portal Used",  type: "text",     placeholder: "eg; PFMS, State Treasury Portal…",             required: false },
    { id: "ev_dsc",       label: "Digital Signature Status", type: "dropdown", options: ["Yes — All Vouchers","Yes — Partial","Not Implemented","Planned"], required: false },
    { id: "ev_dsc_rem",   label: "Digital Signature Remarks", type: "textarea", placeholder: "Any remarks on digital signature…",        required: false },
  ],
};

const SUBMISSION_FIELDS = [
  { id: "sub_name",   label: "Officer Name",        type: "text",     placeholder: "eg; Rajesh Kumar",         required: true  },
  { id: "sub_desig",  label: "Designation",         type: "text",     placeholder: "eg; Senior Audit Officer", required: false },
  { id: "sub_office", label: "Office / A&E Branch", type: "text",     placeholder: "eg; O/o AG (A&E), Punjab", required: false },
  { id: "sub_date",   label: "Date of Submission",  type: "date",     placeholder: "",                         required: true  },
  { id: "sub_email",  label: "Email Address",       type: "email",    placeholder: "eg; officer@cag.gov.in",   required: false },
  { id: "sub_phone",  label: "Phone / Extension",   type: "tel",      placeholder: "eg; +91 98765 43210",      required: false },
  { id: "sub_rem",    label: "Additional Remarks",  type: "textarea", placeholder: "Any additional observations…", required: false },
];

// ── Helpers ──────────────────────────────────────────────
function ProgressBar({ pct, color }) {
  return (
    <div style={{ height: 6, background: "#E8E6DF", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${Math.min(pct, 100)}%`, background: color || "#185FA5", borderRadius: 10, transition: "width 0.4s ease" }} />
    </div>
  );
}

function FormField({ field, value, onChange, error, disabled }) {
  const base = {
    width: "100%", padding: "9px 13px",
    border: `1.5px solid ${error ? "#A32D2D" : "#D3D1C7"}`,
    borderRadius: 8, fontSize: 13, color: "#2C2C2A",
    background: disabled ? "#F7F5EF" : "#fff",
    boxSizing: "border-box", fontFamily: "inherit", outline: "none",
    transition: "border-color 0.15s",
  };

  const today = new Date().toISOString().split("T")[0];

  let input = null;
  if (field.type === "text" || field.type === "email" || field.type === "tel") {
    input = <input type={field.type} value={value || ""} onChange={e => onChange(e.target.value)} placeholder={field.placeholder} disabled={disabled} style={base} />;
  } else if (field.type === "date") {
    input = <input type="date" value={value || ""} max={today} onChange={e => onChange(e.target.value)} disabled={disabled} style={base} />;
  } else if (field.type === "textarea") {
    input = (
      <div>
        <textarea value={value || ""} onChange={e => onChange(e.target.value)} placeholder={field.placeholder} disabled={disabled} rows={3} maxLength={1000} style={{ ...base, resize: "vertical" }} />
        <div style={{ fontSize: 10, color: "#B4B2A9", textAlign: "right", marginTop: 2 }}>{(value || "").length}/1000</div>
      </div>
    );
  } else if (field.type === "dropdown") {
    input = (
      <select value={value || ""} onChange={e => onChange(e.target.value)} disabled={disabled}
        style={{ ...base, appearance: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888780' stroke-width='1.5' fill='none'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", paddingRight: 32 }}>
        <option value="">— Select —</option>
        {field.options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  } else if (field.type === "radio") {
    input = (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {field.options.map(o => {
          const sel = value === o;
          return (
            <div key={o} onClick={() => !disabled && onChange(o)} style={{
              padding: "7px 16px", borderRadius: 20, cursor: disabled ? "default" : "pointer",
              border: `1.5px solid ${sel ? "#185FA5" : "#D3D1C7"}`,
              background: sel ? "#E6F1FB" : "#FAFAF8",
              fontSize: 12, fontWeight: sel ? 700 : 500,
              color: sel ? "#185FA5" : "#5F5E5A",
              transition: "all 0.13s",
            }}>{sel ? "● " : "○ "}{o}</div>
          );
        })}
      </div>
    );
  } else if (field.type === "checkbox") {
    const vals = value || [];
    input = (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {field.options.map(o => {
          const chk = vals.includes(o);
          return (
            <div key={o} onClick={() => { if (!disabled) onChange(chk ? vals.filter(x => x !== o) : [...vals, o]); }} style={{
              padding: "7px 16px", borderRadius: 20, cursor: disabled ? "default" : "pointer",
              border: `1.5px solid ${chk ? "#0F6E56" : "#D3D1C7"}`,
              background: chk ? "#E1F5EE" : "#FAFAF8",
              fontSize: 12, fontWeight: chk ? 700 : 500,
              color: chk ? "#0F6E56" : "#5F5E5A",
              transition: "all 0.13s", display: "flex", alignItems: "center", gap: 6,
            }}><span>{chk ? "☑" : "☐"}</span>{o}</div>
          );
        })}
      </div>
    );
  }

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: "#5F5E5A", marginBottom: 6 }}>
        {field.label}{field.required && <span style={{ color: "#A32D2D", marginLeft: 3 }}>*</span>}
      </div>
      {input}
      {error && <div style={{ fontSize: 11, color: "#A32D2D", marginTop: 4 }}>⚠ {error}</div>}
    </div>
  );
}

// ── No Forms Window ──────────────────────────────────────
function NoFormsWindow({ state, onLogout }) {
  return (
    <div style={{
      flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
      padding: 40,
    }}>
      <div style={{
        maxWidth: 480, width: "100%", textAlign: "center",
        background: "#fff", borderRadius: 20,
        border: "1px solid #E8E6DF",
        padding: "48px 40px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.06)",
      }}>
        {/* Official seal style icon */}
        <div style={{
          width: 80, height: 80, borderRadius: "50%", margin: "0 auto 24px",
          background: "linear-gradient(135deg, #F1EFE8, #E8E6DF)",
          border: "2px solid #D3D1C7",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 36,
        }}>📭</div>

        <div style={{
          fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
          textTransform: "uppercase", color: "#B4B2A9", marginBottom: 12,
        }}>
          Office of the Controller General of Accounts
        </div>

        <h2 style={{
          fontSize: 20, fontWeight: 800, color: "#2C2C2A",
          fontFamily: "Georgia, 'Times New Roman', serif",
          margin: "0 0 12px", lineHeight: 1.3,
        }}>
          No Pending Survey Forms
        </h2>

        <div style={{
          width: 40, height: 2, background: "#D3D1C7",
          margin: "0 auto 20px", borderRadius: 2,
        }} />

        <p style={{
          fontSize: 13, color: "#5F5E5A", lineHeight: 1.7,
          marginBottom: 24,
        }}>
          At this time, no survey forms have been assigned to the <strong style={{ color: "#2C2C2A" }}>{state}</strong> office for completion.
        </p>

        <div style={{
          background: "#F7F5EF", border: "1px solid #E8E6DF",
          borderRadius: 10, padding: "14px 20px",
          fontSize: 12, color: "#888780", lineHeight: 1.6,
          marginBottom: 28, textAlign: "left",
        }}>
          <div style={{ fontWeight: 700, color: "#5F5E5A", marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
            <span>ℹ</span> What this means
          </div>
          <ul style={{ margin: 0, paddingLeft: 16 }}>
            <li>Your office has no active survey requirements at this time.</li>
            <li>If you believe this is incorrect, please contact the GA Wing directly.</li>
            <li>New forms will appear here once assigned by the administrator.</li>
          </ul>
        </div>

        <div style={{
          fontSize: 11, color: "#B4B2A9",
          borderTop: "1px solid #F1EFE8", paddingTop: 20, marginBottom: 20,
        }}>
          GA Wing Information Management System · {new Date().getFullYear()}
        </div>

        <button onClick={onLogout} style={{
          padding: "9px 24px", borderRadius: 8,
          border: "1px solid #D3D1C7", background: "#F1EFE8",
          fontSize: 12, fontWeight: 600, color: "#5F5E5A",
          cursor: "pointer",
        }}>← Change State</button>
      </div>
    </div>
  );
}

// ── Submit Success Overlay ───────────────────────────────
function SubmitSuccessOverlay({ form, state, onClose }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
      zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{
        background: "#fff", borderRadius: 20, padding: "40px 48px",
        textAlign: "center", maxWidth: 440, width: "90%",
        boxShadow: "0 24px 60px rgba(0,0,0,0.18)",
      }}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%",
          background: "linear-gradient(135deg, #0F6E56, #185FA5)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 32, color: "#fff", margin: "0 auto 20px",
        }}>✓</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, serif", marginBottom: 8 }}>
          Response Submitted!
        </div>
        <div style={{ fontSize: 13, color: "#888780", lineHeight: 1.6, marginBottom: 24 }}>
          Your response has been successfully recorded on behalf of <strong style={{ color: "#2C2C2A" }}>{state}</strong>.
        </div>
        <div style={{
          background: "#F7F5EF", borderRadius: 10, padding: "14px 20px",
          fontSize: 12, color: "#5F5E5A", marginBottom: 24, textAlign: "left",
          border: "1px solid #E8E6DF",
        }}>
          <div style={{ fontWeight: 700, marginBottom: 8, color: "#2C2C2A" }}>Submission Receipt</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div><span style={{ color: "#888780" }}>Form:</span> {form?.name}</div>
            <div><span style={{ color: "#888780" }}>Form ID:</span> {form?.formId}</div>
            <div><span style={{ color: "#888780" }}>State:</span> {state}</div>
            <div><span style={{ color: "#888780" }}>Survey Year:</span> {form?.surveyYear}</div>
            <div><span style={{ color: "#888780" }}>Submitted:</span> {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</div>
          </div>
        </div>
        <button onClick={onClose} style={{
          width: "100%", padding: "12px", borderRadius: 10,
          background: "linear-gradient(135deg, #185FA5, #0F6E56)",
          color: "#fff", border: "none", fontSize: 14, fontWeight: 700, cursor: "pointer",
        }}>Done ✓</button>
      </div>
    </div>
  );
}

// ── Form View ────────────────────────────────────────────
function FormView({ form, state, customSections, onBack }) {
  const existing = getResponseByStateAndForm(state, form.formId);
  const savedDraft = getDraftResponse(state, form.formId);

  const [formData, setFormData] = useState(existing?.data || savedDraft?.data || {});
  const [errors, setErrors]     = useState({});
  const [submitted, setSubmitted] = useState(!!existing);
  const [showSuccess, setShowSuccess] = useState(false);
  const [draftSavedAt, setDraftSavedAt] = useState(savedDraft?.savedAt || null);
  const draftTimer = useRef();

  const allSections = [...(Object.keys(SECTION_FIELDS).map(id => {
    const meta = SECTIONS_META[id] || { color: "#5F5E5A", bg: "#F1EFE8" };
    const labels = { ifmis: "IFMIS (Annexure I)", ehrms: "e-HRMS (Annexure III)", wamis: "WAMIS (Annexure IV)", evoucher: "e-Voucher (Annexure V)" };
    return { id, label: labels[id], ...meta };
  }).filter(s => form.sections.includes(s.id))), ...customSections.filter(s => form.sections.includes(s.id))];

  const allFields = [
    ...allSections.flatMap(s => s.isCustom
      ? (s.columns || []).map((col, i) => ({ id: `${s.id}_col_${i}`, label: col.name, type: "text", placeholder: col.placeholder, required: false }))
      : (SECTION_FIELDS[s.id] || [])
    ),
    ...SUBMISSION_FIELDS,
  ];

  const requiredFields = allFields.filter(f => f.required);
  const filledCount = allFields.filter(f => { const v = formData[f.id]; return v !== undefined && v !== "" && (Array.isArray(v) ? v.length > 0 : true); }).length;
  const filledRequired = requiredFields.filter(f => { const v = formData[f.id]; return v !== undefined && v !== "" && (Array.isArray(v) ? v.length > 0 : true); });
  const progressPct = allFields.length > 0 ? Math.round((filledCount / allFields.length) * 100) : 0;
  const requiredPct = requiredFields.length > 0 ? Math.round((filledRequired.length / requiredFields.length) * 100) : 100;

  const setField = (id, val) => {
    if (submitted) return;
    const newData = { ...formData, [id]: val };
    setFormData(newData);
    setErrors(e => ({ ...e, [id]: undefined }));
    clearTimeout(draftTimer.current);
    draftTimer.current = setTimeout(() => {
      saveDraftResponse(state, form.formId, newData);
      setDraftSavedAt(new Date().toISOString());
    }, 1500);
  };

  const validate = () => {
    const errs = {};
    requiredFields.forEach(f => {
      const v = formData[f.id];
      if (!v || v === "" || (Array.isArray(v) && v.length === 0)) errs[f.id] = "Ye field required hai";
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    saveResponse({ formId: form.formId, formName: form.name, state, surveyYear: form.surveyYear, data: formData });
    setSubmitted(true);
    setShowSuccess(true);
  };

  const formatDraft = (iso) => {
    if (!iso) return null;
    const d = new Date(iso);
    return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div style={{ display: "flex", flex: 1, height: "100%", overflow: "hidden" }}>

      {/* Left Panel */}
      <div style={{
        width: 220, minWidth: 220, background: "#fff",
        borderRight: "1px solid #E8E6DF", padding: "18px 14px",
        display: "flex", flexDirection: "column", overflowY: "auto",
      }}>
        <button onClick={onBack} style={{
          display: "flex", alignItems: "center", gap: 6,
          background: "none", border: "none", cursor: "pointer",
          fontSize: 12, color: "#888780", fontWeight: 600, padding: "4px 0", marginBottom: 16,
        }}>← All Forms</button>

        <div style={{ fontSize: 12, fontWeight: 700, color: "#2C2C2A", marginBottom: 2, lineHeight: 1.3 }}>{form.name}</div>
        <div style={{ fontSize: 11, color: "#888780", marginBottom: 16 }}>{form.formId} · {form.surveyYear}</div>

        {/* Progress */}
        <div style={{ background: "#F7F5EF", borderRadius: 10, padding: 12, border: "1px solid #E8E6DF", marginBottom: 16 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#5F5E5A", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>Progress</div>
          <div style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888780", marginBottom: 3 }}>
              <span>Overall</span><span style={{ fontWeight: 700, color: "#185FA5" }}>{progressPct}%</span>
            </div>
            <ProgressBar pct={progressPct} color="#185FA5" />
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888780", marginBottom: 3 }}>
              <span>Required</span>
              <span style={{ fontWeight: 700, color: requiredPct === 100 ? "#0F6E56" : "#A32D2D" }}>
                {filledRequired.length}/{requiredFields.length}
              </span>
            </div>
            <ProgressBar pct={requiredPct} color={requiredPct === 100 ? "#0F6E56" : "#A32D2D"} />
          </div>
          {draftSavedAt && !submitted && (
            <div style={{ marginTop: 8, fontSize: 11, color: "#533AB7", fontWeight: 600 }}>
              💾 Draft saved at {formatDraft(draftSavedAt)}
            </div>
          )}
          {submitted && (
            <div style={{ marginTop: 8, fontSize: 11, color: "#0F6E56", fontWeight: 600 }}>
              ✓ Submitted
            </div>
          )}
        </div>

        {/* Jump links */}
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 8 }}>Jump To</div>
        {allSections.map(s => (
          <div key={s.id} onClick={() => document.getElementById(`sec-${s.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })} style={{
            fontSize: 12, color: s.color, fontWeight: 600, padding: "5px 8px",
            borderRadius: 6, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
          }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: s.color, flexShrink: 0 }} />{s.label}
          </div>
        ))}
        <div onClick={() => document.getElementById("sec-submission")?.scrollIntoView({ behavior: "smooth" })} style={{
          fontSize: 12, color: "#185FA5", fontWeight: 600, padding: "5px 8px",
          borderRadius: 6, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
        }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#185FA5", flexShrink: 0 }} />Submission Details
        </div>
      </div>

      {/* Form Canvas */}
      <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px", maxWidth: 800 }}>

        {/* Header */}
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontSize: 11, color: "#888780", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
            Filling on behalf of: <span style={{ color: "#185FA5" }}>{state}</span>
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, serif", margin: "0 0 6px" }}>{form.name}</h2>
          {form.description && (
            <div style={{ fontSize: 13, color: "#5F5E5A", lineHeight: 1.6, background: "#fff", border: "1px solid #E8E6DF", borderRadius: 10, padding: "10px 16px" }}>
              {form.description}
            </div>
          )}
          {submitted && (
            <div style={{ marginTop: 10, background: "#E1F5EE", border: "1px solid #9FE1CB", borderRadius: 10, padding: "10px 16px", fontSize: 13, color: "#0F6E56", fontWeight: 600 }}>
              ✓ Already submitted — Read-only mode
            </div>
          )}
        </div>

        {/* Sections */}
        {allSections.map(s => {
          const fields = s.isCustom
            ? (s.columns || []).map((col, i) => ({ id: `${s.id}_col_${i}`, label: col.name, type: "text", placeholder: col.placeholder, required: false }))
            : (SECTION_FIELDS[s.id] || []);
          return (
            <div key={s.id} id={`sec-${s.id}`} style={{ background: "#fff", border: `1px solid ${s.color}33`, borderRadius: 14, overflow: "hidden", marginBottom: 20 }}>
              <div style={{ padding: "13px 22px", background: s.bg, borderBottom: `1px solid ${s.color}22`, display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 11, height: 11, borderRadius: "50%", background: s.color }} />
                <span style={{ fontSize: 14, fontWeight: 700, color: s.color }}>{s.label}</span>
                {s.isCustom && <span style={{ fontSize: 9, fontWeight: 700, background: s.color, color: "#fff", padding: "1px 7px", borderRadius: 10 }}>CUSTOM</span>}
              </div>
              <div style={{ padding: "20px 22px" }}>
                {fields.map(f => (
                  <FormField key={f.id} field={f} value={formData[f.id]} onChange={val => setField(f.id, val)} error={errors[f.id]} disabled={submitted} />
                ))}
              </div>
            </div>
          );
        })}

        {/* Submission Details */}
        <div id="sec-submission" style={{ background: "#fff", border: "1px solid #185FA533", borderRadius: 14, overflow: "hidden", marginBottom: 20 }}>
          <div style={{ padding: "13px 22px", background: "#E6F1FB", borderBottom: "1px solid #185FA522", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#185FA5" }} />
            <span style={{ fontSize: 14, fontWeight: 700, color: "#185FA5" }}>Submission Details</span>
          </div>
          <div style={{ padding: "20px 22px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
            {SUBMISSION_FIELDS.map(f => (
              <div key={f.id} style={{ gridColumn: f.type === "textarea" ? "1 / -1" : "auto" }}>
                <FormField field={f} value={formData[f.id]} onChange={val => setField(f.id, val)} error={errors[f.id]} disabled={submitted} />
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        {!submitted ? (
          <div style={{ display: "flex", gap: 12, marginBottom: 40 }}>
            <button onClick={() => { saveDraftResponse(state, form.formId, formData); setDraftSavedAt(new Date().toISOString()); }} style={{
              padding: "11px 22px", borderRadius: 10, background: "#EEEDFE", color: "#533AB7",
              border: "1.5px solid #AFA9EC", fontSize: 13, fontWeight: 700, cursor: "pointer",
            }}>💾 Save Draft</button>
            <button onClick={handleSubmit} style={{
              flex: 1, padding: "12px", borderRadius: 10,
              background: "linear-gradient(135deg, #185FA5, #0F6E56)",
              color: "#fff", border: "none", fontSize: 14, fontWeight: 700, cursor: "pointer",
              boxShadow: "0 4px 16px rgba(24,95,165,0.25)",
            }}>Submit Form →</button>
          </div>
        ) : (
          <div style={{ marginBottom: 40 }}>
            <button onClick={onBack} style={{
              padding: "11px 22px", borderRadius: 10, background: "#F1EFE8", color: "#444441",
              border: "1.5px solid #D3D1C7", fontSize: 13, fontWeight: 700, cursor: "pointer",
            }}>← Back to Forms</button>
          </div>
        )}
      </div>

      {showSuccess && <SubmitSuccessOverlay form={form} state={state} onClose={() => setShowSuccess(false)} />}
    </div>
  );
}

// ── Forms List ───────────────────────────────────────────
function FormsList({ state, forms, customSections, onLogout }) {
  const [activeForm, setActiveForm] = useState(null);

  const stateForms = forms.filter(f => f.status === "published" && f.states.includes(state));

  if (activeForm) {
    return <FormView form={activeForm} state={state} customSections={customSections} onBack={() => setActiveForm(null)} />;
  }

  if (stateForms.length === 0) {
    return <NoFormsWindow state={state} onLogout={onLogout} />;
  }

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "32px 40px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 4 }}>
            Pending Survey Forms
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, serif", margin: "0 0 6px" }}>
            {state} — {stateForms.length} form{stateForms.length > 1 ? "s" : ""} assigned
          </h2>
          <div style={{ fontSize: 13, color: "#888780" }}>
            Please complete all assigned survey forms at the earliest.
          </div>
        </div>

        {stateForms.map(f => {
          const existing = getResponseByStateAndForm(state, f.formId);
          const draft = getDraftResponse(state, f.formId);
          return (
            <div key={f.id} style={{
              background: "#fff", border: "1px solid #E8E6DF",
              borderRadius: 14, padding: "20px 24px", marginBottom: 16,
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              cursor: "pointer", transition: "all 0.15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)"; e.currentTarget.style.borderColor = "#B5D4F4"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = "#E8E6DF"; }}
              onClick={() => setActiveForm(f)}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "#2C2C2A" }}>{f.name}</span>
                    {existing ? (
                      <span style={{ fontSize: 10, fontWeight: 700, background: "#E1F5EE", color: "#0F6E56", padding: "2px 9px", borderRadius: 20 }}>✓ SUBMITTED</span>
                    ) : draft ? (
                      <span style={{ fontSize: 10, fontWeight: 700, background: "#EEEDFE", color: "#533AB7", padding: "2px 9px", borderRadius: 20 }}>💾 DRAFT SAVED</span>
                    ) : (
                      <span style={{ fontSize: 10, fontWeight: 700, background: "#FAEEDA", color: "#854F0B", padding: "2px 9px", borderRadius: 20 }}>⏳ PENDING</span>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: "#888780", marginBottom: 8 }}>{f.formId} · Survey Year: {f.surveyYear}</div>
                  {f.description && <div style={{ fontSize: 12, color: "#5F5E5A", lineHeight: 1.5 }}>{f.description}</div>}
                  <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
                    {f.sections.map(sid => {
                      const meta = SECTIONS_META[sid];
                      const labels = { ifmis: "IFMIS", ehrms: "e-HRMS", wamis: "WAMIS", evoucher: "e-Voucher" };
                      if (!meta) return null;
                      return (
                        <span key={sid} style={{ fontSize: 10, fontWeight: 600, background: meta.bg, color: meta.color, padding: "2px 9px", borderRadius: 20 }}>
                          {labels[sid]}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <div style={{ fontSize: 22, color: "#D3D1C7", flexShrink: 0, paddingTop: 4 }}>›</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── State Login Screen ───────────────────────────────────
function StateLoginScreen({ onLogin }) {
  const [selected, setSelected] = useState("");
  const [error, setError] = useState("");

  const handleProceed = () => {
    if (!selected) { setError("Please select your state to proceed."); return; }
    onLogin(selected);
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#F7F5EF",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 24,
    }}>
      {/* Header Logo */}
      <div style={{ textAlign: "center", marginBottom: 36 }}>
        <div style={{
          width: 64, height: 64, borderRadius: 16, margin: "0 auto 16px",
          background: "linear-gradient(135deg, #185FA5 0%, #0F6E56 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", fontSize: 22, fontWeight: 800, fontFamily: "Georgia, serif",
          boxShadow: "0 8px 24px rgba(24,95,165,0.3)",
        }}>GA</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, serif" }}>
          GA Wing Survey Portal
        </div>
        <div style={{ fontSize: 12, color: "#888780", marginTop: 4 }}>
          Office of the Controller General of Accounts · Ministry of Finance
        </div>
      </div>

      {/* Login Card */}
      <div style={{
        background: "#fff", borderRadius: 20, padding: "36px 40px",
        maxWidth: 420, width: "100%",
        border: "1px solid #E8E6DF",
        boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
      }}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 6 }}>
            State Officer Access
          </div>
          <h2 style={{ fontSize: 18, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, serif", margin: 0 }}>
            Select Your State
          </h2>
          <p style={{ fontSize: 13, color: "#888780", marginTop: 6, lineHeight: 1.5 }}>
            Please identify your office state to view assigned survey forms.
          </p>
        </div>

        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            State / UT *
          </div>
          <select
            value={selected}
            onChange={e => { setSelected(e.target.value); setError(""); }}
            style={{
              width: "100%", padding: "11px 36px 11px 14px",
              border: `1.5px solid ${error ? "#A32D2D" : selected ? "#0F6E56" : "#D3D1C7"}`,
              borderRadius: 10, fontSize: 13, color: selected ? "#2C2C2A" : "#888780",
              background: "#fff", appearance: "none", cursor: "pointer",
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888780' stroke-width='1.5' fill='none'/%3E%3C/svg%3E\")",
              backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center",
              boxSizing: "border-box", outline: "none",
              transition: "border-color 0.15s",
            }}
          >
            <option value="">— Select your state —</option>
            {ALL_STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {error && <div style={{ fontSize: 11, color: "#A32D2D", marginTop: 4 }}>⚠ {error}</div>}
        </div>

        <div style={{ fontSize: 11, color: "#B4B2A9", marginBottom: 24, lineHeight: 1.5 }}>
          Your state selection will filter survey forms assigned to your office.
        </div>

        <button onClick={handleProceed} style={{
          width: "100%", padding: "13px", borderRadius: 10,
          background: selected ? "linear-gradient(135deg, #185FA5, #0F6E56)" : "#D3D1C7",
          color: selected ? "#fff" : "#888780",
          border: "none", fontSize: 14, fontWeight: 700,
          cursor: selected ? "pointer" : "not-allowed",
          transition: "all 0.15s",
          boxShadow: selected ? "0 4px 16px rgba(24,95,165,0.25)" : "none",
        }}>
          View My Forms →
        </button>

        <div style={{
          marginTop: 24, paddingTop: 20, borderTop: "1px solid #F1EFE8",
          fontSize: 11, color: "#B4B2A9", textAlign: "center", lineHeight: 1.5,
        }}>
          This is a secure government survey portal.<br />
          For access issues, contact the GA Wing office.
        </div>
      </div>

      <div style={{ fontSize: 11, color: "#B4B2A9", marginTop: 24, textAlign: "center" }}>
        GA Wing IMS · Ministry of Finance · © {new Date().getFullYear()}
      </div>
    </div>
  );
}

// ── Officer Portal (Top-level) ───────────────────────────
export default function OfficerPortal({ onSwitchToAdmin, onHome }) {
  const [state, setState] = useState(null);

  // Re-read from localStorage on each render
  const forms = getForms();
  const customSections = getCustomSections();

  const handleLogout = () => setState(null);

  if (!state) {
    return <StateLoginScreen onLogin={setState} />;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>
      {/* Top Bar */}
      <header style={{
        height: 56, background: "#fff", borderBottom: "1px solid #E8E6DF",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 24px", flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, #185FA5, #0F6E56)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontSize: 12, fontWeight: 800, fontFamily: "Georgia, serif",
          }}>GA</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#2C2C2A", fontFamily: "Georgia, serif" }}>GA Wing Survey Portal</div>
            <div style={{ fontSize: 10, color: "#888780" }}>State Officer View · {state}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ fontSize: 12, background: "#E6F1FB", color: "#185FA5", fontWeight: 700, padding: "4px 12px", borderRadius: 20 }}>📍 {state}</span>
          <button onClick={handleLogout} style={{ padding: "6px 14px", borderRadius: 7, border: "1px solid #D3D1C7", background: "#F1EFE8", fontSize: 11, fontWeight: 600, color: "#5F5E5A", cursor: "pointer" }}>Change State</button>
          <button onClick={onHome} style={{ padding: "6px 14px", borderRadius: 7, border: "1px solid #D3D1C7", background: "#F1EFE8", fontSize: 11, fontWeight: 600, color: "#5F5E5A", cursor: "pointer" }}>🏠 Home</button>
          <button onClick={onSwitchToAdmin} style={{ padding: "6px 14px", borderRadius: 7, border: "1px solid #185FA5", background: "#E6F1FB", fontSize: 11, fontWeight: 600, color: "#185FA5", cursor: "pointer" }}>Admin →</button>
        </div>
      </header>

      {/* Content */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <FormsList state={state} forms={forms} customSections={customSections} onLogout={handleLogout} />
      </div>
    </div>
  );
}
