import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ChatPage.css";
import { getChatDraft, clearChatDraft } from "../../services/chatStorage";

export default function ChatPage() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]); // { role: "user" | "bot", text: string }

  useEffect(() => {
    const draft = getChatDraft();
    if (draft?.text) {
      setMessages([{ role: "user", text: draft.text }]);
      setInput("");
      clearChatDraft();
    }
  }, []);

  const send = () => {
    const text = input.trim();
    if (!text) return;

    // ✅ 지금은 데모: 사용자 메시지 추가 후 봇 더미 응답
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: "데모 응답입니다. 다음 단계에서 실제 챗봇 API를 연결합니다." }]);
    }, 300);
  };

  return (
    <div className="chat">
      <header className="chat__header">
        <button className="chat__back" onClick={() => navigate("/home")}>
          ← 홈
        </button>
        <div className="chat__titleWrap">
          <div className="chat__title">챗봇</div>
          <div className="chat__sub">뉴스 요약/추천 질문을 입력해보세요.</div>
        </div>
      </header>

      <main className="chat__main">
        <div className="chat__list">
          {messages.length === 0 ? (
            <div className="chat__empty">
              예) “오늘 추천 뉴스 핵심만 요약해줘”
            </div>
          ) : (
            messages.map((m, idx) => (
              <div
                key={idx}
                className={`chat__bubble ${m.role === "user" ? "chat__bubble--user" : "chat__bubble--bot"}`}
              >
                {m.text}
              </div>
            ))
          )}
        </div>
      </main>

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
          <button className="chat__send" onClick={send} disabled={!input.trim()}>
            전송
          </button>
        </div>
      </footer>
    </div>
  );
}
