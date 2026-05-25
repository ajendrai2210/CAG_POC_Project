// // import { useState, useEffect, useRef } from "react";

// // // ─── DATA ────────────────────────────────────────────────
// // const ALL_STATES = [
// //   "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
// //   "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
// //   "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
// //   "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
// //   "Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
// //   "Delhi (UT)","Jammu & Kashmir (UT)","Ladakh (UT)","Puducherry (UT)",
// // ];

// // const SECTIONS = [
// //   { id: "ifmis",    label: "IFMIS (Annexure I)",     annexure: "Annexure I",   color: "#185FA5", bg: "#E6F1FB" },
// //   { id: "ehrms",    label: "e-HRMS (Annexure III)",  annexure: "Annexure III", color: "#0F6E56", bg: "#E1F5EE" },
// //   { id: "wamis",    label: "WAMIS (Annexure IV)",    annexure: "Annexure IV",  color: "#854F0B", bg: "#FAEEDA" },
// //   { id: "evoucher", label: "e-Voucher (Annexure V)", annexure: "Annexure V",   color: "#533AB7", bg: "#EEEDFE" },
// // ];

// // const STATUS_META = {
// //   draft:      { label: "Draft",      color: "#533AB7", bg: "#EEEDFE" },
// //   review:     { label: "In Review",  color: "#854F0B", bg: "#FAEEDA" },
// //   published:  { label: "Published",  color: "#0F6E56", bg: "#E1F5EE" },
// //   superseded: { label: "Superseded", color: "#5F5E5A", bg: "#F1EFE8" },
// //   archived:   { label: "Archived",   color: "#5F5E5A", bg: "#D3D1C7" },
// // };

// // const WORKFLOW_STEPS = [
// //   { key: "draft",     icon: "✏️", label: "Draft",     desc: "Create & configure form" },
// //   { key: "review",    icon: "🔍", label: "Review",    desc: "Preview & verify fields" },
// //   { key: "published", icon: "🚀", label: "Published", desc: "Live for assigned states" },
// // ];

// // const INITIAL_FORMS = [
// //   {
// //     id: 1, name: "IT Systems Survey 2026-27",
// //     sections: ["ifmis","ehrms","wamis","evoucher"],
// //     states: ["Maharashtra","Karnataka"],
// //     status: "published", surveyYear: "2026-27",
// //     description: "Annual IT systems access survey for all A&E offices.",
// //     savedAt: "2 min ago", createdAt: "May 18, 2026", formId: "GAW-2026-001",
// //   },
// //   {
// //     id: 2, name: "WAMIS Status Check",
// //     sections: ["wamis","evoucher"],
// //     states: [],
// //     status: "draft", surveyYear: "2026-27",
// //     description: "Focus survey on WAMIS rollout status.",
// //     savedAt: "1 hr ago", createdAt: "May 20, 2026", formId: "GAW-2026-002",
// //   },
// //   {
// //     id: 3, name: "e-HRMS Access Review",
// //     sections: ["ehrms"],
// //     states: ["Telangana"],
// //     status: "review", surveyYear: "2025-26",
// //     description: "e-HRMS integration status across southern states.",
// //     savedAt: "3 days ago", createdAt: "May 10, 2026", formId: "GAW-2025-003",
// //   },
// // ];

// // // ─── HELPERS ─────────────────────────────────────────────
// // function Badge({ status }) {
// //   const m = STATUS_META[status] || STATUS_META.draft;
// //   return (
// //     <span style={{
// //       fontSize: 10, fontWeight: 700, letterSpacing: "0.06em",
// //       padding: "2px 9px", borderRadius: 20,
// //       background: m.bg, color: m.color,
// //       textTransform: "uppercase", whiteSpace: "nowrap",
// //     }}>{m.label}</span>
// //   );
// // }

// // function Toast({ msg, type, visible }) {
// //   const colors = { success: "#0F6E56", draft: "#533AB7", error: "#A32D2D" };
// //   return (
// //     <div style={{
// //       position: "fixed", bottom: 28, left: "50%",
// //       transform: `translateX(-50%) translateY(${visible ? 0 : 80}px)`,
// //       background: colors[type] || "#2C2C2A",
// //       color: "#fff", padding: "11px 22px", borderRadius: 10,
// //       fontSize: 13, fontWeight: 600, zIndex: 9999,
// //       transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
// //       boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
// //       display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap",
// //     }}>{msg}</div>
// //   );
// // }

// // function MultiStateSelect({ value, onChange, disabled }) {
// //   const [open, setOpen] = useState(false);
// //   const ref = useRef();

// //   useEffect(() => {
// //     const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
// //     document.addEventListener("mousedown", handler);
// //     return () => document.removeEventListener("mousedown", handler);
// //   }, []);

// //   const toggle = (s) => {
// //     if (disabled) return;
// //     const next = value.includes(s) ? value.filter(x => x !== s) : [...value, s];
// //     onChange(next);
// //   };

// //   const selectAll = () => { if (!disabled) onChange([...ALL_STATES]); };
// //   const clearAll  = () => { if (!disabled) onChange([]); };

// //   return (
// //     <div ref={ref} style={{ position: "relative" }}>
// //       <div
// //         onClick={() => !disabled && setOpen(o => !o)}
// //         style={{
// //           border: `1.5px solid ${value.length > 0 ? "#0F6E56" : "#D3D1C7"}`,
// //           borderRadius: 8, padding: "9px 36px 9px 14px",
// //           fontSize: 13, color: value.length ? "#2C2C2A" : "#888780",
// //           background: disabled ? "#F1EFE8" : "#fff",
// //           cursor: disabled ? "not-allowed" : "pointer",
// //           minHeight: 40, display: "flex", alignItems: "center", flexWrap: "wrap", gap: 4,
// //           transition: "border-color 0.15s",
// //           userSelect: "none",
// //         }}
// //       >
// //         {value.length === 0 && <span>— Select states —</span>}
// //         {value.length > 0 && value.slice(0, 3).map(s => (
// //           <span key={s} style={{
// //             background: "#E1F5EE", color: "#0F6E56", fontSize: 11, fontWeight: 600,
// //             padding: "2px 8px", borderRadius: 20,
// //           }}>{s}</span>
// //         ))}
// //         {value.length > 3 && (
// //           <span style={{ fontSize: 11, color: "#888780", fontWeight: 600 }}>
// //             +{value.length - 3} more
// //           </span>
// //         )}
// //         <span style={{
// //           position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
// //           color: "#888780", fontSize: 14, pointerEvents: "none",
// //         }}>▾</span>
// //       </div>

// //       {open && (
// //         <div style={{
// //           position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0,
// //           background: "#fff", border: "1.5px solid #D3D1C7",
// //           borderRadius: 10, zIndex: 200, boxShadow: "0 8px 28px rgba(0,0,0,0.12)",
// //           maxHeight: 260, overflow: "hidden", display: "flex", flexDirection: "column",
// //         }}>
// //           <div style={{
// //             display: "flex", gap: 8, padding: "8px 12px",
// //             borderBottom: "1px solid #F1EFE8",
// //           }}>
// //             <button onClick={selectAll} style={{
// //               flex: 1, padding: "5px 0", border: "1px solid #D3D1C7",
// //               borderRadius: 6, fontSize: 11, fontWeight: 600,
// //               background: "#F1EFE8", color: "#2C2C2A", cursor: "pointer",
// //             }}>Select All ({ALL_STATES.length})</button>
// //             <button onClick={clearAll} style={{
// //               flex: 1, padding: "5px 0", border: "1px solid #D3D1C7",
// //               borderRadius: 6, fontSize: 11, fontWeight: 600,
// //               background: "#F1EFE8", color: "#2C2C2A", cursor: "pointer",
// //             }}>Clear All</button>
// //           </div>
// //           <div style={{ overflowY: "auto", flex: 1 }}>
// //             {ALL_STATES.map(s => (
// //               <div key={s} onClick={() => toggle(s)} style={{
// //                 display: "flex", alignItems: "center", gap: 10,
// //                 padding: "8px 14px", cursor: "pointer",
// //                 background: value.includes(s) ? "#E1F5EE" : "transparent",
// //                 borderBottom: "0.5px solid #F1EFE8",
// //                 transition: "background 0.1s",
// //               }}>
// //                 <div style={{
// //                   width: 16, height: 16, borderRadius: 4,
// //                   border: `2px solid ${value.includes(s) ? "#0F6E56" : "#D3D1C7"}`,
// //                   background: value.includes(s) ? "#0F6E56" : "#fff",
// //                   display: "flex", alignItems: "center", justifyContent: "center",
// //                   flexShrink: 0, transition: "all 0.12s",
// //                 }}>
// //                   {value.includes(s) && <span style={{ color: "#fff", fontSize: 10, lineHeight: 1 }}>✓</span>}
// //                 </div>
// //                 <span style={{ fontSize: 13, color: "#2C2C2A" }}>{s}</span>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // // ─── SIDEBAR ─────────────────────────────────────────────
// // function Sidebar({ forms, activeId, onSelect }) {
// //   return (
// //     <aside style={{
// //       width: 260, minWidth: 260,
// //       background: "#fff",
// //       borderRight: "1px solid #E8E6DF",
// //       display: "flex", flexDirection: "column",
// //       height: "calc(100vh - 60px)", overflowY: "auto",
// //     }}>
// //       <div style={{ padding: "18px 16px 10px", borderBottom: "1px solid #F1EFE8" }}>
// //         <div style={{
// //           fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
// //           textTransform: "uppercase", color: "#B4B2A9", marginBottom: 10,
// //         }}>Survey Forms</div>
// //         <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
// //           {forms.map(f => (
// //             <div key={f.id} onClick={() => onSelect(f.id)} style={{
// //               padding: "10px 12px", borderRadius: 8, cursor: "pointer",
// //               background: f.id === activeId ? "#E6F1FB" : "transparent",
// //               border: f.id === activeId ? "1px solid #B5D4F4" : "1px solid transparent",
// //               transition: "all 0.13s",
// //             }}>
// //               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
// //                 <div>
// //                   <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A", lineHeight: 1.3 }}>{f.name}</div>
// //                   <div style={{ fontSize: 11, color: "#888780", marginTop: 2 }}>{f.formId} · {f.savedAt}</div>
// //                 </div>
// //                 <Badge status={f.status} />
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       <div style={{ padding: "18px 16px" }}>
// //         <div style={{
// //           fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
// //           textTransform: "uppercase", color: "#B4B2A9", marginBottom: 14,
// //         }}>Workflow</div>
// //         <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
// //           {WORKFLOW_STEPS.map((step, i) => (
// //             <div key={step.key} style={{ display: "flex", gap: 12, paddingBottom: i < 2 ? 16 : 0, position: "relative" }}>
// //               {i < 2 && (
// //                 <div style={{
// //                   position: "absolute", left: 16, top: 32, bottom: 0,
// //                   width: 1.5, background: "#E8E6DF",
// //                 }} />
// //               )}
// //               <div style={{
// //                 width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
// //                 background: STATUS_META[step.key]?.bg || "#F1EFE8",
// //                 border: `2px solid ${STATUS_META[step.key]?.color || "#B4B2A9"}`,
// //                 display: "flex", alignItems: "center", justifyContent: "center",
// //                 fontSize: 14, zIndex: 1,
// //               }}>{step.icon}</div>
// //               <div style={{ paddingTop: 4 }}>
// //                 <div style={{ fontSize: 12, fontWeight: 700, color: "#2C2C2A" }}>{step.label}</div>
// //                 <div style={{ fontSize: 11, color: "#888780", marginTop: 1 }}>{step.desc}</div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </aside>
// //   );
// // }

// // // ─── SECTION TOGGLE CARD ────────────────────────────────
// // function SectionToggleCard({ sections, enabled, onChange, disabled }) {
// //   const toggleAll = () => {
// //     if (disabled) return;
// //     onChange(enabled.length === SECTIONS.length ? [] : SECTIONS.map(s => s.id));
// //   };
// //   const toggle = (id) => {
// //     if (disabled) return;
// //     onChange(enabled.includes(id) ? enabled.filter(x => x !== id) : [...enabled, id]);
// //   };

// //   return (
// //     <div style={{
// //       background: "#fff", border: "1px solid #E8E6DF",
// //       borderRadius: 12, overflow: "hidden", marginBottom: 18,
// //     }}>
// //       <div style={{
// //         padding: "14px 20px", borderBottom: "1px solid #F1EFE8",
// //         display: "flex", alignItems: "center", justifyContent: "space-between",
// //         background: "#FAFAF8",
// //       }}>
// //         <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
// //           <div style={{
// //             width: 28, height: 28, borderRadius: 7,
// //             background: "#E1F5EE", display: "flex", alignItems: "center",
// //             justifyContent: "center", fontSize: 14,
// //           }}>☑️</div>
// //           <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A", fontFamily: "inherit" }}>
// //             Sections Included
// //           </span>
// //         </div>
// //         <button onClick={toggleAll} disabled={disabled} style={{
// //           padding: "5px 12px", border: "1px solid #D3D1C7",
// //           borderRadius: 6, fontSize: 11, fontWeight: 600,
// //           background: "#F1EFE8", color: "#444441",
// //           cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1,
// //         }}>
// //           {enabled.length === SECTIONS.length ? "Deselect All" : "Select All"}
// //         </button>
// //       </div>
// //       <div style={{ padding: "18px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
// //         {SECTIONS.map(s => {
// //           const on = enabled.includes(s.id);
// //           return (
// //             <div key={s.id} onClick={() => toggle(s.id)} style={{
// //               display: "flex", alignItems: "center", gap: 10,
// //               padding: "10px 14px", borderRadius: 8, cursor: disabled ? "not-allowed" : "pointer",
// //               border: `1.5px solid ${on ? s.color + "55" : "#E8E6DF"}`,
// //               background: on ? s.bg : "#FAFAF8",
// //               transition: "all 0.13s",
// //             }}>
// //               <div style={{
// //                 width: 18, height: 18, borderRadius: 5,
// //                 border: `2px solid ${on ? s.color : "#D3D1C7"}`,
// //                 background: on ? s.color : "#fff",
// //                 display: "flex", alignItems: "center", justifyContent: "center",
// //                 flexShrink: 0, transition: "all 0.12s",
// //               }}>
// //                 {on && <span style={{ color: "#fff", fontSize: 11 }}>✓</span>}
// //               </div>
// //               <div>
// //                 <div style={{ fontSize: 12, fontWeight: 600, color: on ? s.color : "#444441" }}>{s.label}</div>
// //                 <div style={{ fontSize: 10, color: "#888780" }}>{s.annexure}</div>
// //               </div>
// //             </div>
// //           );
// //         })}
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── FIELD PREVIEW ROWS ─────────────────────────────────
// // function FieldPreview({ label, type, options, required }) {
// //   return (
// //     <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 8, padding: "8px 0", borderBottom: "0.5px solid #F1EFE8", alignItems: "center" }}>
// //       <div style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A" }}>
// //         {label}{required && <span style={{ color: "#A32D2D", marginLeft: 2 }}>*</span>}
// //       </div>
// //       <div style={{
// //         fontSize: 11, color: "#888780",
// //         background: "#F1EFE8", borderRadius: 6, padding: "4px 10px",
// //         fontStyle: "italic",
// //       }}>{type}{options ? ` — ${options}` : ""}</div>
// //     </div>
// //   );
// // }

// // function SectionFieldCard({ section }) {
// //   const fieldMap = {
// //     ifmis: [
// //       { label: "State", type: "Dropdown", options: "All 28 States + UTs", required: true },
// //       { label: "IFMIS Access Available", type: "Radio", options: "Yes / No / Partial", required: true },
// //       { label: "Nature / Remarks", type: "Textarea", options: "max 1,000 chars" },
// //       { label: "Audit Action Required", type: "Textarea", options: "max 1,000 chars" },
// //     ],
// //     ehrms: [
// //       { label: "e-HRMS Implemented", type: "Radio", options: "Yes / No / Partial", required: true },
// //       { label: "A&E Access Level", type: "Dropdown", options: "Full / View-only / Partial / None / Request Placed / Data Dump" },
// //       { label: "Nature of Access / Remarks", type: "Textarea", options: "max 1,000 chars" },
// //       { label: "Audit Action Required", type: "Textarea", options: "max 1,000 chars" },
// //     ],
// //     wamis: [
// //       { label: "WAMIS Status", type: "Radio", options: "Implemented / Partial / No / Trial", required: true },
// //       { label: "A&E Access to WAMIS", type: "Dropdown", options: "Full / View Only / Partial / No Access / Data Dump" },
// //       { label: "Nature of Data Available", type: "Textarea", options: "max 1,000 chars" },
// //     ],
// //     evoucher: [
// //       { label: "Overall Voucher Status", type: "Radio", options: "Fully e-Voucher / Mixed / Fully Physical", required: true },
// //       { label: "Type Prevalent", type: "Checkbox", options: "e-Voucher / Physical / Both" },
// //       { label: "System / Portal Used", type: "Text Input", options: "max 255 chars" },
// //       { label: "Digital Signature Status", type: "Dropdown", options: "Yes-All / Yes-Partial / Not Implemented / Planned" },
// //       { label: "Digital Signature Remarks", type: "Textarea", options: "max 1,000 chars" },
// //     ],
// //   };

// //   const fields = fieldMap[section.id] || [];

// //   return (
// //     <div style={{
// //       background: "#fff", border: "1px solid #E8E6DF",
// //       borderRadius: 12, overflow: "hidden", marginBottom: 14,
// //     }}>
// //       <div style={{
// //         padding: "12px 20px",
// //         borderBottom: "1px solid #F1EFE8",
// //         background: "#FAFAF8",
// //         display: "flex", alignItems: "center", gap: 10,
// //       }}>
// //         <div style={{
// //           width: 10, height: 10, borderRadius: "50%",
// //           background: section.color,
// //         }} />
// //         <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>{section.label}</span>
// //         <span style={{ fontSize: 10, color: "#888780", marginLeft: "auto", background: section.bg, color: section.color, padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>
// //           {fields.length} fields
// //         </span>
// //       </div>
// //       <div style={{ padding: "4px 20px 12px" }}>
// //         {fields.map((f, i) => <FieldPreview key={i} {...f} />)}
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── MAIN EDITOR ─────────────────────────────────────────
// // function Editor({ form, onUpdate, onSaveDraft, onPublish, onClone, showToast }) {
// //   const isLocked = form.status === "published" || form.status === "superseded" || form.status === "archived";
// //   const [publishConfirm, setPublishConfirm] = useState(false);

// //   const canPublish = form.states.length > 0 && form.sections.length > 0 && !isLocked;

// //   const handlePublish = () => {
// //     if (!canPublish) return;
// //     if (!publishConfirm) { setPublishConfirm(true); return; }
// //     onPublish(form.id);
// //     setPublishConfirm(false);
// //   };

// //   return (
// //     <div style={{
// //       flex: 1, overflowY: "auto", padding: "28px 32px",
// //       maxWidth: 860, width: "100%",
// //     }}>
// //       {/* Header */}
// //       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, gap: 16, flexWrap: "wrap" }}>
// //         <div>
// //           <div style={{ fontSize: 11, color: "#888780", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>
// //             Form Builder · {form.formId}
// //           </div>
// //           <h1 style={{
// //             fontSize: 22, fontWeight: 800, color: "#2C2C2A",
// //             fontFamily: "Georgia, 'Times New Roman', serif", margin: 0,
// //           }}>{form.name}</h1>
// //           <div style={{ fontSize: 12, color: "#888780", marginTop: 4 }}>
// //             Created {form.createdAt} · Last saved {form.savedAt}
// //           </div>
// //         </div>
// //         <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
// //           <Badge status={form.status} />
// //           {isLocked && (
// //             <button onClick={() => onClone(form.id)} style={{
// //               padding: "8px 16px", borderRadius: 8, border: "1.5px solid #D3D1C7",
// //               background: "#F1EFE8", fontSize: 12, fontWeight: 700,
// //               color: "#444441", cursor: "pointer",
// //             }}>🔀 Clone Version</button>
// //           )}
// //           {!isLocked && (
// //             <>
// //               <button onClick={() => onSaveDraft(form.id)} style={{
// //                 padding: "8px 16px", borderRadius: 8,
// //                 background: "#EEEDFE", color: "#533AB7",
// //                 border: "1.5px solid #AFA9EC",
// //                 fontSize: 12, fontWeight: 700, cursor: "pointer",
// //               }}>💾 Save Draft</button>
// //               <button
// //                 onClick={handlePublish}
// //                 disabled={!canPublish}
// //                 style={{
// //                   padding: "8px 18px", borderRadius: 8,
// //                   background: canPublish ? (publishConfirm ? "#A32D2D" : "#0F6E56") : "#D3D1C7",
// //                   color: canPublish ? "#fff" : "#888780",
// //                   border: "none", fontSize: 12, fontWeight: 700,
// //                   cursor: canPublish ? "pointer" : "not-allowed",
// //                   transition: "background 0.15s",
// //                 }}>
// //                 {publishConfirm ? "⚠️ Confirm Publish?" : "🚀 Publish Form"}
// //               </button>
// //             </>
// //           )}
// //         </div>
// //       </div>

