const CHAT_DRAFT_KEY = "ai_news_chat_draft";

export function saveChatDraft(text) {
  localStorage.setItem(CHAT_DRAFT_KEY, JSON.stringify({ text: text ?? "", savedAt: Date.now() }));
}

export function getChatDraft() {
  try {
    return JSON.parse(localStorage.getItem(CHAT_DRAFT_KEY) || "{}");
  } catch {
    return {};
  }
}

export function clearChatDraft() {
  localStorage.removeItem(CHAT_DRAFT_KEY);
}
