import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OnboardingPage.css";
import { buildProfilePayload } from "./onboarding.logic";
import { saveUserProfile } from "../../services/profileStorage";

const REGION_OPTIONS = [
  "선택 안 함",
  "서울", "경기", "인천",
  "부산", "대구", "광주", "대전", "울산", "세종",
  "강원", "충북", "충남", "전북", "전남", "경북", "경남", "제주",
];

const JOB_TYPE_OPTIONS = [
  { value: "none", label: "무직" },
  { value: "employee", label: "직장인" },
  { value: "self", label: "자영업" },
];

const ROLE_OPTIONS = [
  "선택 안 함",
  "개발/IT", "디자인", "기획/PM", "마케팅", "영업",
  "재무/회계", "인사/총무", "운영/CS", "연구/데이터", "교육",
  "의료/보건", "생산/품질", "물류/구매", "공공/행정", "기타",
];

const SALARY_OPTIONS = [
  { value: "", label: "선택 안 함" },
  { value: "0_3000", label: "3,000만원 이하" },
  { value: "3000_5000", label: "3,000~5,000만원" },
  { value: "5000_8000", label: "5,000~8,000만원" },
  { value: "8000_plus", label: "8,000만원 이상" },
];

const LOAN_OPTIONS = [
  { value: "", label: "선택 안 함" },
  { value: "0_1000", label: "1,000만원 이하" },
  { value: "1000_3000", label: "1,000~3,000만원" },
  { value: "3000_7000", label: "3,000~7,000만원" },
  { value: "7000_plus", label: "7,000만원 이상" },
];

const MARRIAGE_OPTIONS = [
  { value: "", label: "선택 안 함" },
  { value: "no", label: "미혼" },
  { value: "yes", label: "기혼" },
];

export default function OnboardingPage() {
  const navigate = useNavigate();

  // ✅ “추가 입력”이므로 전부 선택값으로 시작(비어 있어도 OK)
  const [form, setForm] = useState({
    nickname: "",
    age: "",

    region: "",            // 거주지역 (선택)
    jobType: "none",       // employee | self | none

    // 조건부 추가 선택
    employeeRole: "",      // 직장인 직무(선택)
    selfWorkRegion: "",    // 자영업 근무지역(선택)

    salaryRange: "",
    loanRange: "",
    married: "",
  });

  const onChange = (e) => {
    const { name, value } = e.target;

    // ✅ 직업 유형 바뀌면 관련 필드 정리
    if (name === "jobType") {
      setForm((prev) => ({
        ...prev,
        jobType: value,
        employeeRole: value === "employee" ? prev.employeeRole : "",
        selfWorkRegion: value === "self" ? prev.selfWorkRegion : "",
      }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ “완료”: 선택한 값만 저장하고 /home 이동
  const onSubmit = (e) => {
    e.preventDefault();
    const payload = buildProfilePayload(form);
    saveUserProfile(payload);
    navigate("/home");
  };

  // ✅ “건너뛰기”: 저장 없이 /home 이동 (완전 스킵)
  const onSkip = () => {
    navigate("/home");
  };

  return (
    <div className="onb">
      <div className="onb__bg" aria-hidden="true" />

      <main className="onb__card">
        <header className="onb__header">
          <h1 className="onb__title">사용자 정보 입력(선택)</h1>
          <p className="onb__sub">
            맞춤 추천을 위해 도움이 되는 정보입니다. 원하시면 건너뛰셔도 됩니다.
          </p>
        </header>

        <form className="onb__form" onSubmit={onSubmit}>
          <div className="onb__grid">
            <label className="onb__label">
              닉네임(선택)
              <input
                className="onb__input"
                name="nickname"
                value={form.nickname}
                onChange={onChange}
                placeholder="예: 찬"
              />
            </label>

            <label className="onb__label">
              나이(선택)
              <input
                className="onb__input"
                name="age"
                value={form.age}
                onChange={onChange}
                placeholder="예: 29"
                inputMode="numeric"
              />
            </label>

            <label className="onb__label onb__span2">
              거주 지역(선택)
              <select className="onb__select" name="region" value={form.region} onChange={onChange}>
                {REGION_OPTIONS.map((r) => (
                  <option key={r} value={r === "선택 안 함" ? "" : r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>

            <label className="onb__label">
              직업 유무(선택)
              <select className="onb__select" name="jobType" value={form.jobType} onChange={onChange}>
                {JOB_TYPE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            {/* ✅ 직장인: 직무 선택 */}
            {form.jobType === "employee" && (
              <label className="onb__label">
                어떤 일을 하시나요?(선택)
                <select
                  className="onb__select"
                  name="employeeRole"
                  value={form.employeeRole}
                  onChange={onChange}
                >
                  {ROLE_OPTIONS.map((r) => (
                    <option key={r} value={r === "선택 안 함" ? "" : r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {/* ✅ 자영업: 근무(사업) 지역 선택 */}
            {form.jobType === "self" && (
              <label className="onb__label">
                어느 지역에서 일하시나요?(선택)
                <select
                  className="onb__select"
                  name="selfWorkRegion"
                  value={form.selfWorkRegion}
                  onChange={onChange}
                >
                  {REGION_OPTIONS.map((r) => (
                    <option key={r} value={r === "선택 안 함" ? "" : r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label className="onb__label">
              급여 수준(범위)(선택)
              <select className="onb__select" name="salaryRange" value={form.salaryRange} onChange={onChange}>
                {SALARY_OPTIONS.map((o) => (
                  <option key={o.value || "none"} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="onb__label">
              대출 수준(범위)(선택)
              <select className="onb__select" name="loanRange" value={form.loanRange} onChange={onChange}>
                {LOAN_OPTIONS.map((o) => (
                  <option key={o.value || "none"} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="onb__label">
              결혼 유무(선택)
              <select className="onb__select" name="married" value={form.married} onChange={onChange}>
                {MARRIAGE_OPTIONS.map((o) => (
                  <option key={o.value || "none"} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="onb__actions">
            <button className="onb__btn onb__btn--ghost" type="button" onClick={onSkip}>
              선택 안 하고 넘어가기
            </button>
            <button className="onb__btn onb__btn--primary" type="submit">
              입력 저장하고 홈으로
            </button>
          </div>
        </form>

        <footer className="onb__foot">
          <span className="onb__hint">
            선택 입력은 브라우저에 저장되며, 언제든 변경할 수 있도록 다음 단계에서 설정 화면을 붙일 수 있습니다.
          </span>
        </footer>
      </main>
    </div>
  );
}
