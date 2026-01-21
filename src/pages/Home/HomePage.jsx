import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";
import {
  getUserProfile,
  clearAuthSession,
  clearUserProfile,
} from "../../services/profileStorage";
import { newsApi } from "../../services/newsApi";
import { saveChatDraft } from "../../services/chatStorage";

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  // 간단 표기: YYYY-MM-DD HH:mm
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
}

function NewsCard({ item }) {
  const open = () => {
    // 새 탭으로 원문 열기
    if (item?.url) window.open(item.url, "_blank", "noopener,noreferrer");
  };

  return (
    <article className="ncard" onClick={open} role="button" tabIndex={0}>
      <div className="ncard__thumb">
        {item.imageUrl ? (
          <img className="ncard__img" src={item.imageUrl} alt="" />
        ) : (
          <div className="ncard__ph">
            <span>AI News</span>
          </div>
        )}
      </div>

      <div className="ncard__body">
        <div className="ncard__meta">
          <span className="ncard__pub">{item.publisher || "언론사"}</span>
          <span className="ncard__dot">•</span>
          <span className="ncard__time">{formatDate(item.publishedAt)}</span>
        </div>

        <h3 className="ncard__title" title={item.title}>
          {item.title}
        </h3>

        <p className="ncard__summary">{item.summary}</p>
      </div>
    </article>
  );
}

function HorizontalRail({ title, items, loading, error }) {
  return (
    <section className="rail">
      <div className="rail__head">
        <h2 className="rail__title">{title}</h2>
        {loading && <span className="rail__hint">불러오는 중...</span>}
        {error && <span className="rail__error">{error}</span>}
      </div>

      <div className="rail__scroller" aria-label={title}>
        <div className="rail__row">
          {(items || []).map((it) => (
            <NewsCard key={it.id} item={it} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const profile = useMemo(() => getUserProfile(), []);

  const [recommended, setRecommended] = useState([]);
  const [latest, setLatest] = useState([]);

  const [loadingRec, setLoadingRec] = useState(true);
  const [loadingLat, setLoadingLat] = useState(true);

  const [errorRec, setErrorRec] = useState("");
  const [errorLat, setErrorLat] = useState("");

  // ✅ [추가 1] 챗봇 입력 상태
  const [chatText, setChatText] = useState("");

  const logout = () => {
    clearAuthSession();
    clearUserProfile();
    navigate("/auth");
  };

  const refresh = async () => {
    // 추천
    setLoadingRec(true);
    setErrorRec("");
    try {
      const res = await newsApi.getRecommended({ limit: 20 });
      setRecommended(res.items ?? []);
    } catch (e) {
      setErrorRec(e?.message ?? "추천 뉴스를 불러오지 못했습니다.");
      setRecommended([]);
    } finally {
      setLoadingRec(false);
    }

    // 최신
    setLoadingLat(true);
    setErrorLat("");
    try {
      const res = await newsApi.getLatest({ limit: 20 });
      setLatest(res.items ?? []);
    } catch (e) {
      setErrorLat(e?.message ?? "최신 뉴스를 불러오지 못했습니다.");
      setLatest([]);
    } finally {
      setLoadingLat(false);
    }
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nickname = profile?.nickname || profile?.name || "사용자";

  // ✅ [추가 2] 전송 핸들러 (return 위쪽에 있어야 함)
  const goChat = () => {
    const trimmed = chatText.trim();
    if (!trimmed) return;

    // 입력값 임시 저장 → 챗 페이지에서 꺼내서 첫 메시지로 사용
    saveChatDraft(trimmed);
    setChatText(""); // 홈 입력창 비우기(UX)
    navigate("/chat");
  };

  return (
    <div className="home">
      <header className="home__header">
        <div className="home__brand">
          <span className="home__dot" />
          <div className="home__brandText">
            <span className="home__title">AI News</span>
            <span className="home__sub">{nickname}님 맞춤 피드</span>
          </div>
        </div>

        <div className="home__actions">
          <button className="home__btn" onClick={refresh}>
            새로고침
          </button>
          <button className="home__btn home__btn--ghost" onClick={logout}>
            로그아웃
          </button>
        </div>
      </header>

      <main className="home__main">
        <HorizontalRail
          title="추천 뉴스"
          items={recommended}
          loading={loadingRec}
          error={errorRec}
        />

        <HorizontalRail
          title="최신 뉴스"
          items={latest}
          loading={loadingLat}
          error={errorLat}
        />

        {/* ✅ 기존 내 정보(데모) 섹션 제거 → 챗봇 입력 바 */}
        <section className="chatbar">
          <div className="chatbar__head">
            <h3 className="chatbar__title">챗봇</h3>
            <p className="chatbar__sub">질문을 입력하면 챗봇 화면으로 이동합니다.</p>
          </div>

          <div className="chatbar__box">
            <input
              className="chatbar__input"
              placeholder="예) 오늘 추천 뉴스 핵심만 요약해줘"
              value={chatText}
              onChange={(e) => setChatText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") goChat();
              }}
            />
            <button
              className="chatbar__send"
              onClick={goChat}
              disabled={!chatText.trim()}
            >
              전송
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