// //       {/* Lock notice */}
// //       {isLocked && (
// //         <div style={{
// //           background: "#FAEEDA", border: "1px solid #FAC775",
// //           borderRadius: 10, padding: "12px 18px", marginBottom: 20,
// //           fontSize: 13, color: "#633806", fontWeight: 500,
// //           display: "flex", alignItems: "center", gap: 10,
// //         }}>
// //           🔒 This form is <strong>{form.status}</strong> and cannot be edited. Use "Clone Version" to create an editable copy.
// //         </div>
// //       )}

// //       {/* Form Info Card */}
// //       <div style={{
// //         background: "#fff", border: "1px solid #E8E6DF",
// //         borderRadius: 12, overflow: "hidden", marginBottom: 18,
// //       }}>
// //         <div style={{
// //           padding: "14px 20px", borderBottom: "1px solid #F1EFE8",
// //           background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10,
// //         }}>
// //           <div style={{ width: 28, height: 28, borderRadius: 7, background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>ℹ️</div>
// //           <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>Form Information</span>
// //         </div>
// //         <div style={{ padding: "18px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
// //           <div>
// //             <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Form Title *</div>
// //             <input
// //               value={form.name} disabled={isLocked}
// //               onChange={e => onUpdate(form.id, { name: e.target.value })}
// //               style={{
// //                 width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7",
// //                 borderRadius: 8, fontSize: 13, color: "#2C2C2A",
// //                 background: isLocked ? "#F1EFE8" : "#fff",
// //               }}
// //             />
// //           </div>
// //           <div>
// //             <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Survey Year</div>
// //             <input
// //               value={form.surveyYear} disabled={isLocked}
// //               onChange={e => onUpdate(form.id, { surveyYear: e.target.value })}
// //               style={{
// //                 width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7",
// //                 borderRadius: 8, fontSize: 13, color: "#2C2C2A",
// //                 background: isLocked ? "#F1EFE8" : "#fff",
// //               }}
// //             />
// //           </div>
// //           <div style={{ gridColumn: "1 / -1" }}>
// //             <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Description / Instructions</div>
// //             <textarea
// //               value={form.description} disabled={isLocked}
// //               onChange={e => onUpdate(form.id, { description: e.target.value })}
// //               rows={2}
// //               style={{
// //                 width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7",
// //                 borderRadius: 8, fontSize: 13, color: "#2C2C2A",
// //                 background: isLocked ? "#F1EFE8" : "#fff",
// //                 resize: "vertical", fontFamily: "inherit",
// //               }}
// //             />
// //           </div>
// //         </div>
// //       </div>

// //       {/* State Assignment */}
// //       <div style={{
// //         background: "#fff", border: `1.5px solid ${form.states.length > 0 ? "#9FE1CB" : "#E8E6DF"}`,
// //         borderRadius: 12, overflow: "visible", marginBottom: 18,
// //       }}>
// //         <div style={{
// //           padding: "14px 20px", borderBottom: "1px solid #F1EFE8",
// //           background: form.states.length > 0 ? "#E1F5EE" : "#FAFAF8",
// //           display: "flex", alignItems: "center", gap: 10,
// //         }}>
// //           <div style={{ width: 28, height: 28, borderRadius: 7, background: "#E1F5EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>📍</div>
// //           <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>State Assignment</span>
// //           <span style={{ marginLeft: "auto", fontSize: 12, color: form.states.length > 0 ? "#0F6E56" : "#A32D2D", fontWeight: 600 }}>
// //             {form.states.length > 0
// //               ? `✓ ${form.states.length} state${form.states.length > 1 ? "s" : ""} selected`
// //               : "⚠ No state selected — Publish disabled"}
// //           </span>
// //         </div>
// //         <div style={{ padding: "16px 20px" }}>
// //           <MultiStateSelect
// //             value={form.states}
// //             onChange={val => onUpdate(form.id, { states: val })}
// //             disabled={isLocked}
// //           />
// //           {form.states.length > 0 && (
// //             <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 }}>
// //               {form.states.map(s => (
// //                 <span key={s} style={{
// //                   fontSize: 11, fontWeight: 600, background: "#E1F5EE",
// //                   color: "#0F6E56", padding: "3px 10px", borderRadius: 20,
// //                 }}>{s}</span>
// //               ))}
// //             </div>
// //           )}
// //         </div>
// //       </div>

// //       {/* Section Configuration */}
// //       <SectionToggleCard
// //         sections={SECTIONS}
// //         enabled={form.sections}
// //         onChange={val => onUpdate(form.id, { sections: val })}
// //         disabled={isLocked}
// //       />

// //       {/* Field Previews for enabled sections */}
// //       {form.sections.length > 0 && (
// //         <div>
// //           <div style={{
// //             fontSize: 11, fontWeight: 700, color: "#B4B2A9",
// //             letterSpacing: "0.08em", textTransform: "uppercase",
// //             marginBottom: 12,
// //           }}>Field Preview — Enabled Sections</div>
// //           {SECTIONS.filter(s => form.sections.includes(s.id)).map(s => (
// //             <SectionFieldCard key={s.id} section={s} />
// //           ))}
// //           {/* Submission Details always shown */}
// //           <div style={{
// //             background: "#fff", border: "1px solid #E8E6DF",
// //             borderRadius: 12, overflow: "hidden", marginBottom: 14,
// //           }}>
// //             <div style={{
// //               padding: "12px 20px", borderBottom: "1px solid #F1EFE8",
// //               background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10,
// //             }}>
// //               <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#185FA5" }} />
// //               <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>Submission Details</span>
// //               <span style={{ marginLeft: "auto", fontSize: 10, color: "#185FA5", background: "#E6F1FB", padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>Always Included</span>
// //             </div>
// //             <div style={{ padding: "4px 20px 12px" }}>
// //               {[
// //                 { label: "Officer Name", type: "Text Input", options: "required", required: true },
// //                 { label: "Designation", type: "Text Input", options: "optional" },
// //                 { label: "Office / A&E Branch", type: "Text Input", options: "optional" },
// //                 { label: "Date of Submission", type: "Date Picker", options: "no future date · required", required: true },
// //                 { label: "Email Address", type: "Email", options: "RFC 5322 validation" },
// //                 { label: "Phone / Extension", type: "Tel Input", options: "optional" },
// //                 { label: "Additional Remarks", type: "Textarea", options: "max 1,000 chars" },
// //               ].map((f, i) => <FieldPreview key={i} {...f} />)}
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       <div style={{ height: 40 }} />
// //     </div>
// //   );
// // }

// // // ─── TOP BAR ─────────────────────────────────────────────
// // function TopBar({ onNewForm, onTabChange, activeTab }) {
// //   return (
// //     <header style={{
// //       height: 60, background: "#fff",
// //       borderBottom: "1px solid #E8E6DF",
// //       display: "flex", alignItems: "center",
// //       justifyContent: "space-between", padding: "0 24px",
// //       position: "sticky", top: 0, zIndex: 100,
// //     }}>
// //       <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
// //         <div style={{
// //           width: 36, height: 36, borderRadius: 9,
// //           background: "linear-gradient(135deg, #185FA5 0%, #0F6E56 100%)",
// //           display: "flex", alignItems: "center", justifyContent: "center",
// //           color: "#fff", fontSize: 13, fontWeight: 800, letterSpacing: "-0.5px",
// //           fontFamily: "Georgia, serif",
// //         }}>GA</div>
// //         <div>
// //           <div style={{ fontSize: 15, fontWeight: 700, color: "#2C2C2A", lineHeight: 1.2, fontFamily: "Georgia, serif" }}>
// //             GA Wing Survey Portal
// //           </div>
// //           <div style={{ fontSize: 10, color: "#888780" }}>Ministry of Finance · IT Systems Access · 2026-27</div>
// //         </div>
// //       </div>

// //       <div style={{
// //         display: "flex", gap: 3, background: "#F1EFE8",
// //         borderRadius: 8, padding: 3,
// //       }}>
// //         {["builder", "user", "dashboard"].map(tab => (
// //           <button key={tab} onClick={() => onTabChange(tab)} style={{
// //             padding: "6px 14px", borderRadius: 6, border: "none",
// //             background: activeTab === tab ? "#fff" : "transparent",
// //             color: activeTab === tab ? "#185FA5" : "#888780",
// //             fontSize: 12, fontWeight: activeTab === tab ? 700 : 500,
// //             cursor: "pointer", transition: "all 0.13s",
// //             boxShadow: activeTab === tab ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
// //           }}>
// //             {tab === "builder" ? "🛠 Form Builder" : tab === "user" ? "👁 User View" : "📊 Dashboard"}
// //           </button>
// //         ))}
// //       </div>

// //       <button onClick={onNewForm} style={{
// //         display: "flex", alignItems: "center", gap: 6,
// //         padding: "8px 16px", borderRadius: 8,
// //         background: "#185FA5", color: "#fff",
// //         border: "none", fontSize: 12, fontWeight: 700,
// //         cursor: "pointer",
// //       }}>＋ New Form</button>
// //     </header>
// //   );
// // }

// // // ─── ROOT APP ─────────────────────────────────────────────
// // export default function GAWingFormBuilder() {
// //   const [forms, setForms] = useState(INITIAL_FORMS);
// //   const [activeId, setActiveId] = useState(1);
// //   const [activeTab, setActiveTab] = useState("builder");
// //   const [toast, setToast] = useState({ msg: "", type: "", visible: false });
// //   const toastRef = useRef();

// //   const showToast = (msg, type = "success") => {
// //     setToast({ msg, type, visible: true });
// //     clearTimeout(toastRef.current);
// //     toastRef.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2800);
// //   };

// //   const activeForm = forms.find(f => f.id === activeId);

// //   const handleUpdate = (id, patch) => {
// //     setForms(fs => fs.map(f => f.id === id ? { ...f, ...patch, savedAt: "just now" } : f));
// //   };

// //   const handleSaveDraft = (id) => {
// //     setForms(fs => fs.map(f => f.id === id ? { ...f, status: "draft", savedAt: "just now" } : f));
// //     showToast("💾 Saved as draft", "draft");
// //   };

// //   const handlePublish = (id) => {
// //     const f = forms.find(x => x.id === id);
// //     // Supersede existing published forms for same states
// //     setForms(fs => fs.map(frm => {
// //       if (frm.id === id) return { ...frm, status: "published", savedAt: "just now" };
// //       if (frm.status === "published" && frm.states.some(s => f.states.includes(s))) {
// //         return { ...frm, status: "superseded" };
// //       }
// //       return frm;
// //     }));
// //     showToast(`🚀 Published for ${f.states.length} state${f.states.length > 1 ? "s" : ""}!`, "success");
// //   };

// //   const handleClone = (id) => {
// //     const f = forms.find(x => x.id === id);
// //     const newId = Date.now();
// //     const newForm = {
// //       ...f, id: newId,
// //       name: `${f.name} (Copy)`,
// //       status: "draft", savedAt: "just now",
// //       states: [],
// //       formId: `GAW-CLONE-${newId.toString().slice(-4)}`,
// //       createdAt: "Today",
// //     };
// //     setForms(fs => [newForm, ...fs]);
// //     setActiveId(newId);
// //     showToast("🔀 Cloned to new draft", "draft");
// //   };

// //   const handleNewForm = () => {
// //     const newId = Date.now();
// //     const newForm = {
// //       id: newId,
// //       name: `New Survey Form ${forms.length + 1}`,
// //       sections: ["ehrms", "ifmis"],
// //       states: [], status: "draft",
// //       surveyYear: "2026-27",
// //       description: "",
// //       savedAt: "just now",
// //       createdAt: "Today",
// //       formId: `GAW-NEW-${newId.toString().slice(-4)}`,
// //     };
// //     setForms(fs => [newForm, ...fs]);
// //     setActiveId(newId);
// //     showToast("✚ New form created", "draft");
// //   };

// //   return (
// //     <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#F7F5EF", minHeight: "100vh" }}>
// //       <TopBar onNewForm={handleNewForm} onTabChange={setActiveTab} activeTab={activeTab} />

// //       {activeTab === "builder" && (
// //         <div style={{ display: "flex", height: "calc(100vh - 60px)" }}>
// //           <Sidebar forms={forms} activeId={activeId} onSelect={setActiveId} />
// //           {activeForm && (
// //             <Editor
// //               form={activeForm}
// //               onUpdate={handleUpdate}
// //               onSaveDraft={handleSaveDraft}
// //               onPublish={handlePublish}
// //               onClone={handleClone}
// //               showToast={showToast}
// //             />
// //           )}
// //         </div>
// //       )}

// //       {activeTab === "user" && (
// //         <div style={{
// //           display: "flex", alignItems: "center", justifyContent: "center",
// //           height: "calc(100vh - 60px)",
// //           flexDirection: "column", gap: 12,
// //           color: "#888780", fontSize: 14,
// //         }}>
// //           <div style={{ fontSize: 40 }}>📋</div>
// //           <div style={{ fontWeight: 700, color: "#2C2C2A", fontSize: 16 }}>User View — Module 1</div>
// //           <div style={{ fontSize: 13 }}>Coming in next step — State Officer survey form</div>
// //         </div>
// //       )}

// //       {activeTab === "dashboard" && (
// //         <div style={{
// //           display: "flex", alignItems: "center", justifyContent: "center",
// //           height: "calc(100vh - 60px)",
// //           flexDirection: "column", gap: 12,
// //           color: "#888780", fontSize: 14,
// //         }}>
// //           <div style={{ fontSize: 40 }}>📊</div>
// //           <div style={{ fontWeight: 700, color: "#2C2C2A", fontSize: 16 }}>Analytics Dashboard — Module 3</div>
// //           <div style={{ fontSize: 13 }}>Coming in next step — Real-time response analytics</div>
// //         </div>
// //       )}

// //       <Toast msg={toast.msg} type={toast.type} visible={toast.visible} />
// //     </div>
// //   );
// // }
























// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //



// // phase 2 of devlopment in which i had added in slection option that what the admin is goin to create and select the section 



// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //









// // import { useState, useEffect, useRef } from "react";

// // // ─── DATA ────────────────────────────────────────────────
// // const ALL_STATES = [
// //   "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
// //   "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
// //   "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
// //   "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
// //   "Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
// //   "Delhi (UT)","Jammu & Kashmir (UT)","Ladakh (UT)","Puducherry (UT)",
// // ];

// // const SECTIONS = [
// //   { id: "ifmis",    label: "IFMIS (Annexure I)",     annexure: "Annexure I",   color: "#185FA5", bg: "#E6F1FB" },
// //   { id: "ehrms",    label: "e-HRMS (Annexure III)",  annexure: "Annexure III", color: "#0F6E56", bg: "#E1F5EE" },
// //   { id: "wamis",    label: "WAMIS (Annexure IV)",    annexure: "Annexure IV",  color: "#854F0B", bg: "#FAEEDA" },
// //   { id: "evoucher", label: "e-Voucher (Annexure V)", annexure: "Annexure V",   color: "#533AB7", bg: "#EEEDFE" },
// // ];

// // const STATUS_META = {
// //   draft:      { label: "Draft",      color: "#533AB7", bg: "#EEEDFE" },
// //   review:     { label: "In Review",  color: "#854F0B", bg: "#FAEEDA" },
// //   published:  { label: "Published",  color: "#0F6E56", bg: "#E1F5EE" },
// //   superseded: { label: "Superseded", color: "#5F5E5A", bg: "#F1EFE8" },
// //   archived:   { label: "Archived",   color: "#5F5E5A", bg: "#D3D1C7" },
// // };

// // const WORKFLOW_STEPS = [
// //   { key: "draft",     icon: "✏️", label: "Draft",     desc: "Create & configure form" },
// //   { key: "review",    icon: "🔍", label: "Review",    desc: "Preview & verify fields" },
// //   { key: "published", icon: "🚀", label: "Published", desc: "Live for assigned states" },
// // ];

// // const INITIAL_FORMS = [
// //   {
// //     id: 1, name: "IT Systems Survey 2026-27",
// //     sections: ["ifmis","ehrms","wamis","evoucher"],
// //     states: ["Maharashtra","Karnataka"],
// //     status: "published", surveyYear: "2026-27",
// //     description: "Annual IT systems access survey for all A&E offices.",
// //     savedAt: "2 min ago", createdAt: "May 18, 2026", formId: "GAW-2026-001",
// //   },
// //   {
// //     id: 2, name: "WAMIS Status Check",
// //     sections: ["wamis","evoucher"],
// //     states: [],
// //     status: "draft", surveyYear: "2026-27",
// //     description: "Focus survey on WAMIS rollout status.",
// //     savedAt: "1 hr ago", createdAt: "May 20, 2026", formId: "GAW-2026-002",
// //   },
// //   {
// //     id: 3, name: "e-HRMS Access Review",
// //     sections: ["ehrms"],
// //     states: ["Telangana"],
// //     status: "review", surveyYear: "2025-26",
// //     description: "e-HRMS integration status across southern states.",
// //     savedAt: "3 days ago", createdAt: "May 10, 2026", formId: "GAW-2025-003",
// //   },
// // ];

// // // ─── HELPERS ─────────────────────────────────────────────
// // function Badge({ status }) {
// //   const m = STATUS_META[status] || STATUS_META.draft;
// //   return (
// //     <span style={{
// //       fontSize: 10, fontWeight: 700, letterSpacing: "0.06em",
// //       padding: "2px 9px", borderRadius: 20,
// //       background: m.bg, color: m.color,
// //       textTransform: "uppercase", whiteSpace: "nowrap",
// //     }}>{m.label}</span>
// //   );
// // }

// // function Toast({ msg, type, visible }) {
// //   const colors = { success: "#0F6E56", draft: "#533AB7", error: "#A32D2D" };
// //   return (
// //     <div style={{
// //       position: "fixed", bottom: 28, left: "50%",
// //       transform: `translateX(-50%) translateY(${visible ? 0 : 80}px)`,
// //       background: colors[type] || "#2C2C2A",
// //       color: "#fff", padding: "11px 22px", borderRadius: 10,
// //       fontSize: 13, fontWeight: 600, zIndex: 9999,
// //       transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
// //       boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
// //       display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap",
// //     }}>{msg}</div>
// //   );
// // }

// // function MultiStateSelect({ value, onChange, disabled }) {
// //   const [open, setOpen] = useState(false);
// //   const ref = useRef();

// //   useEffect(() => {
// //     const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
// //     document.addEventListener("mousedown", handler);
// //     return () => document.removeEventListener("mousedown", handler);
// //   }, []);

// //   const toggle = (s) => {
// //     if (disabled) return;
// //     const next = value.includes(s) ? value.filter(x => x !== s) : [...value, s];
// //     onChange(next);
// //   };

// //   const selectAll = () => { if (!disabled) onChange([...ALL_STATES]); };
// //   const clearAll  = () => { if (!disabled) onChange([]); };

// //   return (
// //     <div ref={ref} style={{ position: "relative" }}>
// //       <div
// //         onClick={() => !disabled && setOpen(o => !o)}
// //         style={{
// //           border: `1.5px solid ${value.length > 0 ? "#0F6E56" : "#D3D1C7"}`,
// //           borderRadius: 8, padding: "9px 36px 9px 14px",
// //           fontSize: 13, color: value.length ? "#2C2C2A" : "#888780",
// //           background: disabled ? "#F1EFE8" : "#fff",
// //           cursor: disabled ? "not-allowed" : "pointer",
// //           minHeight: 40, display: "flex", alignItems: "center", flexWrap: "wrap", gap: 4,
// //           transition: "border-color 0.15s",
// //           userSelect: "none",
// //         }}
// //       >
// //         {value.length === 0 && <span>— Select states —</span>}
// //         {value.length > 0 && value.slice(0, 3).map(s => (
// //           <span key={s} style={{
// //             background: "#E1F5EE", color: "#0F6E56", fontSize: 11, fontWeight: 600,
// //             padding: "2px 8px", borderRadius: 20,
// //           }}>{s}</span>
// //         ))}
// //         {value.length > 3 && (
// //           <span style={{ fontSize: 11, color: "#888780", fontWeight: 600 }}>
// //             +{value.length - 3} more
// //           </span>
// //         )}
// //         <span style={{
// //           position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
// //           color: "#888780", fontSize: 14, pointerEvents: "none",
// //         }}>▾</span>
// //       </div>

