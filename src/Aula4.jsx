import { useState, useEffect, useRef } from "react";

// --- Simulated React Native Components in Web ---
// This prototype simulates a React Native mobile app experience

const PROFILE_IMAGES = [
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face",
];

// ---- Keyframe animations via style tag ----
const AnimStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Sora:wght@300;400;600;700&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }

    @keyframes floatIn {
      from { opacity: 0; transform: translateY(30px) scale(0.95); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes pulseRing {
      0%   { transform: scale(1); opacity: 0.6; }
      50%  { transform: scale(1.08); opacity: 0.2; }
      100% { transform: scale(1); opacity: 0.6; }
    }
    @keyframes shimmer {
      0%   { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    @keyframes fadeSwap {
      0%   { opacity: 1; transform: scale(1); }
      40%  { opacity: 0; transform: scale(0.8) rotateY(90deg); }
      60%  { opacity: 0; transform: scale(0.8) rotateY(-90deg); }
      100% { opacity: 1; transform: scale(1); }
    }
    @keyframes successPop {
      0%   { transform: scale(1); }
      30%  { transform: scale(1.12); }
      60%  { transform: scale(0.95); }
      100% { transform: scale(1); }
    }
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes gradientShift {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes toastIn {
      from { opacity: 0; transform: translateY(-20px) scale(0.9); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes toastOut {
      from { opacity: 1; transform: translateY(0) scale(1); }
      to   { opacity: 0; transform: translateY(-20px) scale(0.9); }
    }
  `}</style>
);

// ---- Color Palette ----
const C = {
  bg:        "#0B0E14",
  card:      "#141821",
  cardBorder:"#1E2432",
  accent:    "#6C5CE7",
  accentGlow:"#6C5CE740",
  accentLt:  "#A29BFE",
  text:      "#F0F0F5",
  textMuted: "#6B7394",
  textDim:   "#3E445A",
  success:   "#00D68F",
  successBg: "#00D68F18",
  surface:   "#181D28",
  inputBg:   "#111520",
  inputBrd:  "#252B3D",
  inputFocus:"#6C5CE7",
  danger:    "#FF6B6B",
  warm:      "#FD9644",
};

// ---- Toast notification ----
function Toast({ message, visible, type = "success" }) {
  if (!visible) return null;
  const bg = type === "success" ? C.success : C.accent;
  return (
    <div style={{
      position: "fixed", top: 28, left: "50%", transform: "translateX(-50%)",
      zIndex: 1000,
      background: bg, color: "#fff",
      fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 14,
      padding: "12px 28px", borderRadius: 14,
      boxShadow: `0 8px 32px ${bg}55`,
      animation: "toastIn 0.35s cubic-bezier(.34,1.56,.64,1)",
      display: "flex", alignItems: "center", gap: 8,
      letterSpacing: "0.02em",
    }}>
      <span style={{ fontSize: 18 }}>{type === "success" ? "✓" : "ℹ"}</span>
      {message}
    </div>
  );
}

// ---- Main App ----
export default function PerfilRapido() {
  const [nome, setNome] = useState("");
  const [imgIndex, setImgIndex] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [saved, setSaved] = useState(false);
  const [toast, setToast] = useState({ show: false, msg: "", type: "success" });
  const [inputFocused, setInputFocused] = useState(false);
  const inputRef = useRef(null);

  // Toggle between images with animation
  const toggleImage = () => {
    if (swapping) return;
    setSwapping(true);
    setTimeout(() => {
      setImgIndex((prev) => (prev + 1) % PROFILE_IMAGES.length);
      setSwapping(false);
    }, 500);
  };

  // Save handler
  const handleSave = () => {
    if (!nome.trim()) {
      showToast("Digite seu nome primeiro!", "info");
      inputRef.current?.focus();
      return;
    }
    setSaved(true);
    showToast(`Perfil "${nome}" salvo com sucesso!`, "success");
    setTimeout(() => setSaved(false), 600);
  };

  const showToast = (msg, type) => {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast({ show: false, msg: "", type: "success" }), 2800);
  };

  // ---- Phone frame ----
  return (
    <div style={{
      minHeight: "100vh", width: "100%",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Outfit', sans-serif",
      background: `
        radial-gradient(ellipse 80% 60% at 50% 0%, #6C5CE720 0%, transparent 60%),
        radial-gradient(ellipse 60% 50% at 80% 100%, #A29BFE10 0%, transparent 50%),
        ${C.bg}
      `,
      padding: 20,
    }}>
      <AnimStyles />
      <Toast message={toast.msg} visible={toast.show} type={toast.type} />

      {/* Phone Container */}
      <div style={{
        width: 380, maxWidth: "100%",
        minHeight: 700,
        background: C.card,
        borderRadius: 40,
        border: `1px solid ${C.cardBorder}`,
        boxShadow: `
          0 0 0 1px ${C.cardBorder},
          0 24px 80px -12px #00000080,
          0 0 120px -40px ${C.accentGlow}
        `,
        display: "flex", flexDirection: "column",
        overflow: "hidden",
        animation: "floatIn 0.8s cubic-bezier(.34,1.56,.64,1) both",
        position: "relative",
      }}>

        {/* Status Bar */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "16px 28px 8px",
          color: C.textMuted, fontSize: 12, fontWeight: 500,
        }}>
          <span>9:41</span>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <div style={{ width: 16, height: 10, border: `1.5px solid ${C.textMuted}`, borderRadius: 3, position: "relative" }}>
              <div style={{ position: "absolute", right: 2, top: 2, bottom: 2, width: "60%", background: C.success, borderRadius: 1 }} />
            </div>
          </div>
        </div>

        {/* Header */}
        <div style={{
          padding: "8px 28px 4px", textAlign: "center",
          animation: "slideUp 0.6s ease both", animationDelay: "0.15s",
        }}>
          <h1 style={{
            fontSize: 22, fontWeight: 700, color: C.text,
            letterSpacing: "-0.02em", margin: 0,
            fontFamily: "'Sora', sans-serif",
          }}>
            Perfil Rápido
          </h1>
          <p style={{
            fontSize: 13, color: C.textMuted, marginTop: 4, fontWeight: 400,
            letterSpacing: "0.01em",
          }}>
            Configure seu perfil em segundos
          </p>
        </div>

        {/* Main Content - flex centered */}
        <div style={{
          flex: 1, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: "20px 28px 28px", gap: 28,
        }}>

          {/* ---- Profile Image Section ---- */}
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: 16,
            animation: "slideUp 0.6s ease both", animationDelay: "0.25s",
          }}>
            {/* Image ring + photo */}
            <div style={{ position: "relative", width: 140, height: 140 }}>
              {/* Animated ring */}
              <div style={{
                position: "absolute", inset: -6,
                borderRadius: "50%",
                border: `2.5px solid ${C.accent}`,
                animation: "pulseRing 3s ease-in-out infinite",
              }} />
              {/* Gradient ring */}
              <div style={{
                position: "absolute", inset: -3,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${C.accent}, ${C.accentLt}, ${C.warm})`,
                backgroundSize: "200% 200%",
                animation: "gradientShift 4s ease infinite",
                padding: 3,
              }}>
                <div style={{
                  width: "100%", height: "100%", borderRadius: "50%",
                  background: C.card,
                }} />
              </div>
              {/* The circular Image */}
              <img
                src={PROFILE_IMAGES[imgIndex]}
                alt="Foto de perfil"
                style={{
                  position: "absolute", inset: 4,
                  width: 132, height: 132,
                  borderRadius: "50%",
                  objectFit: "cover",       // resizeMode='cover'
                  border: `3px solid ${C.card}`,
                  animation: swapping ? "fadeSwap 0.5s ease both" : "none",
                  transition: "box-shadow 0.3s ease",
                  boxShadow: `0 8px 32px ${C.accentGlow}`,
                }}
              />
              {/* Camera badge */}
              <button
                onClick={toggleImage}
                title="Trocar foto"
                style={{
                  position: "absolute", bottom: 2, right: 2,
                  width: 38, height: 38, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${C.accent}, ${C.accentLt})`,
                  border: `3px solid ${C.card}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", color: "#fff", fontSize: 16,
                  boxShadow: `0 4px 16px ${C.accentGlow}`,
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.15)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
              >
                ⟳
              </button>
            </div>
            <span style={{
              fontSize: 12, color: C.textMuted, fontWeight: 400,
              letterSpacing: "0.04em",
            }}>
              Toque para alternar foto
            </span>
          </div>

          {/* ---- TextInput Section ---- */}
          <div style={{
            width: "100%",
            animation: "slideUp 0.6s ease both", animationDelay: "0.35s",
          }}>
            <label style={{
              display: "block", fontSize: 13, fontWeight: 600,
              color: C.textMuted, marginBottom: 8,
              letterSpacing: "0.06em", textTransform: "uppercase",
            }}>
              Nome
            </label>
            <div style={{
              position: "relative",
              borderRadius: 16,
              background: inputFocused
                ? `linear-gradient(135deg, ${C.accent}40, ${C.accentLt}30)`
                : "transparent",
              padding: inputFocused ? 2 : 1,
              transition: "all 0.3s ease",
            }}>
              <input
                ref={inputRef}
                type="text"
                placeholder="Digite seu nome completo..."
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                onFocus={() => setInputFocused(true)}
                onBlur={() => setInputFocused(false)}
                style={{
                  width: "100%",
                  padding: "16px 20px",
                  fontSize: 16, fontWeight: 400,
                  fontFamily: "'Outfit', sans-serif",
                  color: C.text,
                  background: C.inputBg,
                  border: `1.5px solid ${inputFocused ? C.inputFocus : C.inputBrd}`,
                  borderRadius: 14,
                  outline: "none",
                  transition: "all 0.3s ease",
                  letterSpacing: "0.01em",
                }}
              />
            </div>
            {nome && (
              <p style={{
                fontSize: 12, color: C.accentLt, marginTop: 8,
                fontWeight: 400, animation: "slideUp 0.3s ease both",
              }}>
                Olá, <strong>{nome}</strong>! 👋
              </p>
            )}
          </div>

          {/* ---- Preview Card ---- */}
          {nome.trim() && (
            <div style={{
              width: "100%", padding: "16px 20px",
              background: C.surface,
              borderRadius: 16,
              border: `1px solid ${C.cardBorder}`,
              display: "flex", alignItems: "center", gap: 14,
              animation: "slideUp 0.4s ease both",
            }}>
              <img
                src={PROFILE_IMAGES[imgIndex]}
                alt=""
                style={{
                  width: 44, height: 44, borderRadius: "50%",
                  objectFit: "cover",
                  border: `2px solid ${C.accent}30`,
                }}
              />
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: C.text, margin: 0 }}>
                  {nome}
                </p>
                <p style={{ fontSize: 11, color: C.textMuted, margin: 0, marginTop: 2 }}>
                  Membro desde {new Date().toLocaleDateString("pt-BR", { month: "short", year: "numeric" })}
                </p>
              </div>
              <div style={{
                marginLeft: "auto",
                background: C.successBg,
                color: C.success,
                fontSize: 10, fontWeight: 600,
                padding: "4px 10px", borderRadius: 20,
                letterSpacing: "0.04em", textTransform: "uppercase",
              }}>
                Preview
              </div>
            </div>
          )}

          {/* ---- Save Button ---- */}
          <div style={{
            width: "100%",
            animation: "slideUp 0.6s ease both", animationDelay: "0.45s",
          }}>
            <button
              onClick={handleSave}
              style={{
                width: "100%",
                padding: "17px 0",
                fontSize: 16, fontWeight: 700,
                fontFamily: "'Sora', sans-serif",
                color: "#fff",
                background: nome.trim()
                  ? `linear-gradient(135deg, ${C.accent}, ${C.accentLt})`
                  : C.textDim,
                border: "none", borderRadius: 16,
                cursor: nome.trim() ? "pointer" : "not-allowed",
                letterSpacing: "0.04em",
                boxShadow: nome.trim() ? `0 8px 32px ${C.accentGlow}` : "none",
                transition: "all 0.3s ease",
                animation: saved ? "successPop 0.5s ease" : "none",
                textTransform: "uppercase",
              }}
              onMouseEnter={e => {
                if (nome.trim()) e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {saved ? "✓  Salvo!" : "Salvar Perfil"}
            </button>
          </div>
        </div>

        {/* Bottom indicator bar */}
        <div style={{
          display: "flex", justifyContent: "center", paddingBottom: 12,
        }}>
          <div style={{
            width: 120, height: 4, borderRadius: 4,
            background: C.textDim,
          }} />
        </div>
      </div>
    </div>
  );
}
