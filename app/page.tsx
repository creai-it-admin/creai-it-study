import type { Metadata } from 'next';
import Link from 'next/link';
import { shareTitle, shareDescription, shareImage } from '@/lib/yeoul-share';
import { getLatestPost } from '@/lib/blog/posts';
import { StudentWork } from '@/components/landing/StudentWork';
import { StudyGuide } from '@/components/landing/StudyGuide';
import { IntroFilm } from '@/components/landing/IntroFilm';
import { Arrow, Curriculum, Header, Projects } from '@/components/landing/Study';
import './landing.css';

export const revalidate = 3600;
export const viewport = { themeColor: '#ffffff' };

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', siteName: 'CREAI+IT EDU', locale: 'ko_KR', url: '/',
    title: shareTitle, description: shareDescription, images: [shareImage],
  },
  other: { 'page-type': 'software', 'site-kind': 'software' },
};

export default async function Landing() {
  const latest = await getLatestPost();
  return (
    <>
      <link rel="stylesheet" href="/landing/assets/motion/motion.css" />
      <Header />
      <main id="main" className="yeoul">
        <section id="vision" className="hero hero--split" data-enter="" aria-labelledby="hero-title">
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__text">
                <div className="program"><i aria-hidden="true" />Yeoul　/　AI Learning Community</div>
                <h1 id="hero-title" data-enter-whole="">
                  전공을 넘어서는 <br />AI 스터디, 여울<span>.</span>
                </h1>
                <p className="hero__lead">4주 동안 늘 하던 일 하나를 AI에 맡기고,<br />혼자서는 엄두가 안 났던 일 하나에 도전합니다.</p>
                <div className="btn-row">
                  <Link className="btn btn--primary" href="/apply">참가 신청하기 <Arrow /></Link>
                  <IntroFilm />
                </div>
              </div>
              <StudentWork />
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
              <p>3기 · 4주 15만 원 · 정원 12명<br />1월 9일부터 매주 토요일 오후 3시–6시에 만납니다.</p>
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
