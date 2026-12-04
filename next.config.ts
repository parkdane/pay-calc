import type { NextConfig } from "next";

// 빌드 날짜(한국시간). data/insuranceRates.ts가 연도별 요율 전환에 쓴다.
// 테스트할 때는 BUILD_DATE=2027-01-01 npm run build 처럼 덮어쓸 수 있다.
const kstToday = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  env: {
    BUILD_DATE: process.env.BUILD_DATE || kstToday,
  },
};

export default nextConfig;
