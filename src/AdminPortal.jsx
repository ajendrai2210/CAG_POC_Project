// import { useState, useRef } from "react";
// import {
//   getForms, saveForm, publishForm,
//   getCustomSections, saveCustomSection, removeCustomSection,
// } from "./store.js";

// // ─── CONSTANTS ───────────────────────────────────────────
// const ALL_STATES = [
//   "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
//   "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
//   "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
//   "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
//   "Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
//   "Delhi (UT)","Jammu & Kashmir (UT)","Ladakh (UT)","Puducherry (UT)",
// ];

// const STATUS_META = {
//   draft:      { label: "Draft",      color: "#533AB7", bg: "#EEEDFE" },
//   review:     { label: "In Review",  color: "#854F0B", bg: "#FAEEDA" },
//   published:  { label: "Published",  color: "#0F6E56", bg: "#E1F5EE" },
//   superseded: { label: "Superseded", color: "#5F5E5A", bg: "#F1EFE8" },
//   archived:   { label: "Archived",   color: "#5F5E5A", bg: "#D3D1C7" },
// };

// const WORKFLOW_STEPS = [
//   { key: "draft",     icon: "✏️", label: "Draft",     desc: "Create & configure form" },
//   { key: "review",    icon: "🔍", label: "Review",    desc: "Preview & verify fields"  },
//   { key: "published", icon: "🚀", label: "Published", desc: "Live for assigned states" },
// ];

// const DATA_TYPES = [
//   { value: "text",     label: "Text",       placeholder: "eg; Enter text here",         icon: "Aa" },
//   { value: "number",   label: "Number",     placeholder: "eg; 01",                      icon: "##" },
//   { value: "integer",  label: "Integer",    placeholder: "eg; 42",                      icon: "1n" },
//   { value: "decimal",  label: "Decimal",    placeholder: "eg; 3.14",                    icon: "0." },
//   { value: "percent",  label: "Percentage", placeholder: "eg; 75.5",                    icon: "%"  },
//   { value: "date",     label: "Date",       placeholder: "eg; DD/MM/YYYY",              icon: "📅" },
//   { value: "email",    label: "Email",      placeholder: "eg; officer@gov.in",          icon: "@"  },
//   { value: "phone",    label: "Phone",      placeholder: "eg; +91 98765 43210",         icon: "☎"  },
//   { value: "url",      label: "URL",        placeholder: "eg; https://example.gov.in",  icon: "🔗" },
//   { value: "textarea", label: "Long Text",  placeholder: "eg; Enter detailed remarks…", icon: "¶"  },
//   { value: "dropdown", label: "Dropdown",   placeholder: "eg; Select an option",        icon: "▾"  },
//   { value: "radio",    label: "Radio",      placeholder: "eg; Yes / No / Partial",      icon: "◉"  },
//   { value: "checkbox", label: "Checkbox",   placeholder: "eg; Option A / Option B",     icon: "☑"  },
//   { value: "yesno",    label: "Yes / No",   placeholder: "eg; Yes or No",               icon: "Y/N"},
// ];

// const COLORS = [
//   { color: "#185FA5", bg: "#E6F1FB" },
//   { color: "#0F6E56", bg: "#E1F5EE" },
//   { color: "#854F0B", bg: "#FAEEDA" },
//   { color: "#533AB7", bg: "#EEEDFE" },
//   { color: "#993556", bg: "#FBEAF0" },
//   { color: "#639922", bg: "#EAF3DE" },
//   { color: "#A32D2D", bg: "#FCEBEB" },
//   { color: "#5F5E5A", bg: "#F1EFE8" },
// ];

// // ─── BADGE ───────────────────────────────────────────────
// function Badge({ status }) {
//   const m = STATUS_META[status] || STATUS_META.draft;
//   return (
//     <span style={{
//       fontSize: 10, fontWeight: 700, letterSpacing: "0.06em",
//       padding: "2px 9px", borderRadius: 20,
//       background: m.bg, color: m.color,
//       textTransform: "uppercase", whiteSpace: "nowrap",
//     }}>{m.label}</span>
//   );
// }

// // ─── TOAST ───────────────────────────────────────────────
// function Toast({ msg, type, visible }) {
//   const colors = { success: "#0F6E56", draft: "#533AB7", review: "#854F0B", error: "#A32D2D" };
//   return (
//     <div style={{
//       position: "fixed", bottom: 28, left: "50%",
//       transform: `translateX(-50%) translateY(${visible ? 0 : 80}px)`,
//       background: colors[type] || "#2C2C2A",
//       color: "#fff", padding: "11px 22px", borderRadius: 10,
//       fontSize: 13, fontWeight: 600, zIndex: 9999,
//       transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
//       boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
//       display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap",
//       pointerEvents: "none",
//     }}>{msg}</div>
//   );
// }

// // ─── MULTI STATE SELECT ──────────────────────────────────
// function MultiStateSelect({ value, onChange, disabled }) {
//   const [open, setOpen] = useState(false);
//   const ref = useRef();

//   // Close on outside click
//   const handleOutside = (e) => {
//     if (ref.current && !ref.current.contains(e.target)) setOpen(false);
//   };
//   useState(() => {
//     document.addEventListener("mousedown", handleOutside);
//     return () => document.removeEventListener("mousedown", handleOutside);
//   });

//   const toggle = (s) => {
//     if (disabled) return;
//     onChange(value.includes(s) ? value.filter(x => x !== s) : [...value, s]);
//   };

//   return (
//     <div ref={ref} style={{ position: "relative" }}>
//       {/* Trigger */}
//       <div onClick={() => !disabled && setOpen(o => !o)} style={{
//         border: `1.5px solid ${value.length > 0 ? "#0F6E56" : "#D3D1C7"}`,
//         borderRadius: 8, padding: "9px 36px 9px 14px",
//         fontSize: 13, background: disabled ? "#F1EFE8" : "#fff",
//         cursor: disabled ? "not-allowed" : "pointer",
//         minHeight: 40, display: "flex", alignItems: "center", flexWrap: "wrap", gap: 4,
//         userSelect: "none", position: "relative",
//       }}>
//         {value.length === 0 && <span style={{ color: "#888780" }}>— Select states —</span>}
//         {value.slice(0, 3).map(s => (
//           <span key={s} style={{ background: "#E1F5EE", color: "#0F6E56", fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20 }}>{s}</span>
//         ))}
//         {value.length > 3 && <span style={{ fontSize: 11, color: "#888780", fontWeight: 600 }}>+{value.length - 3} more</span>}
//         <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#888780", fontSize: 14, pointerEvents: "none" }}>▾</span>
//       </div>

//       {/* Dropdown */}
//       {open && (
//         <div style={{
//           position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0,
//           background: "#fff", border: "1.5px solid #D3D1C7",
//           borderRadius: 10, zIndex: 500, boxShadow: "0 8px 28px rgba(0,0,0,0.14)",
//           maxHeight: 280, overflow: "hidden", display: "flex", flexDirection: "column",
//         }}>
//           <div style={{ display: "flex", gap: 8, padding: "8px 12px", borderBottom: "1px solid #F1EFE8", flexShrink: 0 }}>
//             <button onClick={() => onChange([...ALL_STATES])} style={{ flex: 1, padding: "5px 0", border: "1px solid #D3D1C7", borderRadius: 6, fontSize: 11, fontWeight: 600, background: "#F1EFE8", color: "#2C2C2A", cursor: "pointer" }}>
//               Select All ({ALL_STATES.length})
//             </button>
//             <button onClick={() => onChange([])} style={{ flex: 1, padding: "5px 0", border: "1px solid #D3D1C7", borderRadius: 6, fontSize: 11, fontWeight: 600, background: "#F1EFE8", color: "#2C2C2A", cursor: "pointer" }}>
//               Clear All
//             </button>
//           </div>
//           <div style={{ overflowY: "auto", flex: 1 }}>
//             {ALL_STATES.map(s => (
//               <div key={s} onClick={() => toggle(s)} style={{
//                 display: "flex", alignItems: "center", gap: 10,
//                 padding: "8px 14px", cursor: "pointer",
//                 background: value.includes(s) ? "#E1F5EE" : "transparent",
//                 borderBottom: "0.5px solid #F1EFE8", transition: "background 0.1s",
//               }}>
//                 <div style={{
//                   width: 16, height: 16, borderRadius: 4, flexShrink: 0,
//                   border: `2px solid ${value.includes(s) ? "#0F6E56" : "#D3D1C7"}`,
//                   background: value.includes(s) ? "#0F6E56" : "#fff",
//                   display: "flex", alignItems: "center", justifyContent: "center",
//                   transition: "all 0.12s",
//                 }}>
//                   {value.includes(s) && <span style={{ color: "#fff", fontSize: 10, lineHeight: 1 }}>✓</span>}
//                 </div>
//                 <span style={{ fontSize: 13, color: "#2C2C2A" }}>{s}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // ─── CREATE SECTION WIZARD ───────────────────────────────
// function CreateSectionWizard({ onClose, onAdd }) {
//   const [step, setStep]           = useState(1);
//   const [sectionName, setSName]   = useState("");
//   const [colorIdx, setColorIdx]   = useState(0);
//   const [colCount, setColCount]   = useState(null);
//   const [columns, setColumns]     = useState([]);

//   const getPlaceholder = (dt) => DATA_TYPES.find(d => d.value === dt)?.placeholder || "eg; Enter value";

//   const handleColCount = (n) => {
//     setColCount(n);
//     setColumns(Array.from({ length: n }, () => ({ name: "", dataType: "text" })));
//     setStep(3);
//   };

//   const updateCol = (i, patch) => setColumns(cols => cols.map((c, idx) => idx === i ? { ...c, ...patch } : c));

//   const canFinish = sectionName.trim() && columns.length > 0 && columns.every(c => c.name.trim());

//   const handleFinish = () => {
//     const cp = COLORS[colorIdx % COLORS.length];
//     onAdd({
//       id: "custom_" + Date.now(),
//       label: sectionName.trim(),
//       annexure: "Custom",
//       color: cp.color, bg: cp.bg,
//       isCustom: true,
//       columns: columns.map(c => ({ name: c.name.trim(), dataType: c.dataType, placeholder: getPlaceholder(c.dataType) })),
//     });
//     onClose();
//   };

//   return (
//     <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.38)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
//       onClick={e => e.target === e.currentTarget && onClose()}>
//       <div style={{ background: "#fff", borderRadius: 16, width: 540, maxWidth: "95vw", boxShadow: "0 20px 60px rgba(0,0,0,0.18)", overflow: "hidden" }}>

