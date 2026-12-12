import styles from './StudentWork.module.css';

// Public first-cohort write-ups linked in the second cohort's introductory session.
const projects = [
  {
    field: '취업 준비 · DraftFit',
    title: '내 경험을 살리는 자소서 편집기',
    href: 'https://www.linkedin.com/posts/nayoung-kong-%EA%B3%B5%EB%82%98%EC%98%81-1a073b351_ai%EB%A1%9C-%EC%9E%90%EA%B8%B0%EC%86%8C%EA%B0%9C%EC%84%9C%EB%A5%BC-%EB%8B%A4%EB%93%AC%EB%8B%A4-%EB%B3%B4%EB%A9%B4-%EB%AC%B8%EC%9E%A5%EA%B3%BC-%EB%82%B4%EC%9A%A9%EC%9D%B4-%EB%AA%85%ED%99%95%ED%95%B4%EC%A7%80%EA%B8%B0%EB%8A%94-%ED%95%98%EC%A7%80%EB%A7%8C-%EA%B2%BD%ED%97%98%EC%9D%98-share-7527022714629533698-totx/',
    cover: 'draft',
  },
  {
    field: '콘텐츠 제작 · SNS',
    title: '카드뉴스 6장의 제작 과정을 웹서비스로',
    href: 'https://www.linkedin.com/posts/hyeongtaek-cho-3a9295243_%EC%B5%9C%EA%B7%BC-ai%EB%A1%9C-sns-%EC%BD%98%ED%85%90%EC%B8%A0%EB%A5%BC-%EB%A7%8C%EB%93%A4%EA%B3%A0-%EA%B7%B8-%EC%A0%9C%EC%9E%91-%EA%B3%BC%EC%A0%95%EC%9D%84-%ED%95%98%EB%82%98%EC%9D%98-%EC%9B%B9%EC%84%9C%EB%B9%84%EC%8A%A4%EB%A1%9C-%EB%A7%8C%EB%93%A4%EC%97%88%EC%8A%B5%EB%8B%88%EB%8B%A4-share-7526948417546268672-qqgs/',
    cover: 'print',
  },
  {
    field: '금융 연구 · 백테스트',
    title: '주식을 자주 사고팔면 유리할까?',
    href: 'https://www.linkedin.com/posts/amtaebeen_aislsstwswktxu-tkatxu-reerqgrvcsxl-ugcPost-7526996938072854529-mjkB/',
    cover: 'research',
  },
  {
    field: '진로 탐색 · 웹 앱',
    title: '내 관심사에 맞는 교내 활동 추천 앱',
    href: 'https://www.linkedin.com/posts/junsik-park_smusqq-qpqsuauikrxgsxjtxu-share-7526957485325303808-ggal/',
    cover: 'opportunities',
  },
];

export function StudentWork({ compact = false }: { compact?: boolean }) {
  return (
    <aside className={`${styles.work} ${compact ? styles.compact : ''}`} aria-label="여울 1기 수강생 포트폴리오">
      <div className={styles.heading}>
        <h2>수강생 포트폴리오</h2>
        <span>여울 1기 · LinkedIn</span>
      </div>
      <ul>
        {projects.map(({ field, title, href, cover }) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title} · 수강생의 LinkedIn 글 보기 (새 탭)`}>
              {!compact && <span className={`${styles.cover} ${styles[cover]}`} aria-hidden="true"><i /></span>}
              <span className={styles.entry}>
                <span className={styles.field}>{field}</span>
                <strong>{title}</strong>
              </span>
              <svg width="21" height="21" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none">
                <path d="M5 19 19 5M5 5h14v14" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
