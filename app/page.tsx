import type { Metadata } from 'next';
import Link from 'next/link';
import { getLatestPost } from '@/lib/blog/posts';
import { StudyGuide } from '@/components/landing/StudyGuide';
import { IntroFilm } from '@/components/landing/IntroFilm';
import { Arrow, Curriculum, Header, Projects } from '@/components/landing/Study';
import './landing.css';

export const revalidate = 3600;
export const viewport = { themeColor: '#ffffff' };

const title = '여울 — 전공을 넘어서는 AI 스터디 | CREAI+IT';
const description = '대학생이 함께하는 4주간의 AI 스터디. AI의 작동 원리와 산업의 변화를 읽고, 큰 일을 맡겨 검증하는 법을 배웁니다. 두 가지 개인 프로젝트로 내 전공 밖의 일까지 도전합니다.';
const images = [{ url: '/landing/yeoul-wave.webp', width: 1683, height: 935, alt: '푸른 물결을 마주한 여울의 학생' }];
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'CREAI+IT EDU', locale: 'ko_KR', url: '/', title, description, images },
  twitter: { card: 'summary_large_image', title, description, images },
  other: { 'page-type': 'software', 'site-kind': 'software' },
};

export default async function Landing() {
  const latest = await getLatestPost();
  return (
    <>
      <link rel="stylesheet" href="/landing/assets/motion/motion.css" />
      <Header />
      <main id="main" className="yeoul">
        <section id="vision" className="hero hero--photo" data-enter="" data-calm="left" data-box="none" aria-labelledby="hero-title">
          <img className="hero__bg" src="/landing/yeoul-wave.webp" width="1683" height="935" fetchPriority="high" alt="" />
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__text">
                <div className="program"><i aria-hidden="true" />Yeoul　/　AI Learning Community</div>
                <h1 id="hero-title" data-enter-whole="" data-moment="liquid-type" data-moment-opts='{"strength":0.45}'>
                  전공을 넘어서는 <br />AI 스터디, 여울<span>.</span>
                </h1>
                <p className="hero__lead">대학생이 AI와 일하는 방식을 다시 설계하는 4주.<br />잘하던 일은 더 깊게, 못 하던 일까지 내 일로.</p>
                <div className="btn-row">
                  <Link className="btn btn--primary" href="/apply">참가 신청하기 <Arrow /></Link>
                  <IntroFilm />
                </div>
              </div>
            </div>
            <a className="downlink" href="#curriculum">커리큘럼 보기<Arrow /></a>
          </div>
        </section>

        <Curriculum />
        <Projects />

        <section id="community" className="section exchange" aria-labelledby="community-title">
          <div className="wrap">
            <div className="exchange-text">
              <h2 id="community-title">4주가 끝나도<br />동료는 남습니다.</h2>
              <p data-moment="word-highlight">내가 막힌 곳을 먼저 풀어 본 동료를 만나고, 내가 찾은 방법은 <strong>다음 기수에 전합니다.</strong></p>
              <p>매주 내 문제에 AI를 어떻게 적용했고 무엇을 바꿨는지 링크드인에 씁니다. 수료 후에도 대화방과 정기 모임에서 서로의 작업을 보고 멘토로 참여할 수 있습니다.</p>
              <Link className="read-journal" href={latest ? '/blog/' + latest.slug : '/blog'}>
                <span>여울 저널</span>{latest?.title ?? '저널 읽기'} <Arrow />
              </Link>
            </div>
            <div className="forum-art">
              <img loading="lazy" width="1536" height="1024" src="/landing/forum.webp" srcSet="/landing/forum-small.webp 768w, /landing/forum.webp 1536w" sizes="(max-width: 920px) 100vw, 52vw" alt="바다를 향해 열린 원형 광장에 사람들이 모이는 모습을 그린 일러스트" />
            </div>
          </div>
        </section>
      </main>
      <footer id="join" className="closing">
        <div className="wrap">
          <div className="join-info">
            <div>
              <h2>여울 참가 안내</h2>
              <p>4주 10만 원 · 한 반 최대 8명<br />주말에 주 1회, 2시간씩 만납니다.</p>
              <Link href="/apply" className="btn btn--primary">참가 신청하기 <Arrow /></Link>
            </div>
            <StudyGuide />
          </div>
          <div className="end">
            <div className="end-mark" aria-hidden="true">CREAI<span>+</span>IT</div>
            <div className="end-links">
              <span>© CREAI+IT EDU</span>
              <Link href="/blog">저널</Link>
              <Link href="/routes">멤버 로그인</Link>
              <a href="#main">맨 위로 <Arrow /></a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
