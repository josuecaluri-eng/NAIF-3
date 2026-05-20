import React, { useState, useEffect } from "react";

import {
  Plus,
  ChevronDown,
  ChevronUp,
  Save,
  Settings,
  Trash2,
  Share2,
  Download,
} from "lucide-react";

import logo from "./assets/logo.png";

const FONT = "-apple-system, sans-serif";

export default function App() {
  // =========================
  // HELPERS
  // =========================

  const createStage = (title = "Nova Etapa", color = "#90caf9") => ({
    id: Date.now() + Math.random(),

    title,

    color,

    open: true,

    tabs: {
      "Para Quem": "",
      Comunicação: "",
      Gerenciamento: "",
    },
  });

  const createFunnel = (name = "Novo Funil") => ({
    id: Date.now() + Math.random(),

    name,

    stages: [
      createStage("Descoberta", "#ff1744"),
      createStage("Reconhecimento", "#ffd600"),
      createStage("Interesse", "#c6d600"),
      createStage("Compra", "#8bc34a"),
      createStage("Fidelização", "#102a43"),
    ],
  });

  // =========================
  // INITIAL DATA
  // =========================

  const initialData = {
    selectedFunnelId: 1,

    systemBackground: "linear-gradient(135deg,#eceff1,#f8fafc,#e2e8f0)",

    funnels: [
      {
        id: 1,

        name: "Funil 1",

        stages: [
          createStage("Descoberta", "#ff1744"),
          createStage("Reconhecimento", "#ffd600"),
          createStage("Interesse", "#c6d600"),
          createStage("Compra", "#8bc34a"),
          createStage("Fidelização", "#102a43"),
        ],
      },
    ],
  };

  // =========================
  // STATES
  // =========================

  const [data, setData] = useState<any>(() => {
    try {
      const saved = localStorage.getItem("ux-funnel-system");

      return saved ? JSON.parse(saved) : initialData;
    } catch {
      return initialData;
    }
  });

  const [selectedTab, setSelectedTab] = useState("Para Quem");

  const [menuOpen, setMenuOpen] = useState(true);

  // =========================
  // AUTO SAVE
  // =========================

  useEffect(() => {
    localStorage.setItem("ux-funnel-system", JSON.stringify(data));
  }, [data]);

  // =========================
  // CURRENT FUNNEL
  // =========================

  const funnel =
    data.funnels.find((f: any) => f.id === data.selectedFunnelId) ||
    data.funnels[0];

  // =========================
  // ACTIONS
  // =========================

  const selectFunnel = (id: number) => {
    setData((prev: any) => ({
      ...prev,
      selectedFunnelId: id,
    }));
  };

  const addFunnel = () => {
    if (data.funnels.length >= 5) {
      alert("Máximo de 5 funis.");
      return;
    }

    const newFunnel = createFunnel(`Funil ${data.funnels.length + 1}`);

    setData((prev: any) => ({
      ...prev,
      funnels: [...prev.funnels, newFunnel],
      selectedFunnelId: newFunnel.id,
    }));
  };

  const removeFunnel = (id: number) => {
    if (data.funnels.length <= 1) {
      alert("Você precisa ter pelo menos 1 funil.");
      return;
    }

    const updatedFunnels = data.funnels.filter((f: any) => f.id !== id);

    setData((prev: any) => ({
      ...prev,
      funnels: updatedFunnels,
      selectedFunnelId: updatedFunnels[0]?.id || null,
    }));
  };

  const updateFunnelName = (id: number, value: string) => {
    setData((prev: any) => ({
      ...prev,

      funnels: prev.funnels.map((f: any) =>
        f.id === id
          ? {
              ...f,
              name: value,
            }
          : f
      ),
    }));
  };

  const updateStage = (stageId: number, field: string, value: any) => {
    setData((prev: any) => ({
      ...prev,

      funnels: prev.funnels.map((f: any) => {
        if (f.id !== prev.selectedFunnelId) return f;

        return {
          ...f,

          stages: f.stages.map((s: any) =>
            s.id === stageId
              ? {
                  ...s,
                  [field]: value,
                }
              : s
          ),
        };
      }),
    }));
  };

  const updateTabText = (stageId: number, tab: string, value: string) => {
    setData((prev: any) => ({
      ...prev,

      funnels: prev.funnels.map((f: any) => {
        if (f.id !== prev.selectedFunnelId) return f;

        return {
          ...f,

          stages: f.stages.map((s: any) =>
            s.id === stageId
              ? {
                  ...s,

                  tabs: {
                    ...s.tabs,
                    [tab]: value,
                  },
                }
              : s
          ),
        };
      }),
    }));
  };

  const addStage = () => {
    setData((prev: any) => ({
      ...prev,

      funnels: prev.funnels.map((f: any) => {
        if (f.id !== prev.selectedFunnelId) return f;

        return {
          ...f,

          stages: [...f.stages, createStage()],
        };
      }),
    }));
  };

  const removeStage = (stageId: number) => {
    setData((prev: any) => ({
      ...prev,

      funnels: prev.funnels.map((f: any) => {
        if (f.id !== prev.selectedFunnelId) return f;

        return {
          ...f,

          stages: f.stages.filter((s: any) => s.id !== stageId),
        };
      }),
    }));
  };

  const saveSystem = () => {
    localStorage.setItem("ux-funnel-system", JSON.stringify(data));

    alert("Sistema salvo.");
  };

  // =========================
  // SHARE / IMPORT
  // =========================

  const shareFunnels = async () => {
    try {
      const exportData = JSON.stringify(data);

      await navigator.clipboard.writeText(exportData);

      alert("Funis copiados! Envie para outra pessoa importar.");
    } catch {
      alert("Erro ao copiar.");
    }
  };

  const importFunnels = () => {
    const pasted = prompt("Cole o código compartilhado:");

    if (!pasted) return;

    try {
      const parsed = JSON.parse(pasted);

      setData(parsed);

      alert("Funis importados com sucesso!");
    } catch {
      alert("Código inválido.");
    }
  };

  // =========================
  // UI
  // =========================

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: data.systemBackground,
        padding: 16,
        fontFamily: FONT,
        boxSizing: "border-box",
        overflowX: "auto",
      }}
    >
      <div
        style={{
          display: "grid",

          gridTemplateColumns: `${
            menuOpen ? "380px" : "95px"
          } minmax(500px,1fr) 420px`,

          gap: 40,

          transition: "0.3s",

          alignItems: "start",
        }}
      >
        {/* SIDEBAR */}

        <div
          style={{
            background: "rgba(255,255,255,.7)",
            borderRadius: 30,
            padding: 18,
            backdropFilter: "blur(20px)",
            boxShadow: "0 10px 40px rgba(0,0,0,.08)",
            overflow: "visible",
            height: "fit-content",
          }}
        >
          {/* LOGO */}

          <div
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "flex",
              justifyContent: "center",
              cursor: "pointer",
              marginBottom: 20,
            }}
          >
            <img
              src={logo}
              alt="menu"
              style={{
                width: menuOpen ? 120 : 60,
                height: menuOpen ? 120 : 60,
                borderRadius: 24,
                objectFit: "cover",
                transition: "0.3s",
                boxShadow: "0 10px 30px rgba(0,0,0,.15)",
              }}
            />
          </div>

          {menuOpen && (
            <>
              <h1
                style={{
                  fontSize: 36,
                  marginBottom: 8,
                  fontWeight: 800,
                }}
              >
                N.A.I.F
              </h1>

              <p
                style={{
                  opacity: 0.6,
                  lineHeight: 1.5,
                }}
              >
                Network UX, Automation, Intelligence & Funnel System
              </p>

              {/* SAVE */}

              <button
                onClick={saveSystem}
                style={{
                  width: "92%",
                  marginTop: 20,
                  border: "none",
                  background: "#102a43",
                  color: "white",
                  padding: "14px",
                  borderRadius: 18,
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: 15,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                <Save size={18} />
                Salvar Sistema
              </button>

              {/* SHARE / IMPORT */}

              <div
                style={{
                  display: "flex",
                  gap: 10,
                  marginTop: 12,
                }}
              >
                <button
                  onClick={shareFunnels}
                  style={{
                    flex: 1,
                    border: "none",
                    background: "#102a43",
                    color: "white",
                    padding: "12px",
                    borderRadius: 18,
                    cursor: "pointer",
                    fontWeight: 700,
                    fontSize: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <Share2 size={18} />
                  Compartilhar
                </button>

                <button
                  onClick={importFunnels}
                  style={{
                    flex: 1,
                    border: "none",
                    background: "#102a43",
                    color: "white",
                    padding: "12px",
                    borderRadius: 18,
                    cursor: "pointer",
                    fontWeight: 700,
                    fontSize: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <Download size={18} />
                  Importar
                </button>
              </div>

              {/* FUNIS HEADER */}

              <div
                style={{
                  marginTop: 35,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <h2
                  style={{
                    fontSize: 30,
                    fontWeight: 800,
                    margin: 0,
                  }}
                >
                  Funis
                </h2>

                <button
                  onClick={addFunnel}
                  style={{
                    border: "none",
                    background: "#102a43",
                    color: "white",
                    width: 48,
                    height: 48,
                    borderRadius: 18,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Plus size={22} />
                </button>
              </div>

              {/* LISTA */}

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  marginTop: 15,
                }}
              >
                {data.funnels.map((f: any) => (
                  <div
                    key={f.id}
                    onClick={() => selectFunnel(f.id)}
                    style={{
                      background:
                        data.selectedFunnelId === f.id ? "#102a43" : "white",

                      color: data.selectedFunnelId === f.id ? "white" : "#111",

                      borderRadius: 20,

                      padding: 16,

                      cursor: "pointer",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <input
                        value={f.name}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => updateFunnelName(f.id, e.target.value)}
                        style={{
                          flex: 1,
                          border: "none",
                          outline: "none",
                          background: "transparent",
                          color: "inherit",
                          fontWeight: 700,
                          fontSize: 18,
                        }}
                      />

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFunnel(f.id);
                        }}
                        style={{
                          border: "none",
                          background: "transparent",
                          color: "inherit",
                          cursor: "pointer",
                          display: "flex",
                        }}
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* FUNNEL VIEW */}

        <div
          style={{
            background: "rgba(255,255,255,.7)",
            borderRadius: 30,
            padding: 30,
            backdropFilter: "blur(20px)",
            boxShadow: "0 10px 40px rgba(0,0,0,.08)",
            minWidth: 0,
          }}
        >
          <div
            style={{
              marginBottom: 30,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <h1
              style={{
                fontSize: 38,
                margin: 0,
                fontWeight: 800,
              }}
            >
              {funnel?.name}
            </h1>

            <button
              onClick={addStage}
              style={{
                border: "none",
                background: "#102a43",
                color: "white",
                borderRadius: 18,
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                cursor: "pointer",
                fontWeight: 700,
                width: "fit-content",
              }}
            >
              <Plus size={18} />
              Adicionar Etapa
            </button>
          </div>

          {/* FUNIL */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              marginTop: 40,
            }}
          >
            {funnel?.stages?.map((stage: any, index: number) => (
              <div
                key={stage.id}
                style={{
                  width: `${55 - index * 5}%`,
                  maxWidth: 420,
                  minWidth: 140,
                  height: 90,
                  background: stage.color,
                  borderRadius: "0 0 120px 120px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: 15,
                  color: "white",
                  boxShadow: "inset 0 10px 20px rgba(255,255,255,.2)",
                }}
              >
                {stage.title}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL */}

        <div
          style={{
            background: "rgba(255,255,255,.7)",
            borderRadius: 30,
            padding: 22,
            backdropFilter: "blur(20px)",
            boxShadow: "0 10px 40px rgba(0,0,0,.08)",
            overflowY: "auto",
            height: "calc(100vh - 32px)",
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 25,
            }}
          >
            <Settings size={20} />

            <h2
              style={{
                fontSize: 25,
                fontWeight: 800,
                margin: 0,
              }}
            >
              UX Designer Mode
            </h2>
          </div>

          {funnel?.stages?.map((stage: any) => (
            <div
              key={stage.id}
              style={{
                background: "white",
                borderRadius: 24,
                marginBottom: 20,
                overflow: "hidden",
                border: "1px solid rgba(0,0,0,.05)",
              }}
            >
              <div
                onClick={() => updateStage(stage.id, "open", !stage.open)}
                style={{
                  padding: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <div
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 999,
                      background: stage.color,
                      flexShrink: 0,
                    }}
                  />

                  <input
                    value={stage.title}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) =>
                      updateStage(stage.id, "title", e.target.value)
                    }
                    style={{
                      border: "none",
                      outline: "none",
                      fontSize: 18,
                      fontWeight: 700,
                      width: "100%",
                      background: "transparent",
                    }}
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    flexShrink: 0,
                  }}
                >
                  <input
                    type="color"
                    value={stage.color}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) =>
                      updateStage(stage.id, "color", e.target.value)
                    }
                  />

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeStage(stage.id);
                    }}
                    style={{
                      border: "none",
                      background: "transparent",
                      cursor: "pointer",
                      display: "flex",
                    }}
                  >
                    <Trash2 size={18} />
                  </button>

                  <div
                    style={{
                      width: 24,
                      height: 24,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {stage.open ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </div>
                </div>
              </div>

              {stage.open && (
                <div
                  style={{
                    padding: 20,
                    borderTop: "1px solid rgba(0,0,0,.05)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: 10,
                      marginBottom: 15,
                      flexWrap: "wrap",
                    }}
                  >
                    {["Para Quem", "Comunicação", "Gerenciamento"].map(
                      (tab) => (
                        <button
                          key={tab}
                          onClick={() => setSelectedTab(tab)}
                          style={{
                            border: "none",
                            padding: "10px 16px",
                            borderRadius: 14,
                            cursor: "pointer",
                            background:
                              selectedTab === tab ? "#102a43" : "#edf2f7",
                            color: selectedTab === tab ? "white" : "#111",
                            fontWeight: 600,
                          }}
                        >
                          {tab}
                        </button>
                      )
                    )}
                  </div>

                  <textarea
                    value={stage.tabs[selectedTab]}
                    onChange={(e) =>
                      updateTabText(stage.id, selectedTab, e.target.value)
                    }
                    placeholder="Digite informações..."
                    style={{
                      width: "100%",
                      height: 180,
                      borderRadius: 18,
                      border: "1px solid rgba(0,0,0,.08)",
                      padding: 12,
                      resize: "vertical",
                      outline: "none",
                      fontSize: 15,
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