// //       {open && (
// //         <div style={{
// //           position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0,
// //           background: "#fff", border: "1.5px solid #D3D1C7",
// //           borderRadius: 10, zIndex: 200, boxShadow: "0 8px 28px rgba(0,0,0,0.12)",
// //           maxHeight: 260, overflow: "hidden", display: "flex", flexDirection: "column",
// //         }}>
// //           <div style={{
// //             display: "flex", gap: 8, padding: "8px 12px",
// //             borderBottom: "1px solid #F1EFE8",
// //           }}>
// //             <button onClick={selectAll} style={{
// //               flex: 1, padding: "5px 0", border: "1px solid #D3D1C7",
// //               borderRadius: 6, fontSize: 11, fontWeight: 600,
// //               background: "#F1EFE8", color: "#2C2C2A", cursor: "pointer",
// //             }}>Select All ({ALL_STATES.length})</button>
// //             <button onClick={clearAll} style={{
// //               flex: 1, padding: "5px 0", border: "1px solid #D3D1C7",
// //               borderRadius: 6, fontSize: 11, fontWeight: 600,
// //               background: "#F1EFE8", color: "#2C2C2A", cursor: "pointer",
// //             }}>Clear All</button>
// //           </div>
// //           <div style={{ overflowY: "auto", flex: 1 }}>
// //             {ALL_STATES.map(s => (
// //               <div key={s} onClick={() => toggle(s)} style={{
// //                 display: "flex", alignItems: "center", gap: 10,
// //                 padding: "8px 14px", cursor: "pointer",
// //                 background: value.includes(s) ? "#E1F5EE" : "transparent",
// //                 borderBottom: "0.5px solid #F1EFE8",
// //                 transition: "background 0.1s",
// //               }}>
// //                 <div style={{
// //                   width: 16, height: 16, borderRadius: 4,
// //                   border: `2px solid ${value.includes(s) ? "#0F6E56" : "#D3D1C7"}`,
// //                   background: value.includes(s) ? "#0F6E56" : "#fff",
// //                   display: "flex", alignItems: "center", justifyContent: "center",
// //                   flexShrink: 0, transition: "all 0.12s",
// //                 }}>
// //                   {value.includes(s) && <span style={{ color: "#fff", fontSize: 10, lineHeight: 1 }}>✓</span>}
// //                 </div>
// //                 <span style={{ fontSize: 13, color: "#2C2C2A" }}>{s}</span>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // // ─── SIDEBAR ─────────────────────────────────────────────
// // function Sidebar({ forms, activeId, onSelect }) {
// //   return (
// //     <aside style={{
// //       width: 260, minWidth: 260,
// //       background: "#fff",
// //       borderRight: "1px solid #E8E6DF",
// //       display: "flex", flexDirection: "column",
// //       height: "calc(100vh - 60px)", overflowY: "auto",
// //     }}>
// //       <div style={{ padding: "18px 16px 10px", borderBottom: "1px solid #F1EFE8" }}>
// //         <div style={{
// //           fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
// //           textTransform: "uppercase", color: "#B4B2A9", marginBottom: 10,
// //         }}>Survey Forms</div>
// //         <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
// //           {forms.map(f => (
// //             <div key={f.id} onClick={() => onSelect(f.id)} style={{
// //               padding: "10px 12px", borderRadius: 8, cursor: "pointer",
// //               background: f.id === activeId ? "#E6F1FB" : "transparent",
// //               border: f.id === activeId ? "1px solid #B5D4F4" : "1px solid transparent",
// //               transition: "all 0.13s",
// //             }}>
// //               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
// //                 <div>
// //                   <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A", lineHeight: 1.3 }}>{f.name}</div>
// //                   <div style={{ fontSize: 11, color: "#888780", marginTop: 2 }}>{f.formId} · {f.savedAt}</div>
// //                 </div>
// //                 <Badge status={f.status} />
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       <div style={{ padding: "18px 16px" }}>
// //         <div style={{
// //           fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
// //           textTransform: "uppercase", color: "#B4B2A9", marginBottom: 14,
// //         }}>Workflow</div>
// //         <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
// //           {WORKFLOW_STEPS.map((step, i) => (
// //             <div key={step.key} style={{ display: "flex", gap: 12, paddingBottom: i < 2 ? 16 : 0, position: "relative" }}>
// //               {i < 2 && (
// //                 <div style={{
// //                   position: "absolute", left: 16, top: 32, bottom: 0,
// //                   width: 1.5, background: "#E8E6DF",
// //                 }} />
// //               )}
// //               <div style={{
// //                 width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
// //                 background: STATUS_META[step.key]?.bg || "#F1EFE8",
// //                 border: `2px solid ${STATUS_META[step.key]?.color || "#B4B2A9"}`,
// //                 display: "flex", alignItems: "center", justifyContent: "center",
// //                 fontSize: 14, zIndex: 1,
// //               }}>{step.icon}</div>
// //               <div style={{ paddingTop: 4 }}>
// //                 <div style={{ fontSize: 12, fontWeight: 700, color: "#2C2C2A" }}>{step.label}</div>
// //                 <div style={{ fontSize: 11, color: "#888780", marginTop: 1 }}>{step.desc}</div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </aside>
// //   );
// // }

// // // ─── DATA TYPE CONFIG ────────────────────────────────────
// // const DATA_TYPES = [
// //   { value: "text",     label: "Text",        placeholder: "eg; Enter text here",        icon: "Aa" },
// //   { value: "number",   label: "Number",      placeholder: "eg; 01",                     icon: "##" },
// //   { value: "integer",  label: "Integer",     placeholder: "eg; 42",                     icon: "1n" },
// //   { value: "decimal",  label: "Decimal",     placeholder: "eg; 3.14",                   icon: "0." },
// //   { value: "percent",  label: "Percentage",  placeholder: "eg; 75.5",                   icon: "%" },
// //   { value: "date",     label: "Date",        placeholder: "eg; DD/MM/YYYY",             icon: "📅" },
// //   { value: "email",    label: "Email",       placeholder: "eg; officer@gov.in",         icon: "@" },
// //   { value: "phone",    label: "Phone / Tel", placeholder: "eg; +91 98765 43210",        icon: "☎" },
// //   { value: "url",      label: "URL / Link",  placeholder: "eg; https://example.gov.in", icon: "🔗" },
// //   { value: "textarea", label: "Long Text",   placeholder: "eg; Enter detailed remarks…","icon": "¶" },
// //   { value: "dropdown", label: "Dropdown",    placeholder: "eg; Select an option",       icon: "▾" },
// //   { value: "radio",    label: "Radio",       placeholder: "eg; Yes / No / Partial",     icon: "◉" },
// //   { value: "checkbox", label: "Checkbox",    placeholder: "eg; Option A / Option B",    icon: "☑" },
// //   { value: "yesno",    label: "Yes / No",    placeholder: "eg; Yes or No",              icon: "Y/N" },
// // ];

// // const CUSTOM_SECTION_COLORS = [
// //   { color: "#185FA5", bg: "#E6F1FB" },
// //   { color: "#0F6E56", bg: "#E1F5EE" },
// //   { color: "#854F0B", bg: "#FAEEDA" },
// //   { color: "#533AB7", bg: "#EEEDFE" },
// //   { color: "#993556", bg: "#FBEAF0" },
// //   { color: "#639922", bg: "#EAF3DE" },
// //   { color: "#A32D2D", bg: "#FCEBEB" },
// //   { color: "#5F5E5A", bg: "#F1EFE8" },
// // ];

// // // ─── CREATE SECTION WIZARD ───────────────────────────────
// // function CreateSectionWizard({ onClose, onAdd }) {
// //   const [step, setStep] = useState(1); // 1=name, 2=columns count, 3=column details
// //   const [sectionName, setSectionName] = useState("");
// //   const [colCount, setColCount] = useState(null);
// //   const [columns, setColumns] = useState([]);
// //   const [colorIdx, setColorIdx] = useState(0);

// //   const handleColCount = (n) => {
// //     setColCount(n);
// //     setColumns(Array.from({ length: n }, () => ({ name: "", dataType: "text" })));
// //     setStep(3);
// //   };

// //   const updateCol = (i, patch) => {
// //     setColumns(cols => cols.map((c, idx) => idx === i ? { ...c, ...patch } : c));
// //   };

// //   const getPlaceholder = (dataType) => {
// //     return DATA_TYPES.find(d => d.value === dataType)?.placeholder || "eg; Enter value";
// //   };

// //   const canFinish = sectionName.trim() && columns.every(c => c.name.trim());

// //   const handleFinish = () => {
// //     const colorPair = CUSTOM_SECTION_COLORS[colorIdx % CUSTOM_SECTION_COLORS.length];
// //     const newSection = {
// //       id: "custom_" + Date.now(),
// //       label: sectionName.trim(),
// //       annexure: "Custom",
// //       color: colorPair.color,
// //       bg: colorPair.bg,
// //       isCustom: true,
// //       columns: columns.map(c => ({
// //         name: c.name.trim(),
// //         dataType: c.dataType,
// //         placeholder: getPlaceholder(c.dataType),
// //       })),
// //     };
// //     onAdd(newSection);
// //     onClose();
// //   };

// //   const overlayStyle = {
// //     position: "fixed", inset: 0, background: "rgba(0,0,0,0.38)",
// //     zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center",
// //   };

// //   const modalStyle = {
// //     background: "#fff", borderRadius: 16, width: 520,
// //     maxWidth: "95vw", boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
// //     overflow: "hidden",
// //   };

// //   return (
// //     <div style={overlayStyle} onClick={e => e.target === e.currentTarget && onClose()}>
// //       <div style={modalStyle}>
// //         {/* Modal Header */}
// //         <div style={{
// //           padding: "18px 24px", borderBottom: "1px solid #F1EFE8",
// //           background: "#FAFAF8", display: "flex", alignItems: "center", justifyContent: "space-between",
// //         }}>
// //           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
// //             <div style={{
// //               width: 32, height: 32, borderRadius: 8, background: "#E6F1FB",
// //               display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
// //             }}>＋</div>
// //             <div>
// //               <div style={{ fontSize: 14, fontWeight: 700, color: "#2C2C2A" }}>Create Custom Section</div>
// //               <div style={{ fontSize: 11, color: "#888780" }}>
// //                 Step {step} of 3 — {step === 1 ? "Name your section" : step === 2 ? "Choose column count" : "Configure columns"}
// //               </div>
// //             </div>
// //           </div>
// //           <button onClick={onClose} style={{
// //             width: 28, height: 28, borderRadius: "50%", border: "none",
// //             background: "#F1EFE8", color: "#888780", cursor: "pointer",
// //             fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center",
// //           }}>×</button>
// //         </div>

// //         {/* Step indicator */}
// //         <div style={{ display: "flex", padding: "0 24px", gap: 0, borderBottom: "1px solid #F1EFE8" }}>
// //           {["Section Name", "No. of Columns", "Column Details"].map((label, i) => (
// //             <div key={i} style={{
// //               flex: 1, padding: "10px 0", textAlign: "center",
// //               fontSize: 11, fontWeight: step === i + 1 ? 700 : 500,
// //               color: step === i + 1 ? "#185FA5" : step > i + 1 ? "#0F6E56" : "#B4B2A9",
// //               borderBottom: step === i + 1 ? "2.5px solid #185FA5" : step > i + 1 ? "2.5px solid #0F6E56" : "2.5px solid transparent",
// //               transition: "all 0.15s",
// //             }}>
// //               {step > i + 1 ? "✓ " : ""}{label}
// //             </div>
// //           ))}
// //         </div>

// //         <div style={{ padding: "24px", maxHeight: "60vh", overflowY: "auto" }}>

// //           {/* STEP 1 — Section Name */}
// //           {step === 1 && (
// //             <div>
// //               <div style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A", marginBottom: 6 }}>
// //                 Section Name *
// //               </div>
// //               <input
// //                 autoFocus
// //                 value={sectionName}
// //                 onChange={e => setSectionName(e.target.value)}
// //                 onKeyDown={e => e.key === "Enter" && sectionName.trim() && setStep(2)}
// //                 placeholder="eg; Infrastructure Details, Budget Info…"
// //                 style={{
// //                   width: "100%", padding: "10px 14px", border: "1.5px solid #D3D1C7",
// //                   borderRadius: 8, fontSize: 13, color: "#2C2C2A",
// //                   outline: "none", boxSizing: "border-box",
// //                 }}
// //               />
// //               <div style={{ fontSize: 11, color: "#888780", marginTop: 8 }}>
// //                 Ye naam section card ka heading banega
// //               </div>

// //               <div style={{ marginTop: 20 }}>
// //                 <div style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A", marginBottom: 10 }}>
// //                   Section Color
// //                 </div>
// //                 <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
// //                   {CUSTOM_SECTION_COLORS.map((c, i) => (
// //                     <div key={i} onClick={() => setColorIdx(i)} style={{
// //                       width: 28, height: 28, borderRadius: "50%",
// //                       background: c.color, cursor: "pointer",
// //                       border: colorIdx === i ? `3px solid #2C2C2A` : "3px solid transparent",
// //                       transition: "border 0.12s",
// //                     }} />
// //                   ))}
// //                 </div>
// //                 <div style={{
// //                   marginTop: 10, padding: "8px 14px", borderRadius: 8,
// //                   background: CUSTOM_SECTION_COLORS[colorIdx].bg,
// //                   border: `1.5px solid ${CUSTOM_SECTION_COLORS[colorIdx].color}55`,
// //                   display: "inline-flex", alignItems: "center", gap: 8,
// //                 }}>
// //                   <div style={{ width: 10, height: 10, borderRadius: "50%", background: CUSTOM_SECTION_COLORS[colorIdx].color }} />
// //                   <span style={{ fontSize: 12, fontWeight: 600, color: CUSTOM_SECTION_COLORS[colorIdx].color }}>
// //                     {sectionName || "Section Preview"}
// //                   </span>
// //                 </div>
// //               </div>

// //               <button
// //                 onClick={() => sectionName.trim() && setStep(2)}
// //                 disabled={!sectionName.trim()}
// //                 style={{
// //                   marginTop: 24, width: "100%", padding: "11px", borderRadius: 8,
// //                   background: sectionName.trim() ? "#185FA5" : "#D3D1C7",
// //                   color: "#fff", border: "none", fontSize: 13, fontWeight: 700,
// //                   cursor: sectionName.trim() ? "pointer" : "not-allowed",
// //                 }}>
// //                 Next →
// //               </button>
// //             </div>
// //           )}

// //           {/* STEP 2 — Column Count */}
// //           {step === 2 && (
// //             <div>
// //               <div style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A", marginBottom: 6 }}>
// //                 Kitane columns chahiye is section mein?
// //               </div>
// //               <div style={{ fontSize: 11, color: "#888780", marginBottom: 18 }}>
// //                 Har column ek input field banega survey form mein
// //               </div>
// //               <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
// //                 {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
// //                   <div key={n} onClick={() => handleColCount(n)} style={{
// //                     padding: "16px 0", textAlign: "center", borderRadius: 10,
// //                     border: "1.5px solid #D3D1C7", cursor: "pointer",
// //                     background: "#FAFAF8",
// //                     transition: "all 0.13s",
// //                     fontSize: 22, fontWeight: 700, color: "#185FA5",
// //                   }}
// //                     onMouseEnter={e => { e.currentTarget.style.background = "#E6F1FB"; e.currentTarget.style.borderColor = "#185FA5"; }}
// //                     onMouseLeave={e => { e.currentTarget.style.background = "#FAFAF8"; e.currentTarget.style.borderColor = "#D3D1C7"; }}
// //                   >
// //                     {n}
// //                     <div style={{ fontSize: 10, color: "#888780", fontWeight: 500, marginTop: 2 }}>
// //                       {n === 1 ? "column" : "columns"}
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //               <button onClick={() => setStep(1)} style={{
// //                 marginTop: 18, padding: "8px 16px", borderRadius: 8,
// //                 border: "1px solid #D3D1C7", background: "#F1EFE8",
// //                 fontSize: 12, fontWeight: 600, color: "#444441", cursor: "pointer",
// //               }}>← Back</button>
// //             </div>
// //           )}

// //           {/* STEP 3 — Column Details */}
// //           {step === 3 && (
// //             <div>
// //               <div style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A", marginBottom: 4 }}>
// //                 {colCount} column{colCount > 1 ? "s" : ""} configure karo
// //               </div>
// //               <div style={{ fontSize: 11, color: "#888780", marginBottom: 18 }}>
// //                 Har column ka naam aur data type set karo
// //               </div>

// //               <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
// //                 {columns.map((col, i) => (
// //                   <div key={i} style={{
// //                     border: "1px solid #E8E6DF", borderRadius: 10,
// //                     overflow: "hidden",
// //                   }}>
// //                     {/* Column header */}
// //                     <div style={{
// //                       padding: "8px 14px", background: "#FAFAF8",
// //                       borderBottom: "1px solid #F1EFE8",
// //                       fontSize: 11, fontWeight: 700, color: "#888780",
// //                       display: "flex", alignItems: "center", gap: 8,
// //                     }}>
// //                       <span style={{
// //                         width: 20, height: 20, borderRadius: "50%",
// //                         background: CUSTOM_SECTION_COLORS[colorIdx].bg,
// //                         color: CUSTOM_SECTION_COLORS[colorIdx].color,
// //                         display: "inline-flex", alignItems: "center", justifyContent: "center",
// //                         fontSize: 10, fontWeight: 800,
// //                       }}>{i + 1}</span>
// //                       Column {i + 1}
// //                     </div>

// //                     <div style={{ padding: "14px" }}>
// //                       {/* Column Name */}
// //                       <div style={{ marginBottom: 10 }}>
// //                         <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>
// //                           Column Name *
// //                         </div>
// //                         <input
// //                           value={col.name}
// //                           onChange={e => updateCol(i, { name: e.target.value })}
// //                           placeholder={`eg; Column ${i + 1} ka naam`}
// //                           style={{
// //                             width: "100%", padding: "8px 12px",
// //                             border: "1.5px solid #D3D1C7", borderRadius: 7,
// //                             fontSize: 13, color: "#2C2C2A", boxSizing: "border-box",
// //                           }}
// //                         />
// //                       </div>

// //                       {/* Data Type */}
// //                       <div style={{ marginBottom: 10 }}>
// //                         <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>
// //                           Data Type *
// //                         </div>
// //                         <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
// //                           {DATA_TYPES.map(dt => (
// //                             <div key={dt.value} onClick={() => updateCol(i, { dataType: dt.value })} style={{
// //                               padding: "6px 8px", borderRadius: 6, cursor: "pointer",
// //                               border: `1.5px solid ${col.dataType === dt.value ? CUSTOM_SECTION_COLORS[colorIdx].color : "#E8E6DF"}`,
// //                               background: col.dataType === dt.value ? CUSTOM_SECTION_COLORS[colorIdx].bg : "#FAFAF8",
// //                               display: "flex", alignItems: "center", gap: 6,
// //                               transition: "all 0.1s",
// //                             }}>
// //                               <span style={{ fontSize: 11, fontWeight: 700, color: col.dataType === dt.value ? CUSTOM_SECTION_COLORS[colorIdx].color : "#888780", minWidth: 16 }}>{dt.icon}</span>
// //                               <span style={{ fontSize: 11, fontWeight: col.dataType === dt.value ? 700 : 500, color: col.dataType === dt.value ? CUSTOM_SECTION_COLORS[colorIdx].color : "#444441" }}>{dt.label}</span>
// //                             </div>
// //                           ))}
// //                         </div>
// //                       </div>

// //                       {/* Live Preview */}
// //                       {col.name && (
// //                         <div style={{ marginTop: 12 }}>
// //                           <div style={{ fontSize: 11, fontWeight: 700, color: "#B4B2A9", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>
// //                             Preview
// //                           </div>
// //                           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
// //                             <span style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A", minWidth: 80 }}>{col.name}</span>
// //                             <input
// //                               readOnly
// //                               value=""
// //                               placeholder={getPlaceholder(col.dataType)}
// //                               style={{
// //                                 flex: 1, padding: "7px 11px",
// //                                 border: "1.5px dashed #D3D1C7", borderRadius: 6,
// //                                 fontSize: 12,
// //                                 color: "transparent",
// //                                 background: "#FAFAF8",
// //                                 fontStyle: "italic",
// //                               }}
// //                             />
// //                           </div>
// //                           <div style={{ marginTop: 4, fontSize: 10, color: "#B4B2A9", fontStyle: "italic" }}>
// //                             ↑ Input box mein faded placeholder: "<span style={{ color: "#B4B2A9" }}>{getPlaceholder(col.dataType)}</span>"
// //                           </div>
// //                         </div>
// //                       )}
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>

// //               <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
// //                 <button onClick={() => setStep(2)} style={{
// //                   padding: "9px 16px", borderRadius: 8,
// //                   border: "1px solid #D3D1C7", background: "#F1EFE8",
// //                   fontSize: 12, fontWeight: 600, color: "#444441", cursor: "pointer",
// //                 }}>← Back</button>
// //                 <button
// //                   onClick={handleFinish}
// //                   disabled={!canFinish}
// //                   style={{
// //                     flex: 1, padding: "11px", borderRadius: 8,
// //                     background: canFinish ? "#0F6E56" : "#D3D1C7",
// //                     color: "#fff", border: "none", fontSize: 13, fontWeight: 700,
// //                     cursor: canFinish ? "pointer" : "not-allowed",
// //                   }}>
// //                   ✓ Create Section
// //                 </button>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── SECTION TOGGLE CARD ────────────────────────────────
// // function SectionToggleCard({ sections, enabled, onChange, disabled, customSections, onAddCustom, onRemoveCustom }) {
// //   const [showWizard, setShowWizard] = useState(false);

// //   const allSections = [...SECTIONS, ...customSections];

// //   const toggleAll = () => {
// //     if (disabled) return;
// //     const allIds = allSections.map(s => s.id);
// //     onChange(enabled.length === allSections.length ? [] : allIds);
// //   };

// //   const toggle = (id) => {
// //     if (disabled) return;
// //     onChange(enabled.includes(id) ? enabled.filter(x => x !== id) : [...enabled, id]);
// //   };

