import { authApi } from "../../services/authApi";

export function validateLogin({ email, password }) {
  if (!email?.trim()) return "이메일을 입력해주세요.";
  if (!password?.trim()) return "비밀번호를 입력해주세요.";

  const emailLike = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailLike.test(email)) return "이메일 형식이 올바르지 않습니다.";

  if (password.length < 6) return "비밀번호는 6자 이상을 권장합니다.";
  return "";
}

export async function loginWithEmail(email, password) {
  return await authApi.loginEmail({ email, password });
}

export async function loginWithGoogle() {
  return await authApi.loginGoogle();
}
