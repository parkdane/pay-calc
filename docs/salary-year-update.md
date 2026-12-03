# 새해 봉급표 교체 절차 (예: 2027년)

공무원보수규정 개정안이 국무회의를 통과하고(예년 12월 말) 인사혁신처·국방부가 봉급표를 공개하면 진행한다.
**추정치로 미리 올리지 않는다.** 확정 원문을 확인한 뒤 교체한다.

## 1. 데이터 파일 만들기 (원문 대조 필수)
기존 2026 파일을 복사해 같은 구조로 만든다. 호봉·계급 열 구성이 바뀌었으면 먼저 확인한다.
- `data/salary-civil-2027.json` (별표3 일반직)
- `data/salary-police-2027.json`, `data/salary-fire-2027.json` (별표10, `upper` 상위 계급 포함)
- `data/salary-teacher-2027.json` (별표11)
- `data/salary-military-2027.json` (별표13 장교·부사관, 병 봉급)
- 각 파일의 `year`, `updatedAt`, `source`, `summary`, `faq` 문구의 연도·금액 확인

## 2. 진입점 교체 (1곳)
`data/salary.ts`
- import 5줄을 `-2027.json`으로
- `SALARY_YEAR = 2027`
- `NEXT_YEAR_PLAN`은 다음 해(2028) 계획이 나오기 전까지 2027 그대로 두면 상단 안내가 자동으로 사라진다

## 3. 연금 이력 데이터
`data/pension-*-history.json`에 2027년 스냅샷 추가(국가법령정보 개정 이력). 봉급표 페이지의 "전년보다 얼마나 올랐나"는 이 이력의 전년 마지막 스냅샷을 쓰므로, 2026 스냅샷이 이미 있으면 자동으로 "2026년 대비"가 된다.

## 4. 연도별 수당·요율 (별도 확인)
`data/tax-rates-2026.json`(시간외 감액조정률, 정근수당, 정액급식비, 명절휴가비 등), `data/military-allowances-2026.json`: 2027년 공무원수당 규정 개정분 확인 후 2027 파일로 교체.

## 5. 연도 문구가 박힌 곳 점검
`grep -rn "2026" app components lib data --include=*.ts --include=*.tsx` 결과 중 봉급·수당 관련 문구(제목·설명·FAQ) 확인.
- 봉급표 페이지 제목·설명은 데이터의 `year`로 자동
- `calcMeta.ts` 해당 계산기 `updated`, `data/pageUpdated.ts`의 `/salary/*` 날짜
- `data/updates.ts`에 교체 내역 기록

## 6. 검증
- 빌드 후 `out/salary/*.html`의 1·10·20호봉 금액을 원문과 대조
- 실수령액·시간외수당 계산기 기본값 결과가 바뀐 봉급으로 나오는지
- 색인 생성 요청: `/salary/*` 5개, `/calc/overtime-pay`, `/calc/civil-net`, `/calc/teacher-net`, `/calc/military-net`
