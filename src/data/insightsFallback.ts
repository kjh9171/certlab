import type { InsightItem } from '../../shared/insights';

/**
 * /api/insights (Tistory RSS) 호출이 실패했을 때 렌더링하는 정적 fallback.
 * 실제 발행된 칼럼만 담고, 새 글이 추가되면 이 목록도 함께 갱신합니다.
 */
export const FALLBACK_INSIGHTS: InsightItem[] = [
  {
    id: 'https://cert.tistory.com/68',
    title:
      "[칼럼] 반복되는 대규모 개인정보 유출, '서류용 컴플라이언스'가 만든 비극",
    link: 'https://cert.tistory.com/entry/%EC%B9%BC%EB%9F%BC-%EB%B0%98%EB%B3%B5%EB%90%98%EB%8A%94-%EB%8C%80%EA%B7%9C%EB%AA%A8-%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4-%EC%9C%A0%EC%B6%9C-%EC%84%9C%EB%A5%98%EC%9A%A9-%EC%BB%B4%ED%94%8C%EB%9D%BC%EC%9D%B4%EC%96%B8%EC%8A%A4%EA%B0%80-%EB%A7%8C%EB%93%A0-%EB%B9%84%EA%B7%B9',
    excerpt:
      'ISMS-P 인증을 받은 기업에서 반복되는 대규모 개인정보 유출. 체크리스트 중심 컴플라이언스의 한계와 Data-Centric Security 전환을 짚습니다.',
    category: '개인정보',
    publishedAt: '2026-10-15T00:37:29.000Z',
  },
  {
    id: 'https://cert.tistory.com/67',
    title:
      '[비평] "챗GPT 도입 후 데이터 유출 막는 제로트러스트 보안 실전 가이드"를 읽고: 은화살은 없다',
    link: 'https://cert.tistory.com/entry/%EB%B9%84%ED%8F%89-%EC%B1%97GPT-%EB%8F%84%EC%9E%85-%ED%9B%84-%EB%8D%B0%EC%9D%B4%ED%84%B0-%EC%9C%A0%EC%B6%9C-%EB%A7%89%EB%8A%94-%EC%A0%9C%EB%A1%9C%ED%8A%B8%EB%9F%AC%EC%8A%A4%ED%8A%B8-%EB%B3%B4%EC%95%88-%EC%8B%A4%EC%A0%84-%EA%B0%80%EC%9D%B4%EB%93%9C%EB%A5%BC-%EC%9D%BD%EA%B3%A0-%EC%9D%80%ED%99%94%EC%82%B4%EC%9D%80-%EC%97%86%EB%8B%A4',
    excerpt:
      '챗GPT 도입과 제로트러스트. 기술만으로는 막을 수 없는 데이터 유출의 본질과 DLP·조직 문화·인간 요소의 한계를 비평합니다.',
    category: 'AI 보안',
    publishedAt: '2026-08-26T14:22:12.000Z',
  },
];