//         {/* Header */}
//         <div style={{ padding: "16px 22px", borderBottom: "1px solid #F1EFE8", background: "#FAFAF8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//           <div>
//             <div style={{ fontSize: 14, fontWeight: 700, color: "#2C2C2A" }}>Create Custom Section</div>
//             <div style={{ fontSize: 11, color: "#888780" }}>Step {step} of 3 — {step === 1 ? "Name & Color" : step === 2 ? "Number of Columns" : "Column Details"}</div>
//           </div>
//           <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: "50%", border: "none", background: "#F1EFE8", color: "#888780", cursor: "pointer", fontSize: 18, lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
//         </div>

//         {/* Step tabs */}
//         <div style={{ display: "flex", borderBottom: "1px solid #F1EFE8" }}>
//           {["Section Name", "No. of Columns", "Column Details"].map((label, i) => (
//             <div key={i} style={{
//               flex: 1, padding: "9px 0", textAlign: "center", fontSize: 11,
//               fontWeight: step === i + 1 ? 700 : 500,
//               color: step === i + 1 ? "#185FA5" : step > i + 1 ? "#0F6E56" : "#B4B2A9",
//               borderBottom: step === i + 1 ? "2.5px solid #185FA5" : step > i + 1 ? "2.5px solid #0F6E56" : "2.5px solid transparent",
//             }}>{step > i + 1 ? "✓ " : ""}{label}</div>
//           ))}
//         </div>

//         <div style={{ padding: "22px", maxHeight: "62vh", overflowY: "auto" }}>

//           {/* STEP 1 */}
//           {step === 1 && (
//             <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//               <div>
//                 <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Section Name *</div>
//                 <input autoFocus value={sectionName} onChange={e => setSName(e.target.value)}
//                   onKeyDown={e => e.key === "Enter" && sectionName.trim() && setStep(2)}
//                   placeholder="eg; Infrastructure Details, Budget Info…"
//                   style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #D3D1C7", borderRadius: 8, fontSize: 13, color: "#2C2C2A", outline: "none", boxSizing: "border-box" }}
//                 />
//               </div>
//               <div>
//                 <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>Section Color</div>
//                 <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
//                   {COLORS.map((c, i) => (
//                     <div key={i} onClick={() => setColorIdx(i)} style={{ width: 28, height: 28, borderRadius: "50%", background: c.color, cursor: "pointer", border: colorIdx === i ? "3px solid #2C2C2A" : "3px solid transparent", transition: "border 0.12s" }} />
//                   ))}
//                 </div>
//                 {sectionName && (
//                   <div style={{ marginTop: 10, padding: "8px 14px", borderRadius: 8, background: COLORS[colorIdx].bg, border: `1.5px solid ${COLORS[colorIdx].color}55`, display: "inline-flex", alignItems: "center", gap: 8 }}>
//                     <div style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS[colorIdx].color }} />
//                     <span style={{ fontSize: 12, fontWeight: 600, color: COLORS[colorIdx].color }}>{sectionName}</span>
//                   </div>
//                 )}
//               </div>
//               <button onClick={() => sectionName.trim() && setStep(2)} disabled={!sectionName.trim()} style={{ padding: "11px", borderRadius: 8, background: sectionName.trim() ? "#185FA5" : "#D3D1C7", color: "#fff", border: "none", fontSize: 13, fontWeight: 700, cursor: sectionName.trim() ? "pointer" : "not-allowed" }}>
//                 Next →
//               </button>
//             </div>
//           )}

//           {/* STEP 2 */}
//           {step === 2 && (
//             <div>
//               <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A", marginBottom: 4 }}>Kitane columns chahiye is section mein?</div>
//               <div style={{ fontSize: 11, color: "#888780", marginBottom: 16 }}>Har column ek input field banega survey form mein</div>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 16 }}>
//                 {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
//                   <div key={n} onClick={() => handleColCount(n)} style={{
//                     padding: "16px 0", textAlign: "center", borderRadius: 10,
//                     border: "1.5px solid #D3D1C7", cursor: "pointer", background: "#FAFAF8",
//                     fontSize: 22, fontWeight: 700, color: "#185FA5", transition: "all 0.13s",
//                   }}
//                     onMouseEnter={e => { e.currentTarget.style.background = "#E6F1FB"; e.currentTarget.style.borderColor = "#185FA5"; }}
//                     onMouseLeave={e => { e.currentTarget.style.background = "#FAFAF8"; e.currentTarget.style.borderColor = "#D3D1C7"; }}
//                   >
//                     {n}<div style={{ fontSize: 10, color: "#888780", fontWeight: 500, marginTop: 2 }}>{n === 1 ? "column" : "columns"}</div>
//                   </div>
//                 ))}
//               </div>
//               <button onClick={() => setStep(1)} style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #D3D1C7", background: "#F1EFE8", fontSize: 12, fontWeight: 600, color: "#444441", cursor: "pointer" }}>← Back</button>
//             </div>
//           )}

//           {/* STEP 3 */}
//           {step === 3 && (
//             <div>
//               <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A", marginBottom: 4 }}>{colCount} column{colCount > 1 ? "s" : ""} configure karo</div>
//               <div style={{ fontSize: 11, color: "#888780", marginBottom: 16 }}>Har column ka naam aur data type set karo</div>
//               <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
//                 {columns.map((col, i) => (
//                   <div key={i} style={{ border: "1px solid #E8E6DF", borderRadius: 10, overflow: "hidden" }}>
//                     <div style={{ padding: "8px 14px", background: "#FAFAF8", borderBottom: "1px solid #F1EFE8", fontSize: 11, fontWeight: 700, color: "#888780", display: "flex", alignItems: "center", gap: 8 }}>
//                       <span style={{ width: 20, height: 20, borderRadius: "50%", background: COLORS[colorIdx].bg, color: COLORS[colorIdx].color, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800 }}>{i + 1}</span>
//                       Column {i + 1}
//                     </div>
//                     <div style={{ padding: "14px" }}>
//                       <div style={{ marginBottom: 10 }}>
//                         <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>Column Name *</div>
//                         <input value={col.name} onChange={e => updateCol(i, { name: e.target.value })}
//                           placeholder={`eg; Column ${i + 1} naam`}
//                           style={{ width: "100%", padding: "8px 12px", border: "1.5px solid #D3D1C7", borderRadius: 7, fontSize: 13, color: "#2C2C2A", boxSizing: "border-box", outline: "none" }}
//                         />
//                       </div>
//                       <div style={{ marginBottom: 10 }}>
//                         <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>Data Type *</div>
//                         <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
//                           {DATA_TYPES.map(dt => (
//                             <div key={dt.value} onClick={() => updateCol(i, { dataType: dt.value })} style={{
//                               padding: "6px 8px", borderRadius: 6, cursor: "pointer",
//                               border: `1.5px solid ${col.dataType === dt.value ? COLORS[colorIdx].color : "#E8E6DF"}`,
//                               background: col.dataType === dt.value ? COLORS[colorIdx].bg : "#FAFAF8",
//                               display: "flex", alignItems: "center", gap: 5,
//                               transition: "all 0.1s",
//                             }}>
//                               <span style={{ fontSize: 10, fontWeight: 700, color: col.dataType === dt.value ? COLORS[colorIdx].color : "#888780", minWidth: 14 }}>{dt.icon}</span>
//                               <span style={{ fontSize: 11, fontWeight: col.dataType === dt.value ? 700 : 500, color: col.dataType === dt.value ? COLORS[colorIdx].color : "#444441" }}>{dt.label}</span>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                       {/* Live Preview */}
//                       {col.name && (
//                         <div style={{ marginTop: 10, padding: "10px 12px", background: "#F7F5EF", borderRadius: 8, border: "1px dashed #D3D1C7" }}>
//                           <div style={{ fontSize: 10, color: "#B4B2A9", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 700 }}>Preview</div>
//                           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//                             <span style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A", minWidth: 70 }}>{col.name}</span>
//                             <div style={{ flex: 1, padding: "7px 11px", border: "1.5px dashed #D3D1C7", borderRadius: 6, fontSize: 12, color: "#C0BEBA", background: "#fff", fontStyle: "italic" }}>
//                               {getPlaceholder(col.dataType)}
//                             </div>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//               <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
//                 <button onClick={() => setStep(2)} style={{ padding: "9px 16px", borderRadius: 8, border: "1px solid #D3D1C7", background: "#F1EFE8", fontSize: 12, fontWeight: 600, color: "#444441", cursor: "pointer" }}>← Back</button>
//                 <button onClick={handleFinish} disabled={!canFinish} style={{ flex: 1, padding: "11px", borderRadius: 8, background: canFinish ? "#0F6E56" : "#D3D1C7", color: "#fff", border: "none", fontSize: 13, fontWeight: 700, cursor: canFinish ? "pointer" : "not-allowed" }}>
//                   ✓ Create Section
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── SECTION TOGGLE CARD ─────────────────────────────────
// function SectionToggleCard({ enabled, onChange, disabled, customSections, onAddCustom, onRemoveCustom }) {
//   const [showWizard, setShowWizard] = useState(false);

//   const toggle = (id) => {
//     if (disabled) return;
//     onChange(enabled.includes(id) ? enabled.filter(x => x !== id) : [...enabled, id]);
//   };

//   const handleAdd = (sec) => {
//     onAddCustom(sec);
//     onChange([...enabled, sec.id]);
//   };

//   const handleRemove = (id) => {
//     onRemoveCustom(id);
//     onChange(enabled.filter(x => x !== id));
//   };

//   const allEmpty = customSections.length === 0;

//   return (
//     <>
//       {showWizard && <CreateSectionWizard onClose={() => setShowWizard(false)} onAdd={handleAdd} />}
//       <div style={{ background: "#fff", border: "1px solid #E8E6DF", borderRadius: 12, overflow: "hidden", marginBottom: 18 }}>
//         {/* Card Header */}
//         <div style={{ padding: "14px 20px", borderBottom: "1px solid #F1EFE8", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#FAFAF8" }}>
//           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//             <div style={{ width: 28, height: 28, borderRadius: 7, background: "#E1F5EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>☑️</div>
//             <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>Sections Included</span>
//             <span style={{ fontSize: 11, color: "#888780" }}>({enabled.length}/{customSections.length} selected)</span>
//           </div>
//           {!disabled && (
//             <button onClick={() => setShowWizard(true)} style={{
//               padding: "6px 14px", border: "1.5px solid #185FA5", borderRadius: 6,
//               fontSize: 11, fontWeight: 700, background: "#E6F1FB", color: "#185FA5",
//               cursor: "pointer", display: "flex", alignItems: "center", gap: 5,
//             }}>＋ Create Section</button>
//           )}
//         </div>

