export function validateEmail(email: string): string | null {
  const re = /^[^\s@]+@[^\s@]+\.com$/i;
  if (!email) return "Email is required";
  if (!re.test(email)) return "Enter a valid email ending with .com";
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters";
  if (!/[A-Z]/.test(password)) return "Password must contain uppercase, lowercase, number, and special character";
  if (!/[a-z]/.test(password)) return "Password must contain uppercase, lowercase, number, and special character";
  if (!/[0-9]/.test(password)) return "Password must contain uppercase, lowercase, number, and special character";
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) return "Password must contain uppercase, lowercase, number, and special character";
  return null;
}
