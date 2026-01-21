import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ChatPage.css";
import { getChatDraft, clearChatDraft } from "../../services/chatStorage";

export default function ChatPage() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  // ✅ 맨 아래 스크롤용 ref
  const bottomRef = useRef(null);

  // 최초 진입 시 홈에서 넘어온 질문 처리
  useEffect(() => {
    const draft = getChatDraft();
    if (draft?.text) {
      setMessages([{ role: "user", text: draft.text }]);
      clearChatDraft();
    }
  }, []);

  // ✅ 메시지 추가될 때마다 맨 아래로 스크롤
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    const text = input.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");

    // 데모 봇 응답
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "데모 응답입니다. 다음 단계에서 실제 챗봇 API를 연결합니다." },
      ]);
    }, 400);
  };

  return (
    <div className="chat">
      {/* 상단 고정 헤더 */}
      <header className="chat__header">
        <button className="chat__back" onClick={() => navigate("/home")}>
          ← 홈
        </button>
        <div className="chat__titleWrap">
          <div className="chat__title">챗봇</div>
          <div className="chat__sub">뉴스 요약·추천 질문을 입력해보세요</div>
        </div>
      </header>

      {/* ✅ 스크롤 되는 메시지 영역 */}
      <main className="chat__main">
        <div className="chat__list">
          {messages.length === 0 && (
            <div className="chat__empty">
              예) “오늘 추천 뉴스 핵심만 요약해줘”
            </div>
          )}

          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`chat__bubble ${
                m.role === "user" ? "chat__bubble--user" : "chat__bubble--bot"
              }`}
            >
              {m.text}
            </div>
          ))}

          {/* ✅ 항상 맨 아래를 가리키는 더미 요소 */}
          <div ref={bottomRef} />
        </div>
      </main>

      {/* ✅ 하단 고정 입력창 */}
      <footer className="chat__footer">
        <div className="chat__bar">
          <input
            className="chat__input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="질문을 입력하세요"
            onKeyDown={(e) => {
              if (e.key === "Enter") send();
            }}
          />
          <button
            className="chat__send"
            onClick={send}
            disabled={!input.trim()}
          >
            전송
          </button>
        </div>
      </footer>
    </div>
  );
}