//         {/* Empty state */}
//         {allEmpty && (
//           <div style={{ padding: "28px 20px", textAlign: "center" }}>
//             <div style={{ fontSize: 28, marginBottom: 8 }}>📋</div>
//             <div style={{ fontSize: 13, fontWeight: 600, color: "#5F5E5A", marginBottom: 4 }}>No sections yet</div>
//             <div style={{ fontSize: 12, color: "#B4B2A9", marginBottom: 16 }}>Click "＋ Create Section" to add custom sections to this form</div>
//             {!disabled && (
//               <button onClick={() => setShowWizard(true)} style={{ padding: "8px 18px", border: "1.5px solid #185FA5", borderRadius: 8, fontSize: 12, fontWeight: 700, background: "#E6F1FB", color: "#185FA5", cursor: "pointer" }}>
//                 ＋ Create Your First Section
//               </button>
//             )}
//           </div>
//         )}

//         {/* Section cards */}
//         {!allEmpty && (
//           <div style={{ padding: "16px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
//             {customSections.map(s => {
//               const on = enabled.includes(s.id);
//               return (
//                 <div key={s.id} style={{
//                   display: "flex", alignItems: "center", gap: 10,
//                   padding: "10px 14px", borderRadius: 8,
//                   border: `1.5px solid ${on ? s.color + "55" : "#E8E6DF"}`,
//                   background: on ? s.bg : "#FAFAF8",
//                   transition: "all 0.13s",
//                 }}>
//                   {/* Checkbox */}
//                   <div onClick={() => toggle(s.id)} style={{
//                     width: 18, height: 18, borderRadius: 5, flexShrink: 0,
//                     border: `2px solid ${on ? s.color : "#D3D1C7"}`,
//                     background: on ? s.color : "#fff",
//                     display: "flex", alignItems: "center", justifyContent: "center",
//                     cursor: disabled ? "not-allowed" : "pointer", transition: "all 0.12s",
//                   }}>
//                     {on && <span style={{ color: "#fff", fontSize: 11 }}>✓</span>}
//                   </div>
//                   {/* Label */}
//                   <div onClick={() => toggle(s.id)} style={{ flex: 1, cursor: disabled ? "not-allowed" : "pointer" }}>
//                     <div style={{ fontSize: 12, fontWeight: 600, color: on ? s.color : "#444441" }}>{s.label}</div>
//                     <div style={{ fontSize: 10, color: "#888780" }}>{s.columns?.length || 0} columns</div>
//                   </div>
//                   {/* Remove */}
//                   {!disabled && (
//                     <button onClick={() => handleRemove(s.id)} style={{ width: 20, height: 20, borderRadius: "50%", border: "none", background: "#FCEBEB", color: "#A32D2D", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>×</button>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// // ─── FIELD PREVIEW ROW ───────────────────────────────────
// function FieldPreview({ label, type, options, required }) {
//   return (
//     <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 8, padding: "8px 0", borderBottom: "0.5px solid #F1EFE8", alignItems: "center" }}>
//       <div style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A" }}>
//         {label}{required && <span style={{ color: "#A32D2D", marginLeft: 2 }}>*</span>}
//       </div>
//       <div style={{ fontSize: 11, color: "#888780", background: "#F1EFE8", borderRadius: 6, padding: "4px 10px", fontStyle: "italic" }}>
//         {type}{options ? ` — ${options}` : ""}
//       </div>
//     </div>
//   );
// }

// // ─── EDITOR ──────────────────────────────────────────────
// function Editor({ form, onUpdate, onSaveDraft, onSendReview, onPublish, onClone, customSections, onAddCustom, onRemoveCustom }) {
//   const isLocked = ["published", "superseded", "archived"].includes(form.status);
//   const [publishConfirm, setPublishConfirm] = useState(false);

//   const canPublish = form.states.length > 0 && form.sections.length > 0 && !isLocked && form.status === "review";
//   const canReview  = form.sections.length > 0 && !isLocked && form.status === "draft";

//   return (
//     <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px", maxWidth: 860, width: "100%" }}>

//       {/* Header */}
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, gap: 16, flexWrap: "wrap" }}>
//         <div>
//           <div style={{ fontSize: 11, color: "#888780", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>
//             Form Builder · {form.formId}
//           </div>
//           <h1 style={{ fontSize: 22, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, 'Times New Roman', serif", margin: 0 }}>
//             {form.name}
//           </h1>
//           <div style={{ fontSize: 12, color: "#888780", marginTop: 4 }}>
//             Created {typeof form.createdAt === "string" && form.createdAt.includes("T")
//               ? new Date(form.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
//               : form.createdAt
//             } · Last saved {typeof form.savedAt === "string" && form.savedAt.includes("T")
//               ? new Date(form.savedAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
//               : form.savedAt
//             }
//           </div>
//         </div>

//         <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
//           <Badge status={form.status} />
//           {isLocked && (
//             <button onClick={() => onClone(form.id)} style={{ padding: "8px 16px", borderRadius: 8, border: "1.5px solid #D3D1C7", background: "#F1EFE8", fontSize: 12, fontWeight: 700, color: "#444441", cursor: "pointer" }}>
//               🔀 Clone Version
//             </button>
//           )}
//           {!isLocked && (
//             <>
//               <button onClick={() => onSaveDraft(form.id)} style={{ padding: "8px 16px", borderRadius: 8, background: "#EEEDFE", color: "#533AB7", border: "1.5px solid #AFA9EC", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
//                 💾 Save Draft
//               </button>
//               {form.status === "draft" && (
//                 <button onClick={() => canReview && onSendReview(form.id)} disabled={!canReview} style={{ padding: "8px 16px", borderRadius: 8, background: canReview ? "#FAEEDA" : "#F1EFE8", color: canReview ? "#854F0B" : "#B4B2A9", border: `1.5px solid ${canReview ? "#FAC775" : "#D3D1C7"}`, fontSize: 12, fontWeight: 700, cursor: canReview ? "pointer" : "not-allowed" }}>
//                   🔍 Send for Review
//                 </button>
//               )}
//               {form.status === "review" && (
//                 <button onClick={() => { if (!publishConfirm) { setPublishConfirm(true); return; } onPublish(form.id); setPublishConfirm(false); }}
//                   disabled={!canPublish} style={{ padding: "8px 18px", borderRadius: 8, background: canPublish ? (publishConfirm ? "#A32D2D" : "#0F6E56") : "#D3D1C7", color: canPublish ? "#fff" : "#888780", border: "none", fontSize: 12, fontWeight: 700, cursor: canPublish ? "pointer" : "not-allowed", transition: "background 0.15s" }}>
//                   {publishConfirm ? "⚠️ Confirm Publish?" : "🚀 Publish Form"}
//                 </button>
//               )}
//             </>
//           )}
//         </div>
//       </div>

//       {/* Workflow status hint */}
//       {form.status === "draft" && (
//         <div style={{ background: "#EEEDFE", border: "1px solid #AFA9EC", borderRadius: 10, padding: "10px 16px", marginBottom: 18, fontSize: 12, color: "#533AB7", display: "flex", alignItems: "center", gap: 8 }}>
//           ✏️ <strong>Draft</strong> — Fill sections &amp; states, then click "Send for Review"
//         </div>
//       )}
//       {form.status === "review" && (
//         <div style={{ background: "#FAEEDA", border: "1px solid #FAC775", borderRadius: 10, padding: "10px 16px", marginBottom: 18, fontSize: 12, color: "#854F0B", display: "flex", alignItems: "center", gap: 8 }}>
//           🔍 <strong>In Review</strong> — Assign states &amp; click "Publish Form" to go live
//         </div>
//       )}
//       {isLocked && (
//         <div style={{ background: "#FAEEDA", border: "1px solid #FAC775", borderRadius: 10, padding: "10px 16px", marginBottom: 18, fontSize: 13, color: "#633806", fontWeight: 500, display: "flex", alignItems: "center", gap: 10 }}>
//           🔒 <strong>{form.status}</strong> — Cannot edit. Use "Clone Version" to create a new editable copy.
//         </div>
//       )}

//       {/* Form Info */}
//       <div style={{ background: "#fff", border: "1px solid #E8E6DF", borderRadius: 12, overflow: "hidden", marginBottom: 18 }}>
//         <div style={{ padding: "14px 20px", borderBottom: "1px solid #F1EFE8", background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10 }}>
//           <div style={{ width: 28, height: 28, borderRadius: 7, background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>ℹ️</div>
//           <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>Form Information</span>
//         </div>
//         <div style={{ padding: "18px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
//           <div>
//             <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Form Title *</div>
//             <input value={form.name} disabled={isLocked} onChange={e => onUpdate(form.id, { name: e.target.value })}
//               style={{ width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7", borderRadius: 8, fontSize: 13, color: "#2C2C2A", background: isLocked ? "#F1EFE8" : "#fff", boxSizing: "border-box" }} />
//           </div>
//           <div>
//             <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Survey Year</div>
//             <input value={form.surveyYear} disabled={isLocked} onChange={e => onUpdate(form.id, { surveyYear: e.target.value })}
//               style={{ width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7", borderRadius: 8, fontSize: 13, color: "#2C2C2A", background: isLocked ? "#F1EFE8" : "#fff", boxSizing: "border-box" }} />
//           </div>
//           <div style={{ gridColumn: "1 / -1" }}>
//             <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Description / Instructions</div>
//             <textarea value={form.description} disabled={isLocked} onChange={e => onUpdate(form.id, { description: e.target.value })} rows={2}
//               style={{ width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7", borderRadius: 8, fontSize: 13, color: "#2C2C2A", background: isLocked ? "#F1EFE8" : "#fff", resize: "vertical", fontFamily: "inherit", boxSizing: "border-box" }} />
//           </div>
//         </div>
//       </div>

//       {/* State Assignment */}
//       <div style={{ background: "#fff", border: `1.5px solid ${form.states.length > 0 ? "#9FE1CB" : "#E8E6DF"}`, borderRadius: 12, overflow: "visible", marginBottom: 18 }}>
//         <div style={{ padding: "14px 20px", borderBottom: "1px solid #F1EFE8", background: form.states.length > 0 ? "#E1F5EE" : "#FAFAF8", display: "flex", alignItems: "center", gap: 10 }}>
//           <div style={{ width: 28, height: 28, borderRadius: 7, background: "#E1F5EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>📍</div>
//           <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>State Assignment</span>
//           <span style={{ marginLeft: "auto", fontSize: 12, color: form.states.length > 0 ? "#0F6E56" : "#A32D2D", fontWeight: 600 }}>
//             {form.states.length > 0 ? `✓ ${form.states.length} state${form.states.length > 1 ? "s" : ""} selected` : "⚠ No state — Publish disabled"}
//           </span>
//         </div>
//         <div style={{ padding: "16px 20px" }}>
//           <MultiStateSelect value={form.states} onChange={val => onUpdate(form.id, { states: val })} disabled={isLocked} />
//           {form.states.length > 0 && (
//             <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 }}>
//               {form.states.map(s => (
//                 <span key={s} style={{ fontSize: 11, fontWeight: 600, background: "#E1F5EE", color: "#0F6E56", padding: "3px 10px", borderRadius: 20 }}>{s}</span>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Sections */}
//       <SectionToggleCard
//         enabled={form.sections}
//         onChange={val => onUpdate(form.id, { sections: val })}
//         disabled={isLocked}
//         customSections={customSections}
//         onAddCustom={onAddCustom}
//         onRemoveCustom={onRemoveCustom}
//       />