// //   return (
// //     <>
// //       {showWizard && (
// //         <CreateSectionWizard
// //           onClose={() => setShowWizard(false)}
// //           onAdd={(sec) => { onAddCustom(sec); onChange([...enabled, sec.id]); }}
// //         />
// //       )}
// //       <div style={{
// //         background: "#fff", border: "1px solid #E8E6DF",
// //         borderRadius: 12, overflow: "hidden", marginBottom: 18,
// //       }}>
// //         <div style={{
// //           padding: "14px 20px", borderBottom: "1px solid #F1EFE8",
// //           display: "flex", alignItems: "center", justifyContent: "space-between",
// //           background: "#FAFAF8",
// //         }}>
// //           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
// //             <div style={{
// //               width: 28, height: 28, borderRadius: 7,
// //               background: "#E1F5EE", display: "flex", alignItems: "center",
// //               justifyContent: "center", fontSize: 14,
// //             }}>☑️</div>
// //             <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>
// //               Sections Included
// //             </span>
// //             <span style={{ fontSize: 11, color: "#888780" }}>
// //               ({enabled.length}/{allSections.length} selected)
// //             </span>
// //           </div>
// //           <div style={{ display: "flex", gap: 8 }}>
// //             <button onClick={toggleAll} disabled={disabled} style={{
// //               padding: "5px 12px", border: "1px solid #D3D1C7",
// //               borderRadius: 6, fontSize: 11, fontWeight: 600,
// //               background: "#F1EFE8", color: "#444441",
// //               cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1,
// //             }}>
// //               {enabled.length === allSections.length ? "Deselect All" : "Select All"}
// //             </button>
// //             {!disabled && (
// //               <button onClick={() => setShowWizard(true)} style={{
// //                 padding: "5px 12px", border: "1.5px solid #185FA5",
// //                 borderRadius: 6, fontSize: 11, fontWeight: 700,
// //                 background: "#E6F1FB", color: "#185FA5",
// //                 cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
// //               }}>
// //                 ＋ Create Section
// //               </button>
// //             )}
// //           </div>
// //         </div>
// //         <div style={{ padding: "18px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
// //           {allSections.map(s => {
// //             const on = enabled.includes(s.id);
// //             return (
// //               <div key={s.id} style={{
// //                 display: "flex", alignItems: "center", gap: 10,
// //                 padding: "10px 14px", borderRadius: 8,
// //                 border: `1.5px solid ${on ? s.color + "55" : "#E8E6DF"}`,
// //                 background: on ? s.bg : "#FAFAF8",
// //                 transition: "all 0.13s",
// //               }}>
// //                 <div onClick={() => toggle(s.id)} style={{
// //                   width: 18, height: 18, borderRadius: 5,
// //                   border: `2px solid ${on ? s.color : "#D3D1C7"}`,
// //                   background: on ? s.color : "#fff",
// //                   display: "flex", alignItems: "center", justifyContent: "center",
// //                   flexShrink: 0, cursor: disabled ? "not-allowed" : "pointer",
// //                   transition: "all 0.12s",
// //                 }}>
// //                   {on && <span style={{ color: "#fff", fontSize: 11 }}>✓</span>}
// //                 </div>
// //                 <div onClick={() => toggle(s.id)} style={{ flex: 1, cursor: disabled ? "not-allowed" : "pointer" }}>
// //                   <div style={{ fontSize: 12, fontWeight: 600, color: on ? s.color : "#444441" }}>
// //                     {s.label}
// //                     {s.isCustom && (
// //                       <span style={{ marginLeft: 6, fontSize: 9, fontWeight: 700, background: s.bg, color: s.color, padding: "1px 6px", borderRadius: 10, border: `1px solid ${s.color}44` }}>CUSTOM</span>
// //                     )}
// //                   </div>
// //                   <div style={{ fontSize: 10, color: "#888780" }}>
// //                     {s.isCustom ? `${s.columns?.length || 0} columns` : s.annexure}
// //                   </div>
// //                 </div>
// //                 {s.isCustom && !disabled && (
// //                   <button onClick={() => { onRemoveCustom(s.id); onChange(enabled.filter(x => x !== s.id)); }} style={{
// //                     width: 20, height: 20, borderRadius: "50%", border: "none",
// //                     background: "#FCEBEB", color: "#A32D2D", cursor: "pointer",
// //                     fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center",
// //                     flexShrink: 0,
// //                   }}>×</button>
// //                 )}
// //               </div>
// //             );
// //           })}
// //         </div>
// //       </div>
// //     </>
// //   );
// // }

// // // ─── FIELD PREVIEW ROWS ─────────────────────────────────
// // function FieldPreview({ label, type, options, required }) {
// //   return (
// //     <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 8, padding: "8px 0", borderBottom: "0.5px solid #F1EFE8", alignItems: "center" }}>
// //       <div style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A" }}>
// //         {label}{required && <span style={{ color: "#A32D2D", marginLeft: 2 }}>*</span>}
// //       </div>
// //       <div style={{
// //         fontSize: 11, color: "#888780",
// //         background: "#F1EFE8", borderRadius: 6, padding: "4px 10px",
// //         fontStyle: "italic",
// //       }}>{type}{options ? ` — ${options}` : ""}</div>
// //     </div>
// //   );
// // }

// // function SectionFieldCard({ section }) {
// //   const fieldMap = {
// //     ifmis: [
// //       { label: "State", type: "Dropdown", options: "All 28 States + UTs", required: true },
// //       { label: "IFMIS Access Available", type: "Radio", options: "Yes / No / Partial", required: true },
// //       { label: "Nature / Remarks", type: "Textarea", options: "max 1,000 chars" },
// //       { label: "Audit Action Required", type: "Textarea", options: "max 1,000 chars" },
// //     ],
// //     ehrms: [
// //       { label: "e-HRMS Implemented", type: "Radio", options: "Yes / No / Partial", required: true },
// //       { label: "A&E Access Level", type: "Dropdown", options: "Full / View-only / Partial / None / Request Placed / Data Dump" },
// //       { label: "Nature of Access / Remarks", type: "Textarea", options: "max 1,000 chars" },
// //       { label: "Audit Action Required", type: "Textarea", options: "max 1,000 chars" },
// //     ],
// //     wamis: [
// //       { label: "WAMIS Status", type: "Radio", options: "Implemented / Partial / No / Trial", required: true },
// //       { label: "A&E Access to WAMIS", type: "Dropdown", options: "Full / View Only / Partial / No Access / Data Dump" },
// //       { label: "Nature of Data Available", type: "Textarea", options: "max 1,000 chars" },
// //     ],
// //     evoucher: [
// //       { label: "Overall Voucher Status", type: "Radio", options: "Fully e-Voucher / Mixed / Fully Physical", required: true },
// //       { label: "Type Prevalent", type: "Checkbox", options: "e-Voucher / Physical / Both" },
// //       { label: "System / Portal Used", type: "Text Input", options: "max 255 chars" },
// //       { label: "Digital Signature Status", type: "Dropdown", options: "Yes-All / Yes-Partial / Not Implemented / Planned" },
// //       { label: "Digital Signature Remarks", type: "Textarea", options: "max 1,000 chars" },
// //     ],
// //   };

// //   const fields = fieldMap[section.id] || [];

// //   return (
// //     <div style={{
// //       background: "#fff", border: "1px solid #E8E6DF",
// //       borderRadius: 12, overflow: "hidden", marginBottom: 14,
// //     }}>
// //       <div style={{
// //         padding: "12px 20px",
// //         borderBottom: "1px solid #F1EFE8",
// //         background: "#FAFAF8",
// //         display: "flex", alignItems: "center", gap: 10,
// //       }}>
// //         <div style={{
// //           width: 10, height: 10, borderRadius: "50%",
// //           background: section.color,
// //         }} />
// //         <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>{section.label}</span>
// //         <span style={{ fontSize: 10, color: "#888780", marginLeft: "auto", background: section.bg, color: section.color, padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>
// //           {fields.length} fields
// //         </span>
// //       </div>
// //       <div style={{ padding: "4px 20px 12px" }}>
// //         {fields.map((f, i) => <FieldPreview key={i} {...f} />)}
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── MAIN EDITOR ─────────────────────────────────────────
// // function Editor({ form, onUpdate, onSaveDraft, onPublish, onClone, showToast, customSections, onAddCustomSection, onRemoveCustomSection }) {
// //   const isLocked = form.status === "published" || form.status === "superseded" || form.status === "archived";
// //   const [publishConfirm, setPublishConfirm] = useState(false);

// //   const canPublish = form.states.length > 0 && form.sections.length > 0 && !isLocked;

// //   const handlePublish = () => {
// //     if (!canPublish) return;
// //     if (!publishConfirm) { setPublishConfirm(true); return; }
// //     onPublish(form.id);
// //     setPublishConfirm(false);
// //   };

// //   return (
// //     <div style={{
// //       flex: 1, overflowY: "auto", padding: "28px 32px",
// //       maxWidth: 860, width: "100%",
// //     }}>
// //       {/* Header */}
// //       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, gap: 16, flexWrap: "wrap" }}>
// //         <div>
// //           <div style={{ fontSize: 11, color: "#888780", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>
// //             Form Builder · {form.formId}
// //           </div>
// //           <h1 style={{
// //             fontSize: 22, fontWeight: 800, color: "#2C2C2A",
// //             fontFamily: "Georgia, 'Times New Roman', serif", margin: 0,
// //           }}>{form.name}</h1>
// //           <div style={{ fontSize: 12, color: "#888780", marginTop: 4 }}>
// //             Created {form.createdAt} · Last saved {form.savedAt}
// //           </div>
// //         </div>
// //         <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
// //           <Badge status={form.status} />
// //           {isLocked && (
// //             <button onClick={() => onClone(form.id)} style={{
// //               padding: "8px 16px", borderRadius: 8, border: "1.5px solid #D3D1C7",
// //               background: "#F1EFE8", fontSize: 12, fontWeight: 700,
// //               color: "#444441", cursor: "pointer",
// //             }}>🔀 Clone Version</button>
// //           )}
// //           {!isLocked && (
// //             <>
// //               <button onClick={() => onSaveDraft(form.id)} style={{
// //                 padding: "8px 16px", borderRadius: 8,
// //                 background: "#EEEDFE", color: "#533AB7",
// //                 border: "1.5px solid #AFA9EC",
// //                 fontSize: 12, fontWeight: 700, cursor: "pointer",
// //               }}>💾 Save Draft</button>
// //               <button
// //                 onClick={handlePublish}
// //                 disabled={!canPublish}
// //                 style={{
// //                   padding: "8px 18px", borderRadius: 8,
// //                   background: canPublish ? (publishConfirm ? "#A32D2D" : "#0F6E56") : "#D3D1C7",
// //                   color: canPublish ? "#fff" : "#888780",
// //                   border: "none", fontSize: 12, fontWeight: 700,
// //                   cursor: canPublish ? "pointer" : "not-allowed",
// //                   transition: "background 0.15s",
// //                 }}>
// //                 {publishConfirm ? "⚠️ Confirm Publish?" : "🚀 Publish Form"}
// //               </button>
// //             </>
// //           )}
// //         </div>
// //       </div>

// //       {/* Lock notice */}
// //       {isLocked && (
// //         <div style={{
// //           background: "#FAEEDA", border: "1px solid #FAC775",
// //           borderRadius: 10, padding: "12px 18px", marginBottom: 20,
// //           fontSize: 13, color: "#633806", fontWeight: 500,
// //           display: "flex", alignItems: "center", gap: 10,
// //         }}>
// //           🔒 This form is <strong>{form.status}</strong> and cannot be edited. Use "Clone Version" to create an editable copy.
// //         </div>
// //       )}

// //       {/* Form Info Card */}
// //       <div style={{
// //         background: "#fff", border: "1px solid #E8E6DF",
// //         borderRadius: 12, overflow: "hidden", marginBottom: 18,
// //       }}>
// //         <div style={{
// //           padding: "14px 20px", borderBottom: "1px solid #F1EFE8",
// //           background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10,
// //         }}>
// //           <div style={{ width: 28, height: 28, borderRadius: 7, background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>ℹ️</div>
// //           <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>Form Information</span>
// //         </div>
// //         <div style={{ padding: "18px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
// //           <div>
// //             <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Form Title *</div>
// //             <input
// //               value={form.name} disabled={isLocked}
// //               onChange={e => onUpdate(form.id, { name: e.target.value })}
// //               style={{
// //                 width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7",
// //                 borderRadius: 8, fontSize: 13, color: "#2C2C2A",
// //                 background: isLocked ? "#F1EFE8" : "#fff",
// //               }}
// //             />
// //           </div>
// //           <div>
// //             <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Survey Year</div>
// //             <input
// //               value={form.surveyYear} disabled={isLocked}
// //               onChange={e => onUpdate(form.id, { surveyYear: e.target.value })}
// //               style={{
// //                 width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7",
// //                 borderRadius: 8, fontSize: 13, color: "#2C2C2A",
// //                 background: isLocked ? "#F1EFE8" : "#fff",
// //               }}
// //             />
// //           </div>
// //           <div style={{ gridColumn: "1 / -1" }}>
// //             <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Description / Instructions</div>
// //             <textarea
// //               value={form.description} disabled={isLocked}
// //               onChange={e => onUpdate(form.id, { description: e.target.value })}
// //               rows={2}
// //               style={{
// //                 width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7",
// //                 borderRadius: 8, fontSize: 13, color: "#2C2C2A",
// //                 background: isLocked ? "#F1EFE8" : "#fff",
// //                 resize: "vertical", fontFamily: "inherit",
// //               }}
// //             />
// //           </div>
// //         </div>
// //       </div>

// //       {/* State Assignment */}
// //       <div style={{
// //         background: "#fff", border: `1.5px solid ${form.states.length > 0 ? "#9FE1CB" : "#E8E6DF"}`,
// //         borderRadius: 12, overflow: "visible", marginBottom: 18,
// //       }}>
// //         <div style={{
// //           padding: "14px 20px", borderBottom: "1px solid #F1EFE8",
// //           background: form.states.length > 0 ? "#E1F5EE" : "#FAFAF8",
// //           display: "flex", alignItems: "center", gap: 10,
// //         }}>
// //           <div style={{ width: 28, height: 28, borderRadius: 7, background: "#E1F5EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>📍</div>
// //           <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>State Assignment</span>
// //           <span style={{ marginLeft: "auto", fontSize: 12, color: form.states.length > 0 ? "#0F6E56" : "#A32D2D", fontWeight: 600 }}>
// //             {form.states.length > 0
// //               ? `✓ ${form.states.length} state${form.states.length > 1 ? "s" : ""} selected`
// //               : "⚠ No state selected — Publish disabled"}
// //           </span>
// //         </div>
// //         <div style={{ padding: "16px 20px" }}>
// //           <MultiStateSelect
// //             value={form.states}
// //             onChange={val => onUpdate(form.id, { states: val })}
// //             disabled={isLocked}
// //           />
// //           {form.states.length > 0 && (
// //             <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 }}>
// //               {form.states.map(s => (
// //                 <span key={s} style={{
// //                   fontSize: 11, fontWeight: 600, background: "#E1F5EE",
// //                   color: "#0F6E56", padding: "3px 10px", borderRadius: 20,
// //                 }}>{s}</span>
// //               ))}
// //             </div>
// //           )}
// //         </div>
// //       </div>

// //       {/* Section Configuration */}
// //       <SectionToggleCard
// //         sections={SECTIONS}
// //         enabled={form.sections}
// //         onChange={val => onUpdate(form.id, { sections: val })}
// //         disabled={isLocked}
// //         customSections={customSections}
// //         onAddCustom={onAddCustomSection}
// //         onRemoveCustom={onRemoveCustomSection}
// //       />

// //       {/* Field Previews for enabled sections */}
// //       {form.sections.length > 0 && (
// //         <div>
// //           <div style={{
// //             fontSize: 11, fontWeight: 700, color: "#B4B2A9",
// //             letterSpacing: "0.08em", textTransform: "uppercase",
// //             marginBottom: 12,
// //           }}>Field Preview — Enabled Sections</div>
// //           {[...SECTIONS, ...customSections].filter(s => form.sections.includes(s.id)).map(s =>
// //             s.isCustom ? (
// //               <div key={s.id} style={{ background: "#fff", border: "1px solid #E8E6DF", borderRadius: 12, overflow: "hidden", marginBottom: 14 }}>
// //                 <div style={{ padding: "12px 20px", borderBottom: "1px solid #F1EFE8", background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10 }}>
// //                   <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.color }} />
// //                   <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>{s.label}</span>
// //                   <span style={{ marginLeft: "auto", fontSize: 10, background: s.bg, color: s.color, padding: "2px 8px", borderRadius: 20, fontWeight: 700 }}>CUSTOM · {s.columns?.length} fields</span>
// //                 </div>
// //                 <div style={{ padding: "4px 20px 12px" }}>
// //                   {s.columns?.map((col, i) => (
// //                     <div key={i} style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 8, padding: "8px 0", borderBottom: "0.5px solid #F1EFE8", alignItems: "center" }}>
// //                       <div style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A" }}>{col.name}</div>
// //                       <input readOnly value="" placeholder={col.placeholder} style={{ padding: "6px 10px", border: "1.5px dashed #D3D1C7", borderRadius: 6, fontSize: 12, background: "#FAFAF8", fontStyle: "italic", color: "#B4B2A9" }} />
// //                     </div>
// //                   ))}
// //                 </div>
// //               </div>
// //             ) : (
// //               <SectionFieldCard key={s.id} section={s} />
// //             )
// //           )}
// //           {/* Submission Details always shown */}
// //           <div style={{
// //             background: "#fff", border: "1px solid #E8E6DF",
// //             borderRadius: 12, overflow: "hidden", marginBottom: 14,
// //           }}>
// //             <div style={{
// //               padding: "12px 20px", borderBottom: "1px solid #F1EFE8",
// //               background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10,
// //             }}>
// //               <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#185FA5" }} />
// //               <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>Submission Details</span>
// //               <span style={{ marginLeft: "auto", fontSize: 10, color: "#185FA5", background: "#E6F1FB", padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>Always Included</span>
// //             </div>
// //             <div style={{ padding: "4px 20px 12px" }}>
// //               {[
// //                 { label: "Officer Name", type: "Text Input", options: "required", required: true },
// //                 { label: "Designation", type: "Text Input", options: "optional" },
// //                 { label: "Office / A&E Branch", type: "Text Input", options: "optional" },
// //                 { label: "Date of Submission", type: "Date Picker", options: "no future date · required", required: true },
// //                 { label: "Email Address", type: "Email", options: "RFC 5322 validation" },
// //                 { label: "Phone / Extension", type: "Tel Input", options: "optional" },
// //                 { label: "Additional Remarks", type: "Textarea", options: "max 1,000 chars" },
// //               ].map((f, i) => <FieldPreview key={i} {...f} />)}
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       <div style={{ height: 40 }} />
// //     </div>
// //   );
// // }

// // // ─── TOP BAR ─────────────────────────────────────────────
// // function TopBar({ onNewForm, onTabChange, activeTab }) {
// //   return (
// //     <header style={{
// //       height: 60, background: "#fff",
// //       borderBottom: "1px solid #E8E6DF",
// //       display: "flex", alignItems: "center",
// //       justifyContent: "space-between", padding: "0 24px",
// //       position: "sticky", top: 0, zIndex: 100,
// //     }}>
// //       <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
// //         <div style={{
// //           width: 36, height: 36, borderRadius: 9,
// //           background: "linear-gradient(135deg, #185FA5 0%, #0F6E56 100%)",
// //           display: "flex", alignItems: "center", justifyContent: "center",
// //           color: "#fff", fontSize: 13, fontWeight: 800, letterSpacing: "-0.5px",
// //           fontFamily: "Georgia, serif",
// //         }}>GA</div>
// //         <div>
// //           <div style={{ fontSize: 15, fontWeight: 700, color: "#2C2C2A", lineHeight: 1.2, fontFamily: "Georgia, serif" }}>
// //             GA Wing Survey Portal
// //           </div>
// //           <div style={{ fontSize: 10, color: "#888780" }}>Ministry of Finance · IT Systems Access · 2026-27</div>
// //         </div>
// //       </div>

// //       <div style={{
// //         display: "flex", gap: 3, background: "#F1EFE8",
// //         borderRadius: 8, padding: 3,
// //       }}>
// //         {["builder", "user", "dashboard"].map(tab => (
// //           <button key={tab} onClick={() => onTabChange(tab)} style={{
// //             padding: "6px 14px", borderRadius: 6, border: "none",
// //             background: activeTab === tab ? "#fff" : "transparent",
// //             color: activeTab === tab ? "#185FA5" : "#888780",
// //             fontSize: 12, fontWeight: activeTab === tab ? 700 : 500,
// //             cursor: "pointer", transition: "all 0.13s",
// //             boxShadow: activeTab === tab ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
// //           }}>
// //             {tab === "builder" ? "🛠 Form Builder" : tab === "user" ? "👁 User View" : "📊 Dashboard"}
// //           </button>
// //         ))}
// //       </div>

// //       <button onClick={onNewForm} style={{
// //         display: "flex", alignItems: "center", gap: 6,
// //         padding: "8px 16px", borderRadius: 8,
// //         background: "#185FA5", color: "#fff",
// //         border: "none", fontSize: 12, fontWeight: 700,
// //         cursor: "pointer",
// //       }}>＋ New Form</button>
// //     </header>
// //   );
// // }

