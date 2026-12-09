// 현재 적용 중인 봉급표 데이터의 단일 진입점.
// 새해 봉급표로 바꿀 때는 이 파일의 import 5줄과 SALARY_YEAR만 바꾸면 봉급표·계산기·가이드가 함께 바뀐다.
// 전체 교체 절차는 docs/salary-year-update.md 참고.
import civil from "@/data/salary-civil-2026.json";
import police from "@/data/salary-police-2026.json";
import fire from "@/data/salary-fire-2026.json";
import teacher from "@/data/salary-teacher-2026.json";
import military from "@/data/salary-military-2026.json";

export const SALARY_YEAR = 2026;

export { civil, police, fire, teacher, military };

// 다음 해 봉급 인상 계획(확정 전). 봉급표 페이지 상단 안내에 쓰임. 해당 연도 봉급표로 교체하면 안내가 자동으로 사라짐
// 근거: 2027년도 정부 예산안 국무회의 의결(2026.9.1), 공무원 보수 평균 3.9% 인상
export const NEXT_YEAR_PLAN = { year: 2027, avgRaisePct: 3.9, basis: "정부 예산안(2026년 9월)" } as const;

// 전년도 봉급표: 새해 봉급표로 교체한 뒤 봉급표 페이지 하단 "○○년 봉급표 보기" 접기 섹션과 제목 "(○○년 표 포함)"에 쓰임.
// 교체 전에는 null(표시 없음). 교체할 때 직전 연도 JSON 5개를 아래처럼 연결한다(docs/salary-year-update.md 2단계).
//   import prevCivil from "@/data/salary-civil-2026.json"; ... (police, fire, teacher, military 동일)
//   export const PREV_SALARY: PrevSalary = { civil: prevCivil, police: prevPolice, fire: prevFire, teacher: prevTeacher, military: prevMilitary };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type PrevSalary = Record<string, any> | null;
export const PREV_SALARY: PrevSalary = null;