//       {/* Field Preview */}
//       {form.sections.length > 0 && customSections.filter(s => form.sections.includes(s.id)).length > 0 && (
//         <div>
//           <div style={{ fontSize: 11, fontWeight: 700, color: "#B4B2A9", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
//             Field Preview — Enabled Sections
//           </div>
//           {customSections.filter(s => form.sections.includes(s.id)).map(s => (
//             <div key={s.id} style={{ background: "#fff", border: "1px solid #E8E6DF", borderRadius: 12, overflow: "hidden", marginBottom: 14 }}>
//               <div style={{ padding: "12px 20px", borderBottom: "1px solid #F1EFE8", background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10 }}>
//                 <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.color }} />
//                 <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>{s.label}</span>
//                 <span style={{ marginLeft: "auto", fontSize: 10, background: s.bg, color: s.color, padding: "2px 8px", borderRadius: 20, fontWeight: 700 }}>CUSTOM · {s.columns?.length} fields</span>
//               </div>
//               <div style={{ padding: "4px 20px 12px" }}>
//                 {s.columns?.map((col, i) => (
//                   <div key={i} style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 8, padding: "8px 0", borderBottom: "0.5px solid #F1EFE8", alignItems: "center" }}>
//                     <div style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A" }}>{col.name}</div>
//                     <input readOnly value="" placeholder={col.placeholder} style={{ padding: "6px 10px", border: "1.5px dashed #D3D1C7", borderRadius: 6, fontSize: 12, background: "#FAFAF8", fontStyle: "italic", color: "#C0BEBA" }} />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}

//           {/* Submission Details always shown */}
//           <div style={{ background: "#fff", border: "1px solid #E8E6DF", borderRadius: 12, overflow: "hidden", marginBottom: 14 }}>
//             <div style={{ padding: "12px 20px", borderBottom: "1px solid #F1EFE8", background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10 }}>
//               <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#185FA5" }} />
//               <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>Submission Details</span>
//               <span style={{ marginLeft: "auto", fontSize: 10, color: "#185FA5", background: "#E6F1FB", padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>Always Included</span>
//             </div>
//             <div style={{ padding: "4px 20px 12px" }}>
//               {[
//                 { label: "Officer Name", type: "Text Input", required: true },
//                 { label: "Designation", type: "Text Input" },
//                 { label: "Office / A&E Branch", type: "Text Input" },
//                 { label: "Date of Submission", type: "Date Picker", required: true },
//                 { label: "Email Address", type: "Email" },
//                 { label: "Phone / Extension", type: "Tel Input" },
//                 { label: "Additional Remarks", type: "Textarea", options: "max 1,000 chars" },
//               ].map((f, i) => <FieldPreview key={i} {...f} />)}
//             </div>
//           </div>
//         </div>
//       )}

//       <div style={{ height: 40 }} />
//     </div>
//   );
// }

// // ─── SIDEBAR ─────────────────────────────────────────────
// function Sidebar({ forms, activeId, onSelect }) {
//   return (
//     <aside style={{ width: 260, minWidth: 260, background: "#fff", borderRight: "1px solid #E8E6DF", display: "flex", flexDirection: "column", height: "calc(100vh - 60px)", overflowY: "auto" }}>
//       <div style={{ padding: "18px 16px 10px", borderBottom: "1px solid #F1EFE8" }}>
//         <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 10 }}>Survey Forms</div>
//         <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
//           {forms.map(f => (
//             <div key={f.id} onClick={() => onSelect(f.id)} style={{ padding: "10px 12px", borderRadius: 8, cursor: "pointer", background: f.id === activeId ? "#E6F1FB" : "transparent", border: f.id === activeId ? "1px solid #B5D4F4" : "1px solid transparent", transition: "all 0.13s" }}>
//               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
//                 <div>
//                   <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A", lineHeight: 1.3 }}>{f.name}</div>
//                   <div style={{ fontSize: 11, color: "#888780", marginTop: 2 }}>{f.formId} · {
//                     typeof f.savedAt === "string" && f.savedAt.includes("T")
//                       ? new Date(f.savedAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
//                       : f.savedAt
//                   }</div>
//                 </div>
//                 <Badge status={f.status} />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div style={{ padding: "18px 16px" }}>
//         <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 14 }}>Workflow</div>
//         <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
//           {WORKFLOW_STEPS.map((step, i) => (
//             <div key={step.key} style={{ display: "flex", gap: 12, paddingBottom: i < 2 ? 16 : 0, position: "relative" }}>
//               {i < 2 && <div style={{ position: "absolute", left: 16, top: 32, bottom: 0, width: 1.5, background: "#E8E6DF" }} />}
//               <div style={{ width: 32, height: 32, borderRadius: "50%", flexShrink: 0, background: STATUS_META[step.key]?.bg || "#F1EFE8", border: `2px solid ${STATUS_META[step.key]?.color || "#B4B2A9"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, zIndex: 1 }}>{step.icon}</div>
//               <div style={{ paddingTop: 4 }}>
//                 <div style={{ fontSize: 12, fontWeight: 700, color: "#2C2C2A" }}>{step.label}</div>
//                 <div style={{ fontSize: 11, color: "#888780", marginTop: 1 }}>{step.desc}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </aside>
//   );
// }

// // ─── TOP BAR ─────────────────────────────────────────────
// function TopBar({ onNewForm, activeTab, onTabChange, onSwitchToOfficer }) {
//   return (
//     <header style={{ height: 60, background: "#fff", borderBottom: "1px solid #E8E6DF", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", position: "sticky", top: 0, zIndex: 100 }}>
//       <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//         <div style={{ width: 36, height: 36, borderRadius: 9, background: "linear-gradient(135deg, #185FA5 0%, #0F6E56 100%)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 800, fontFamily: "Georgia, serif" }}>GA</div>
//         <div>
//           <div style={{ fontSize: 15, fontWeight: 700, color: "#2C2C2A", lineHeight: 1.2, fontFamily: "Georgia, serif" }}>GA Wing Survey Portal</div>
//           <div style={{ fontSize: 10, color: "#888780" }}>Admin · Ministry of Finance · IT Systems Access</div>
//         </div>
//       </div>
//       <div style={{ display: "flex", gap: 3, background: "#F1EFE8", borderRadius: 8, padding: 3 }}>
//         {["builder", "dashboard"].map(tab => (
//           <button key={tab} onClick={() => onTabChange(tab)} style={{ padding: "6px 14px", borderRadius: 6, border: "none", background: activeTab === tab ? "#fff" : "transparent", color: activeTab === tab ? "#185FA5" : "#888780", fontSize: 12, fontWeight: activeTab === tab ? 700 : 500, cursor: "pointer", transition: "all 0.13s", boxShadow: activeTab === tab ? "0 1px 4px rgba(0,0,0,0.08)" : "none" }}>
//             {tab === "builder" ? "🛠 Form Builder" : "📊 Dashboard"}
//           </button>
//         ))}
//       </div>
//       <div style={{ display: "flex", gap: 8 }}>
//         <button onClick={onSwitchToOfficer} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #D3D1C7", background: "#F1EFE8", fontSize: 12, fontWeight: 600, color: "#5F5E5A", cursor: "pointer" }}>👁 Officer View</button>
//         <button onClick={onNewForm} style={{ padding: "8px 16px", borderRadius: 8, background: "#185FA5", color: "#fff", border: "none", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>＋ New Form</button>
//       </div>
//     </header>
//   );
// }

// // ─── ADMIN PORTAL ─────────────────────────────────────────
// export default function AdminPortal({ onSwitchToOfficer }) {
//   const [forms, setForms]               = useState(() => getForms());
//   const [customSections, setCS]         = useState(() => getCustomSections());
//   const [activeId, setActiveId]         = useState(() => getForms()[0]?.id || null);
//   const [activeTab, setActiveTab]       = useState("builder");
//   const [toast, setToast]               = useState({ msg: "", type: "", visible: false });
//   const toastRef                        = useRef();

//   const showToast = (msg, type = "success") => {
//     setToast({ msg, type, visible: true });
//     clearTimeout(toastRef.current);
//     toastRef.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2800);
//   };

//   const reload = () => {
//     const f = getForms();
//     setForms(f);
//     if (!f.find(x => x.id === activeId)) setActiveId(f[0]?.id || null);
//   };

//   const handleUpdate = (id, patch) => {
//     const updated = forms.map(f => f.id === id ? { ...f, ...patch } : f);
//     setForms(updated);
//     const form = updated.find(f => f.id === id);
//     saveForm(form);
//   };

//   const handleSaveDraft = (id) => {
//     const form = forms.find(f => f.id === id);
//     const updated = { ...form, status: "draft" };
//     const newForms = saveForm(updated);
//     setForms(newForms);
//     showToast("💾 Saved as Draft", "draft");
//   };

//   const handleSendReview = (id) => {
//     const form = forms.find(f => f.id === id);
//     const updated = { ...form, status: "review" };
//     const newForms = saveForm(updated);
//     setForms(newForms);
//     showToast("🔍 Sent for Review", "review");
//   };

//   const handlePublish = (id) => {
//     const form = forms.find(f => f.id === id);
//     const newForms = publishForm(id, form.states);
//     setForms(newForms);
//     showToast(`🚀 Published for ${form.states.length} state${form.states.length > 1 ? "s" : ""}!`, "success");
//   };

//   const handleClone = (id) => {
//     const f = forms.find(x => x.id === id);
//     const newId = Date.now();
//     const newForm = { ...f, id: newId, name: `${f.name} (Copy)`, status: "draft", states: [], formId: `GAW-CLONE-${newId.toString().slice(-4)}`, createdAt: new Date().toISOString() };
//     const newForms = saveForm(newForm);
//     setForms(newForms);
//     setActiveId(newId);
//     showToast("🔀 Cloned to new Draft", "draft");
//   };

