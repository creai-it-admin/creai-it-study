import Image from 'next/image';
import styles from './ProjectExamples.module.css';

import { examples } from './examples';

export function ProjectExamples({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`${styles.examples} ${compact ? styles.compact : ''}`} aria-label="프로젝트 예시">
      <div className={styles.heading}>
        <div><span className={styles.eyebrow}>PROJECT EXAMPLES</span><h4>무엇을 만들 수 있을까요?</h4></div>
        <p>실제 프로젝트에서 출발해, 내 목표와 2주에 맞는 범위를 함께 정합니다.</p>
      </div>
      <ul className={styles.grid}>
        {examples.map(example => (
          <li key={example.image}>
            <a className={styles.card} href={example.href} target="_blank" rel="noopener noreferrer" aria-label={`${example.title} 보기 (새 탭${example.access ? `, ${example.access}` : ''})`}>
              <div className={styles.preview}>
                <Image src={`/landing/project-examples/${example.image}.jpg`} alt={example.alt} width={1280} height={720} sizes={compact ? '112px' : '(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw'} />
              </div>
              <div className={styles.caption}>
                <span className={styles.category}>{example.category}</span>
                <div className={styles.title}><strong>{example.title}</strong><span aria-hidden="true">↗</span></div>
                <p>{example.description}</p>
                {example.access && <small>{example.access}</small>}
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