// // // ─── ROOT APP ─────────────────────────────────────────────
// // export default function GAWingFormBuilder() {
// //   const [forms, setForms] = useState(INITIAL_FORMS);
// //   const [activeId, setActiveId] = useState(1);
// //   const [activeTab, setActiveTab] = useState("builder");
// //   const [toast, setToast] = useState({ msg: "", type: "", visible: false });
// //   const [customSections, setCustomSections] = useState([]);
// //   const toastRef = useRef();

// //   const handleAddCustomSection = (sec) => {
// //     setCustomSections(cs => [...cs, sec]);
// //     showToast(`✓ Section "${sec.label}" created!`, "success");
// //   };
// //   const handleRemoveCustomSection = (id) => {
// //     setCustomSections(cs => cs.filter(s => s.id !== id));
// //   };

// //   const showToast = (msg, type = "success") => {
// //     setToast({ msg, type, visible: true });
// //     clearTimeout(toastRef.current);
// //     toastRef.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2800);
// //   };

// //   const activeForm = forms.find(f => f.id === activeId);

// //   const handleUpdate = (id, patch) => {
// //     setForms(fs => fs.map(f => f.id === id ? { ...f, ...patch, savedAt: "just now" } : f));
// //   };

// //   const handleSaveDraft = (id) => {
// //     setForms(fs => fs.map(f => f.id === id ? { ...f, status: "draft", savedAt: "just now" } : f));
// //     showToast("💾 Saved as draft", "draft");
// //   };

// //   const handlePublish = (id) => {
// //     const f = forms.find(x => x.id === id);
// //     // Supersede existing published forms for same states
// //     setForms(fs => fs.map(frm => {
// //       if (frm.id === id) return { ...frm, status: "published", savedAt: "just now" };
// //       if (frm.status === "published" && frm.states.some(s => f.states.includes(s))) {
// //         return { ...frm, status: "superseded" };
// //       }
// //       return frm;
// //     }));
// //     showToast(`🚀 Published for ${f.states.length} state${f.states.length > 1 ? "s" : ""}!`, "success");
// //   };

// //   const handleClone = (id) => {
// //     const f = forms.find(x => x.id === id);
// //     const newId = Date.now();
// //     const newForm = {
// //       ...f, id: newId,
// //       name: `${f.name} (Copy)`,
// //       status: "draft", savedAt: "just now",
// //       states: [],
// //       formId: `GAW-CLONE-${newId.toString().slice(-4)}`,
// //       createdAt: "Today",
// //     };
// //     setForms(fs => [newForm, ...fs]);
// //     setActiveId(newId);
// //     showToast("🔀 Cloned to new draft", "draft");
// //   };

// //   const handleNewForm = () => {
// //     const newId = Date.now();
// //     const newForm = {
// //       id: newId,
// //       name: `New Survey Form ${forms.length + 1}`,
// //       sections: ["ehrms", "ifmis"],
// //       states: [], status: "draft",
// //       surveyYear: "2026-27",
// //       description: "",
// //       savedAt: "just now",
// //       createdAt: "Today",
// //       formId: `GAW-NEW-${newId.toString().slice(-4)}`,
// //     };
// //     setForms(fs => [newForm, ...fs]);
// //     setActiveId(newId);
// //     showToast("✚ New form created", "draft");
// //   };

// //   return (
// //     <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#F7F5EF", minHeight: "100vh" }}>
// //       <TopBar onNewForm={handleNewForm} onTabChange={setActiveTab} activeTab={activeTab} />

// //       {activeTab === "builder" && (
// //         <div style={{ display: "flex", height: "calc(100vh - 60px)" }}>
// //           <Sidebar forms={forms} activeId={activeId} onSelect={setActiveId} />
// //           {activeForm && (
// //             <Editor
// //               form={activeForm}
// //               onUpdate={handleUpdate}
// //               onSaveDraft={handleSaveDraft}
// //               onPublish={handlePublish}
// //               onClone={handleClone}
// //               showToast={showToast}
// //               customSections={customSections}
// //               onAddCustomSection={handleAddCustomSection}
// //               onRemoveCustomSection={handleRemoveCustomSection}
// //             />
// //           )}
// //         </div>
// //       )}

// //       {activeTab === "user" && (
// //         <div style={{
// //           display: "flex", alignItems: "center", justifyContent: "center",
// //           height: "calc(100vh - 60px)",
// //           flexDirection: "column", gap: 12,
// //           color: "#888780", fontSize: 14,
// //         }}>
// //           <div style={{ fontSize: 40 }}>📋</div>
// //           <div style={{ fontWeight: 700, color: "#2C2C2A", fontSize: 16 }}>User View — Module 1</div>
// //           <div style={{ fontSize: 13 }}>Coming in next step — State Officer survey form</div>
// //         </div>
// //       )}

// //       {activeTab === "dashboard" && (
// //         <div style={{
// //           display: "flex", alignItems: "center", justifyContent: "center",
// //           height: "calc(100vh - 60px)",
// //           flexDirection: "column", gap: 12,
// //           color: "#888780", fontSize: 14,
// //         }}>
// //           <div style={{ fontSize: 40 }}>📊</div>
// //           <div style={{ fontWeight: 700, color: "#2C2C2A", fontSize: 16 }}>Analytics Dashboard — Module 3</div>
// //           <div style={{ fontSize: 13 }}>Coming in next step — Real-time response analytics</div>
// //         </div>
// //       )}

// //       <Toast msg={toast.msg} type={toast.type} visible={toast.visible} />
// //     </div>
// //   );
// // }
















































// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //


// //phase 3 here i had developed the user section 



// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //



// import { useState, useEffect, useRef } from "react";

// // ─── DATA ────────────────────────────────────────────────
// const ALL_STATES = [
//   "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
//   "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
//   "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
//   "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
//   "Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
//   "Delhi (UT)","Jammu & Kashmir (UT)","Ladakh (UT)","Puducherry (UT)",
// ];

// const SECTIONS = [
//   { id: "ifmis",    label: "IFMIS (Annexure I)",     annexure: "Annexure I",   color: "#185FA5", bg: "#E6F1FB" },
//   { id: "ehrms",    label: "e-HRMS (Annexure III)",  annexure: "Annexure III", color: "#0F6E56", bg: "#E1F5EE" },
//   { id: "wamis",    label: "WAMIS (Annexure IV)",    annexure: "Annexure IV",  color: "#854F0B", bg: "#FAEEDA" },
//   { id: "evoucher", label: "e-Voucher (Annexure V)", annexure: "Annexure V",   color: "#533AB7", bg: "#EEEDFE" },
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
//   { key: "review",    icon: "🔍", label: "Review",    desc: "Preview & verify fields" },
//   { key: "published", icon: "🚀", label: "Published", desc: "Live for assigned states" },
// ];

// const INITIAL_FORMS = [
//   {
//     id: 1, name: "IT Systems Survey 2026-27",
//     sections: ["ifmis","ehrms","wamis","evoucher"],
//     states: ["Maharashtra","Karnataka"],
//     status: "published", surveyYear: "2026-27",
//     description: "Annual IT systems access survey for all A&E offices.",
//     savedAt: "2 min ago", createdAt: "May 18, 2026", formId: "GAW-2026-001",
//   },
//   {
//     id: 2, name: "WAMIS Status Check",
//     sections: ["wamis","evoucher"],
//     states: [],
//     status: "draft", surveyYear: "2026-27",
//     description: "Focus survey on WAMIS rollout status.",
//     savedAt: "1 hr ago", createdAt: "May 20, 2026", formId: "GAW-2026-002",
//   },
//   {
//     id: 3, name: "e-HRMS Access Review",
//     sections: ["ehrms"],
//     states: ["Telangana"],
//     status: "review", surveyYear: "2025-26",
//     description: "e-HRMS integration status across southern states.",
//     savedAt: "3 days ago", createdAt: "May 10, 2026", formId: "GAW-2025-003",
//   },
// ];

// // ─── HELPERS ─────────────────────────────────────────────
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

// function Toast({ msg, type, visible }) {
//   const colors = { success: "#0F6E56", draft: "#533AB7", error: "#A32D2D" };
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
//     }}>{msg}</div>
//   );
// }

// function MultiStateSelect({ value, onChange, disabled }) {
//   const [open, setOpen] = useState(false);
//   const ref = useRef();

//   useEffect(() => {
//     const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   const toggle = (s) => {
//     if (disabled) return;
//     const next = value.includes(s) ? value.filter(x => x !== s) : [...value, s];
//     onChange(next);
//   };

//   const selectAll = () => { if (!disabled) onChange([...ALL_STATES]); };
//   const clearAll  = () => { if (!disabled) onChange([]); };

//   return (
//     <div ref={ref} style={{ position: "relative" }}>
//       <div
//         onClick={() => !disabled && setOpen(o => !o)}
//         style={{
//           border: `1.5px solid ${value.length > 0 ? "#0F6E56" : "#D3D1C7"}`,
//           borderRadius: 8, padding: "9px 36px 9px 14px",
//           fontSize: 13, color: value.length ? "#2C2C2A" : "#888780",
//           background: disabled ? "#F1EFE8" : "#fff",
//           cursor: disabled ? "not-allowed" : "pointer",
//           minHeight: 40, display: "flex", alignItems: "center", flexWrap: "wrap", gap: 4,
//           transition: "border-color 0.15s",
//           userSelect: "none",
//         }}
//       >
//         {value.length === 0 && <span>— Select states —</span>}
//         {value.length > 0 && value.slice(0, 3).map(s => (
//           <span key={s} style={{
//             background: "#E1F5EE", color: "#0F6E56", fontSize: 11, fontWeight: 600,
//             padding: "2px 8px", borderRadius: 20,
//           }}>{s}</span>
//         ))}
//         {value.length > 3 && (
//           <span style={{ fontSize: 11, color: "#888780", fontWeight: 600 }}>
//             +{value.length - 3} more
//           </span>
//         )}
//         <span style={{
//           position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
//           color: "#888780", fontSize: 14, pointerEvents: "none",
//         }}>▾</span>
//       </div>

//       {open && (
//         <div style={{
//           position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0,
//           background: "#fff", border: "1.5px solid #D3D1C7",
//           borderRadius: 10, zIndex: 200, boxShadow: "0 8px 28px rgba(0,0,0,0.12)",
//           maxHeight: 260, overflow: "hidden", display: "flex", flexDirection: "column",
//         }}>
//           <div style={{
//             display: "flex", gap: 8, padding: "8px 12px",
//             borderBottom: "1px solid #F1EFE8",
//           }}>
//             <button onClick={selectAll} style={{
//               flex: 1, padding: "5px 0", border: "1px solid #D3D1C7",
//               borderRadius: 6, fontSize: 11, fontWeight: 600,
//               background: "#F1EFE8", color: "#2C2C2A", cursor: "pointer",
//             }}>Select All ({ALL_STATES.length})</button>
//             <button onClick={clearAll} style={{
//               flex: 1, padding: "5px 0", border: "1px solid #D3D1C7",
//               borderRadius: 6, fontSize: 11, fontWeight: 600,
//               background: "#F1EFE8", color: "#2C2C2A", cursor: "pointer",
//             }}>Clear All</button>
//           </div>
//           <div style={{ overflowY: "auto", flex: 1 }}>
//             {ALL_STATES.map(s => (
//               <div key={s} onClick={() => toggle(s)} style={{
//                 display: "flex", alignItems: "center", gap: 10,
//                 padding: "8px 14px", cursor: "pointer",
//                 background: value.includes(s) ? "#E1F5EE" : "transparent",
//                 borderBottom: "0.5px solid #F1EFE8",
//                 transition: "background 0.1s",
//               }}>
//                 <div style={{
//                   width: 16, height: 16, borderRadius: 4,
//                   border: `2px solid ${value.includes(s) ? "#0F6E56" : "#D3D1C7"}`,
//                   background: value.includes(s) ? "#0F6E56" : "#fff",
//                   display: "flex", alignItems: "center", justifyContent: "center",
//                   flexShrink: 0, transition: "all 0.12s",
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

// // ─── SIDEBAR ─────────────────────────────────────────────
// function Sidebar({ forms, activeId, onSelect }) {
//   return (
//     <aside style={{
//       width: 260, minWidth: 260,
//       background: "#fff",
//       borderRight: "1px solid #E8E6DF",
//       display: "flex", flexDirection: "column",
//       height: "calc(100vh - 60px)", overflowY: "auto",
//     }}>
//       <div style={{ padding: "18px 16px 10px", borderBottom: "1px solid #F1EFE8" }}>
//         <div style={{
//           fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
//           textTransform: "uppercase", color: "#B4B2A9", marginBottom: 10,
//         }}>Survey Forms</div>
//         <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
//           {forms.map(f => (
//             <div key={f.id} onClick={() => onSelect(f.id)} style={{
//               padding: "10px 12px", borderRadius: 8, cursor: "pointer",
//               background: f.id === activeId ? "#E6F1FB" : "transparent",
//               border: f.id === activeId ? "1px solid #B5D4F4" : "1px solid transparent",
//               transition: "all 0.13s",
//             }}>
//               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
//                 <div>
//                   <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A", lineHeight: 1.3 }}>{f.name}</div>
//                   <div style={{ fontSize: 11, color: "#888780", marginTop: 2 }}>{f.formId} · {f.savedAt}</div>
//                 </div>
//                 <Badge status={f.status} />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div style={{ padding: "18px 16px" }}>
//         <div style={{
//           fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
//           textTransform: "uppercase", color: "#B4B2A9", marginBottom: 14,
//         }}>Workflow</div>
//         <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
//           {WORKFLOW_STEPS.map((step, i) => (
//             <div key={step.key} style={{ display: "flex", gap: 12, paddingBottom: i < 2 ? 16 : 0, position: "relative" }}>
//               {i < 2 && (
//                 <div style={{
//                   position: "absolute", left: 16, top: 32, bottom: 0,
//                   width: 1.5, background: "#E8E6DF",
//                 }} />
//               )}
//               <div style={{
//                 width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
//                 background: STATUS_META[step.key]?.bg || "#F1EFE8",
//                 border: `2px solid ${STATUS_META[step.key]?.color || "#B4B2A9"}`,
//                 display: "flex", alignItems: "center", justifyContent: "center",
//                 fontSize: 14, zIndex: 1,
//               }}>{step.icon}</div>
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

// // ─── DATA TYPE CONFIG ────────────────────────────────────
// const DATA_TYPES = [
//   { value: "text",     label: "Text",        placeholder: "eg; Enter text here",        icon: "Aa" },
//   { value: "number",   label: "Number",      placeholder: "eg; 01",                     icon: "##" },
//   { value: "integer",  label: "Integer",     placeholder: "eg; 42",                     icon: "1n" },
//   { value: "decimal",  label: "Decimal",     placeholder: "eg; 3.14",                   icon: "0." },
//   { value: "percent",  label: "Percentage",  placeholder: "eg; 75.5",                   icon: "%" },
//   { value: "date",     label: "Date",        placeholder: "eg; DD/MM/YYYY",             icon: "📅" },
//   { value: "email",    label: "Email",       placeholder: "eg; officer@gov.in",         icon: "@" },
//   { value: "phone",    label: "Phone / Tel", placeholder: "eg; +91 98765 43210",        icon: "☎" },
//   { value: "url",      label: "URL / Link",  placeholder: "eg; https://example.gov.in", icon: "🔗" },
//   { value: "textarea", label: "Long Text",   placeholder: "eg; Enter detailed remarks…","icon": "¶" },
//   { value: "dropdown", label: "Dropdown",    placeholder: "eg; Select an option",       icon: "▾" },
//   { value: "radio",    label: "Radio",       placeholder: "eg; Yes / No / Partial",     icon: "◉" },
//   { value: "checkbox", label: "Checkbox",    placeholder: "eg; Option A / Option B",    icon: "☑" },
//   { value: "yesno",    label: "Yes / No",    placeholder: "eg; Yes or No",              icon: "Y/N" },
// ];

// const CUSTOM_SECTION_COLORS = [
//   { color: "#185FA5", bg: "#E6F1FB" },
//   { color: "#0F6E56", bg: "#E1F5EE" },
//   { color: "#854F0B", bg: "#FAEEDA" },
//   { color: "#533AB7", bg: "#EEEDFE" },
//   { color: "#993556", bg: "#FBEAF0" },
//   { color: "#639922", bg: "#EAF3DE" },
//   { color: "#A32D2D", bg: "#FCEBEB" },
//   { color: "#5F5E5A", bg: "#F1EFE8" },
// ];

// // ─── CREATE SECTION WIZARD ───────────────────────────────
// function CreateSectionWizard({ onClose, onAdd }) {
//   const [step, setStep] = useState(1); // 1=name, 2=columns count, 3=column details
//   const [sectionName, setSectionName] = useState("");
//   const [colCount, setColCount] = useState(null);
//   const [columns, setColumns] = useState([]);
//   const [colorIdx, setColorIdx] = useState(0);

//   const handleColCount = (n) => {
//     setColCount(n);
//     setColumns(Array.from({ length: n }, () => ({ name: "", dataType: "text" })));
//     setStep(3);
//   };

//   const updateCol = (i, patch) => {
//     setColumns(cols => cols.map((c, idx) => idx === i ? { ...c, ...patch } : c));
//   };

//   const getPlaceholder = (dataType) => {
//     return DATA_TYPES.find(d => d.value === dataType)?.placeholder || "eg; Enter value";
//   };

//   const canFinish = sectionName.trim() && columns.every(c => c.name.trim());

//   const handleFinish = () => {
//     const colorPair = CUSTOM_SECTION_COLORS[colorIdx % CUSTOM_SECTION_COLORS.length];
//     const newSection = {
//       id: "custom_" + Date.now(),
//       label: sectionName.trim(),
//       annexure: "Custom",
//       color: colorPair.color,
//       bg: colorPair.bg,
//       isCustom: true,
//       columns: columns.map(c => ({
//         name: c.name.trim(),
//         dataType: c.dataType,
//         placeholder: getPlaceholder(c.dataType),
//       })),
//     };
//     onAdd(newSection);
//     onClose();
//   };

//   const overlayStyle = {
//     position: "fixed", inset: 0, background: "rgba(0,0,0,0.38)",
//     zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center",
//   };

//   const modalStyle = {
//     background: "#fff", borderRadius: 16, width: 520,
//     maxWidth: "95vw", boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
//     overflow: "hidden",
//   };

//   return (
//     <div style={overlayStyle} onClick={e => e.target === e.currentTarget && onClose()}>
//       <div style={modalStyle}>
//         {/* Modal Header */}
//         <div style={{
//           padding: "18px 24px", borderBottom: "1px solid #F1EFE8",
//           background: "#FAFAF8", display: "flex", alignItems: "center", justifyContent: "space-between",
//         }}>
//           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//             <div style={{
//               width: 32, height: 32, borderRadius: 8, background: "#E6F1FB",
//               display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
//             }}>＋</div>
//             <div>
//               <div style={{ fontSize: 14, fontWeight: 700, color: "#2C2C2A" }}>Create Custom Section</div>
//               <div style={{ fontSize: 11, color: "#888780" }}>
//                 Step {step} of 3 — {step === 1 ? "Name your section" : step === 2 ? "Choose column count" : "Configure columns"}
//               </div>
//             </div>
//           </div>
//           <button onClick={onClose} style={{
//             width: 28, height: 28, borderRadius: "50%", border: "none",
//             background: "#F1EFE8", color: "#888780", cursor: "pointer",
//             fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center",
//           }}>×</button>
//         </div>

//         {/* Step indicator */}
//         <div style={{ display: "flex", padding: "0 24px", gap: 0, borderBottom: "1px solid #F1EFE8" }}>
//           {["Section Name", "No. of Columns", "Column Details"].map((label, i) => (
//             <div key={i} style={{
//               flex: 1, padding: "10px 0", textAlign: "center",
//               fontSize: 11, fontWeight: step === i + 1 ? 700 : 500,
//               color: step === i + 1 ? "#185FA5" : step > i + 1 ? "#0F6E56" : "#B4B2A9",
//               borderBottom: step === i + 1 ? "2.5px solid #185FA5" : step > i + 1 ? "2.5px solid #0F6E56" : "2.5px solid transparent",
//               transition: "all 0.15s",
//             }}>
//               {step > i + 1 ? "✓ " : ""}{label}
//             </div>
//           ))}
//         </div>

//         <div style={{ padding: "24px", maxHeight: "60vh", overflowY: "auto" }}>

//           {/* STEP 1 — Section Name */}
//           {step === 1 && (
//             <div>
//               <div style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A", marginBottom: 6 }}>
//                 Section Name *
//               </div>
//               <input
//                 autoFocus
//                 value={sectionName}
//                 onChange={e => setSectionName(e.target.value)}
//                 onKeyDown={e => e.key === "Enter" && sectionName.trim() && setStep(2)}
//                 placeholder="eg; Infrastructure Details, Budget Info…"
//                 style={{
//                   width: "100%", padding: "10px 14px", border: "1.5px solid #D3D1C7",
//                   borderRadius: 8, fontSize: 13, color: "#2C2C2A",
//                   outline: "none", boxSizing: "border-box",
//                 }}
//               />
//               <div style={{ fontSize: 11, color: "#888780", marginTop: 8 }}>
//                 Ye naam section card ka heading banega
//               </div>

