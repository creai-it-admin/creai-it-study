import type { Metadata } from 'next';
import Link from 'next/link';
import { weeks } from '@/components/landing/curriculum';
import { ProjectExamples } from '@/components/landing/ProjectExamples';
import ApplicationForm from './ApplicationForm';
import ApplyGuide from './ApplyIntroFilm';
import styles from './apply.module.css';
const title = '여울 AI 스터디 참가 신청 | CREAI+IT';
const description = '4주 동안 AI와 일하는 방식을 설계합니다. 주말에 참여할 수 있는 시간을 알려 주시면 운영진이 일정과 장소를 안내합니다.';
const images = [{ url: '/landing/yeoul-wave.webp', width: 1683, height: 935, alt: '푸른 물결 앞에 선 여울의 학생' }];
export const metadata: Metadata = {
  title, description, alternates: { canonical: '/apply' },
  openGraph: { type: 'website', siteName: 'CREAI+IT EDU', locale: 'ko_KR', url: '/apply', title, description, images },
  twitter: { card: 'summary_large_image', title, description, images },
  other: { 'page-type': 'software', 'site-kind': 'software' },
};
export const viewport = { themeColor: '#ffffff' };
export const revalidate = 3600;

export default function ApplyPage() {
  return (
    <>
      <link rel="stylesheet" href="/landing/assets/motion/motion.css" />
      <header className={`nav ${styles.header}`}>
        <div className={`wrap ${styles.bar}`}>
          <a className={styles.skip} href="#application">신청서 바로가기</a>
          <Link href="/" className={styles.brand} aria-label="CREAI+IT 여울 홈">
            <span className={styles.symbol}><img width="250" height="354" src="/landing/creaiit-symbol.png" alt="" /></span>
            CREAI<span>+</span>IT
          </Link>
          <Link href="/" className={styles.back}><span aria-hidden="true">←</span> 교육 소개로 돌아가기</Link>
        </div>
      </header>
      <main className={styles.page}>
        <section className={`hero hero--split ${styles.hero}`} data-enter="" aria-labelledby="apply-title">
          <div className={`wrap ${styles.wrap}`}>
            <div className={`hero-text ${styles.layout}`}>
              <div className={styles.intro}>
                <div className="hero__text">
                  <div className={styles.eyebrow}><i aria-hidden="true" />Yeoul　/　AI Learning Community</div>
                  <h1 id="apply-title" data-enter-whole="">여울 AI 스터디<br />참가 신청<span>.</span></h1>
                  <p className={`hero__lead ${styles.lead}`}>가능한 주말을 알려 주세요.<br />일정과 장소를 확인한 뒤 참여를 결정합니다.</p>
                  <dl className={styles.facts}>
                    <div><dt>수업</dt><dd>4주 · 주 1회 2시간</dd></div>
                    <div><dt>정원</dt><dd>한 반 최대 8명</dd></div>
                    <div><dt>참가비</dt><dd>10만 원</dd></div>
                  </dl>
                  <ApplyGuide>
                    <a className={styles.otLink} href="/apply/ot" target="_blank" rel="noopener noreferrer"><span><strong>OT 자료 보기 <span aria-hidden="true">↗</span></strong><small>교육 방향 · 4주 커리큘럼 · 개인 프로젝트</small></span><span className={styles.otMeta}>8장 · 새 탭</span></a>
                    <section className={styles.education} aria-labelledby="education-summary">
                      <h2 id="education-summary">4주 커리큘럼과 개인 프로젝트</h2>
                      <p>매 회차 1부에서는 그날의 개념과 산업 지식을 배우고, 2부에서는 실제 작업 시연을 본 뒤 직접 해 봅니다.</p>
                      <details className={styles.educationDetails}>
                        <summary>무엇을 배우고 만들어보나요?<span aria-hidden="true">＋</span></summary>
                        <div className={styles.educationContent}>
                          <h3>4주의 흐름</h3>
                          <ol className={styles.weekList}>{weeks.map(({ title, principle }, index) => <li key={title}><span>{index + 1}주</span><div><strong>{title}</strong><p>{principle}</p></div></li>)}</ol>
                          <div className={styles.projectDetail}>
                            <h3>3–4주차 · 두 가지 개인 프로젝트</h3>
                            <p><strong>3주차 · 하던 일을 더 깊게</strong><br />반복하는 일 하나를 단계별 스킬로 연결합니다. 좋은 결과의 기준과 내가 승인할 지점을 정해 GitHub에 올립니다.</p>
                            <p><strong>4주차 · 해 보지 못한 일에 도전하기</strong><br />새로운 주제를 골라 1분 이상의 소개 영상이나 직접 조작할 수 있는 3D를 프로젝트에 담습니다.</p>
                            <p>과제마다 튜터의 피드백을 받고, 1:1 멘토링이 필요하면 따로 신청할 수 있습니다.</p>
                            <small>신청할 때 프로젝트 주제를 정할 필요는 없습니다.</small>
                          </div>
                          <ProjectExamples compact />
                        </div>
                      </details>
                    </section>
                  </ApplyGuide>
                </div>
                <div className={styles.art} data-moment="cursor-spotlight" data-moment-opts='{"radius":240,"rest":[0.24,0.67]}'>
                  <img src="/landing/yeoul-wave.webp" alt="" width="1683" height="935" fetchPriority="high" />
                </div>
              </div>
              <ApplicationForm />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
