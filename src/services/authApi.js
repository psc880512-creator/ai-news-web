export const authApi = {
  loginEmail: async ({ email, password }) => {
    // 데모 로그인: 테스트용
    if (email === "test@test.com" && password === "123456") {
      return { ok: true, token: "demo-token", userId: "demo-user" };
    }
    throw new Error("데모 계정: test@test.com / 123456 로 로그인해보세요.");
  },

  loginGoogle: async () => {
    return { ok: true, token: "demo-google-token", userId: "demo-google-user" };
  },
};