//               <div style={{ marginTop: 20 }}>
//                 <div style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A", marginBottom: 10 }}>
//                   Section Color
//                 </div>
//                 <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
//                   {CUSTOM_SECTION_COLORS.map((c, i) => (
//                     <div key={i} onClick={() => setColorIdx(i)} style={{
//                       width: 28, height: 28, borderRadius: "50%",
//                       background: c.color, cursor: "pointer",
//                       border: colorIdx === i ? `3px solid #2C2C2A` : "3px solid transparent",
//                       transition: "border 0.12s",
//                     }} />
//                   ))}
//                 </div>
//                 <div style={{
//                   marginTop: 10, padding: "8px 14px", borderRadius: 8,
//                   background: CUSTOM_SECTION_COLORS[colorIdx].bg,
//                   border: `1.5px solid ${CUSTOM_SECTION_COLORS[colorIdx].color}55`,
//                   display: "inline-flex", alignItems: "center", gap: 8,
//                 }}>
//                   <div style={{ width: 10, height: 10, borderRadius: "50%", background: CUSTOM_SECTION_COLORS[colorIdx].color }} />
//                   <span style={{ fontSize: 12, fontWeight: 600, color: CUSTOM_SECTION_COLORS[colorIdx].color }}>
//                     {sectionName || "Section Preview"}
//                   </span>
//                 </div>
//               </div>

//               <button
//                 onClick={() => sectionName.trim() && setStep(2)}
//                 disabled={!sectionName.trim()}
//                 style={{
//                   marginTop: 24, width: "100%", padding: "11px", borderRadius: 8,
//                   background: sectionName.trim() ? "#185FA5" : "#D3D1C7",
//                   color: "#fff", border: "none", fontSize: 13, fontWeight: 700,
//                   cursor: sectionName.trim() ? "pointer" : "not-allowed",
//                 }}>
//                 Next →
//               </button>
//             </div>
//           )}

//           {/* STEP 2 — Column Count */}
//           {step === 2 && (
//             <div>
//               <div style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A", marginBottom: 6 }}>
//                 Kitane columns chahiye is section mein?
//               </div>
//               <div style={{ fontSize: 11, color: "#888780", marginBottom: 18 }}>
//                 Har column ek input field banega survey form mein
//               </div>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
//                 {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
//                   <div key={n} onClick={() => handleColCount(n)} style={{
//                     padding: "16px 0", textAlign: "center", borderRadius: 10,
//                     border: "1.5px solid #D3D1C7", cursor: "pointer",
//                     background: "#FAFAF8",
//                     transition: "all 0.13s",
//                     fontSize: 22, fontWeight: 700, color: "#185FA5",
//                   }}
//                     onMouseEnter={e => { e.currentTarget.style.background = "#E6F1FB"; e.currentTarget.style.borderColor = "#185FA5"; }}
//                     onMouseLeave={e => { e.currentTarget.style.background = "#FAFAF8"; e.currentTarget.style.borderColor = "#D3D1C7"; }}
//                   >
//                     {n}
//                     <div style={{ fontSize: 10, color: "#888780", fontWeight: 500, marginTop: 2 }}>
//                       {n === 1 ? "column" : "columns"}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//               <button onClick={() => setStep(1)} style={{
//                 marginTop: 18, padding: "8px 16px", borderRadius: 8,
//                 border: "1px solid #D3D1C7", background: "#F1EFE8",
//                 fontSize: 12, fontWeight: 600, color: "#444441", cursor: "pointer",
//               }}>← Back</button>
//             </div>
//           )}

//           {/* STEP 3 — Column Details */}
//           {step === 3 && (
//             <div>
//               <div style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A", marginBottom: 4 }}>
//                 {colCount} column{colCount > 1 ? "s" : ""} configure karo
//               </div>
//               <div style={{ fontSize: 11, color: "#888780", marginBottom: 18 }}>
//                 Har column ka naam aur data type set karo
//               </div>

//               <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//                 {columns.map((col, i) => (
//                   <div key={i} style={{
//                     border: "1px solid #E8E6DF", borderRadius: 10,
//                     overflow: "hidden",
//                   }}>
//                     {/* Column header */}
//                     <div style={{
//                       padding: "8px 14px", background: "#FAFAF8",
//                       borderBottom: "1px solid #F1EFE8",
//                       fontSize: 11, fontWeight: 700, color: "#888780",
//                       display: "flex", alignItems: "center", gap: 8,
//                     }}>
//                       <span style={{
//                         width: 20, height: 20, borderRadius: "50%",
//                         background: CUSTOM_SECTION_COLORS[colorIdx].bg,
//                         color: CUSTOM_SECTION_COLORS[colorIdx].color,
//                         display: "inline-flex", alignItems: "center", justifyContent: "center",
//                         fontSize: 10, fontWeight: 800,
//                       }}>{i + 1}</span>
//                       Column {i + 1}
//                     </div>

//                     <div style={{ padding: "14px" }}>
//                       {/* Column Name */}
//                       <div style={{ marginBottom: 10 }}>
//                         <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>
//                           Column Name *
//                         </div>
//                         <input
//                           value={col.name}
//                           onChange={e => updateCol(i, { name: e.target.value })}
//                           placeholder={`eg; Column ${i + 1} ka naam`}
//                           style={{
//                             width: "100%", padding: "8px 12px",
//                             border: "1.5px solid #D3D1C7", borderRadius: 7,
//                             fontSize: 13, color: "#2C2C2A", boxSizing: "border-box",
//                           }}
//                         />
//                       </div>

//                       {/* Data Type */}
//                       <div style={{ marginBottom: 10 }}>
//                         <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>
//                           Data Type *
//                         </div>
//                         <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
//                           {DATA_TYPES.map(dt => (
//                             <div key={dt.value} onClick={() => updateCol(i, { dataType: dt.value })} style={{
//                               padding: "6px 8px", borderRadius: 6, cursor: "pointer",
//                               border: `1.5px solid ${col.dataType === dt.value ? CUSTOM_SECTION_COLORS[colorIdx].color : "#E8E6DF"}`,
//                               background: col.dataType === dt.value ? CUSTOM_SECTION_COLORS[colorIdx].bg : "#FAFAF8",
//                               display: "flex", alignItems: "center", gap: 6,
//                               transition: "all 0.1s",
//                             }}>
//                               <span style={{ fontSize: 11, fontWeight: 700, color: col.dataType === dt.value ? CUSTOM_SECTION_COLORS[colorIdx].color : "#888780", minWidth: 16 }}>{dt.icon}</span>
//                               <span style={{ fontSize: 11, fontWeight: col.dataType === dt.value ? 700 : 500, color: col.dataType === dt.value ? CUSTOM_SECTION_COLORS[colorIdx].color : "#444441" }}>{dt.label}</span>
//                             </div>
//                           ))}
//                         </div>
//                       </div>

//                       {/* Live Preview */}
//                       {col.name && (
//                         <div style={{ marginTop: 12 }}>
//                           <div style={{ fontSize: 11, fontWeight: 700, color: "#B4B2A9", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>
//                             Preview
//                           </div>
//                           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//                             <span style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A", minWidth: 80 }}>{col.name}</span>
//                             <input
//                               readOnly
//                               value=""
//                               placeholder={getPlaceholder(col.dataType)}
//                               style={{
//                                 flex: 1, padding: "7px 11px",
//                                 border: "1.5px dashed #D3D1C7", borderRadius: 6,
//                                 fontSize: 12,
//                                 color: "transparent",
//                                 background: "#FAFAF8",
//                                 fontStyle: "italic",
//                               }}
//                             />
//                           </div>
//                           <div style={{ marginTop: 4, fontSize: 10, color: "#B4B2A9", fontStyle: "italic" }}>
//                             ↑ Input box mein faded placeholder: "<span style={{ color: "#B4B2A9" }}>{getPlaceholder(col.dataType)}</span>"
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
//                 <button onClick={() => setStep(2)} style={{
//                   padding: "9px 16px", borderRadius: 8,
//                   border: "1px solid #D3D1C7", background: "#F1EFE8",
//                   fontSize: 12, fontWeight: 600, color: "#444441", cursor: "pointer",
//                 }}>← Back</button>
//                 <button
//                   onClick={handleFinish}
//                   disabled={!canFinish}
//                   style={{
//                     flex: 1, padding: "11px", borderRadius: 8,
//                     background: canFinish ? "#0F6E56" : "#D3D1C7",
//                     color: "#fff", border: "none", fontSize: 13, fontWeight: 700,
//                     cursor: canFinish ? "pointer" : "not-allowed",
//                   }}>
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

// // ─── SECTION TOGGLE CARD ────────────────────────────────
// function SectionToggleCard({ sections, enabled, onChange, disabled, customSections, onAddCustom, onRemoveCustom }) {
//   const [showWizard, setShowWizard] = useState(false);

//   const allSections = [...SECTIONS, ...customSections];

//   const toggleAll = () => {
//     if (disabled) return;
//     const allIds = allSections.map(s => s.id);
//     onChange(enabled.length === allSections.length ? [] : allIds);
//   };

//   const toggle = (id) => {
//     if (disabled) return;
//     onChange(enabled.includes(id) ? enabled.filter(x => x !== id) : [...enabled, id]);
//   };

//   return (
//     <>
//       {showWizard && (
//         <CreateSectionWizard
//           onClose={() => setShowWizard(false)}
//           onAdd={(sec) => { onAddCustom(sec); onChange([...enabled, sec.id]); }}
//         />
//       )}
//       <div style={{
//         background: "#fff", border: "1px solid #E8E6DF",
//         borderRadius: 12, overflow: "hidden", marginBottom: 18,
//       }}>
//         <div style={{
//           padding: "14px 20px", borderBottom: "1px solid #F1EFE8",
//           display: "flex", alignItems: "center", justifyContent: "space-between",
//           background: "#FAFAF8",
//         }}>
//           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//             <div style={{
//               width: 28, height: 28, borderRadius: 7,
//               background: "#E1F5EE", display: "flex", alignItems: "center",
//               justifyContent: "center", fontSize: 14,
//             }}>☑️</div>
//             <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>
//               Sections Included
//             </span>
//             <span style={{ fontSize: 11, color: "#888780" }}>
//               ({enabled.length}/{allSections.length} selected)
//             </span>
//           </div>
//           <div style={{ display: "flex", gap: 8 }}>
//             <button onClick={toggleAll} disabled={disabled} style={{
//               padding: "5px 12px", border: "1px solid #D3D1C7",
//               borderRadius: 6, fontSize: 11, fontWeight: 600,
//               background: "#F1EFE8", color: "#444441",
//               cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1,
//             }}>
//               {enabled.length === allSections.length ? "Deselect All" : "Select All"}
//             </button>
//             {!disabled && (
//               <button onClick={() => setShowWizard(true)} style={{
//                 padding: "5px 12px", border: "1.5px solid #185FA5",
//                 borderRadius: 6, fontSize: 11, fontWeight: 700,
//                 background: "#E6F1FB", color: "#185FA5",
//                 cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
//               }}>
//                 ＋ Create Section
//               </button>
//             )}
//           </div>
//         </div>
//         <div style={{ padding: "18px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
//           {allSections.map(s => {
//             const on = enabled.includes(s.id);
//             return (
//               <div key={s.id} style={{
//                 display: "flex", alignItems: "center", gap: 10,
//                 padding: "10px 14px", borderRadius: 8,
//                 border: `1.5px solid ${on ? s.color + "55" : "#E8E6DF"}`,
//                 background: on ? s.bg : "#FAFAF8",
//                 transition: "all 0.13s",
//               }}>
//                 <div onClick={() => toggle(s.id)} style={{
//                   width: 18, height: 18, borderRadius: 5,
//                   border: `2px solid ${on ? s.color : "#D3D1C7"}`,
//                   background: on ? s.color : "#fff",
//                   display: "flex", alignItems: "center", justifyContent: "center",
//                   flexShrink: 0, cursor: disabled ? "not-allowed" : "pointer",
//                   transition: "all 0.12s",
//                 }}>
//                   {on && <span style={{ color: "#fff", fontSize: 11 }}>✓</span>}
//                 </div>
//                 <div onClick={() => toggle(s.id)} style={{ flex: 1, cursor: disabled ? "not-allowed" : "pointer" }}>
//                   <div style={{ fontSize: 12, fontWeight: 600, color: on ? s.color : "#444441" }}>
//                     {s.label}
//                     {s.isCustom && (
//                       <span style={{ marginLeft: 6, fontSize: 9, fontWeight: 700, background: s.bg, color: s.color, padding: "1px 6px", borderRadius: 10, border: `1px solid ${s.color}44` }}>CUSTOM</span>
//                     )}
//                   </div>
//                   <div style={{ fontSize: 10, color: "#888780" }}>
//                     {s.isCustom ? `${s.columns?.length || 0} columns` : s.annexure}
//                   </div>
//                 </div>
//                 {s.isCustom && !disabled && (
//                   <button onClick={() => { onRemoveCustom(s.id); onChange(enabled.filter(x => x !== s.id)); }} style={{
//                     width: 20, height: 20, borderRadius: "50%", border: "none",
//                     background: "#FCEBEB", color: "#A32D2D", cursor: "pointer",
//                     fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center",
//                     flexShrink: 0,
//                   }}>×</button>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </>
//   );
// }

// // ─── FIELD PREVIEW ROWS ─────────────────────────────────
// function FieldPreview({ label, type, options, required }) {
//   return (
//     <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 8, padding: "8px 0", borderBottom: "0.5px solid #F1EFE8", alignItems: "center" }}>
//       <div style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A" }}>
//         {label}{required && <span style={{ color: "#A32D2D", marginLeft: 2 }}>*</span>}
//       </div>
//       <div style={{
//         fontSize: 11, color: "#888780",
//         background: "#F1EFE8", borderRadius: 6, padding: "4px 10px",
//         fontStyle: "italic",
//       }}>{type}{options ? ` — ${options}` : ""}</div>
//     </div>
//   );
// }

// function SectionFieldCard({ section }) {
//   const fieldMap = {
//     ifmis: [
//       { label: "State", type: "Dropdown", options: "All 28 States + UTs", required: true },
//       { label: "IFMIS Access Available", type: "Radio", options: "Yes / No / Partial", required: true },
//       { label: "Nature / Remarks", type: "Textarea", options: "max 1,000 chars" },
//       { label: "Audit Action Required", type: "Textarea", options: "max 1,000 chars" },
//     ],
//     ehrms: [
//       { label: "e-HRMS Implemented", type: "Radio", options: "Yes / No / Partial", required: true },
//       { label: "A&E Access Level", type: "Dropdown", options: "Full / View-only / Partial / None / Request Placed / Data Dump" },
//       { label: "Nature of Access / Remarks", type: "Textarea", options: "max 1,000 chars" },
//       { label: "Audit Action Required", type: "Textarea", options: "max 1,000 chars" },
//     ],
//     wamis: [
//       { label: "WAMIS Status", type: "Radio", options: "Implemented / Partial / No / Trial", required: true },
//       { label: "A&E Access to WAMIS", type: "Dropdown", options: "Full / View Only / Partial / No Access / Data Dump" },
//       { label: "Nature of Data Available", type: "Textarea", options: "max 1,000 chars" },
//     ],
//     evoucher: [
//       { label: "Overall Voucher Status", type: "Radio", options: "Fully e-Voucher / Mixed / Fully Physical", required: true },
//       { label: "Type Prevalent", type: "Checkbox", options: "e-Voucher / Physical / Both" },
//       { label: "System / Portal Used", type: "Text Input", options: "max 255 chars" },
//       { label: "Digital Signature Status", type: "Dropdown", options: "Yes-All / Yes-Partial / Not Implemented / Planned" },
//       { label: "Digital Signature Remarks", type: "Textarea", options: "max 1,000 chars" },
//     ],
//   };

//   const fields = fieldMap[section.id] || [];

//   return (
//     <div style={{
//       background: "#fff", border: "1px solid #E8E6DF",
//       borderRadius: 12, overflow: "hidden", marginBottom: 14,
//     }}>
//       <div style={{
//         padding: "12px 20px",
//         borderBottom: "1px solid #F1EFE8",
//         background: "#FAFAF8",
//         display: "flex", alignItems: "center", gap: 10,
//       }}>
//         <div style={{
//           width: 10, height: 10, borderRadius: "50%",
//           background: section.color,
//         }} />
//         <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>{section.label}</span>
//         <span style={{ fontSize: 10, color: "#888780", marginLeft: "auto", background: section.bg, color: section.color, padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>
//           {fields.length} fields
//         </span>
//       </div>
//       <div style={{ padding: "4px 20px 12px" }}>
//         {fields.map((f, i) => <FieldPreview key={i} {...f} />)}
//       </div>
//     </div>
//   );
// }

// // ─── SECTION FIELD DEFINITIONS ──────────────────────────
// const SECTION_FIELDS = {
//   ifmis: [
//     { id: "ifmis_state",   label: "State",                   type: "dropdown", options: ALL_STATES,                                          required: true  },
//     { id: "ifmis_access",  label: "IFMIS Access Available",  type: "radio",    options: ["Yes","No","Partial"],                              required: true  },
//     { id: "ifmis_nature",  label: "Nature / Remarks",        type: "textarea", placeholder: "Describe the nature of access or any remarks…", required: false },
//     { id: "ifmis_audit",   label: "Audit Action Required",   type: "textarea", placeholder: "Mention any audit action required…",            required: false },
//   ],
//   ehrms: [
//     { id: "ehrms_impl",    label: "e-HRMS Implemented",      type: "radio",    options: ["Yes","No","Partial"],                                                         required: true  },
//     { id: "ehrms_access",  label: "A&E Access Level",        type: "dropdown", options: ["Full Access","View Only","Partial Access","No Access","Request Placed","Data Dump Only"], required: false },
//     { id: "ehrms_nature",  label: "Nature of Access / Remarks", type: "textarea", placeholder: "Describe nature of access or any remarks…", required: false },
//     { id: "ehrms_audit",   label: "Audit Action Required",   type: "textarea", placeholder: "Mention any audit action required…",            required: false },
//   ],
//   wamis: [
//     { id: "wamis_status",  label: "WAMIS Status",            type: "radio",    options: ["Implemented","Partial","Not Implemented","Trial"], required: true  },
//     { id: "wamis_access",  label: "A&E Access to WAMIS",     type: "dropdown", options: ["Full Access","View Only","Partial (Reports Only)","No Access","Data Dump Available"], required: false },
//     { id: "wamis_nature",  label: "Nature of Data Available",type: "textarea", placeholder: "Describe data available or any remarks…",      required: false },
//   ],
//   evoucher: [
//     { id: "ev_status",     label: "Overall Voucher Status",  type: "radio",    options: ["Fully e-Voucher","Mixed (Both)","Fully Physical"],  required: true  },
//     { id: "ev_type",       label: "Type Prevalent",          type: "checkbox", options: ["e-Voucher","Physical Voucher","Both"],              required: false },
//     { id: "ev_system",     label: "System / Portal Used",    type: "text",     placeholder: "eg; PFMS, State Treasury Portal…",             required: false },
//     { id: "ev_dsc",        label: "Digital Signature Status",type: "dropdown", options: ["Yes — All Vouchers","Yes — Partial","Not Implemented","Planned"], required: false },
//     { id: "ev_dsc_rem",    label: "Digital Signature Remarks",type: "textarea",placeholder: "Any remarks on digital signature implementation…", required: false },
//   ],
// };

// const SUBMISSION_FIELDS = [
//   { id: "sub_name",   label: "Officer Name",        type: "text",  placeholder: "eg; Rajesh Kumar",          required: true  },
//   { id: "sub_desig",  label: "Designation",         type: "text",  placeholder: "eg; Senior Audit Officer",  required: false },
//   { id: "sub_office", label: "Office / A&E Branch", type: "text",  placeholder: "eg; O/o AG (A&E), Punjab",  required: false },
//   { id: "sub_date",   label: "Date of Submission",  type: "date",  placeholder: "",                          required: true  },
//   { id: "sub_email",  label: "Email Address",       type: "email", placeholder: "eg; officer@cag.gov.in",    required: false },
//   { id: "sub_phone",  label: "Phone / Extension",   type: "tel",   placeholder: "eg; +91 98765 43210",       required: false },
//   { id: "sub_rem",    label: "Additional Remarks",  type: "textarea", placeholder: "Any additional remarks or observations…", required: false },
// ];

// // ─── FIELD RENDERER ──────────────────────────────────────
// function FormField({ field, value, onChange, error, submitted }) {
//   const baseInput = {
//     width: "100%", padding: "9px 13px",
//     border: `1.5px solid ${error ? "#A32D2D" : "#D3D1C7"}`,
//     borderRadius: 8, fontSize: 13, color: "#2C2C2A",
//     background: submitted ? "#F7F5EF" : "#fff",
//     boxSizing: "border-box", fontFamily: "inherit",
//     outline: "none", transition: "border-color 0.15s",
//   };

//   const label = (
//     <div style={{ fontSize: 12, fontWeight: 700, color: "#5F5E5A", marginBottom: 6 }}>
//       {field.label}
//       {field.required && <span style={{ color: "#A32D2D", marginLeft: 3 }}>*</span>}
//     </div>
//   );

//   let input = null;

