import { INSURANCE_BY_YEAR, RATE_YEAR, pctText } from "@/data/insuranceRates";

// 계산기별 근거 자료와 최종 업데이트일.
// - sources: 산식·데이터의 실제 근거(법령·공식 고시·공시 자료). 검증되지 않은 출처는 적지 않는다.
// - updated: 계산 로직·데이터·본문을 마지막으로 수정한 날짜. 내용을 고치면 반드시 함께 갱신한다.
// - autoData: 매일 자동 갱신되는 데이터가 있으면 그 파일의 updatedAt을 함께 표시한다.
export type CalcMeta = { sources: string[]; updated: string; autoData?: "rates" | "salary-compare" };

const TAX_TABLE = "국세청 근로소득 간이세액표(2024년 개정본)";
const INSURANCE = `국민연금·국민건강보험·장기요양·고용보험 요율(${RATE_YEAR}년)`;
/** 요율이 새해 값으로 자동 전환된 뒤에는 전환일을 최종 업데이트일로 표시 */
const rateUpdated = (d: string) => (RATE_YEAR > 2026 ? `${RATE_YEAR}-01-01` : d);

export const CALC_META: Record<string, CalcMeta> = {
  "business-breakeven": {
    sources: ["종합소득세 누진세율(2026년 귀속)", "조세특례제한법 제6조(창업중소기업 세액감면)", "원가율 등 업종 기본값은 업계 통상 범위(참고치)"],
    updated: "2026-08-26",
  },
  "civil-net": {
    sources: ["공무원보수규정 별표3·별표10·별표11(2026년 봉급표)", "공무원수당 등에 관한 규정", "공무원연금 기여율·국민건강보험료율(2026년)", TAX_TABLE],
    updated: "2026-10-27",
  },
  deposit: { sources: ["금융감독원 금융상품통합비교공시(오픈API)", "소득세법(이자소득세 14%)·지방세법(지방소득세 1.4%)", "예금자보호법 시행령(보호한도 1억 원, 2025.9.1 시행)"], updated: "2026-10-27", autoData: "rates" },
  fire: { sources: ["4% 인출 규칙 등 일반 재무 계산식(실질수익률 기준)", "사용자 입력값 기반 시뮬레이션"], updated: "2026-08-20" },
  "household-income": {
    sources: ["보건복지부 2026년 기준 중위소득 고시", "통계청·한국은행·금융감독원 가계금융복지조사(2025.12 발표)", INSURANCE, TAX_TABLE],
    updated: rateUpdated("2026-08-26"),
  },
  "income-rank": {
    sources: ["국세청 근로소득 백분위(천분위) 자료, 2024년 귀속(공공데이터포털)", "연령대별 평균: 국가데이터처 2024년 임금근로일자리 소득(보수) 결과", INSURANCE, TAX_TABLE],
    updated: rateUpdated("2026-11-23"),
  },
  "leap-save": { sources: ["금융위원회 청년도약계좌 기여금 확대(2025.1 납입분부터)", "취급은행 청년도약계좌 약관(정부기여금 이자)"], updated: "2026-10-27" },
  "maternity-leave": {
    sources: ["근로기준법 제74조", "남녀고용평등과 일·가정 양립 지원에 관한 법률 제18조", "고용보험법 제75조·제76조", "고용보험법 시행령 제101조(상·하한액)", `고용노동부 「출산전후휴가 급여등 상한액 고시」(${RATE_YEAR}년)`, `${RATE_YEAR}년 최저임금 고시`],
    updated: rateUpdated("2026-10-27"),
  },
  "military-net": {
    sources: ["공무원보수규정 별표13(2026년 군인 봉급표)", "공무원수당 등에 관한 규정", "군인연금법(기여율)", "국민건강보험료율(2026년)", TAX_TABLE],
    updated: "2026-10-27",
  },
  "naeil-save": { sources: ["보건복지부 2026년 청년내일저축계좌 모집 공고(기준 중위소득 50% 이하)"], updated: "2026-10-27" },
  "national-pension-premium": {
    sources: ["국민연금법 제3조·제88조", "보건복지부 고시 기준소득월액 상·하한(2026.7~2027.6)", `국민연금공단 보험료율 안내(${RATE_YEAR}년 ${pctText(INSURANCE_BY_YEAR[RATE_YEAR].pension)})`],
    updated: rateUpdated("2026-12-04"),
  },
  "national-pension": { sources: ["국민연금법 제51조(기본연금액)", "국민연금법 제63조(노령연금액·가입기간별 지급률)", "국민연금공단 2026년 A값"], updated: "2026-10-16" },
  "overtime-pay": {
    sources: ["공무원수당 등에 관한 규정(시간외근무수당)", "공무원보수규정 별표3·별표10·별표11(2026년 봉급표)"],
    updated: "2026-10-14",
  },
  "parental-leave": { sources: ["고용보험법 시행령 제95조·제95조의3"], updated: "2026-08-28" },
  "pension-net": {
    sources: ["공무원연금법·같은 법 시행령", "공무원연금법 부칙(퇴직연도별 연금 개시연령)", "공무원연금공단 연금수급 안내", "공무원보수규정 연도별 봉급표(국가법령정보센터)"],
    updated: "2026-10-21",
  },
  "retirement-age": {
    sources: ["교육공무원법 제47조", "국가공무원법 제74조", "공무원연금법 시행령 제58조(퇴직수당)", "공무원연금공단 연금 개시연령 안내"],
    updated: "2026-11-24",
  },
  "retirement-pay": { sources: ["근로자퇴직급여 보장법 제8조·제9조", "근로기준법 제2조(평균임금)"], updated: "2026-10-16" },
  "salary-compare": {
    sources: ["금융감독원 전자공시(OpenDART) 사업보고서 직원현황(1인 평균급여액)"],
    updated: "2026-08-20",
    autoData: "salary-compare",
  },
  "savings-goal": { sources: ["사용자 입력값 기반 계산(외부 데이터 없음)"], updated: "2026-10-27" },
  "severance-pay": {
    sources: ["공무원연금법 시행령 제58조(퇴직수당 지급률)", "군인연금법 시행령(재직기간별 지급률 동일)"],
    updated: "2026-10-14",
  },
  "soldier-save": { sources: ["국방부 장병내일준비적금 안내", "취급은행 상품설명서(은행별 월 30만 원·합산 55만 원)"], updated: "2026-10-27" },
  "teacher-net": {
    sources: ["공무원보수규정 별표11(2026년 교원 봉급표)", "공무원수당 등에 관한 규정(교직수당·담임수당)", "공무원연금 기여율·국민건강보험료율(2026년)", TAX_TABLE],
    updated: "2026-10-27",
  },
  "unemployment-benefit": {
    sources: ["고용보험법 제40조·제46조·제49조·제50조, 별표1(소정급여일수)", `${RATE_YEAR}년 최저임금 기준 구직급여 하한액`, "고용보험법 시행령 제68조(상한액, 2027.1.1 시행 대통령령 제37052호)"],
    updated: rateUpdated("2026-10-16"),
  },
  "worker-net": { sources: [INSURANCE, TAX_TABLE], updated: rateUpdated("2026-12-04") },
  "youth-compare": {
    sources: ["금융위원회 청년미래적금 보도자료(2026.6.22)", "국방부 장병내일준비적금 안내", "청년도약계좌·청년내일저축계좌 정부기여금 기준"],
    updated: "2026-08-20",
  },
  "youth-save": { sources: ["금융위원회 청년미래적금 운영 방안(2026)", "서민금융진흥원"], updated: "2026-10-27" },
};
