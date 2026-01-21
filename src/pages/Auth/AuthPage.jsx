import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AuthPage.css";
import { validateLogin, loginWithEmail, loginWithGoogle } from "./auth.logic";
import { saveAuthSession } from "../../services/profileStorage";

export default function AuthPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const err = validateLogin(form);
    if (err) return setErrorMsg(err);

    try {
      setLoading(true);
      const result = await loginWithEmail(form.email, form.password);

      // ✅ 로그인 세션(데모) 저장
      saveAuthSession(result);

      // ✅ 온보딩으로 이동
      navigate("/onboarding");
    } catch (err2) {
      setErrorMsg(err2?.message ?? "로그인에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg("");
    try {
      setLoading(true);
      const result = await loginWithGoogle();

      // ✅ 로그인 세션(데모) 저장
      saveAuthSession(result);

      // ✅ 온보딩으로 이동
      navigate("/onboarding");
    } catch (err2) {
      setErrorMsg(err2?.message ?? "구글 로그인에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <div className="auth__bg" aria-hidden="true" />

      <main className="auth__container">
        <section className="auth__card">
          <header className="auth__header">
            <div className="auth__logo">
              <span className="auth__dot" />
              <span className="auth__brand">AI News</span>
            </div>

            <h1 className="auth__title">로그인</h1>
            <p className="auth__subtitle">이메일 또는 구글 계정으로 로그인하세요.</p>
          </header>

          <form className="auth__form" onSubmit={handleEmailLogin}>
            <label className="auth__label">
              이메일
              <input
                className="auth__input"
                name="email"
                type="email"
                placeholder="name@example.com"
                value={form.email}
                onChange={onChange}
                autoComplete="email"
              />
            </label>

            <label className="auth__label">
              비밀번호
              <input
                className="auth__input"
                name="password"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={onChange}
                autoComplete="current-password"
              />
            </label>

            {errorMsg && <div className="auth__error">{errorMsg}</div>}

            <button className="auth__btn auth__btn--primary" type="submit" disabled={loading}>
              {loading ? "처리 중..." : "이메일로 로그인"}
            </button>
          </form>

          <div className="auth__divider">
            <span>또는</span>
          </div>

          <button
            className="auth__btn auth__btn--ghost"
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            구글로 로그인
          </button>

          <footer className="auth__footer">
            <span className="auth__hint">
              계정이 없으신가요? <a className="auth__link" href="#none">회원가입</a>
            </span>
          </footer>
        </section>

        <aside className="auth__side">
          <div className="auth__sideCard">
            <h2 className="auth__sideTitle">맞춤 뉴스 추천</h2>
            <p className="auth__sideText">
              사용자 정보를 기반으로 추천 뉴스와 최신 뉴스를 한 번에 확인하고,
              챗봇으로 핵심만 빠르게 정리해드립니다.
            </p>

            <ul className="auth__bullets">
              <li>추천 뉴스 / 최신 뉴스 가로 스크롤</li>
              <li>요약 · 키워드 · 토픽</li>
              <li>챗봇으로 추가 질문</li>
            </ul>
          </div>
        </aside>
      </main>
    </div>
  );
}
