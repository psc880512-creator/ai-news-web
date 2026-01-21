const AUTH_KEY = "ai_news_auth";
const PROFILE_KEY = "ai_news_profile";

export function saveAuthSession(auth) {
  // auth 예: { ok, token, userId }
  localStorage.setItem(AUTH_KEY, JSON.stringify(auth ?? {}));
}

export function getAuthSession() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY) || "{}");
  } catch {
    return {};
  }
}

export function clearAuthSession() {
  localStorage.removeItem(AUTH_KEY);
}

export function saveUserProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile ?? {}));
}

export function getUserProfile() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function clearUserProfile() {
  localStorage.removeItem(PROFILE_KEY);
}
