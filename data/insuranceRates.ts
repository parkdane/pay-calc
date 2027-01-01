// 근로자 4대보험 본인부담 요율·최저임금을 연도별로 한 곳에서 관리한다.
// 빌드 날짜(next.config.ts의 BUILD_DATE, 한국시간)가 1월 1일을 넘으면 그해 값으로 자동 전환된다.
// 매일 06시 금리 자동 커밋이 재빌드를 일으키므로 1월 1일 아침 배포부터 새 요율이 적용된다.
//
// 상태 표기 — 확정되지 않은 값은 다음 연도 칸에 넣지 않고 직전 값을 유지한 뒤 note에 적는다.
// 공무원·군인 계산기(tax-rates-2026.json, military-allowances-2026.json)는 봉급표 교체 때 함께 바꾼다
// (docs/salary-year-update.md).

export type InsuranceYearRates = {
  /** 국민연금 보험료율(전체). 근로자는 절반 */
  pension: number;
  pensionWorker: number;
  /** 건강보험료율(전체). 근로자는 절반 */
  health: number;
  healthWorker: number;
  /** 장기요양보험료 = 건강보험료 × 이 비율 */
  ltcOfHealth: number;
  /** 고용보험 실업급여 근로자 부담 */
  employmentWorker: number;
  /** 시간급 최저임금 */
  minHourlyWage: number;
  /** 저소득 지역가입자 국민연금 보험료 지원 월 최대액(확인된 해만) */
  npSupportMax: number | null;
  note: string;
};

export const INSURANCE_BY_YEAR = {
  2026: {
    pension: 0.095,
    pensionWorker: 0.0475,
    health: 0.0719,
    healthWorker: 0.03595,
    ltcOfHealth: 0.1314,
    employmentWorker: 0.009,
    minHourlyWage: 10_320,
    npSupportMax: 37_950,
    note: "2026년 시행 요율",
  },
  2027: {
    // 국민연금법(2025.3 개정): 2026년 9.5%부터 매년 0.5%p 인상 → 2027년 10%
    pension: 0.1,
    pensionWorker: 0.05,
    // 건강보험정책심의위원회 2026.9.8 의결: 7.19% 동결
    health: 0.0719,
    healthWorker: 0.03595,
    // 장기요양위원회 2026.10.30 의결 → 노인장기요양보험법 시행령 2026.12.29 공포: 건강보험료 대비 13.90%(소득 대비 0.9994%)
    ltcOfHealth: 0.139,
    // 보험료징수법 시행령 개정 2026.12.29 국무회의 의결, 2027.1.1 시행: 실업급여 1.8% → 2.0%(근로자 1.0%)
    employmentWorker: 0.01,
    // 고용노동부 2026.8.5 고시
    minHourlyWage: 10_700,
    npSupportMax: null,
    note: "2027년 시행 요율",
  },
} as const satisfies Record<number, InsuranceYearRates>;

export type InsuranceYear = keyof typeof INSURANCE_BY_YEAR;

const BUILD_DATE = process.env.BUILD_DATE || "";
const YEARS = Object.keys(INSURANCE_BY_YEAR).map(Number).sort((a, b) => a - b) as InsuranceYear[];

/** 현재 빌드에 적용되는 연도: 빌드 날짜 연도 이하에서 가장 최근 연도 */
export const RATE_YEAR: InsuranceYear = (() => {
  const y = Number(BUILD_DATE.slice(0, 4));
  const usable = YEARS.filter((k) => k <= y);
  return usable.length ? usable[usable.length - 1] : YEARS[0];
})();

export const INS: InsuranceYearRates = INSURANCE_BY_YEAR[RATE_YEAR];

/** 0.0475 → "4.75%" */
export const pctText = (r: number) => `${Number((r * 100).toFixed(4))}%`;

/** 월 환산 기준시간(주 40시간, 주휴 포함) */
export const MONTHLY_HOURS = 209;