//   const handleNewForm = () => {
//     const newId = Date.now();
//     const newForm = {
//       id: newId,
//       name: `New Survey Form ${forms.length + 1}`,
//       sections: [], states: [], status: "draft",
//       surveyYear: new Date().getFullYear() + "-" + (new Date().getFullYear() + 1).toString().slice(2),
//       description: "",
//       formId: `GAW-NEW-${newId.toString().slice(-4)}`,
//       createdAt: new Date().toISOString(),
//       savedAt: new Date().toISOString(),
//     };
//     const newForms = saveForm(newForm);
//     setForms(newForms);
//     setActiveId(newId);
//     showToast("✚ New form created", "draft");
//   };

//   const handleAddCustom = (sec) => {
//     const newSecs = saveCustomSection(sec);
//     setCS(newSecs);
//     showToast(`✓ Section "${sec.label}" created!`, "success");
//   };

//   const handleRemoveCustom = (id) => {
//     const newSecs = removeCustomSection(id);
//     setCS(newSecs);
//   };

//   const activeForm = forms.find(f => f.id === activeId);

//   return (
//     <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#F7F5EF", minHeight: "100vh" }}>
//       <TopBar onNewForm={handleNewForm} activeTab={activeTab} onTabChange={setActiveTab} onSwitchToOfficer={onSwitchToOfficer} />

//       {activeTab === "builder" && (
//         <div style={{ display: "flex", height: "calc(100vh - 60px)" }}>
//           <Sidebar forms={forms} activeId={activeId} onSelect={setActiveId} />
//           {activeForm ? (
//             <Editor
//               form={activeForm}
//               onUpdate={handleUpdate}
//               onSaveDraft={handleSaveDraft}
//               onSendReview={handleSendReview}
//               onPublish={handlePublish}
//               onClone={handleClone}
//               customSections={customSections}
//               onAddCustom={handleAddCustom}
//               onRemoveCustom={handleRemoveCustom}
//             />
//           ) : (
//             <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12, color: "#888780" }}>
//               <div style={{ fontSize: 36 }}>📋</div>
//               <div style={{ fontWeight: 700, color: "#2C2C2A" }}>No forms yet</div>
//               <button onClick={handleNewForm} style={{ padding: "9px 20px", borderRadius: 8, background: "#185FA5", color: "#fff", border: "none", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>＋ Create First Form</button>
//             </div>
//           )}
//         </div>
//       )}

//       {activeTab === "dashboard" && (
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "calc(100vh - 60px)", flexDirection: "column", gap: 12, color: "#888780" }}>
//           <div style={{ fontSize: 40 }}>📊</div>
//           <div style={{ fontWeight: 700, color: "#2C2C2A", fontSize: 16 }}>Analytics Dashboard — Module 3</div>
//           <div style={{ fontSize: 13 }}>Coming next — Real-time response analytics</div>
//         </div>
//       )}

//       <Toast msg={toast.msg} type={toast.type} visible={toast.visible} />
//     </div>
//   );
// }























import { useState, useRef } from "react";
import {
  getForms, saveForm, publishForm,
  getCustomSections, saveCustomSection, removeCustomSection,
} from "./store.js";

// ─── CONSTANTS ───────────────────────────────────────────
const ALL_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
  "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
  "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
  "Delhi (UT)","Jammu & Kashmir (UT)","Ladakh (UT)","Puducherry (UT)",
];

const STATUS_META = {
  draft:      { label: "Draft",      color: "#533AB7", bg: "#EEEDFE" },
  review:     { label: "In Review",  color: "#854F0B", bg: "#FAEEDA" },
  published:  { label: "Published",  color: "#0F6E56", bg: "#E1F5EE" },
  superseded: { label: "Superseded", color: "#5F5E5A", bg: "#F1EFE8" },
  archived:   { label: "Archived",   color: "#5F5E5A", bg: "#D3D1C7" },
};

const WORKFLOW_STEPS = [
  { key: "draft",     icon: "✏️", label: "Draft",     desc: "Create & configure form" },
  { key: "review",    icon: "🔍", label: "Review",    desc: "Preview & verify fields"  },
  { key: "published", icon: "🚀", label: "Published", desc: "Live for assigned states" },
];

const DATA_TYPES = [
  { value: "text",     label: "Text",       placeholder: "eg; Enter text here",         icon: "Aa" },
  { value: "number",   label: "Number",     placeholder: "eg; 01",                      icon: "##" },
  { value: "integer",  label: "Integer",    placeholder: "eg; 42",                      icon: "1n" },
  { value: "decimal",  label: "Decimal",    placeholder: "eg; 3.14",                    icon: "0." },
  { value: "percent",  label: "Percentage", placeholder: "eg; 75.5",                    icon: "%"  },
  { value: "date",     label: "Date",       placeholder: "eg; DD/MM/YYYY",              icon: "📅" },
  { value: "email",    label: "Email",      placeholder: "eg; officer@gov.in",          icon: "@"  },
  { value: "phone",    label: "Phone",      placeholder: "eg; +91 98765 43210",         icon: "☎"  },
  { value: "url",      label: "URL",        placeholder: "eg; https://example.gov.in",  icon: "🔗" },
  { value: "textarea", label: "Long Text",  placeholder: "eg; Enter detailed remarks…", icon: "¶"  },
  { value: "dropdown", label: "Dropdown",   placeholder: "eg; Select an option",        icon: "▾"  },
  { value: "radio",    label: "Radio",      placeholder: "eg; Yes / No / Partial",      icon: "◉"  },
  { value: "checkbox", label: "Checkbox",   placeholder: "eg; Option A / Option B",     icon: "☑"  },
  { value: "yesno",    label: "Yes / No",   placeholder: "eg; Yes or No",               icon: "Y/N"},
];

const COLORS = [
  { color: "#185FA5", bg: "#E6F1FB" },
  { color: "#0F6E56", bg: "#E1F5EE" },
  { color: "#854F0B", bg: "#FAEEDA" },
  { color: "#533AB7", bg: "#EEEDFE" },
  { color: "#993556", bg: "#FBEAF0" },
  { color: "#639922", bg: "#EAF3DE" },
  { color: "#A32D2D", bg: "#FCEBEB" },
  { color: "#5F5E5A", bg: "#F1EFE8" },
];

// ─── BADGE ───────────────────────────────────────────────
function Badge({ status }) {
  const m = STATUS_META[status] || STATUS_META.draft;
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, letterSpacing: "0.06em",
      padding: "2px 9px", borderRadius: 20,
      background: m.bg, color: m.color,
      textTransform: "uppercase", whiteSpace: "nowrap",
    }}>{m.label}</span>
  );
}

// ─── TOAST ───────────────────────────────────────────────
function Toast({ msg, type, visible }) {
  const colors = { success: "#0F6E56", draft: "#533AB7", review: "#854F0B", error: "#A32D2D" };
  return (
    <div style={{
      position: "fixed", bottom: 28, left: "50%",
      transform: `translateX(-50%) translateY(${visible ? 0 : 80}px)`,
      background: colors[type] || "#2C2C2A",
      color: "#fff", padding: "11px 22px", borderRadius: 10,
      fontSize: 13, fontWeight: 600, zIndex: 9999,
      transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
      display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap",
      pointerEvents: "none",
    }}>{msg}</div>
  );
}

