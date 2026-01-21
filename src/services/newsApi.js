import { request } from "./apiClient";

// 환경변수로 더미/실서버 전환
const USE_MOCK = (import.meta.env.VITE_USE_MOCK || "true").toLowerCase() === "true";

/**
 * 백엔드 팀과 합의하면, 아래 path만 고정해두고 그대로 사용하시면 됩니다.
 * - 최신: /api/news/latest
 * - 추천: /api/news/recommended
 */
export const newsApi = {
  async getLatest({ limit = 20 } = {}) {
    if (USE_MOCK) {
      const { mockLatest } = await import("../pages/Home/mockNews.js");
      return { items: mockLatest.slice(0, limit) };
    }
    return await request(`/api/news/latest?limit=${limit}`);
  },

  async getRecommended({ limit = 20 } = {}) {
    if (USE_MOCK) {
      const { mockRecommended } = await import("../pages/Home/mockNews.js");
      return { items: mockRecommended.slice(0, limit) };
    }
    return await request(`/api/news/recommended?limit=${limit}`);
  },
};
