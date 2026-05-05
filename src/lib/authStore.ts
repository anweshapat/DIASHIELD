// Simple localStorage-based user store (simulates SQLite DB)

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  gender?: string;
  birthdate?: string;
}

const USERS_KEY = "diashield_users";

function getUsers(): User[] {
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Simple hash (not cryptographic, but simulates hashing for demo)
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return "h_" + Math.abs(hash).toString(36);
}

export function registerUser(name: string, email: string, phone: string, password: string): { success: boolean; error?: string } {
  // Backend validation
  const emailRe = /^[^\s@]+@[^\s@]+\.com$/i;
  if (!emailRe.test(email)) return { success: false, error: "Enter a valid email ending with .com" };
  if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    return { success: false, error: "Password must contain uppercase, lowercase, number, and special character" };
  }
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    return { success: false, error: "Email already registered" };
  }
  const id = "DS-" + Math.random().toString(36).substring(2, 8).toUpperCase();
  users.push({ id, name, email, phone, password: simpleHash(password) });
  saveUsers(users);
  return { success: true };
}

export function loginUser(email: string, password: string): { success: boolean; user?: User; error?: string } {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === simpleHash(password));
  if (!user) return { success: false, error: "Invalid email or password" };
  sessionStorage.setItem("diashield_session", "active");
  sessionStorage.setItem("diashield_user", JSON.stringify(user));
  return { success: true, user };
}

export function getCurrentUser(): User | null {
  const raw = sessionStorage.getItem("diashield_user");
  return raw ? JSON.parse(raw) : null;
}

export function updateCurrentUser(updates: Partial<User>) {
  const user = getCurrentUser();
  if (!user) return;
  const updated = { ...user, ...updates };
  sessionStorage.setItem("diashield_user", JSON.stringify(updated));
  // Also update in "DB"
  const users = getUsers();
  const idx = users.findIndex(u => u.id === user.id);
  if (idx >= 0) {
    users[idx] = { ...users[idx], ...updates };
    saveUsers(users);
  }
}
