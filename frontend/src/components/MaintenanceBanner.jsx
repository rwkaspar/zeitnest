import { useEffect, useState } from "react";

const ENDPOINT = "https://neotactiq.ai/maintenance.json";
const DISMISS_PREFIX = "maint-dismissed-";
const BANNER_HEIGHT_PX = 42;

const style = {
  wrap: {
    position: "fixed", top: 0, left: 0, right: 0,
    zIndex: 10000,
    background: "rgba(245, 158, 11, 0.18)",
    borderBottom: "1px solid rgba(245, 158, 11, 0.5)",
    color: "#78350f",
    fontFamily: "inherit",
  },
  inner: {
    maxWidth: "1200px", margin: "0 auto",
    display: "flex", alignItems: "center", gap: "12px",
    padding: "10px 16px", fontSize: "13.5px", lineHeight: 1.35,
  },
  msg: { flex: 1 },
  strong: { fontWeight: 600 },
  muted: { opacity: 0.85, marginLeft: "6px" },
  btn: {
    flexShrink: 0, background: "transparent", border: 0,
    color: "inherit", cursor: "pointer", opacity: 0.7,
    padding: "4px", lineHeight: 0,
  },
};

export default function MaintenanceBanner() {
  const [payload, setPayload] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    fetch(ENDPOINT, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d || !d.active) return;
        if (d.hideAfter && new Date() >= new Date(d.hideAfter)) return;
        try {
          if (localStorage.getItem(DISMISS_PREFIX + d.hideAfter) === "1") return;
        } catch {}
        setPayload(d);
      })
      .catch(() => {});
  }, []);

  // Push die fixed navbar runter solange banner sichtbar (zeitnest .navbar ist position:fixed;top:0)
  useEffect(() => {
    if (!payload || dismissed) return;
    const nav = document.querySelector(".navbar");
    if (nav) {
      const prev = nav.style.top;
      nav.style.top = BANNER_HEIGHT_PX + "px";
      return () => { nav.style.top = prev; };
    }
  }, [payload, dismissed]);

  if (!payload || dismissed) return null;
  const lang = payload.de;

  const dismiss = () => {
    try { localStorage.setItem(DISMISS_PREFIX + payload.hideAfter, "1"); } catch {}
    setDismissed(true);
  };

  return (
    <div style={style.wrap} role="status">
      <div style={style.inner}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
        <p style={style.msg}>
          <span style={style.strong}>{lang.title}</span>
          <span style={style.muted}>{lang.text}</span>
        </p>
        <button onClick={dismiss} aria-label="Schließen" style={style.btn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
