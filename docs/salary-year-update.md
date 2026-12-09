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
- `PREV_SALARY`에 2026 JSON 5개를 연결(파일 안 주석의 import·export 2줄 그대로). 그러면
  - 봉급표 페이지 하단에 "2026년 ○○ 봉급표 보기" 접기 섹션이 생기고(HTML에 포함돼 검색엔진도 읽음)
  - 제목이 "2027년 ○○ 봉급표·호봉표 (2026년 표 포함)"이 된다
  - 이유: 봉급표 클릭의 약 56%가 "26년 ○○ 봉급표" 검색어. 1월에도 2026 표를 찾는 유입을 같은 주소에서 유지
  - 2027년 하반기(2028 표 교체 때) 2027로 바꾸고 2026은 뺀다

## 3. 연금 이력 데이터
`data/pension-*-history.json`에 2027년 스냅샷 추가(국가법령정보 개정 이력). 봉급표 페이지의 "전년보다 얼마나 올랐나"는 이 이력의 전년 마지막 스냅샷을 쓰므로, 2026 스냅샷이 이미 있으면 자동으로 "2026년 대비"가 된다.

## 4. 연도별 수당·요율 (별도 확인)
`data/tax-rates-2026.json`(시간외 감액조정률, 정근수당, 정액급식비, 명절휴가비 등), `data/military-allowances-2026.json`: 2027년 공무원수당 규정 개정분 확인 후 2027 파일로 교체.
- 이 두 파일의 건강보험·장기요양 요율(`healthRate`, `longTermCareRateOfHealth`, `longTermCare.rateOfHealth`)도 2027 값으로: 건강보험 7.19%(본인 3.595%) 동결, 장기요양 13.90%
- 공무원·군인 계산기는 봉급표와 요율을 함께 바꾸기 위해 `data/insuranceRates.ts` 자동 전환 대상에서 일부러 뺐다

## 5. 연도 문구가 박힌 곳 점검
`grep -rn "2026" app components lib data --include=*.ts --include=*.tsx` 결과 중 봉급·수당 관련 문구(제목·설명·FAQ) 확인.
- 봉급표 페이지 제목·설명은 데이터의 `year`로 자동
- `calcMeta.ts` 해당 계산기 `updated`, `data/pageUpdated.ts`의 `/salary/*` 날짜
- `data/updates.ts`에 교체 내역 기록

## 6. 검증
- 빌드 후 `out/salary/*.html`의 1·10·20호봉 금액을 원문과 대조
- 실수령액·시간외수당 계산기 기본값 결과가 바뀐 봉급으로 나오는지
- 색인 생성 요청: `/salary/*` 5개, `/calc/overtime-pay`, `/calc/civil-net`, `/calc/teacher-net`, `/calc/military-net`


---

# 직장인 4대보험·최저임금 연도 전환 (자동)

`data/insuranceRates.ts`에 연도별 요율을 넣어두면, 빌드 날짜(한국시간)가 그해 1월 1일을 넘는 첫 빌드부터 자동으로 바뀐다. 매일 06시 금리 자동 커밋이 재빌드를 일으키므로 따로 배포할 필요는 없다(그날 자동 커밋이 없으면 아무 커밋이나 push).

- 자동 전환 대상: 직장인 실수령액, 가구 소득, 연봉 순위, 국민연금 지역가입자 보험료 계산기와 홈·계산기 목록 설명문, calcMeta 출처·업데이트일
- 미리 확인: `BUILD_DATE=2027-01-01 npm run build` 후 `out/calc/worker-net.html` 등 확인
- 확정 전 값은 넣지 않는다. 2027년 고용보험 근로자 1%(정부안)는 시행령 공포가 확인되면 `employmentWorker: 0.01`로 변경
- 가이드는 본문이 연도 기준으로 쓰여 있어 2026 요율로 고정돼 있다(`lib/guideExamples.ts`의 `GUIDE_RATE_YEAR`). 1월에 가이드 본문(4대보험, 첫 월급, 지역가입자 보험료 등)과 함께 2027로 올린다
- 자동 전환 대상이 아닌 것: 출산전후휴가급여(상한액·최저임금 하한, `lib/maternityLeaveCalc.ts`), 실업급여 상·하한(`lib/unemploymentBenefitCalc.ts`, 2027 하한 68,480원이 현행 상한 68,100원보다 높아 시행령 개정 확인 후 반영), 기준 중위소득(`lib/medianIncome.ts`)
