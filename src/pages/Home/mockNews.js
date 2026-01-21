function makeItem(i, type) {
  const publishers = ["연합뉴스", "서울경제", "이데일리", "머니투데이", "한국경제"];
  const pub = publishers[i % publishers.length];

  return {
    id: `${type}_${i}`,
    title: `[${type}] 경제 뉴스 더미 제목 ${i + 1}`,
    summary: "요약 더미입니다. 백엔드 연결 후 실제 요약이 들어옵니다.",
    publisher: pub,
    publishedAt: new Date(Date.now() - i * 3600_000).toISOString(),
    imageUrl: "", // 이미지 없으면 카드에서 자동 플레이스홀더 처리
    url: "https://example.com",
  };
}

export const mockRecommended = Array.from({ length: 20 }, (_, i) => makeItem(i, "추천"));
export const mockLatest = Array.from({ length: 20 }, (_, i) => makeItem(i, "최신"));
