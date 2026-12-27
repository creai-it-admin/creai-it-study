import type { Metadata } from 'next';
import Link from 'next/link';
import { weeks } from '@/components/landing/curriculum';
import { StudentWork } from '@/components/landing/StudentWork';
import { shareImage } from '@/lib/yeoul-share';
import { ProjectExamples } from '@/components/landing/ProjectExamples';
import ApplicationForm from './ApplicationForm';
import ApplyGuide from './ApplyIntroFilm';
import styles from './apply.module.css';
const title = '여울 AI 스터디 참가 신청 | CREAI+IT';
const description = 'AI로 내 전공과 진로에 필요한 일을 직접 해보는 4주. 3기는 1월 9일 개강, 매주 토요일 오후 2시–5시에 만납니다.';
const images = [shareImage];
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
                  <h1 id="apply-title" data-enter-whole="">여울 AI 스터디 <br />참가 신청<span>.</span></h1>
                  <p className={`hero__lead ${styles.lead}`}>3기는 1월 9일부터 매주 토요일 오후 2시–5시에 만납니다.<span><br />신청을 남기면 운영진이 세부 공간과 결제 방법을 안내합니다.</span></p>
                  <dl className={styles.facts}>
                    <div><dt>수업</dt><dd>4주 · 주 1회 3시간</dd></div>
                    <div><dt>정원</dt><dd>12명</dd></div>
                    <div><dt>참가비</dt><dd>15만 원</dd></div>
                  </dl>
                  <ApplyGuide>
                    <div className={styles.mobileWork}><StudentWork compact /></div>
                    <a className={styles.otLink} href="/apply/ot" target="_blank" rel="noopener noreferrer"><span><strong>소개 자료 보기 <span aria-hidden="true">↗</span></strong><small>교육 방향 · 4주 커리큘럼 · 과제와 개인 프로젝트</small></span><span className={styles.otMeta}>16장 · 새 탭</span></a>
                    <section className={styles.education} aria-labelledby="education-summary">
                      <h2 id="education-summary">4주 커리큘럼과 과제</h2>
                      <p>매 회차 3시간은 1부 개념·산업 지식, 2부 실제 작업 시연과 실습, 3부 참여자 교류와 멘토링으로 구성됩니다.</p>
                      <details className={styles.educationDetails}>
                        <summary>무엇을 배우고 만들어보나요?<span aria-hidden="true">＋</span></summary>
                        <div className={styles.educationContent}>
                          <h3>4주의 흐름</h3>
                          <ol className={styles.weekList}>{weeks.map(({ title, principle }, index) => <li key={title}><span>{index + 1}주</span><div><strong>{title}</strong><p>{principle}</p></div></li>)}</ol>
                          <div className={styles.projectDetail}>
                            <h3>매주 과제와 3–4주차 개인 프로젝트</h3>
                            <p><strong>매주 · 과제</strong><br />그 주 세션 내용을 내 일에 적용하는 과제를 여럿 하고, 해 본 과정을 기록으로 남깁니다.</p>
                            <p><strong>3–4주차 · 개인 프로젝트</strong><br />운영진과 커피챗으로 내 관심사를 충분히 고민하고, 내게 레버리지가 가장 크고 유의미한 주제를 정합니다. 실제로 돌아가게 만들어 사람들에게 써 보게 하고, 나만의 레퍼런스로 남깁니다.</p>
                            <p>매주 3부 멘토링 시간에 막힌 부분을 현장에서 풉니다.</p>
                            <small>신청할 때 프로젝트 주제를 정할 필요는 없습니다.</small>
                          </div>
                          <ProjectExamples compact />
                        </div>
                      </details>
                    </section>
                  </ApplyGuide>
                </div>
                <div className={styles.desktopWork}><StudentWork compact /></div>
              </div>
              <ApplicationForm />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
