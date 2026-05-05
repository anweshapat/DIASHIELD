import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "@/lib/authStore";
import { validateEmail, validatePassword } from "@/lib/validation";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const nErr = !name.trim() ? "Full name is required" : null;
    const eErr = validateEmail(email);
    const phErr = !phone.trim() ? "Phone number is required" : null;
    const pErr = validatePassword(password);
    setNameError(nErr || "");
    setEmailError(eErr || "");
    setPhoneError(phErr || "");
    setPasswordError(pErr || "");
    if (nErr || eErr || phErr || pErr) return;

    const result = registerUser(name, email, phone, password);
    if (result.success) {
      navigate("/");
    } else {
      setError(result.error || "Registration failed");
    }
  };

  const errorStyle = { border: "1px solid rgba(239,68,68,0.6)" };
  const normalStyle = { border: "1px solid rgba(236,72,153,0.3)" };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      <style>{`
        .login-input-focus:focus {
          box-shadow: 0 0 0 2px rgba(236, 72, 153, 0.2);
        }
      `}</style>
      <div className="selection:bg-pink-500 selection:text-black" style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#000000", color: "white", minHeight: "100vh" }}>
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
          <header className="flex items-center justify-between px-6 py-6 lg:px-20" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="flex items-center gap-3">
              <div className="flex items-center" style={{ color: "#ec4899" }}>
                <span className="material-symbols-outlined text-2xl">shield_moon</span>
              </div>
              <span className="text-xs uppercase font-semibold" style={{ letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)" }}>Academic Research Portal</span>
            </div>
            <div className="flex items-center gap-6">
              <a className="text-xs uppercase tracking-wider transition-colors hover:text-white" href="#" style={{ color: "rgba(255,255,255,0.6)" }}>Documentation</a>
              <a className="text-xs uppercase tracking-wider transition-colors hover:text-white" href="#" style={{ color: "rgba(255,255,255,0.6)" }}>Contact Lab</a>
            </div>
          </header>
          <main className="flex flex-1 items-center justify-center p-6">
            <div className="w-full max-w-[440px]">
              <div className="text-center mb-10">
                <h1 className="text-5xl font-bold tracking-tight mb-3" style={{ color: "#ec4899" }}>
                  DIASHIELD
                </h1>
                <p className="text-sm font-medium tracking-wide" style={{ color: "rgba(255,255,255,0.5)" }}>
                  Create Your Research Account
                </p>
              </div>
              <div className="rounded-xl p-10 shadow-2xl" style={{ backgroundColor: "#0a0a0a", border: "1px solid rgba(255,255,255,0.1)" }}>
                <form className="space-y-5" onSubmit={handleRegister}>
                  {error && (
                    <div className="text-xs text-center py-2 px-3 rounded" style={{ backgroundColor: "rgba(239,68,68,0.1)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.2)" }}>
                      {error}
                    </div>
                  )}
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase ml-1" style={{ letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)" }}>Full Name</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-xl" style={{ color: "rgba(255,255,255,0.2)" }}>person</span>
                      <input className="w-full bg-transparent rounded-lg pl-12 pr-4 py-3.5 text-sm text-white outline-none transition-all login-input-focus" style={nameError ? errorStyle : normalStyle} placeholder="username" type="text" value={name} onChange={(e) => { setName(e.target.value); setNameError(""); setError(""); }} />
                    </div>
                    {nameError && <p className="text-[11px] ml-1" style={{ color: "#ef4444" }}>{nameError}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase ml-1" style={{ letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)" }}>Email Address</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-xl" style={{ color: "rgba(255,255,255,0.2)" }}>mail</span>
                      <input className="w-full bg-transparent rounded-lg pl-12 pr-4 py-3.5 text-sm text-white outline-none transition-all login-input-focus" style={emailError ? errorStyle : normalStyle} placeholder="example@gmail.com" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setEmailError(""); setError(""); }} />
                    </div>
                    {emailError && <p className="text-[11px] ml-1" style={{ color: "#ef4444" }}>{emailError}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase ml-1" style={{ letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)" }}>Phone Number</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-xl" style={{ color: "rgba(255,255,255,0.2)" }}>phone</span>
                      <input className="w-full bg-transparent rounded-lg pl-12 pr-4 py-3.5 text-sm text-white outline-none transition-all login-input-focus" style={phoneError ? errorStyle : normalStyle} placeholder="+91 9876543210" type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setPhoneError(""); setError(""); }} />
                    </div>
                    {phoneError && <p className="text-[11px] ml-1" style={{ color: "#ef4444" }}>{phoneError}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase ml-1" style={{ letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)" }}>Password</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-xl" style={{ color: "rgba(255,255,255,0.2)" }}>lock</span>
                      <input className="w-full bg-transparent rounded-lg pl-12 pr-4 py-3.5 text-sm text-white outline-none transition-all login-input-focus" style={passwordError ? errorStyle : normalStyle} placeholder="••••••••••••" type="password" value={password} onChange={(e) => { setPassword(e.target.value); setPasswordError(""); setError(""); }} />
                    </div>
                    {passwordError && <p className="text-[11px] ml-1" style={{ color: "#ef4444" }}>{passwordError}</p>}
                  </div>
                  <button
                    className="w-full font-bold text-sm py-4 rounded-lg flex items-center justify-center gap-2 mt-6 hover:bg-green-400 active:scale-[0.98] transition-all"
                    style={{ backgroundColor: "#22c55e", color: "black", letterSpacing: "0.15em" }}
                    type="submit"
                  >
                    REGISTER
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                  <div className="text-center pt-4">
                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                      Already have an account?
                      <a className="hover:underline decoration-1 underline-offset-4 ml-1 font-semibold transition-all cursor-pointer" style={{ color: "#22c55e" }} onClick={() => navigate("/")}>Login</a>
                    </p>
                  </div>
                </form>
              </div>
              <div className="mt-12 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6" style={{ border: "1px solid rgba(255,255,255,0.05)", backgroundColor: "rgba(255,255,255,0.05)" }}>
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: "#22c55e" }}></span>
                  <span className="text-[10px] uppercase font-medium" style={{ letterSpacing: "0.2em", color: "rgba(255,255,255,0.5)" }}>System Online • Secure Node</span>
                </div>
              </div>
            </div>
          </main>
          <div className="fixed top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none -mr-48 -mt-48" style={{ background: "rgba(236,72,153,0.05)", filter: "blur(120px)" }}></div>
          <div className="fixed bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none -ml-48 -mb-48" style={{ background: "rgba(34,197,94,0.05)", filter: "blur(120px)" }}></div>
          <footer className="p-8 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
            <p className="text-[10px] uppercase" style={{ letterSpacing: "0.4em", color: "rgba(255,255,255,0.2)" }}>
              © 2024 Diashield Research Consortium • Clinical Data Protection Protocol v4.0
            </p>
          </footer>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;
