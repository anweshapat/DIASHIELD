import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, updateCurrentUser } from "@/lib/authStore";

const ProfilePage = () => {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("User Name");
  const [email, setEmail] = useState("user.name@email.com");
  const [phone, setPhone] = useState("");
  const [userId, setUserId] = useState("#0000");
  const [gender, setGender] = useState("");
  const [birthdate, setBirthdate] = useState("");

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setName(user.name || "User Name");
      setEmail(user.email || "");
      setPhone(user.phone || "");
      setUserId(user.id || "#0000");
      setGender(user.gender || "");
      setBirthdate(user.birthdate || "");
    }
  }, []);

  const handleSignOut = () => {
    sessionStorage.removeItem("diashield_session");
    sessionStorage.removeItem("diashield_result");
    sessionStorage.removeItem("diashield_user");
    sessionStorage.removeItem("diashield_input");
    navigate("/");
  };

  const handleSave = () => {
    updateCurrentUser({ name, email, phone, gender, birthdate });
    setEditing(false);
  };

  const inputStyle = {
    backgroundColor: "black",
    border: "1px solid #1f1f1f",
    color: "white",
    borderRadius: "8px",
  };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#000000", color: "white", minHeight: "100vh" }}>
        <div className="relative flex h-screen w-full flex-col overflow-x-hidden" style={{ backgroundColor: "#000000" }}>
          <header className="flex items-center justify-between px-8 md:px-16 py-4" style={{ borderBottom: "1px solid #1f1f1f", backgroundColor: "#000000" }}>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-2xl" style={{ color: "#2bee6c" }}>shield_with_heart</span>
              <h2 className="text-lg font-bold tracking-tight uppercase">DIASHIELD</h2>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a className="text-sm font-medium transition-colors hover:text-green-400" style={{ color: "#9ca3af" }} href="#" onClick={(e) => { e.preventDefault(); navigate("/dashboard"); }}>Dashboard</a>
              <a className="text-sm font-medium transition-colors hover:text-green-400" style={{ color: "#9ca3af" }} href="#" onClick={(e) => { e.preventDefault(); navigate("/results"); }}>Predictions</a>
              <div className="ml-4 h-8 w-8 rounded-full overflow-hidden" style={{ backgroundColor: "#0a0a0a", border: "1px solid #1f1f1f" }}>
                <div className="w-full h-full bg-center bg-no-repeat bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA_mWY7lVAhj0rjeoBB8eSYS6TfUqWNFpGWCNxrRXP1n5XlGXliYuVr2C1CIqgI0Jbri2FBKESBqeAsLOv0caUQa7fQpO-B8u0sfH5Ul0722MCTfmAOfFWbt-cyF9fNA0ARExYQ6zKbz-eKggpKLEpj73zm45-AeOyOVywTjyd0JVDHerwq5rZMZ4z8htsO3K_rpbgqR8NMJen6Gjf32BFuGiCz93X8h4ufH7-VHVtFA8GaDOG2nwQRTOU4ApBLs1fziUwwjKnqKXc")' }}></div>
              </div>
            </nav>
          </header>
          <main className="flex-1 flex flex-col items-center py-16 px-4 max-w-7xl mx-auto w-full overflow-y-auto">
            <div className="w-full max-w-[560px]">
              <section className="flex flex-col items-center mb-12">
                <div className="relative mb-6">
                  <div className="rounded-full p-1" style={{ width: 112, height: 112, border: "1px solid #1f1f1f", backgroundColor: "#0a0a0a" }}>
                    <div className="w-full h-full rounded-full bg-center bg-no-repeat bg-cover overflow-hidden" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA_mWY7lVAhj0rjeoBB8eSYS6TfUqWNFpGWCNxrRXP1n5XlGXliYuVr2C1CIqgI0Jbri2FBKESBqeAsLOv0caUQa7fQpO-B8u0sfH5Ul0722MCTfmAOfFWbt-cyF9fNA0ARExYQ6zKbz-eKggpKLEpj73zm45-AeOyOVywTjyd0JVDHerwq5rZMZ4z8htsO3K_rpbgqR8NMJen6Gjf32BFuGiCz93X8h4ufH7-VHVtFA8GaDOG2nwQRTOU4ApBLs1fziUwwjKnqKXc")' }}></div>
                  </div>
                </div>
                <div className="text-center">
                  <h1 className="text-3xl font-semibold tracking-tight mb-1">{name}</h1>
                  <p className="text-sm mb-4" style={{ color: "#9ca3af" }}>{email}</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-medium uppercase" style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid #1f1f1f", color: "#2bee6c", letterSpacing: "0.1em" }}>
                    ID: {userId} • Research Associate
                  </div>
                </div>
              </section>

              <div className="rounded-xl overflow-hidden mb-8" style={{ backgroundColor: "#0a0a0a", border: "1px solid #1f1f1f" }}>
                <div className="px-5 py-4" style={{ borderBottom: "1px solid #1f1f1f" }}>
                  <h3 className="text-xs font-bold uppercase" style={{ letterSpacing: "0.15em", color: "#6b7280" }}>Profile Information</h3>
                </div>
                <div className="p-5 space-y-5">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase" style={{ letterSpacing: "0.15em", color: "#6b7280" }}>Full Name</label>
                    <input
                      className="w-full px-4 py-3 text-sm outline-none transition-all"
                      style={inputStyle}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase" style={{ letterSpacing: "0.15em", color: "#6b7280" }}>Email</label>
                    <input
                      className="w-full px-4 py-3 text-sm outline-none transition-all"
                      style={inputStyle}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase" style={{ letterSpacing: "0.15em", color: "#6b7280" }}>Contact Number</label>
                    <input
                      className="w-full px-4 py-3 text-sm outline-none transition-all"
                      style={inputStyle}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={!editing}
                      placeholder="+1 000-000-0000"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold uppercase" style={{ letterSpacing: "0.15em", color: "#6b7280" }}>Gender</label>
                      <select
                        className="w-full px-4 py-3 text-sm outline-none appearance-none"
                        style={inputStyle}
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        disabled={!editing}
                      >
                        <option value="" style={{ backgroundColor: "black" }}>Select</option>
                        <option value="Male" style={{ backgroundColor: "black" }}>Male</option>
                        <option value="Female" style={{ backgroundColor: "black" }}>Female</option>
                        <option value="Other" style={{ backgroundColor: "black" }}>Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold uppercase" style={{ letterSpacing: "0.15em", color: "#6b7280" }}>Birthdate</label>
                      <input
                        className="w-full px-4 py-3 text-sm outline-none transition-all"
                        style={inputStyle}
                        value={birthdate}
                        onChange={(e) => setBirthdate(e.target.value)}
                        disabled={!editing}
                        placeholder="DD/MM/YYYY"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {editing ? (
                  <button
                    className="w-full py-4 rounded-xl font-semibold transition-all duration-300 text-sm uppercase flex items-center justify-center gap-3"
                    style={{ backgroundColor: "#2bee6c", color: "black", letterSpacing: "0.15em" }}
                    onClick={handleSave}
                  >
                    <span className="material-symbols-outlined text-lg">save</span>
                    SAVE CHANGES
                  </button>
                ) : (
                  <button
                    className="w-full py-4 rounded-xl font-semibold transition-all duration-300 text-sm uppercase flex items-center justify-center gap-3"
                    style={{ border: "1px solid #2bee6c", color: "#2bee6c", letterSpacing: "0.15em" }}
                    onClick={() => setEditing(true)}
                  >
                    <span className="material-symbols-outlined text-lg">edit</span>
                    EDIT PROFILE
                  </button>
                )}
                <button
                  className="w-full py-4 rounded-xl font-semibold transition-all duration-300 text-sm uppercase flex items-center justify-center gap-3"
                  style={{ border: "1px solid rgba(255,255,255,0.2)", color: "#d1d5db", letterSpacing: "0.15em" }}
                  onClick={() => navigate("/dashboard")}
                >
                  <span className="material-symbols-outlined text-lg">dashboard</span>
                  GO TO DASHBOARD
                </button>
                <button
                  className="w-full py-4 rounded-xl font-semibold transition-all duration-300 text-sm uppercase flex items-center justify-center gap-3 group"
                  style={{ border: "1px solid #1f1f1f", color: "#d1d5db", letterSpacing: "0.15em" }}
                  onClick={handleSignOut}
                >
                  <span className="material-symbols-outlined text-lg">logout</span>
                  SIGN OUT
                </button>
              </div>

              <footer className="mt-16 text-center pb-12">
                <p className="text-[10px] uppercase leading-loose" style={{ letterSpacing: "0.15em", color: "#4b5563" }}>
                  DIASHIELD | Advanced Diabetes Analytics Portfolio<br />
                  For Academic Research &amp; Clinical Testing Phase
                </p>
              </footer>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;
