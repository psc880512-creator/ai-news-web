export function buildProfilePayload(form) {
  const ageNum = Number(form.age);

  // ✅ 선택 입력: 비어 있거나 형식이 이상하면 저장에서 제외(또는 null 처리)
  const payload = {
    nickname: form.nickname?.trim() || "",
    age: Number.isFinite(ageNum) && ageNum > 0 ? ageNum : null,

    region: form.region || "",
    jobType: form.jobType || "none",

    // 조건부 필드
    employeeRole: form.jobType === "employee" ? (form.employeeRole || "") : "",
    selfWorkRegion: form.jobType === "self" ? (form.selfWorkRegion || "") : "",

    salaryRange: form.salaryRange || "",
    loanRange: form.loanRange || "",
    married:
      form.married === "yes" ? true :
      form.married === "no" ? false :
      null,

    updatedAt: new Date().toISOString(),
  };

  return payload;
}