//   if (field.type === "text" || field.type === "email" || field.type === "tel") {
//     input = <input type={field.type} value={value || ""} onChange={e => onChange(e.target.value)} placeholder={field.placeholder} disabled={submitted} style={baseInput} />;
//   } else if (field.type === "date") {
//     const today = new Date().toISOString().split("T")[0];
//     input = <input type="date" value={value || ""} max={today} onChange={e => onChange(e.target.value)} disabled={submitted} style={baseInput} />;
//   } else if (field.type === "textarea") {
//     input = (
//       <div>
//         <textarea value={value || ""} onChange={e => onChange(e.target.value)} placeholder={field.placeholder} disabled={submitted} rows={3} maxLength={1000}
//           style={{ ...baseInput, resize: "vertical" }} />
//         <div style={{ fontSize: 10, color: "#B4B2A9", textAlign: "right", marginTop: 2 }}>{(value || "").length}/1000</div>
//       </div>
//     );
//   } else if (field.type === "dropdown") {
//     input = (
//       <select value={value || ""} onChange={e => onChange(e.target.value)} disabled={submitted}
//         style={{ ...baseInput, appearance: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888780' stroke-width='1.5' fill='none'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", paddingRight: 32 }}>
//         <option value="">— Select —</option>
//         {field.options.map(o => <option key={o} value={o}>{o}</option>)}
//       </select>
//     );
//   } else if (field.type === "radio") {
//     input = (
//       <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
//         {field.options.map(o => {
//           const selected = value === o;
//           return (
//             <div key={o} onClick={() => !submitted && onChange(o)} style={{
//               padding: "7px 14px", borderRadius: 20, cursor: submitted ? "default" : "pointer",
//               border: `1.5px solid ${selected ? "#185FA5" : "#D3D1C7"}`,
//               background: selected ? "#E6F1FB" : "#FAFAF8",
//               fontSize: 12, fontWeight: selected ? 700 : 500,
//               color: selected ? "#185FA5" : "#5F5E5A",
//               transition: "all 0.13s",
//             }}>
//               {selected ? "● " : "○ "}{o}
//             </div>
//           );
//         })}
//       </div>
//     );
//   } else if (field.type === "checkbox") {
//     const vals = value || [];
//     input = (
//       <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
//         {field.options.map(o => {
//           const checked = vals.includes(o);
//           return (
//             <div key={o} onClick={() => { if (submitted) return; onChange(checked ? vals.filter(x => x !== o) : [...vals, o]); }} style={{
//               padding: "7px 14px", borderRadius: 20, cursor: submitted ? "default" : "pointer",
//               border: `1.5px solid ${checked ? "#0F6E56" : "#D3D1C7"}`,
//               background: checked ? "#E1F5EE" : "#FAFAF8",
//               fontSize: 12, fontWeight: checked ? 700 : 500,
//               color: checked ? "#0F6E56" : "#5F5E5A",
//               transition: "all 0.13s", display: "flex", alignItems: "center", gap: 6,
//             }}>
//               <span style={{ fontSize: 13 }}>{checked ? "☑" : "☐"}</span> {o}
//             </div>
//           );
//         })}
//       </div>
//     );
//   }

//   return (
//     <div style={{ marginBottom: 16 }}>
//       {label}
//       {input}
//       {error && <div style={{ fontSize: 11, color: "#A32D2D", marginTop: 4 }}>⚠ {error}</div>}
//     </div>
//   );
// }

// // ─── PROGRESS BAR ────────────────────────────────────────
// function ProgressBar({ pct, color }) {
//   return (
//     <div style={{ height: 6, background: "#E8E6DF", borderRadius: 10, overflow: "hidden" }}>
//       <div style={{
//         height: "100%", width: `${pct}%`,
//         background: color || "#185FA5",
//         borderRadius: 10, transition: "width 0.4s ease",
//       }} />
//     </div>
//   );
// }

// // ─── SUBMIT SUCCESS OVERLAY ──────────────────────────────
// function SubmitSuccessOverlay({ form, onClose }) {
//   return (
//     <div style={{
//       position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
//       zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center",
//     }}>
//       <div style={{
//         background: "#fff", borderRadius: 20, padding: "40px 48px",
//         textAlign: "center", maxWidth: 440,
//         boxShadow: "0 24px 60px rgba(0,0,0,0.18)",
//         animation: "fadeIn 0.3s ease",
//       }}>
//         <div style={{
//           width: 72, height: 72, borderRadius: "50%",
//           background: "linear-gradient(135deg, #0F6E56, #185FA5)",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           fontSize: 32, margin: "0 auto 20px",
//         }}>✓</div>
//         <div style={{ fontSize: 22, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, serif", marginBottom: 8 }}>
//           Form Submitted!
//         </div>
//         <div style={{ fontSize: 13, color: "#888780", lineHeight: 1.6, marginBottom: 24 }}>
//           Aapka response successfully record ho gaya hai.<br />
//           <strong style={{ color: "#2C2C2A" }}>{form?.formId}</strong> ke liye submission complete hai.
//         </div>
//         <div style={{
//           background: "#F7F5EF", borderRadius: 10, padding: "14px 20px",
//           fontSize: 12, color: "#5F5E5A", marginBottom: 24, textAlign: "left",
//         }}>
//           <div style={{ fontWeight: 700, marginBottom: 6, color: "#2C2C2A" }}>Submission Details</div>
//           <div>Form: {form?.name}</div>
//           <div>Survey Year: {form?.surveyYear}</div>
//           <div>Submitted: {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</div>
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

// // ─── USER VIEW — MODULE 1 ────────────────────────────────
// function UserView({ forms, customSections }) {
//   const publishedForms = forms.filter(f => f.status === "published");
//   const [selectedFormId, setSelectedFormId] = useState(publishedForms[0]?.id || null);
//   const [formData, setFormData] = useState({});
//   const [errors, setErrors]     = useState({});
//   const [submitted, setSubmitted] = useState(false);
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [draftSaved, setDraftSaved]   = useState(false);
//   const draftRef = useRef();

//   const selectedForm = forms.find(f => f.id === selectedFormId);

//   const allSections = selectedForm
//     ? [...SECTIONS, ...customSections].filter(s => selectedForm.sections.includes(s.id))
//     : [];

//   // Build all fields for progress calculation
//   const allFields = [
//     ...allSections.flatMap(s => s.isCustom
//       ? (s.columns || []).map((col, i) => ({ id: `${s.id}_col_${i}`, label: col.name, type: col.dataType === "number" || col.dataType === "integer" || col.dataType === "decimal" || col.dataType === "percent" ? "text" : col.dataType, placeholder: col.placeholder, required: false }))
//       : (SECTION_FIELDS[s.id] || [])
//     ),
//     ...SUBMISSION_FIELDS,
//   ];

//   const requiredFields = allFields.filter(f => f.required);
//   const filledRequired = requiredFields.filter(f => {
//     const v = formData[f.id];
//     return v !== undefined && v !== "" && (Array.isArray(v) ? v.length > 0 : true);
//   });
//   const totalFilled = allFields.filter(f => {
//     const v = formData[f.id];
//     return v !== undefined && v !== "" && (Array.isArray(v) ? v.length > 0 : true);
//   });

//   const progressPct = allFields.length > 0 ? Math.round((totalFilled.length / allFields.length) * 100) : 0;
//   const requiredPct = requiredFields.length > 0 ? Math.round((filledRequired.length / requiredFields.length) * 100) : 100;

//   const setField = (id, val) => {
//     setFormData(d => ({ ...d, [id]: val }));
//     setErrors(e => ({ ...e, [id]: undefined }));
//     // Auto-draft save after 2s
//     clearTimeout(draftRef.current);
//     draftRef.current = setTimeout(() => setDraftSaved(true), 2000);
//   };

//   const validate = () => {
//     const newErrors = {};
//     requiredFields.forEach(f => {
//       const v = formData[f.id];
//       if (!v || v === "" || (Array.isArray(v) && v.length === 0)) {
//         newErrors[f.id] = "Ye field required hai";
//       }
//     });
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = () => {
//     if (validate()) {
//       setSubmitted(true);
//       setShowSuccess(true);
//     } else {
//       // Scroll to first error
//       const firstErr = document.querySelector("[data-error='true']");
//       if (firstErr) firstErr.scrollIntoView({ behavior: "smooth", block: "center" });
//     }
//   };

//   const handleReset = () => {
//     setFormData({});
//     setErrors({});
//     setSubmitted(false);
//     setShowSuccess(false);
//     setDraftSaved(false);
//   };

//   if (publishedForms.length === 0) {
//     return (
//       <div style={{
//         display: "flex", alignItems: "center", justifyContent: "center",
//         height: "calc(100vh - 60px)", flexDirection: "column", gap: 12,
//       }}>
//         <div style={{ fontSize: 40 }}>📭</div>
//         <div style={{ fontWeight: 700, color: "#2C2C2A", fontSize: 16 }}>Koi Published Form Nahi Hai</div>
//         <div style={{ fontSize: 13, color: "#888780" }}>Form Builder mein jaake pehle ek form publish karo</div>
//       </div>
//     );
//   }

//   return (
//     <div style={{ display: "flex", height: "calc(100vh - 60px)", background: "#F7F5EF" }}>

//       {/* Left — Form Selector */}
//       <aside style={{
//         width: 240, minWidth: 240, background: "#fff",
//         borderRight: "1px solid #E8E6DF",
//         display: "flex", flexDirection: "column",
//         height: "100%", overflowY: "auto",
//         padding: "18px 14px",
//       }}>
//         <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 10 }}>
//           Published Forms
//         </div>
//         {publishedForms.map(f => (
//           <div key={f.id} onClick={() => { setSelectedFormId(f.id); handleReset(); }} style={{
//             padding: "10px 12px", borderRadius: 8, cursor: "pointer", marginBottom: 4,
//             background: f.id === selectedFormId ? "#E6F1FB" : "transparent",
//             border: f.id === selectedFormId ? "1px solid #B5D4F4" : "1px solid transparent",
//             transition: "all 0.13s",
//           }}>
//             <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A" }}>{f.name}</div>
//             <div style={{ fontSize: 11, color: "#888780", marginTop: 2 }}>{f.formId} · {f.surveyYear}</div>
//           </div>
//         ))}

//         {/* Progress Panel */}
//         {selectedForm && (
//           <div style={{ marginTop: 24, padding: "14px", background: "#F7F5EF", borderRadius: 10, border: "1px solid #E8E6DF" }}>
//             <div style={{ fontSize: 11, fontWeight: 700, color: "#5F5E5A", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>
//               Progress
//             </div>
//             <div style={{ marginBottom: 10 }}>
//               <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888780", marginBottom: 4 }}>
//                 <span>Overall Filled</span><span style={{ fontWeight: 700, color: "#185FA5" }}>{progressPct}%</span>
//               </div>
//               <ProgressBar pct={progressPct} color="#185FA5" />
//             </div>
//             <div>
//               <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888780", marginBottom: 4 }}>
//                 <span>Required Fields</span>
//                 <span style={{ fontWeight: 700, color: requiredPct === 100 ? "#0F6E56" : "#A32D2D" }}>{filledRequired.length}/{requiredFields.length}</span>
//               </div>
//               <ProgressBar pct={requiredPct} color={requiredPct === 100 ? "#0F6E56" : "#A32D2D"} />
//             </div>
//             {draftSaved && !submitted && (
//               <div style={{ marginTop: 10, fontSize: 11, color: "#533AB7", fontWeight: 600 }}>
//                 💾 Draft auto-saved
//               </div>
//             )}
//           </div>
//         )}

//         {/* Section jump links */}
//         {selectedForm && allSections.length > 0 && (
//           <div style={{ marginTop: 16 }}>
//             <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 8 }}>
//               Jump To
//             </div>
//             {allSections.map(s => (
//               <div key={s.id} onClick={() => document.getElementById(`section-${s.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })} style={{
//                 fontSize: 12, color: s.color, fontWeight: 600, padding: "5px 8px",
//                 borderRadius: 6, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
//               }}>
//                 <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
//                 {s.label}
//               </div>
//             ))}
//             <div onClick={() => document.getElementById("section-submission")?.scrollIntoView({ behavior: "smooth" })} style={{ fontSize: 12, color: "#185FA5", fontWeight: 600, padding: "5px 8px", borderRadius: 6, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
//               <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#185FA5", flexShrink: 0 }} />
//               Submission Details
//             </div>
//           </div>
//         )}
//       </aside>

//       {/* Right — Form Canvas */}
//       <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px", maxWidth: 820 }}>

//         {/* Form Header */}
//         <div style={{ marginBottom: 24 }}>
//           <div style={{ fontSize: 11, color: "#888780", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>
//             {selectedForm?.formId} · Survey {selectedForm?.surveyYear}
//           </div>
//           <h1 style={{ fontSize: 22, fontWeight: 800, color: "#2C2C2A", fontFamily: "Georgia, serif", margin: "0 0 6px" }}>
//             {selectedForm?.name}
//           </h1>
//           {selectedForm?.description && (
//             <div style={{ fontSize: 13, color: "#5F5E5A", lineHeight: 1.6, background: "#fff", border: "1px solid #E8E6DF", borderRadius: 10, padding: "10px 16px" }}>
//               {selectedForm.description}
//             </div>
//           )}
//           {submitted && (
//             <div style={{ marginTop: 12, background: "#E1F5EE", border: "1px solid #9FE1CB", borderRadius: 10, padding: "10px 16px", fontSize: 13, color: "#0F6E56", fontWeight: 600 }}>
//               ✓ Form submitted — Read-only mode
//             </div>
//           )}
//         </div>

//         {/* Sections */}
//         {allSections.map(s => {
//           const fields = s.isCustom
//             ? (s.columns || []).map((col, i) => ({ id: `${s.id}_col_${i}`, label: col.name, type: ["number","integer","decimal","percent"].includes(col.dataType) ? "text" : col.dataType === "yesno" ? "radio" : col.dataType, placeholder: col.placeholder, required: false, options: col.dataType === "yesno" ? ["Yes","No"] : col.dataType === "radio" ? [] : undefined }))
//             : (SECTION_FIELDS[s.id] || []);

//           return (
//             <div key={s.id} id={`section-${s.id}`} style={{
//               background: "#fff", border: `1px solid ${s.color}33`,
//               borderRadius: 14, overflow: "hidden", marginBottom: 20,
//             }}>
//               <div style={{
//                 padding: "14px 22px", background: s.bg,
//                 borderBottom: `1px solid ${s.color}33`,
//                 display: "flex", alignItems: "center", gap: 10,
//               }}>
//                 <div style={{ width: 12, height: 12, borderRadius: "50%", background: s.color }} />
//                 <span style={{ fontSize: 14, fontWeight: 700, color: s.color }}>{s.label}</span>
//                 {s.isCustom && <span style={{ fontSize: 9, fontWeight: 700, background: s.color, color: "#fff", padding: "1px 7px", borderRadius: 10 }}>CUSTOM</span>}
//                 <span style={{ marginLeft: "auto", fontSize: 11, color: s.color, fontWeight: 600 }}>
//                   {fields.filter(f => f.required).length > 0 ? `${fields.filter(f => f.required).length} required` : `${fields.length} fields`}
//                 </span>
//               </div>
//               <div style={{ padding: "20px 22px" }}>
//                 {fields.map(f => (
//                   <div key={f.id} data-error={!!errors[f.id]}>
//                     <FormField field={f} value={formData[f.id]} onChange={val => setField(f.id, val)} error={errors[f.id]} submitted={submitted} />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           );
//         })}

//         {/* Submission Details */}
//         <div id="section-submission" style={{
//           background: "#fff", border: "1px solid #185FA533",
//           borderRadius: 14, overflow: "hidden", marginBottom: 20,
//         }}>
//           <div style={{
//             padding: "14px 22px", background: "#E6F1FB",
//             borderBottom: "1px solid #185FA533",
//             display: "flex", alignItems: "center", gap: 10,
//           }}>
//             <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#185FA5" }} />
//             <span style={{ fontSize: 14, fontWeight: 700, color: "#185FA5" }}>Submission Details</span>
//             <span style={{ marginLeft: "auto", fontSize: 11, color: "#185FA5", fontWeight: 600 }}>2 required</span>
//           </div>
//           <div style={{ padding: "20px 22px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
//             {SUBMISSION_FIELDS.map((f, i) => (
//               <div key={f.id} style={{ gridColumn: f.type === "textarea" ? "1 / -1" : "auto" }} data-error={!!errors[f.id]}>
//                 <FormField field={f} value={formData[f.id]} onChange={val => setField(f.id, val)} error={errors[f.id]} submitted={submitted} />
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Submit / Reset Buttons */}
//         {!submitted ? (
//           <div style={{ display: "flex", gap: 12, marginBottom: 40 }}>
//             <button onClick={() => { setDraftSaved(true); }} style={{
//               padding: "11px 22px", borderRadius: 10,
//               background: "#EEEDFE", color: "#533AB7",
//               border: "1.5px solid #AFA9EC",
//               fontSize: 13, fontWeight: 700, cursor: "pointer",
//             }}>💾 Save Draft</button>
//             <button onClick={handleSubmit} style={{
//               flex: 1, padding: "12px", borderRadius: 10,
//               background: "linear-gradient(135deg, #185FA5, #0F6E56)",
//               color: "#fff", border: "none",
//               fontSize: 14, fontWeight: 700, cursor: "pointer",
//               boxShadow: "0 4px 16px rgba(24,95,165,0.25)",
//             }}>
//               Submit Form →
//             </button>
//           </div>
//         ) : (
//           <div style={{ display: "flex", gap: 12, marginBottom: 40 }}>
//             <button onClick={handleReset} style={{
//               padding: "11px 22px", borderRadius: 10,
//               background: "#F1EFE8", color: "#444441",
//               border: "1.5px solid #D3D1C7",
//               fontSize: 13, fontWeight: 700, cursor: "pointer",
//             }}>🔄 Fill New Response</button>
//           </div>
//         )}
//       </div>

//       {showSuccess && <SubmitSuccessOverlay form={selectedForm} onClose={() => setShowSuccess(false)} />}
//     </div>
//   );
// }


// function Editor({ form, onUpdate, onSaveDraft, onPublish, onClone, showToast, customSections, onAddCustomSection, onRemoveCustomSection }) {
//   const isLocked = form.status === "published" || form.status === "superseded" || form.status === "archived";
//   const [publishConfirm, setPublishConfirm] = useState(false);

//   const canPublish = form.states.length > 0 && form.sections.length > 0 && !isLocked;

//   const handlePublish = () => {
//     if (!canPublish) return;
//     if (!publishConfirm) { setPublishConfirm(true); return; }
//     onPublish(form.id);
//     setPublishConfirm(false);
//   };

//   return (
//     <div style={{
//       flex: 1, overflowY: "auto", padding: "28px 32px",
//       maxWidth: 860, width: "100%",
//     }}>
//       {/* Header */}
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, gap: 16, flexWrap: "wrap" }}>
//         <div>
//           <div style={{ fontSize: 11, color: "#888780", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>
//             Form Builder · {form.formId}
//           </div>
//           <h1 style={{
//             fontSize: 22, fontWeight: 800, color: "#2C2C2A",
//             fontFamily: "Georgia, 'Times New Roman', serif", margin: 0,
//           }}>{form.name}</h1>
//           <div style={{ fontSize: 12, color: "#888780", marginTop: 4 }}>
//             Created {form.createdAt} · Last saved {form.savedAt}
//           </div>
//         </div>
//         <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
//           <Badge status={form.status} />
//           {isLocked && (
//             <button onClick={() => onClone(form.id)} style={{
//               padding: "8px 16px", borderRadius: 8, border: "1.5px solid #D3D1C7",
//               background: "#F1EFE8", fontSize: 12, fontWeight: 700,
//               color: "#444441", cursor: "pointer",
//             }}>🔀 Clone Version</button>
//           )}
//           {!isLocked && (
//             <>
//               <button onClick={() => onSaveDraft(form.id)} style={{
//                 padding: "8px 16px", borderRadius: 8,
//                 background: "#EEEDFE", color: "#533AB7",
//                 border: "1.5px solid #AFA9EC",
//                 fontSize: 12, fontWeight: 700, cursor: "pointer",
//               }}>💾 Save Draft</button>
//               <button
//                 onClick={handlePublish}
//                 disabled={!canPublish}
//                 style={{
//                   padding: "8px 18px", borderRadius: 8,
//                   background: canPublish ? (publishConfirm ? "#A32D2D" : "#0F6E56") : "#D3D1C7",
//                   color: canPublish ? "#fff" : "#888780",
//                   border: "none", fontSize: 12, fontWeight: 700,
//                   cursor: canPublish ? "pointer" : "not-allowed",
//                   transition: "background 0.15s",
//                 }}>
//                 {publishConfirm ? "⚠️ Confirm Publish?" : "🚀 Publish Form"}
//               </button>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Lock notice */}
//       {isLocked && (
//         <div style={{
//           background: "#FAEEDA", border: "1px solid #FAC775",
//           borderRadius: 10, padding: "12px 18px", marginBottom: 20,
//           fontSize: 13, color: "#633806", fontWeight: 500,
//           display: "flex", alignItems: "center", gap: 10,
//         }}>
//           🔒 This form is <strong>{form.status}</strong> and cannot be edited. Use "Clone Version" to create an editable copy.
//         </div>
//       )}