// ─── MULTI STATE SELECT ──────────────────────────────────
function MultiStateSelect({ value, onChange, disabled }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  // Close on outside click
  const handleOutside = (e) => {
    if (ref.current && !ref.current.contains(e.target)) setOpen(false);
  };
  useState(() => {
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  });

  const toggle = (s) => {
    if (disabled) return;
    onChange(value.includes(s) ? value.filter(x => x !== s) : [...value, s]);
  };

  return (
    <div ref={ref} style={{ position: "relative" }}>
      {/* Trigger */}
      <div onClick={() => !disabled && setOpen(o => !o)} style={{
        border: `1.5px solid ${value.length > 0 ? "#0F6E56" : "#D3D1C7"}`,
        borderRadius: 8, padding: "9px 36px 9px 14px",
        fontSize: 13, background: disabled ? "#F1EFE8" : "#fff",
        cursor: disabled ? "not-allowed" : "pointer",
        minHeight: 40, display: "flex", alignItems: "center", flexWrap: "wrap", gap: 4,
        userSelect: "none", position: "relative",
      }}>
        {value.length === 0 && <span style={{ color: "#888780" }}>— Select states —</span>}
        {value.slice(0, 3).map(s => (
          <span key={s} style={{ background: "#E1F5EE", color: "#0F6E56", fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20 }}>{s}</span>
        ))}
        {value.length > 3 && <span style={{ fontSize: 11, color: "#888780", fontWeight: 600 }}>+{value.length - 3} more</span>}
        <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#888780", fontSize: 14, pointerEvents: "none" }}>▾</span>
      </div>

      {/* Dropdown */}
      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0,
          background: "#fff", border: "1.5px solid #D3D1C7",
          borderRadius: 10, zIndex: 500, boxShadow: "0 8px 28px rgba(0,0,0,0.14)",
          maxHeight: 280, overflow: "hidden", display: "flex", flexDirection: "column",
        }}>
          <div style={{ display: "flex", gap: 8, padding: "8px 12px", borderBottom: "1px solid #F1EFE8", flexShrink: 0 }}>
            <button onClick={() => onChange([...ALL_STATES])} style={{ flex: 1, padding: "5px 0", border: "1px solid #D3D1C7", borderRadius: 6, fontSize: 11, fontWeight: 600, background: "#F1EFE8", color: "#2C2C2A", cursor: "pointer" }}>
              Select All ({ALL_STATES.length})
            </button>
            <button onClick={() => onChange([])} style={{ flex: 1, padding: "5px 0", border: "1px solid #D3D1C7", borderRadius: 6, fontSize: 11, fontWeight: 600, background: "#F1EFE8", color: "#2C2C2A", cursor: "pointer" }}>
              Clear All
            </button>
          </div>
          <div style={{ overflowY: "auto", flex: 1 }}>
            {ALL_STATES.map(s => (
              <div key={s} onClick={() => toggle(s)} style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "8px 14px", cursor: "pointer",
                background: value.includes(s) ? "#E1F5EE" : "transparent",
                borderBottom: "0.5px solid #F1EFE8", transition: "background 0.1s",
              }}>
                <div style={{
                  width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                  border: `2px solid ${value.includes(s) ? "#0F6E56" : "#D3D1C7"}`,
                  background: value.includes(s) ? "#0F6E56" : "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.12s",
                }}>
                  {value.includes(s) && <span style={{ color: "#fff", fontSize: 10, lineHeight: 1 }}>✓</span>}
                </div>
                <span style={{ fontSize: 13, color: "#2C2C2A" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── CREATE SECTION WIZARD ───────────────────────────────
function CreateSectionWizard({ onClose, onAdd }) {
  const [step, setStep]           = useState(1);
  const [sectionName, setSName]   = useState("");
  const [colorIdx, setColorIdx]   = useState(0);
  const [colCount, setColCount]   = useState(null);
  const [columns, setColumns]     = useState([]);

  const getPlaceholder = (dt) => DATA_TYPES.find(d => d.value === dt)?.placeholder || "eg; Enter value";

  const handleColCount = (n) => {
    setColCount(n);
    setColumns(Array.from({ length: n }, () => ({ name: "", dataType: "text" })));
    setStep(3);
  };

  const updateCol = (i, patch) => setColumns(cols => cols.map((c, idx) => idx === i ? { ...c, ...patch } : c));

  const canFinish = sectionName.trim() && columns.length > 0 && columns.every(c => c.name.trim());

  const handleFinish = () => {
    const cp = COLORS[colorIdx % COLORS.length];
    onAdd({
      id: "custom_" + Date.now(),
      label: sectionName.trim(),
      annexure: "Custom",
      color: cp.color, bg: cp.bg,
      isCustom: true,
      columns: columns.map(c => ({ name: c.name.trim(), dataType: c.dataType, placeholder: getPlaceholder(c.dataType) })),
    });
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.38)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: "#fff", borderRadius: 16, width: 540, maxWidth: "95vw", boxShadow: "0 20px 60px rgba(0,0,0,0.18)", overflow: "hidden" }}>

        {/* Header */}
        <div style={{ padding: "16px 22px", borderBottom: "1px solid #F1EFE8", background: "#FAFAF8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#2C2C2A" }}>Create Custom Section</div>
            <div style={{ fontSize: 11, color: "#888780" }}>Step {step} of 3 — {step === 1 ? "Name & Color" : step === 2 ? "Number of Columns" : "Column Details"}</div>
          </div>
          <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: "50%", border: "none", background: "#F1EFE8", color: "#888780", cursor: "pointer", fontSize: 18, lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
        </div>

        {/* Step tabs */}
        <div style={{ display: "flex", borderBottom: "1px solid #F1EFE8" }}>
          {["Section Name", "No. of Columns", "Column Details"].map((label, i) => (
            <div key={i} style={{
              flex: 1, padding: "9px 0", textAlign: "center", fontSize: 11,
              fontWeight: step === i + 1 ? 700 : 500,
              color: step === i + 1 ? "#185FA5" : step > i + 1 ? "#0F6E56" : "#B4B2A9",
              borderBottom: step === i + 1 ? "2.5px solid #185FA5" : step > i + 1 ? "2.5px solid #0F6E56" : "2.5px solid transparent",
            }}>{step > i + 1 ? "✓ " : ""}{label}</div>
          ))}
        </div>

        <div style={{ padding: "22px", maxHeight: "62vh", overflowY: "auto" }}>

          {/* STEP 1 */}
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Section Name *</div>
                <input autoFocus value={sectionName} onChange={e => setSName(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && sectionName.trim() && setStep(2)}
                  placeholder="eg; Infrastructure Details, Budget Info…"
                  style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #D3D1C7", borderRadius: 8, fontSize: 13, color: "#2C2C2A", outline: "none", boxSizing: "border-box" }}
                />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>Section Color</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {COLORS.map((c, i) => (
                    <div key={i} onClick={() => setColorIdx(i)} style={{ width: 28, height: 28, borderRadius: "50%", background: c.color, cursor: "pointer", border: colorIdx === i ? "3px solid #2C2C2A" : "3px solid transparent", transition: "border 0.12s" }} />
                  ))}
                </div>
                {sectionName && (
                  <div style={{ marginTop: 10, padding: "8px 14px", borderRadius: 8, background: COLORS[colorIdx].bg, border: `1.5px solid ${COLORS[colorIdx].color}55`, display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS[colorIdx].color }} />
                    <span style={{ fontSize: 12, fontWeight: 600, color: COLORS[colorIdx].color }}>{sectionName}</span>
                  </div>
                )}
              </div>
              <button onClick={() => sectionName.trim() && setStep(2)} disabled={!sectionName.trim()} style={{ padding: "11px", borderRadius: 8, background: sectionName.trim() ? "#185FA5" : "#D3D1C7", color: "#fff", border: "none", fontSize: 13, fontWeight: 700, cursor: sectionName.trim() ? "pointer" : "not-allowed" }}>
                Next →
              </button>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A", marginBottom: 4 }}>Kitane columns chahiye is section mein?</div>
              <div style={{ fontSize: 11, color: "#888780", marginBottom: 16 }}>Har column ek input field banega survey form mein</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 16 }}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                  <div key={n} onClick={() => handleColCount(n)} style={{
                    padding: "16px 0", textAlign: "center", borderRadius: 10,
                    border: "1.5px solid #D3D1C7", cursor: "pointer", background: "#FAFAF8",
                    fontSize: 22, fontWeight: 700, color: "#185FA5", transition: "all 0.13s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = "#E6F1FB"; e.currentTarget.style.borderColor = "#185FA5"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "#FAFAF8"; e.currentTarget.style.borderColor = "#D3D1C7"; }}
                  >
                    {n}<div style={{ fontSize: 10, color: "#888780", fontWeight: 500, marginTop: 2 }}>{n === 1 ? "column" : "columns"}</div>
                  </div>
                ))}
              </div>
              <button onClick={() => setStep(1)} style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #D3D1C7", background: "#F1EFE8", fontSize: 12, fontWeight: 600, color: "#444441", cursor: "pointer" }}>← Back</button>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A", marginBottom: 4 }}>{colCount} column{colCount > 1 ? "s" : ""} configure karo</div>
              <div style={{ fontSize: 11, color: "#888780", marginBottom: 16 }}>Har column ka naam aur data type set karo</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {columns.map((col, i) => (
                  <div key={i} style={{ border: "1px solid #E8E6DF", borderRadius: 10, overflow: "hidden" }}>
                    <div style={{ padding: "8px 14px", background: "#FAFAF8", borderBottom: "1px solid #F1EFE8", fontSize: 11, fontWeight: 700, color: "#888780", display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 20, height: 20, borderRadius: "50%", background: COLORS[colorIdx].bg, color: COLORS[colorIdx].color, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800 }}>{i + 1}</span>
                      Column {i + 1}
                    </div>
                    <div style={{ padding: "14px" }}>
                      <div style={{ marginBottom: 10 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>Column Name *</div>
                        <input value={col.name} onChange={e => updateCol(i, { name: e.target.value })}
                          placeholder={`eg; Column ${i + 1} naam`}
                          style={{ width: "100%", padding: "8px 12px", border: "1.5px solid #D3D1C7", borderRadius: 7, fontSize: 13, color: "#2C2C2A", boxSizing: "border-box", outline: "none" }}
                        />
                      </div>
                      <div style={{ marginBottom: 10 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>Data Type *</div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
                          {DATA_TYPES.map(dt => (
                            <div key={dt.value} onClick={() => updateCol(i, { dataType: dt.value })} style={{
                              padding: "6px 8px", borderRadius: 6, cursor: "pointer",
                              border: `1.5px solid ${col.dataType === dt.value ? COLORS[colorIdx].color : "#E8E6DF"}`,
                              background: col.dataType === dt.value ? COLORS[colorIdx].bg : "#FAFAF8",
                              display: "flex", alignItems: "center", gap: 5,
                              transition: "all 0.1s",
                            }}>
                              <span style={{ fontSize: 10, fontWeight: 700, color: col.dataType === dt.value ? COLORS[colorIdx].color : "#888780", minWidth: 14 }}>{dt.icon}</span>
                              <span style={{ fontSize: 11, fontWeight: col.dataType === dt.value ? 700 : 500, color: col.dataType === dt.value ? COLORS[colorIdx].color : "#444441" }}>{dt.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Live Preview */}
                      {col.name && (
                        <div style={{ marginTop: 10, padding: "10px 12px", background: "#F7F5EF", borderRadius: 8, border: "1px dashed #D3D1C7" }}>
                          <div style={{ fontSize: 10, color: "#B4B2A9", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 700 }}>Preview</div>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <span style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A", minWidth: 70 }}>{col.name}</span>
                            <div style={{ flex: 1, padding: "7px 11px", border: "1.5px dashed #D3D1C7", borderRadius: 6, fontSize: 12, color: "#C0BEBA", background: "#fff", fontStyle: "italic" }}>
                              {getPlaceholder(col.dataType)}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
                <button onClick={() => setStep(2)} style={{ padding: "9px 16px", borderRadius: 8, border: "1px solid #D3D1C7", background: "#F1EFE8", fontSize: 12, fontWeight: 600, color: "#444441", cursor: "pointer" }}>← Back</button>
                <button onClick={handleFinish} disabled={!canFinish} style={{ flex: 1, padding: "11px", borderRadius: 8, background: canFinish ? "#0F6E56" : "#D3D1C7", color: "#fff", border: "none", fontSize: 13, fontWeight: 700, cursor: canFinish ? "pointer" : "not-allowed" }}>
                  ✓ Create Section
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── SECTION TOGGLE CARD ─────────────────────────────────
function SectionToggleCard({ enabled, onChange, disabled, customSections, onAddCustom, onRemoveCustom }) {
  const [showWizard, setShowWizard] = useState(false);

  const toggle = (id) => {
    if (disabled) return;
    onChange(enabled.includes(id) ? enabled.filter(x => x !== id) : [...enabled, id]);
  };

  const handleAdd = (sec) => {
    onAddCustom(sec);
    onChange([...enabled, sec.id]);
  };

  const handleRemove = (id) => {
    onRemoveCustom(id);
    onChange(enabled.filter(x => x !== id));
  };

  const allEmpty = customSections.length === 0;

  return (
    <>
      {showWizard && <CreateSectionWizard onClose={() => setShowWizard(false)} onAdd={handleAdd} />}
      <div style={{ background: "#fff", border: "1px solid #E8E6DF", borderRadius: 12, overflow: "hidden", marginBottom: 18 }}>
        {/* Card Header */}
        <div style={{ padding: "14px 20px", borderBottom: "1px solid #F1EFE8", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#FAFAF8" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: "#E1F5EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>☑️</div>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>Sections Included</span>
            <span style={{ fontSize: 11, color: "#888780" }}>({enabled.length}/{customSections.length} selected)</span>
          </div>
          {!disabled && (
            <button onClick={() => setShowWizard(true)} style={{
              padding: "6px 14px", border: "1.5px solid #185FA5", borderRadius: 6,
              fontSize: 11, fontWeight: 700, background: "#E6F1FB", color: "#185FA5",
              cursor: "pointer", display: "flex", alignItems: "center", gap: 5,
            }}>＋ Create Section</button>
          )}
        </div>

        {/* Empty state */}
        {allEmpty && (
          <div style={{ padding: "28px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>📋</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#5F5E5A", marginBottom: 4 }}>No sections yet</div>
            <div style={{ fontSize: 12, color: "#B4B2A9", marginBottom: 16 }}>Click "＋ Create Section" to add custom sections to this form</div>
            {!disabled && (
              <button onClick={() => setShowWizard(true)} style={{ padding: "8px 18px", border: "1.5px solid #185FA5", borderRadius: 8, fontSize: 12, fontWeight: 700, background: "#E6F1FB", color: "#185FA5", cursor: "pointer" }}>
                ＋ Create Your First Section
              </button>
            )}
          </div>
        )}

        {/* Section cards */}
        {!allEmpty && (
          <div style={{ padding: "16px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {customSections.map(s => {
              const on = enabled.includes(s.id);
              return (
                <div key={s.id} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "10px 14px", borderRadius: 8,
                  border: `1.5px solid ${on ? s.color + "55" : "#E8E6DF"}`,
                  background: on ? s.bg : "#FAFAF8",
                  transition: "all 0.13s",
                }}>
                  {/* Checkbox */}
                  <div onClick={() => toggle(s.id)} style={{
                    width: 18, height: 18, borderRadius: 5, flexShrink: 0,
                    border: `2px solid ${on ? s.color : "#D3D1C7"}`,
                    background: on ? s.color : "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: disabled ? "not-allowed" : "pointer", transition: "all 0.12s",
                  }}>
                    {on && <span style={{ color: "#fff", fontSize: 11 }}>✓</span>}
                  </div>
                  {/* Label */}
                  <div onClick={() => toggle(s.id)} style={{ flex: 1, cursor: disabled ? "not-allowed" : "pointer" }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: on ? s.color : "#444441" }}>{s.label}</div>
                    <div style={{ fontSize: 10, color: "#888780" }}>{s.columns?.length || 0} columns</div>
                  </div>
                  {/* Remove */}
                  {!disabled && (
                    <button onClick={() => handleRemove(s.id)} style={{ width: 20, height: 20, borderRadius: "50%", border: "none", background: "#FCEBEB", color: "#A32D2D", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>×</button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

// ─── FIELD PREVIEW ROW ───────────────────────────────────
function FieldPreview({ label, type, options, required }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 8, padding: "8px 0", borderBottom: "0.5px solid #F1EFE8", alignItems: "center" }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A" }}>
        {label}{required && <span style={{ color: "#A32D2D", marginLeft: 2 }}>*</span>}
      </div>
      <div style={{ fontSize: 11, color: "#888780", background: "#F1EFE8", borderRadius: 6, padding: "4px 10px", fontStyle: "italic" }}>
        {type}{options ? ` — ${options}` : ""}
      </div>
    </div>
  );
}

// ─── EDITOR ──────────────────────────────────────────────
function Editor({ form, onUpdate, onSaveDraft, onSendReview, onPublish, onClone, customSections, onAddCustom, onRemoveCustom }) {
  const isLocked = ["published", "superseded", "archived"].includes(form.status);
  const [publishConfirm, setPublishConfirm] = useState(false);

  const canPublish = form.states.length > 0 && form.sections.length > 0 && !isLocked && form.status === "review";
  const canReview  = form.sections.length > 0 && !isLocked && form.status === "draft";

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px", maxWidth: 860, width: "100%" }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, gap: 16, flexWrap: "wrap" }}>
        <div>
          <div style={{ fontSize: 11, color: "#888780", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>
            Form Builder · {form.formId}
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, 'Times New Roman', serif", margin: 0 }}>
            {form.name}
          </h1>
          <div style={{ fontSize: 12, color: "#888780", marginTop: 4 }}>
            Created {typeof form.createdAt === "string" && form.createdAt.includes("T")
              ? new Date(form.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
              : form.createdAt
            } · Last saved {typeof form.savedAt === "string" && form.savedAt.includes("T")
              ? new Date(form.savedAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
              : form.savedAt
            }
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <Badge status={form.status} />
          {isLocked && (
            <button onClick={() => onClone(form.id)} style={{ padding: "8px 16px", borderRadius: 8, border: "1.5px solid #D3D1C7", background: "#F1EFE8", fontSize: 12, fontWeight: 700, color: "#444441", cursor: "pointer" }}>
              🔀 Clone Version
            </button>
          )}
          {!isLocked && (
            <>
              <button onClick={() => onSaveDraft(form.id)} style={{ padding: "8px 16px", borderRadius: 8, background: "#EEEDFE", color: "#533AB7", border: "1.5px solid #AFA9EC", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                💾 Save Draft
              </button>
              {form.status === "draft" && (
                <button onClick={() => canReview && onSendReview(form.id)} disabled={!canReview} style={{ padding: "8px 16px", borderRadius: 8, background: canReview ? "#FAEEDA" : "#F1EFE8", color: canReview ? "#854F0B" : "#B4B2A9", border: `1.5px solid ${canReview ? "#FAC775" : "#D3D1C7"}`, fontSize: 12, fontWeight: 700, cursor: canReview ? "pointer" : "not-allowed" }}>
                  🔍 Send for Review
                </button>
              )}
              {form.status === "review" && (
                <button onClick={() => { if (!publishConfirm) { setPublishConfirm(true); return; } onPublish(form.id); setPublishConfirm(false); }}
                  disabled={!canPublish} style={{ padding: "8px 18px", borderRadius: 8, background: canPublish ? (publishConfirm ? "#A32D2D" : "#0F6E56") : "#D3D1C7", color: canPublish ? "#fff" : "#888780", border: "none", fontSize: 12, fontWeight: 700, cursor: canPublish ? "pointer" : "not-allowed", transition: "background 0.15s" }}>
                  {publishConfirm ? "⚠️ Confirm Publish?" : "🚀 Publish Form"}
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Workflow status hint */}
      {form.status === "draft" && (
        <div style={{ background: "#EEEDFE", border: "1px solid #AFA9EC", borderRadius: 10, padding: "10px 16px", marginBottom: 18, fontSize: 12, color: "#533AB7", display: "flex", alignItems: "center", gap: 8 }}>
          ✏️ <strong>Draft</strong> — Fill sections &amp; states, then click "Send for Review"
        </div>
      )}
      {form.status === "review" && (
        <div style={{ background: "#FAEEDA", border: "1px solid #FAC775", borderRadius: 10, padding: "10px 16px", marginBottom: 18, fontSize: 12, color: "#854F0B", display: "flex", alignItems: "center", gap: 8 }}>
          🔍 <strong>In Review</strong> — Assign states &amp; click "Publish Form" to go live
        </div>
      )}
      {isLocked && (
        <div style={{ background: "#FAEEDA", border: "1px solid #FAC775", borderRadius: 10, padding: "10px 16px", marginBottom: 18, fontSize: 13, color: "#633806", fontWeight: 500, display: "flex", alignItems: "center", gap: 10 }}>
          🔒 <strong>{form.status}</strong> — Cannot edit. Use "Clone Version" to create a new editable copy.
        </div>
      )}

      {/* Form Info */}
      <div style={{ background: "#fff", border: "1px solid #E8E6DF", borderRadius: 12, overflow: "hidden", marginBottom: 18 }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid #F1EFE8", background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>ℹ️</div>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>Form Information</span>
        </div>
        <div style={{ padding: "18px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Form Title *</div>
            <input value={form.name} disabled={isLocked} onChange={e => onUpdate(form.id, { name: e.target.value })}
              style={{ width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7", borderRadius: 8, fontSize: 13, color: "#2C2C2A", background: isLocked ? "#F1EFE8" : "#fff", boxSizing: "border-box" }} />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Survey Year</div>
            <input value={form.surveyYear} disabled={isLocked} onChange={e => onUpdate(form.id, { surveyYear: e.target.value })}
              style={{ width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7", borderRadius: 8, fontSize: 13, color: "#2C2C2A", background: isLocked ? "#F1EFE8" : "#fff", boxSizing: "border-box" }} />
          </div>
          <div style={{ gridColumn: "1 / -1" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Description / Instructions</div>
            <textarea value={form.description} disabled={isLocked} onChange={e => onUpdate(form.id, { description: e.target.value })} rows={2}
              style={{ width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7", borderRadius: 8, fontSize: 13, color: "#2C2C2A", background: isLocked ? "#F1EFE8" : "#fff", resize: "vertical", fontFamily: "inherit", boxSizing: "border-box" }} />
          </div>
        </div>
      </div>

      {/* State Assignment */}
      <div style={{ background: "#fff", border: `1.5px solid ${form.states.length > 0 ? "#9FE1CB" : "#E8E6DF"}`, borderRadius: 12, overflow: "visible", marginBottom: 18 }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid #F1EFE8", background: form.states.length > 0 ? "#E1F5EE" : "#FAFAF8", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: "#E1F5EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>📍</div>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>State Assignment</span>
          <span style={{ marginLeft: "auto", fontSize: 12, color: form.states.length > 0 ? "#0F6E56" : "#A32D2D", fontWeight: 600 }}>
            {form.states.length > 0 ? `✓ ${form.states.length} state${form.states.length > 1 ? "s" : ""} selected` : "⚠ No state — Publish disabled"}
          </span>
        </div>
        <div style={{ padding: "16px 20px" }}>
          <MultiStateSelect value={form.states} onChange={val => onUpdate(form.id, { states: val })} disabled={isLocked} />
          {form.states.length > 0 && (
            <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 }}>
              {form.states.map(s => (
                <span key={s} style={{ fontSize: 11, fontWeight: 600, background: "#E1F5EE", color: "#0F6E56", padding: "3px 10px", borderRadius: 20 }}>{s}</span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sections */}
      <SectionToggleCard
        enabled={form.sections}
        onChange={val => onUpdate(form.id, { sections: val })}
        disabled={isLocked}
        customSections={customSections}
        onAddCustom={onAddCustom}
        onRemoveCustom={onRemoveCustom}
      />

      {/* Field Preview */}
      {form.sections.length > 0 && customSections.filter(s => form.sections.includes(s.id)).length > 0 && (
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#B4B2A9", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
            Field Preview — Enabled Sections
          </div>
          {customSections.filter(s => form.sections.includes(s.id)).map(s => (
            <div key={s.id} style={{ background: "#fff", border: "1px solid #E8E6DF", borderRadius: 12, overflow: "hidden", marginBottom: 14 }}>
              <div style={{ padding: "12px 20px", borderBottom: "1px solid #F1EFE8", background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.color }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>{s.label}</span>
                <span style={{ marginLeft: "auto", fontSize: 10, background: s.bg, color: s.color, padding: "2px 8px", borderRadius: 20, fontWeight: 700 }}>CUSTOM · {s.columns?.length} fields</span>
              </div>
              <div style={{ padding: "4px 20px 12px" }}>
                {s.columns?.map((col, i) => (
                  <div key={i} style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 8, padding: "8px 0", borderBottom: "0.5px solid #F1EFE8", alignItems: "center" }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A" }}>{col.name}</div>
                    <input readOnly value="" placeholder={col.placeholder} style={{ padding: "6px 10px", border: "1.5px dashed #D3D1C7", borderRadius: 6, fontSize: 12, background: "#FAFAF8", fontStyle: "italic", color: "#C0BEBA" }} />
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Submission Details always shown */}
          <div style={{ background: "#fff", border: "1px solid #E8E6DF", borderRadius: 12, overflow: "hidden", marginBottom: 14 }}>
            <div style={{ padding: "12px 20px", borderBottom: "1px solid #F1EFE8", background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#185FA5" }} />
              <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>Submission Details</span>
              <span style={{ marginLeft: "auto", fontSize: 10, color: "#185FA5", background: "#E6F1FB", padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>Always Included</span>
            </div>
            <div style={{ padding: "4px 20px 12px" }}>
              {[
                { label: "Officer Name", type: "Text Input", required: true },
                { label: "Designation", type: "Text Input" },
                { label: "Office / A&E Branch", type: "Text Input" },
                { label: "Date of Submission", type: "Date Picker", required: true },
                { label: "Email Address", type: "Email" },
                { label: "Phone / Extension", type: "Tel Input" },
                { label: "Additional Remarks", type: "Textarea", options: "max 1,000 chars" },
              ].map((f, i) => <FieldPreview key={i} {...f} />)}
            </div>
          </div>
        </div>
      )}

      <div style={{ height: 40 }} />
    </div>
  );
}

// ─── SIDEBAR ─────────────────────────────────────────────
function Sidebar({ forms, activeId, onSelect }) {
  return (
    <aside style={{ width: 260, minWidth: 260, background: "#fff", borderRight: "1px solid #E8E6DF", display: "flex", flexDirection: "column", height: "calc(100vh - 60px)", overflowY: "auto" }}>
      <div style={{ padding: "18px 16px 10px", borderBottom: "1px solid #F1EFE8" }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 10 }}>Survey Forms</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {forms.map(f => (
            <div key={f.id} onClick={() => onSelect(f.id)} style={{ padding: "10px 12px", borderRadius: 8, cursor: "pointer", background: f.id === activeId ? "#E6F1FB" : "transparent", border: f.id === activeId ? "1px solid #B5D4F4" : "1px solid transparent", transition: "all 0.13s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A", lineHeight: 1.3 }}>{f.name}</div>
                  <div style={{ fontSize: 11, color: "#888780", marginTop: 2 }}>{f.formId} · {
                    typeof f.savedAt === "string" && f.savedAt.includes("T")
                      ? new Date(f.savedAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
                      : f.savedAt
                  }</div>
                </div>
                <Badge status={f.status} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "18px 16px" }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 14 }}>Workflow</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {WORKFLOW_STEPS.map((step, i) => (
            <div key={step.key} style={{ display: "flex", gap: 12, paddingBottom: i < 2 ? 16 : 0, position: "relative" }}>
              {i < 2 && <div style={{ position: "absolute", left: 16, top: 32, bottom: 0, width: 1.5, background: "#E8E6DF" }} />}
              <div style={{ width: 32, height: 32, borderRadius: "50%", flexShrink: 0, background: STATUS_META[step.key]?.bg || "#F1EFE8", border: `2px solid ${STATUS_META[step.key]?.color || "#B4B2A9"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, zIndex: 1 }}>{step.icon}</div>
              <div style={{ paddingTop: 4 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#2C2C2A" }}>{step.label}</div>
                <div style={{ fontSize: 11, color: "#888780", marginTop: 1 }}>{step.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

// ─── TOP BAR ─────────────────────────────────────────────
function TopBar({ onNewForm, activeTab, onTabChange, onSwitchToOfficer, onHome }) {
  return (
    <header style={{ height: 60, background: "#fff", borderBottom: "1px solid #E8E6DF", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", position: "sticky", top: 0, zIndex: 100 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div onClick={onHome} style={{ width: 36, height: 36, borderRadius: 9, background: "linear-gradient(135deg, #185FA5 0%, #0F6E56 100%)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 800, fontFamily: "Georgia, serif", cursor: "pointer" }}>GA</div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#2C2C2A", lineHeight: 1.2, fontFamily: "Georgia, serif" }}>GA Wing Survey Portal</div>
          <div style={{ fontSize: 10, color: "#888780" }}>Admin · Ministry of Finance · IT Systems Access</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 3, background: "#F1EFE8", borderRadius: 8, padding: 3 }}>
        {["builder", "dashboard"].map(tab => (
          <button key={tab} onClick={() => onTabChange(tab)} style={{ padding: "6px 14px", borderRadius: 6, border: "none", background: activeTab === tab ? "#fff" : "transparent", color: activeTab === tab ? "#185FA5" : "#888780", fontSize: 12, fontWeight: activeTab === tab ? 700 : 500, cursor: "pointer", transition: "all 0.13s", boxShadow: activeTab === tab ? "0 1px 4px rgba(0,0,0,0.08)" : "none" }}>
            {tab === "builder" ? "🛠 Form Builder" : "📊 Dashboard"}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={onHome} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #D3D1C7", background: "#F1EFE8", fontSize: 12, fontWeight: 600, color: "#5F5E5A", cursor: "pointer" }}>🏠 Home</button>
        <button onClick={onSwitchToOfficer} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #D3D1C7", background: "#F1EFE8", fontSize: 12, fontWeight: 600, color: "#5F5E5A", cursor: "pointer" }}>👤 Officer View</button>
        <button onClick={onNewForm} style={{ padding: "8px 16px", borderRadius: 8, background: "#185FA5", color: "#fff", border: "none", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>＋ New Form</button>
      </div>
    </header>
  );
}

// ─── ADMIN PORTAL ─────────────────────────────────────────
export default function AdminPortal({ onSwitchToOfficer, onHome }) {
  const [forms, setForms]               = useState(() => getForms());
  const [customSections, setCS]         = useState(() => getCustomSections());
  const [activeId, setActiveId]         = useState(() => getForms()[0]?.id || null);
  const [activeTab, setActiveTab]       = useState("builder");
  const [toast, setToast]               = useState({ msg: "", type: "", visible: false });
  const toastRef                        = useRef();

  const showToast = (msg, type = "success") => {
    setToast({ msg, type, visible: true });
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2800);
  };

  const reload = () => {
    const f = getForms();
    setForms(f);
    if (!f.find(x => x.id === activeId)) setActiveId(f[0]?.id || null);
  };

  const handleUpdate = (id, patch) => {
    const updated = forms.map(f => f.id === id ? { ...f, ...patch } : f);
    setForms(updated);
    const form = updated.find(f => f.id === id);
    saveForm(form);
  };

  const handleSaveDraft = (id) => {
    const form = forms.find(f => f.id === id);
    const updated = { ...form, status: "draft" };
    const newForms = saveForm(updated);
    setForms(newForms);
    showToast("💾 Saved as Draft", "draft");
  };

  const handleSendReview = (id) => {
    const form = forms.find(f => f.id === id);
    const updated = { ...form, status: "review" };
    const newForms = saveForm(updated);
    setForms(newForms);
    showToast("🔍 Sent for Review", "review");
  };

  const handlePublish = (id) => {
    const form = forms.find(f => f.id === id);
    const newForms = publishForm(id, form.states);
    setForms(newForms);
    showToast(`🚀 Published for ${form.states.length} state${form.states.length > 1 ? "s" : ""}!`, "success");
  };

  const handleClone = (id) => {
    const f = forms.find(x => x.id === id);
    const newId = Date.now();
    const newForm = { ...f, id: newId, name: `${f.name} (Copy)`, status: "draft", states: [], formId: `GAW-CLONE-${newId.toString().slice(-4)}`, createdAt: new Date().toISOString() };
    const newForms = saveForm(newForm);
    setForms(newForms);
    setActiveId(newId);
    showToast("🔀 Cloned to new Draft", "draft");
  };

  const handleNewForm = () => {
    const newId = Date.now();
    const newForm = {
      id: newId,
      name: `New Survey Form ${forms.length + 1}`,
      sections: [], states: [], status: "draft",
      surveyYear: new Date().getFullYear() + "-" + (new Date().getFullYear() + 1).toString().slice(2),
      description: "",
      formId: `GAW-NEW-${newId.toString().slice(-4)}`,
      createdAt: new Date().toISOString(),
      savedAt: new Date().toISOString(),
    };
    const newForms = saveForm(newForm);
    setForms(newForms);
    setActiveId(newId);
    showToast("✚ New form created", "draft");
  };

  const handleAddCustom = (sec) => {
    const newSecs = saveCustomSection(sec);
    setCS(newSecs);
    showToast(`✓ Section "${sec.label}" created!`, "success");
  };

  const handleRemoveCustom = (id) => {
    const newSecs = removeCustomSection(id);
    setCS(newSecs);
  };

  const activeForm = forms.find(f => f.id === activeId);

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#F7F5EF", minHeight: "100vh" }}>
      <TopBar onNewForm={handleNewForm} activeTab={activeTab} onTabChange={setActiveTab} onSwitchToOfficer={onSwitchToOfficer} onHome={onHome} />

      {activeTab === "builder" && (
        <div style={{ display: "flex", height: "calc(100vh - 60px)" }}>
          <Sidebar forms={forms} activeId={activeId} onSelect={setActiveId} />
          {activeForm ? (
            <Editor
              form={activeForm}
              onUpdate={handleUpdate}
              onSaveDraft={handleSaveDraft}
              onSendReview={handleSendReview}
              onPublish={handlePublish}
              onClone={handleClone}
              customSections={customSections}
              onAddCustom={handleAddCustom}
              onRemoveCustom={handleRemoveCustom}
            />
          ) : (
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12, color: "#888780" }}>
              <div style={{ fontSize: 36 }}>📋</div>
              <div style={{ fontWeight: 700, color: "#2C2C2A" }}>No forms yet</div>
              <button onClick={handleNewForm} style={{ padding: "9px 20px", borderRadius: 8, background: "#185FA5", color: "#fff", border: "none", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>＋ Create First Form</button>
            </div>
          )}
        </div>
      )}

      {activeTab === "dashboard" && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "calc(100vh - 60px)", flexDirection: "column", gap: 12, color: "#888780" }}>
          <div style={{ fontSize: 40 }}>📊</div>
          <div style={{ fontWeight: 700, color: "#2C2C2A", fontSize: 16 }}>Analytics Dashboard — Module 3</div>
          <div style={{ fontSize: 13 }}>Coming next — Real-time response analytics</div>
        </div>
      )}

      <Toast msg={toast.msg} type={toast.type} visible={toast.visible} />
    </div>
  );
}
