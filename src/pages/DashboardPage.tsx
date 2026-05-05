import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { predictDiabetes } from "@/lib/diabetesModel";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [glucose, setGlucose] = useState("");
  const [bmi, setBmi] = useState("");
  const [age, setAge] = useState("");
  const [bloodPressure, setBloodPressure] = useState("");

  const handlePredict = () => {
    const bp = bloodPressure.includes("/") ? parseFloat(bloodPressure.split("/")[0]) : parseFloat(bloodPressure);
    const inputData = {
      glucose: parseFloat(glucose) || 0,
      bmi: parseFloat(bmi) || 0,
      age: parseFloat(age) || 0,
      blood_pressure: bp || 0,
    };
    sessionStorage.setItem("diashield_input", JSON.stringify(inputData));
    const result = predictDiabetes(inputData);
    sessionStorage.setItem("diashield_result", JSON.stringify(result));
    navigate("/results");
  };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      <style>{`
        .ds-input:focus {
          outline: none !important;
          border-color: #2bee6c !important;
          box-shadow: 0 0 0 1px #2bee6c !important;
        }
        .geometric-card {
          border: 1px solid rgba(255, 105, 180, 0.3);
          background: rgba(0, 0, 0, 0.8);
        }
        .ds-nav-link {
          display: flex; flex-direction: column; align-items: center; gap: 4px;
          transition: all 0.2s; color: #6b7280;
        }
        .ds-nav-link:hover { color: white; }
        .ds-nav-link.active { color: #2bee6c; }
      `}</style>
      <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#000000", color: "white", minHeight: "100vh" }}>
        <div className="relative flex min-h-screen w-full flex-col">
          <header className="sticky top-0 z-50 px-6 md:px-20 py-4" style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center p-1.5 rounded" style={{ backgroundColor: "rgba(43,238,108,0.1)" }}>
                  <span className="material-symbols-outlined text-2xl" style={{ color: "#2bee6c" }}>monitoring</span>
                </div>
                <h2 className="text-xl font-bold tracking-tighter uppercase" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>DIASHIELD</h2>
              </div>
              <nav className="hidden md:flex items-center gap-10">
                <a className="ds-nav-link" href="#" onClick={(e) => { e.preventDefault(); navigate("/profile"); }}>
                  <span className="material-symbols-outlined text-2xl">home</span>
                  <span className="text-[10px] uppercase font-bold" style={{ letterSpacing: "0.15em" }}>Home</span>
                </a>
                <a className="ds-nav-link active" href="#">
                  <span className="material-symbols-outlined text-2xl">analytics</span>
                  <span className="text-[10px] uppercase font-bold" style={{ letterSpacing: "0.15em" }}>Input</span>
                </a>
                <a className="ds-nav-link" href="#">
                  <span className="material-symbols-outlined text-2xl">history</span>
                  <span className="text-[10px] uppercase font-bold" style={{ letterSpacing: "0.15em" }}>History</span>
                </a>
              </nav>
              <div className="flex items-center gap-4">
                <button className="px-4 py-2 rounded-sm text-xs font-bold uppercase transition-colors" style={{ letterSpacing: "0.15em", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.2)" }} onClick={() => navigate("/profile")}>
                  Profile
                </button>
              </div>
            </div>
          </header>
          <main className="flex-1 flex flex-col items-center justify-center py-16 px-4">
            <div className="w-full max-w-[600px]">
              <div className="mb-12 pl-6" style={{ borderLeft: "2px solid #2bee6c" }}>
                <h1 className="text-3xl font-bold uppercase tracking-tight mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Health Input Dashboard</h1>
                <p className="text-sm max-w-md" style={{ color: "#9ca3af" }}>Enter clinical parameters for diabetes risk assessment. This tool is for academic research and validation purposes.</p>
              </div>
              <div className="geometric-card p-8 md:p-10 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                  <div className="flex flex-col gap-2.5">
                    <label className="text-xs font-bold uppercase flex items-center gap-2" style={{ letterSpacing: "0.15em", color: "#ff69b4" }}>
                      <span className="material-symbols-outlined text-base">opacity</span>
                      Glucose Level
                    </label>
                    <input className="ds-input w-full text-lg font-medium px-4 py-3" style={{ backgroundColor: "black", border: "1px solid rgba(255,105,180,0.4)", color: "white", borderRadius: 0 }} placeholder="0.0" type="text" value={glucose} onChange={(e) => setGlucose(e.target.value)} />
                    <p className="text-[11px] font-medium tracking-wide" style={{ color: "#2bee6c" }}>Enter fasting value in mg/dL</p>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <label className="text-xs font-bold uppercase flex items-center gap-2" style={{ letterSpacing: "0.15em", color: "#ff69b4" }}>
                      <span className="material-symbols-outlined text-base">body_system</span>
                      BMI Index
                    </label>
                    <input className="ds-input w-full text-lg font-medium px-4 py-3" style={{ backgroundColor: "black", border: "1px solid rgba(255,105,180,0.4)", color: "white", borderRadius: 0 }} placeholder="0.0" type="text" value={bmi} onChange={(e) => setBmi(e.target.value)} />
                    <p className="text-[11px] font-medium tracking-wide" style={{ color: "#2bee6c" }}>Mass index (kg/m²)</p>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <label className="text-xs font-bold uppercase flex items-center gap-2" style={{ letterSpacing: "0.15em", color: "#ff69b4" }}>
                      <span className="material-symbols-outlined text-base">calendar_today</span>
                      Patient Age
                    </label>
                    <input className="ds-input w-full text-lg font-medium px-4 py-3" style={{ backgroundColor: "black", border: "1px solid rgba(255,105,180,0.4)", color: "white", borderRadius: 0 }} placeholder="0" type="text" value={age} onChange={(e) => setAge(e.target.value)} />
                    <p className="text-[11px] font-medium tracking-wide" style={{ color: "#2bee6c" }}>Years since birth</p>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <label className="text-xs font-bold uppercase flex items-center gap-2" style={{ letterSpacing: "0.15em", color: "#ff69b4" }}>
                      <span className="material-symbols-outlined text-base">speed</span>
                      Blood Pressure
                    </label>
                    <input className="ds-input w-full text-lg font-medium px-4 py-3" style={{ backgroundColor: "black", border: "1px solid rgba(255,105,180,0.4)", color: "white", borderRadius: 0 }} placeholder="00/00" type="text" value={bloodPressure} onChange={(e) => setBloodPressure(e.target.value)} />
                    <p className="text-[11px] font-medium tracking-wide" style={{ color: "#2bee6c" }}>Systolic / Diastolic (mmHg)</p>
                  </div>
                </div>
                <div className="pt-4">
                  <button
                    className="group relative w-full font-bold text-sm uppercase py-5 transition-all flex items-center justify-center gap-3 overflow-hidden"
                    style={{ backgroundColor: "#2bee6c", color: "black", letterSpacing: "0.2em", borderRadius: 0 }}
                    onClick={handlePredict}
                  >
                    <span>Predict Diabetes</span>
                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                  </button>
                </div>
              </div>
              <div className="mt-16 text-center">
                <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.05)", backgroundColor: "rgba(255,255,255,0.05)" }}>
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#2bee6c" }}></span>
                  <p className="text-[11px] uppercase font-medium" style={{ letterSpacing: "0.15em", color: "#9ca3af" }}>
                    System Online • Secure Node
                  </p>
                </div>
              </div>
            </div>
          </main>
          <nav className="md:hidden sticky bottom-0 z-50 px-6 py-4 flex justify-around" style={{ background: "rgba(0,0,0,0.95)", backdropFilter: "blur(12px)", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            <a className="ds-nav-link" href="#" onClick={(e) => { e.preventDefault(); navigate("/profile"); }}>
              <span className="material-symbols-outlined text-2xl">home</span>
              <span className="text-[9px] uppercase font-bold" style={{ letterSpacing: "0.15em" }}>Home</span>
            </a>
            <a className="ds-nav-link active" href="#">
              <span className="material-symbols-outlined text-2xl">analytics</span>
              <span className="text-[9px] uppercase font-bold" style={{ letterSpacing: "0.15em" }}>Input</span>
            </a>
            <a className="ds-nav-link" href="#">
              <span className="material-symbols-outlined text-2xl">history</span>
              <span className="text-[9px] uppercase font-bold" style={{ letterSpacing: "0.15em" }}>History</span>
            </a>
          </nav>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