//       {/* Form Info Card */}
//       <div style={{
//         background: "#fff", border: "1px solid #E8E6DF",
//         borderRadius: 12, overflow: "hidden", marginBottom: 18,
//       }}>
//         <div style={{
//           padding: "14px 20px", borderBottom: "1px solid #F1EFE8",
//           background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10,
//         }}>
//           <div style={{ width: 28, height: 28, borderRadius: 7, background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>ℹ️</div>
//           <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>Form Information</span>
//         </div>
//         <div style={{ padding: "18px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
//           <div>
//             <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Form Title *</div>
//             <input
//               value={form.name} disabled={isLocked}
//               onChange={e => onUpdate(form.id, { name: e.target.value })}
//               style={{
//                 width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7",
//                 borderRadius: 8, fontSize: 13, color: "#2C2C2A",
//                 background: isLocked ? "#F1EFE8" : "#fff",
//               }}
//             />
//           </div>
//           <div>
//             <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Survey Year</div>
//             <input
//               value={form.surveyYear} disabled={isLocked}
//               onChange={e => onUpdate(form.id, { surveyYear: e.target.value })}
//               style={{
//                 width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7",
//                 borderRadius: 8, fontSize: 13, color: "#2C2C2A",
//                 background: isLocked ? "#F1EFE8" : "#fff",
//               }}
//             />
//           </div>
//           <div style={{ gridColumn: "1 / -1" }}>
//             <div style={{ fontSize: 11, fontWeight: 700, color: "#888780", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Description / Instructions</div>
//             <textarea
//               value={form.description} disabled={isLocked}
//               onChange={e => onUpdate(form.id, { description: e.target.value })}
//               rows={2}
//               style={{
//                 width: "100%", padding: "9px 13px", border: "1.5px solid #D3D1C7",
//                 borderRadius: 8, fontSize: 13, color: "#2C2C2A",
//                 background: isLocked ? "#F1EFE8" : "#fff",
//                 resize: "vertical", fontFamily: "inherit",
//               }}
//             />
//           </div>
//         </div>
//       </div>

//       {/* State Assignment */}
//       <div style={{
//         background: "#fff", border: `1.5px solid ${form.states.length > 0 ? "#9FE1CB" : "#E8E6DF"}`,
//         borderRadius: 12, overflow: "visible", marginBottom: 18,
//       }}>
//         <div style={{
//           padding: "14px 20px", borderBottom: "1px solid #F1EFE8",
//           background: form.states.length > 0 ? "#E1F5EE" : "#FAFAF8",
//           display: "flex", alignItems: "center", gap: 10,
//         }}>
//           <div style={{ width: 28, height: 28, borderRadius: 7, background: "#E1F5EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>📍</div>
//           <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>State Assignment</span>
//           <span style={{ marginLeft: "auto", fontSize: 12, color: form.states.length > 0 ? "#0F6E56" : "#A32D2D", fontWeight: 600 }}>
//             {form.states.length > 0
//               ? `✓ ${form.states.length} state${form.states.length > 1 ? "s" : ""} selected`
//               : "⚠ No state selected — Publish disabled"}
//           </span>
//         </div>
//         <div style={{ padding: "16px 20px" }}>
//           <MultiStateSelect
//             value={form.states}
//             onChange={val => onUpdate(form.id, { states: val })}
//             disabled={isLocked}
//           />
//           {form.states.length > 0 && (
//             <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 }}>
//               {form.states.map(s => (
//                 <span key={s} style={{
//                   fontSize: 11, fontWeight: 600, background: "#E1F5EE",
//                   color: "#0F6E56", padding: "3px 10px", borderRadius: 20,
//                 }}>{s}</span>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Section Configuration */}
//       <SectionToggleCard
//         sections={SECTIONS}
//         enabled={form.sections}
//         onChange={val => onUpdate(form.id, { sections: val })}
//         disabled={isLocked}
//         customSections={customSections}
//         onAddCustom={onAddCustomSection}
//         onRemoveCustom={onRemoveCustomSection}
//       />

//       {/* Field Previews for enabled sections */}
//       {form.sections.length > 0 && (
//         <div>
//           <div style={{
//             fontSize: 11, fontWeight: 700, color: "#B4B2A9",
//             letterSpacing: "0.08em", textTransform: "uppercase",
//             marginBottom: 12,
//           }}>Field Preview — Enabled Sections</div>
//           {[...SECTIONS, ...customSections].filter(s => form.sections.includes(s.id)).map(s =>
//             s.isCustom ? (
//               <div key={s.id} style={{ background: "#fff", border: "1px solid #E8E6DF", borderRadius: 12, overflow: "hidden", marginBottom: 14 }}>
//                 <div style={{ padding: "12px 20px", borderBottom: "1px solid #F1EFE8", background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10 }}>
//                   <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.color }} />
//                   <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>{s.label}</span>
//                   <span style={{ marginLeft: "auto", fontSize: 10, background: s.bg, color: s.color, padding: "2px 8px", borderRadius: 20, fontWeight: 700 }}>CUSTOM · {s.columns?.length} fields</span>
//                 </div>
//                 <div style={{ padding: "4px 20px 12px" }}>
//                   {s.columns?.map((col, i) => (
//                     <div key={i} style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 8, padding: "8px 0", borderBottom: "0.5px solid #F1EFE8", alignItems: "center" }}>
//                       <div style={{ fontSize: 12, fontWeight: 600, color: "#5F5E5A" }}>{col.name}</div>
//                       <input readOnly value="" placeholder={col.placeholder} style={{ padding: "6px 10px", border: "1.5px dashed #D3D1C7", borderRadius: 6, fontSize: 12, background: "#FAFAF8", fontStyle: "italic", color: "#B4B2A9" }} />
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ) : (
//               <SectionFieldCard key={s.id} section={s} />
//             )
//           )}
//           {/* Submission Details always shown */}
//           <div style={{
//             background: "#fff", border: "1px solid #E8E6DF",
//             borderRadius: 12, overflow: "hidden", marginBottom: 14,
//           }}>
//             <div style={{
//               padding: "12px 20px", borderBottom: "1px solid #F1EFE8",
//               background: "#FAFAF8", display: "flex", alignItems: "center", gap: 10,
//             }}>
//               <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#185FA5" }} />
//               <span style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A" }}>Submission Details</span>
//               <span style={{ marginLeft: "auto", fontSize: 10, color: "#185FA5", background: "#E6F1FB", padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>Always Included</span>
//             </div>
//             <div style={{ padding: "4px 20px 12px" }}>
//               {[
//                 { label: "Officer Name", type: "Text Input", options: "required", required: true },
//                 { label: "Designation", type: "Text Input", options: "optional" },
//                 { label: "Office / A&E Branch", type: "Text Input", options: "optional" },
//                 { label: "Date of Submission", type: "Date Picker", options: "no future date · required", required: true },
//                 { label: "Email Address", type: "Email", options: "RFC 5322 validation" },
//                 { label: "Phone / Extension", type: "Tel Input", options: "optional" },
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

// // ─── TOP BAR ─────────────────────────────────────────────
// function TopBar({ onNewForm, onTabChange, activeTab }) {
//   return (
//     <header style={{
//       height: 60, background: "#fff",
//       borderBottom: "1px solid #E8E6DF",
//       display: "flex", alignItems: "center",
//       justifyContent: "space-between", padding: "0 24px",
//       position: "sticky", top: 0, zIndex: 100,
//     }}>
//       <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//         <div style={{
//           width: 36, height: 36, borderRadius: 9,
//           background: "linear-gradient(135deg, #185FA5 0%, #0F6E56 100%)",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           color: "#fff", fontSize: 13, fontWeight: 800, letterSpacing: "-0.5px",
//           fontFamily: "Georgia, serif",
//         }}>GA</div>
//         <div>
//           <div style={{ fontSize: 15, fontWeight: 700, color: "#2C2C2A", lineHeight: 1.2, fontFamily: "Georgia, serif" }}>
//             GA Wing Survey Portal
//           </div>
//           <div style={{ fontSize: 10, color: "#888780" }}>Ministry of Finance · IT Systems Access · 2026-27</div>
//         </div>
//       </div>

//       <div style={{
//         display: "flex", gap: 3, background: "#F1EFE8",
//         borderRadius: 8, padding: 3,
//       }}>
//         {["builder", "user", "dashboard"].map(tab => (
//           <button key={tab} onClick={() => onTabChange(tab)} style={{
//             padding: "6px 14px", borderRadius: 6, border: "none",
//             background: activeTab === tab ? "#fff" : "transparent",
//             color: activeTab === tab ? "#185FA5" : "#888780",
//             fontSize: 12, fontWeight: activeTab === tab ? 700 : 500,
//             cursor: "pointer", transition: "all 0.13s",
//             boxShadow: activeTab === tab ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
//           }}>
//             {tab === "builder" ? "🛠 Form Builder" : tab === "user" ? "👁 User View" : "📊 Dashboard"}
//           </button>
//         ))}
//       </div>

//       <button onClick={onNewForm} style={{
//         display: "flex", alignItems: "center", gap: 6,
//         padding: "8px 16px", borderRadius: 8,
//         background: "#185FA5", color: "#fff",
//         border: "none", fontSize: 12, fontWeight: 700,
//         cursor: "pointer",
//       }}>＋ New Form</button>
//     </header>
//   );
// }

// // ─── ROOT APP ─────────────────────────────────────────────
// export default function GAWingFormBuilder() {
//   const [forms, setForms] = useState(INITIAL_FORMS);
//   const [activeId, setActiveId] = useState(1);
//   const [activeTab, setActiveTab] = useState("builder");
//   const [toast, setToast] = useState({ msg: "", type: "", visible: false });
//   const [customSections, setCustomSections] = useState([]);
//   const toastRef = useRef();

//   const handleAddCustomSection = (sec) => {
//     setCustomSections(cs => [...cs, sec]);
//     showToast(`✓ Section "${sec.label}" created!`, "success");
//   };
//   const handleRemoveCustomSection = (id) => {
//     setCustomSections(cs => cs.filter(s => s.id !== id));
//   };

//   const showToast = (msg, type = "success") => {
//     setToast({ msg, type, visible: true });
//     clearTimeout(toastRef.current);
//     toastRef.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2800);
//   };

//   const activeForm = forms.find(f => f.id === activeId);

//   const handleUpdate = (id, patch) => {
//     setForms(fs => fs.map(f => f.id === id ? { ...f, ...patch, savedAt: "just now" } : f));
//   };

//   const handleSaveDraft = (id) => {
//     setForms(fs => fs.map(f => f.id === id ? { ...f, status: "draft", savedAt: "just now" } : f));
//     showToast("💾 Saved as draft", "draft");
//   };

//   const handlePublish = (id) => {
//     const f = forms.find(x => x.id === id);
//     // Supersede existing published forms for same states
//     setForms(fs => fs.map(frm => {
//       if (frm.id === id) return { ...frm, status: "published", savedAt: "just now" };
//       if (frm.status === "published" && frm.states.some(s => f.states.includes(s))) {
//         return { ...frm, status: "superseded" };
//       }
//       return frm;
//     }));
//     showToast(`🚀 Published for ${f.states.length} state${f.states.length > 1 ? "s" : ""}!`, "success");
//   };

//   const handleClone = (id) => {
//     const f = forms.find(x => x.id === id);
//     const newId = Date.now();
//     const newForm = {
//       ...f, id: newId,
//       name: `${f.name} (Copy)`,
//       status: "draft", savedAt: "just now",
//       states: [],
//       formId: `GAW-CLONE-${newId.toString().slice(-4)}`,
//       createdAt: "Today",
//     };
//     setForms(fs => [newForm, ...fs]);
//     setActiveId(newId);
//     showToast("🔀 Cloned to new draft", "draft");
//   };

//   const handleNewForm = () => {
//     const newId = Date.now();
//     const newForm = {
//       id: newId,
//       name: `New Survey Form ${forms.length + 1}`,
//       sections: ["ehrms", "ifmis"],
//       states: [], status: "draft",
//       surveyYear: "2026-27",
//       description: "",
//       savedAt: "just now",
//       createdAt: "Today",
//       formId: `GAW-NEW-${newId.toString().slice(-4)}`,
//     };
//     setForms(fs => [newForm, ...fs]);
//     setActiveId(newId);
//     showToast("✚ New form created", "draft");
//   };

//   return (
//     <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#F7F5EF", minHeight: "100vh" }}>
//       <TopBar onNewForm={handleNewForm} onTabChange={setActiveTab} activeTab={activeTab} />

//       {activeTab === "builder" && (
//         <div style={{ display: "flex", height: "calc(100vh - 60px)" }}>
//           <Sidebar forms={forms} activeId={activeId} onSelect={setActiveId} />
//           {activeForm && (
//             <Editor
//               form={activeForm}
//               onUpdate={handleUpdate}
//               onSaveDraft={handleSaveDraft}
//               onPublish={handlePublish}
//               onClone={handleClone}
//               showToast={showToast}
//               customSections={customSections}
//               onAddCustomSection={handleAddCustomSection}
//               onRemoveCustomSection={handleRemoveCustomSection}
//             />
//           )}
//         </div>
//       )}

//       {activeTab === "user" && (
//         <UserView forms={forms} customSections={customSections} />
//       )}

//       {activeTab === "dashboard" && (
//         <div style={{
//           display: "flex", alignItems: "center", justifyContent: "center",
//           height: "calc(100vh - 60px)",
//           flexDirection: "column", gap: 12,
//           color: "#888780", fontSize: 14,
//         }}>
//           <div style={{ fontSize: 40 }}>📊</div>
//           <div style={{ fontWeight: 700, color: "#2C2C2A", fontSize: 16 }}>Analytics Dashboard — Module 3</div>
//           <div style={{ fontSize: 13 }}>Coming in next step — Real-time response analytics</div>
//         </div>
//       )}

//       <Toast msg={toast.msg} type={toast.type} visible={toast.visible} />
//     </div>
//   );
// }



















// // Jo implement hoga:
// // 1. localStorage — forms, drafts, responses persist honge
// // 2. State Officer "Soft Login" — state select karke enter karo
// // 3. Admin Login — separate view (password: admin123 for now)
// // 4. State-wise form filtering
// // 5. "No forms" professional window
// // New File Structure:
// // src/
// // ├── App.jsx              ← Router (Admin vs Officer)
// // ├── AdminPortal.jsx      ← Poora Form Builder (abhi wala)
// // ├── OfficerPortal.jsx    ← State Login + User View
// // └── store.js             ← localStorage data layer
// //                             (baad mein API se replace hoga)



// import { useState, useEffect } from "react";
// import AdminPortal from "./AdminPortal.jsx";
// import OfficerPortal from "./OfficerPortal.jsx";
// import { initStore } from "./store.js";

// initStore();

// export default function App() {
//   const [mode, setMode] = useState("officer"); // "officer" | "admin"
//   return mode === "admin"
//     ? <AdminPortal onSwitchToOfficer={() => setMode("officer")} />
//     : <OfficerPortal onSwitchToAdmin={() => setMode("admin")} />;
// }




import { useState } from "react";
import AdminPortal from "./AdminPortal.jsx";
import OfficerPortal from "./OfficerPortal.jsx";
import { initStore } from "./store.js";

initStore();

export default function App() {
  const [mode, setMode] = useState(null); // null=home, "admin", "officer"

  if (mode === "admin")   return <AdminPortal   onSwitchToOfficer={() => setMode("officer")} onHome={() => setMode(null)} />;
  if (mode === "officer") return <OfficerPortal onSwitchToAdmin={()  => setMode("admin")}   onHome={() => setMode(null)} />;

  // ── HOME / LANDING PAGE ──────────────────────────────
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #F7F5EF 0%, #EAF1FB 60%, #E1F5EE 100%)",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      display: "flex", flexDirection: "column",
    }}>

      {/* Top bar */}
      <header style={{
        height: 60, background: "#fff",
        borderBottom: "1px solid #E8E6DF",
        display: "flex", alignItems: "center",
        padding: "0 32px", gap: 14,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 9,
          background: "linear-gradient(135deg, #185FA5 0%, #0F6E56 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", fontSize: 13, fontWeight: 800, fontFamily: "Georgia, serif",
          flexShrink: 0,
        }}>GA</div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#2C2C2A", lineHeight: 1.2, fontFamily: "Georgia, serif" }}>
            GA Wing Survey Portal
          </div>
          <div style={{ fontSize: 10, color: "#888780" }}>
            Office of the Controller General of Accounts · Ministry of Finance
          </div>
        </div>
      </header>

      {/* Main content */}
      <div style={{
        flex: 1, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "40px 24px",
      }}>

        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: 52, maxWidth: 540 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "#E6F1FB", border: "1px solid #B5D4F4",
            borderRadius: 20, padding: "5px 14px", marginBottom: 18,
            fontSize: 11, fontWeight: 700, color: "#185FA5",
            letterSpacing: "0.08em", textTransform: "uppercase",
          }}>
            IT Systems Access Survey · 2026-27
          </div>
          <h1 style={{
            fontSize: 34, fontWeight: 900, color: "#2C2C2A",
            fontFamily: "Georgia, 'Times New Roman', serif",
            margin: "0 0 14px", lineHeight: 1.25,
          }}>
            GA Wing Information<br />Management System
          </h1>
          <p style={{
            fontSize: 14, color: "#5F5E5A", lineHeight: 1.7,
            margin: 0,
          }}>
            Centralized portal for IT systems access survey across all<br />
            A&amp;E offices of the Controller General of Accounts.
          </p>
        </div>

        {/* Two cards */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: 20, maxWidth: 680, width: "100%",
        }}>

          {/* Admin Card */}
          <div onClick={() => setMode("admin")} style={{
            background: "#fff",
            border: "1.5px solid #E8E6DF",
            borderRadius: 18, padding: "32px 28px",
            cursor: "pointer", transition: "all 0.18s",
            boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
            display: "flex", flexDirection: "column", gap: 0,
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "#185FA5";
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(24,95,165,0.15)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "#E8E6DF";
              e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: "linear-gradient(135deg, #185FA5, #1976D2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 24, marginBottom: 18,
              boxShadow: "0 4px 14px rgba(24,95,165,0.25)",
            }}>🛠</div>

            <div style={{ fontSize: 18, fontWeight: 800, color: "#2C2C2A", marginBottom: 8, fontFamily: "Georgia, serif" }}>
              Admin Portal
            </div>
            <div style={{ fontSize: 12, color: "#888780", lineHeight: 1.6, marginBottom: 20, flex: 1 }}>
              Create & manage survey forms, assign states, review submissions, and track analytics.
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 22 }}>
              {["🛠 Form Builder", "📊 Analytics Dashboard", "📋 Form Lifecycle Management"].map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#5F5E5A", fontWeight: 500 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#185FA5", flexShrink: 0 }} />
                  {f}
                </div>
              ))}
            </div>

            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "10px 16px", borderRadius: 10,
              background: "linear-gradient(135deg, #185FA5, #0F6E56)",
              color: "#fff", fontSize: 13, fontWeight: 700,
            }}>
              <span>Enter Admin Portal</span>
              <span style={{ fontSize: 16 }}>→</span>
            </div>
          </div>

          {/* Officer Card */}
          <div onClick={() => setMode("officer")} style={{
            background: "#fff",
            border: "1.5px solid #E8E6DF",
            borderRadius: 18, padding: "32px 28px",
            cursor: "pointer", transition: "all 0.18s",
            boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
            display: "flex", flexDirection: "column", gap: 0,
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "#0F6E56";
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(15,110,86,0.15)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "#E8E6DF";
              e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: "linear-gradient(135deg, #0F6E56, #1B9E74)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 24, marginBottom: 18,
              boxShadow: "0 4px 14px rgba(15,110,86,0.25)",
            }}>👤</div>

            <div style={{ fontSize: 18, fontWeight: 800, color: "#2C2C2A", marginBottom: 8, fontFamily: "Georgia, serif" }}>
              State Officer
            </div>
            <div style={{ fontSize: 12, color: "#888780", lineHeight: 1.6, marginBottom: 20, flex: 1 }}>
              View and fill survey forms assigned to your state office by the GA Wing administrator.
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 22 }}>
              {["📍 State-wise form access", "💾 Auto draft save", "✓ Submit & track responses"].map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#5F5E5A", fontWeight: 500 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#0F6E56", flexShrink: 0 }} />
                  {f}
                </div>
              ))}
            </div>

            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "10px 16px", borderRadius: 10,
              background: "linear-gradient(135deg, #0F6E56, #185FA5)",
              color: "#fff", fontSize: 13, fontWeight: 700,
            }}>
              <span>Enter Officer Portal</span>
              <span style={{ fontSize: 16 }}>→</span>
            </div>
          </div>
        </div>

        {/* Bottom info strip */}
        <div style={{
          marginTop: 40, display: "flex", gap: 24,
          fontSize: 11, color: "#B4B2A9", flexWrap: "wrap",
          justifyContent: "center",
        }}>
          {["🔒 Secure Government Portal", "📅 Survey Year 2026-27", "🏛 Ministry of Finance"].map(t => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        height: 44, borderTop: "1px solid #E8E6DF",
        background: "#fff", display: "flex",
        alignItems: "center", justifyContent: "center",
        fontSize: 11, color: "#B4B2A9",
      }}>
        GA Wing IMS · Office of the Controller General of Accounts · © {new Date().getFullYear()}
      </footer>
    </div>
  );
}

 