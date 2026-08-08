// 백엔드 caregiver_app/app.py의 FIELDS와 동일한 필드 정의(키/라벨/필수여부).
// 3단계(신청자/환자/간병인)로 그룹핑해서 스텝 폼으로 보여준다.
export const STEPS = [
  {
    title: "신청자 정보",
    fields: [
      { key: "applicant_name", label: "신청자 이름", required: true },
      { key: "applicant_phone", label: "신청자 휴대폰번호", required: true, keyboardType: "phone-pad" },
      { key: "insurer", label: "보험사", required: true },
      { key: "planner_name", label: "담당 설계사 이름", required: false },
      { key: "planner_phone", label: "담당 설계사 휴대폰번호", required: false, keyboardType: "phone-pad" },
    ],
  },
  {
    title: "환자 정보",
    fields: [
      { key: "patient_name", label: "환자 이름", required: true },
      { key: "patient_phone", label: "환자 휴대폰번호", required: true, keyboardType: "phone-pad" },
      { key: "patient_birth", label: "환자 생년월일(6자리)", required: true, keyboardType: "number-pad" },
      { key: "patient_rrn1", label: "환자 주민번호 뒷자리 첫숫자", required: true, keyboardType: "number-pad" },
      { key: "patient_region", label: "입원 지역", required: true },
      { key: "hospital", label: "입원 병원명", required: true },
      { key: "care_start_date", label: "간병시작 날짜 (예: 2026-08-10)", required: true },
    ],
  },
  {
    title: "간병인 정보",
    fields: [
      { key: "caregiver_name", label: "간병인 이름", required: true },
      { key: "caregiver_phone", label: "간병인 휴대폰번호", required: true, keyboardType: "phone-pad" },
      { key: "caregiver_birth", label: "간병인 생년월일(6자리)", required: true, keyboardType: "number-pad" },
      { key: "caregiver_rrn1", label: "간병인 주민번호 뒷자리 첫숫자", required: true, keyboardType: "number-pad" },
      { key: "bank_name", label: "은행명", required: true },
      { key: "account_number", label: "계좌번호", required: true, keyboardType: "number-pad" },
      { key: "notes", label: "기타 문의사항", required: false, multiline: true },
    ],
  },
];

export const ALL_FIELDS = STEPS.flatMap((s) => s.fields);

export const STATUS_COLORS = {
  "접수": "#898781",
  "확인중": "#c07a1e",
  "완료": "#2a78d6",
};
