import type { Metadata } from 'next';
import Link from 'next/link';
import { shareImage } from '@/lib/yeoul-share';
import { IntroFilm } from '@/components/landing/IntroFilm';
import { Course } from '@/components/landing/Course';
import { Blueprint } from '@/components/landing/Blueprint';
import { Practice } from '@/components/landing/Practice';
import './landing.css';

const title = '여울 AI 스터디 3기 · CREAI+IT';
const description =
  'AI 시대, AI를 진짜 잘 쓰는 사람이 되려면 어떻게 해야 할까요? 연세대학교 AI 창업학회 CREAI+IT과 함께하는 4주.';
export const viewport = { themeColor: '#ffffff' };
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'CREAI+IT EDU',
    locale: 'ko_KR',
    url: '/',
    title,
    description,
    images: [shareImage],
  },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  other: { 'page-type': 'software', 'site-kind': 'software' },
};

function Icons() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="figures">
      <symbol id="eye" viewBox="0 0 26 26">
        <path d="M1.5 13Q6 5 13 5t11.5 8Q20 21 13 21T1.5 13Z" />
        <circle cx="13" cy="13" r="4.25" />
      </symbol>
      <symbol id="act" viewBox="0 0 26 26">
        <path d="M5 4h7v7M12 4 2 14m12 8h7v-7m0 7-7-7m1-3h8V4m0 0-8 8" />
      </symbol>
      <symbol id="out" viewBox="0 0 24 24">
        <path d="M5 19 19 5M5 5h14v14" />
      </symbol>
      <symbol id="change" viewBox="0 0 24 24">
        <path d="M20 10a8 8 0 0 0-14-4L3 9m0-6v6h6M4 14a8 8 0 0 0 14 4l3-3m0 6v-6h-6" />
      </symbol>
      <symbol id="pen" viewBox="0 0 24 24">
        <path d="M4 14 15 3l5 5L9 19l-6 1zM12 6l5 5M13 21h8" />
      </symbol>
      <symbol id="bubble" viewBox="0 0 70 48">
        <path d="M0 17C0 6 10 1 25 1s25 6 25 16-10 16-25 16L8 44l4-13C4 28 0 23 0 17Z" fill="currentColor" />
        <path
          d="M30 30c0-8 8-13 19-13s19 5 19 13c0 5-3 8-7 10l3 7-11-5c-14 1-23-4-23-12Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="#0054e7"
        />
        <g fill="#0054e7">
          <circle cx="12" cy="17" r="2.5" />
          <circle cx="22" cy="17" r="2.5" />
          <circle cx="32" cy="17" r="2.5" />
        </g>
      </symbol>
      <symbol id="lens" viewBox="0 0 70 48">
        <rect x="0" y="1" width="42" height="46" rx="4" fill="#fff" />
        <path stroke="currentColor" strokeWidth="3" d="M7 11h27M7 19h18M7 27h28M7 35h23" />
        <circle cx="40" cy="20" r="15" stroke="currentColor" fill="#a5ccff" fillOpacity=".72" strokeWidth="4" />
        <path d="m51 31 14 13" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      </symbol>
      <symbol id="task" viewBox="0 0 70 48">
        <g fill="none" stroke="currentColor" strokeWidth="2.3">
          <rect x="1.5" y="7" width="41" height="39" rx="7" />
          <rect x="8" y="1.5" width="41" height="39" rx="7" />
        </g>
        <path fill="currentColor" d="M14 1h44v34H14z" />
        <path d="m22 16 10 10L49 8" fill="none" stroke="#0c1b39" strokeLinecap="round" strokeWidth="4" />
      </symbol>
    </svg>
  );
}
function Projects() {
  return (
    <>
      <section id="projects" className="loops" aria-labelledby="loops-title">
        <h2 id="loops-title">
          교육이 끝난 후, <em>우리의 모습</em>
        </h2>
        <Blueprint />
        <div className="kicker">
          <svg aria-hidden="true">
            <use href="#change" />
          </svg>
          자동화 루프 활용 예시
        </div>
        <details className="loop" name="yeoul-loops">
          <summary>
            <svg className="concept" viewBox="0 0 48 48" aria-hidden="true">
              <rect width="48" height="48" fill="#e9f2ff" rx="13" />
              <g strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path
                  d="M19 11h10m-9 0v10l-8 13c-1 2 0 3 2.5 3h19c2.5 0 3.5-1 2.5-3l-8-13V11"
                  stroke="#143566"
                  fill="#fff"
                />
                <path d="m17.6 27 4 1c5 1.3 4-3 9.2-2l4.7 8c.8 1 .7 2-1 2h-21q-2 0-.5-2z" fill="#0054e7" />
                <circle cx="23" cy="22" r="1.5" fill="#245dee" />
                <circle cx="28" cy="31" r="1.7" fill="#d3eeff" />
                <path d="M35 9v7m-3.5-3.5h7" stroke="#0054e7" />
              </g>
            </svg>
            <span>
              <strong>잠든 사이 실험을 이어가는 AI 연구실</strong>
              <small>아침에 눈을 뜨면 어젯밤 세운 가설의 근거와 반례가 나란히 정리돼 있어요.</small>
            </span>
            <svg className="expand" aria-hidden="true" viewBox="0 0 24 24">
              <path d="m5 9 7 7 7-7" />
            </svg>
          </summary>
          <dl>
            <div>
              <dt>AI가 하는 일</dt>
              <dd>관련 논문을 찾고 미리 정해 둔 실험을 돌려, 예상과 다른 결과를 따로 표시합니다.</dd>
            </div>
            <div>
              <dt>내가 하는 일</dt>
              <dd>원문과 실험 결과를 확인해 다음 가설을 고릅니다. 무엇을 왜 바꿨는지 연구 노트에 남깁니다.</dd>
            </div>
          </dl>
        </details>
        <details className="loop" name="yeoul-loops">
          <summary>
            <svg className="concept" viewBox="0 0 48 48" aria-hidden="true">
              <rect width="48" height="48" fill="#e9f2ff" rx="13" />
              <rect x="11" y="10.5" width="26" height="19.5" rx="5" fill="#0054e7" />
              <path d="M21 15.5 29 20.2 21 25z" fill="white" />
              <g strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" stroke="#183562" fill="none">
                <path d="M10.5 37.5l8-4.3 8.4 3.5 11.4-6.5m-5.2-.6 5.7.4-1.3 5.3" />
              </g>
            </svg>
            <span>
              <strong>수업 중에도 돌아가는 내 유튜브 채널</strong>
              <small>어제 사람들이 시청을 멈춘 지점을 반영해 도입부를 바꾼 새 영상 초안이 도착해요.</small>
            </span>
            <svg className="expand" aria-hidden="true" viewBox="0 0 24 24">
              <path d="m5 9 7 7 7-7" />
            </svg>
          </summary>
          <dl>
            <div>
              <dt>AI가 하는 일</dt>
              <dd>
                새로운 소재를 찾아 영상을 기획·제작하고, 승인된 영상의 공개를 예약합니다. 시청자 반응은 다음 편
                기획에 반영합니다.
              </dd>
            </div>
            <div>
              <dt>내가 하는 일</dt>
              <dd>
                내 채널의 관점과 편집 방향을 정합니다. 어떤 시도가 시청자를 붙잡았는지 보며 나만의 제작 기준을
                쌓습니다.
                <a
                  href="https://www.youtube.com/@humannow-s3i"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  요즘인간 채널 보기{' '}
                  <svg className="arrow" aria-hidden="true">
                    <use href="#out" />
                  </svg>
                </a>
              </dd>
            </div>
          </dl>
        </details>
        <details className="loop" name="yeoul-loops">
          <summary>
            <svg className="concept" viewBox="0 0 48 48" aria-hidden="true">
              <rect width="48" height="48" fill="#e9f2ff" rx="13" />
              <g stroke="#163461" fill="#fff" strokeWidth="1.8">
                <circle cx="24" cy="24" r="14" />
                <path d="M24 10v3m0 22v3M10 24h3m22 0h3" />
              </g>
              <path d="M31.5 16.5 27 27 16.5 31.5 21 21z" fill="#0054e7" />
              <path d="M16.5 31.5 21 21l6 6z" fill="#8dbbff" />
              <circle cx="24" cy="24" r="1.8" fill="white" />
            </svg>
            <span>
              <strong>나만의 기회 탐색 에이전트</strong>
              <small>매일 아침 내 관심사에 맞는 인턴십·공모전·연구 기회와 지원 초안을 받아봐요.</small>
            </span>
            <svg className="expand" aria-hidden="true" viewBox="0 0 24 24">
              <path d="m5 9 7 7 7-7" />
            </svg>
          </summary>
          <dl>
            <div>
              <dt>AI가 하는 일</dt>
              <dd>
                새 공고를 내 경험과 목표에 맞춰 추리고, 필요한 서류와 마감일을 정리해 지원서 초안을 준비합니다.
              </dd>
            </div>
            <div>
              <dt>내가 하는 일</dt>
              <dd>
                도전할 기회를 골라 직접 지원합니다. 고른 이유와 결과를 남기면 다음 추천에 그 기준이 반영됩니다.
              </dd>
            </div>
          </dl>
        </details>
      </section>
      <aside className="talk">
        <strong>아직 뭘 만들지 몰라도 괜찮아요.</strong>
        <p>
          첫 수업 후 운영진과 1:1 커피챗을 하며 내 관심사에 맞는 프로젝트를 정합니다. 매주 운영진의 시연을 따라
          하고, 과제에서 막힌 부분은 현장에서 함께 풀어요.
        </p>
      </aside>
    </>
  );
}
export default function Landing() {
  return (
    <main id="main" className="yeoul">
      <Icons />
      <a href="#intro" className="skip">
        본문 바로가기
      </a>
      <header className="top inside">
        <div className="logotype">
          <strong>
            여울<b>.</b>
          </strong>
          <span>AI 스터디 3기</span>
        </div>
        <nav aria-label="스터디 소개 및 신청">
          <IntroFilm />
          <Link href="/apply">
            참가 신청{' '}
            <svg className="arrow" aria-hidden="true">
              <use href="#out" />
            </svg>
          </Link>
        </nav>
      </header>
      <section id="vision" className="hero">
        <img alt="" width="1683" height="935" src="/landing/yeoul-wave.webp" />
        <h1 id="intro">
          AI 시대,
          <br />
          <em>AI를 진짜 잘 쓰는 사람</em>이<br />
          되려면 어떻게 해야 할까?
        </h1>
        <div className="meta">
          1월 9일 개강<i></i>토요일 오후 2–5시<i></i>4주 15만 원
        </div>
      </section>
      <Course>
        <Projects />
      </Course>
      <details id="community" className="proof">
        <summary>지난 기수에서는 어떤 일을 해냈나요?</summary>
        <p className="proof-note">관심사도 출발점도 달랐던 1기 수강생들이 직접 쓴 기록입니다.</p>
        <div className="records">
          <a
            href="https://www.linkedin.com/posts/junsik-park_smusqq-qpqsuauikrxgsxjtxu-share-7526957485325303808-ggal/"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            내 관심사에 맞는 교내 활동 추천 앱{' '}
            <svg className="arrow" aria-hidden="true">
              <use href="#out" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/posts/amtaebeen_aislsstwswktxu-tkatxu-reerqgrvcsxl-ugcPost-7526996938072854529-mjkB/"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            주식 거래 빈도에 따른 수익률 비교{' '}
            <svg className="arrow" aria-hidden="true">
              <use href="#out" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/posts/nayoung-kong-%EA%B3%B5%EB%82%98%EC%98%81-1a073b351_ai%EB%A1%9C-%EC%9E%90%EA%B8%B0%EC%86%8C%EA%B0%9C%EC%84%9C%EB%A5%BC-%EB%8B%A4%EB%93%AC%EB%8B%A4-%EB%B3%B4%EB%A9%B4-%EB%AC%B8%EC%9E%A5%EA%B3%BC-%EB%82%B4%EC%9A%A9%EC%9D%B4-%EB%AA%85%ED%99%95%ED%95%B4%EC%A7%80%EA%B8%B0%EB%8A%94-%ED%95%98%EC%A7%80%EB%A7%8C-%EA%B2%BD%ED%97%98%EC%9D%98-share-7527022714629533698-totx/"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            경험과 판단을 살리는 자소서 편집기{' '}
            <svg className="arrow" aria-hidden="true">
              <use href="#out" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/posts/hyeongtaek-cho-3a9295243_%EC%B5%9C%EA%B7%BC-ai%EB%A1%9C-sns-%EC%BD%98%ED%85%90%EC%B8%A0%EB%A5%BC-%EB%A7%8C%EB%93%A4%EA%B3%A0-%EA%B7%B8-%EC%A0%9C%EC%9E%91-%EA%B3%BC%EC%A0%95%EC%9D%84-%ED%95%98%EB%82%98%EC%9D%98-%EC%9B%B9%EC%84%9C%EB%B9%84%EC%8A%A4%EB%A1%9C-%EB%A7%8C%EB%93%A4%EC%97%88%EC%8A%B5%EB%8B%88%EB%8B%A4-share-7526948417546268672-qqgs/"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            카드뉴스 제작 과정을 담은 웹서비스{' '}
            <svg className="arrow" aria-hidden="true">
              <use href="#out" />
            </svg>
          </a>
        </div>
        <details className="practice">
          <summary>글쓰기 사례로 기준의 차이 체험하기</summary>
          <section className="case">
            <div className="kicker lead-in">학습 예시 · 자기소개서</div>
            <h2>같은 메모에 기준 한 줄을 더하면?</h2>
            <div className="content">
              <div className="demo">
                <div className="demo-top">
                  <strong>자소서 문장 다듬기</strong>
                  <span>학습용 가상 예시</span>
                </div>
                <p className="memo">
                  <b>내 메모</b>행사 전날 대관 취소. 행사를 접을까 고민하다가 인원을 절반으로 줄이고 카페를 빌려
                  진행.
                </p>
                <Practice icon="pen" nextLabel="내 판단이 보이게 고쳐 보기" backLabel="처음 문장 다시 보기">
                  <div>
                    <div className="work">
                      <small>“자소서에 맞게 다듬어 줘.”</small>예상치 못한 변수에도 유연하게 대처해 행사를
                      성공적으로 마쳤습니다.
                    </div>
                    <p className="status">
                      문장은 매끄럽지만, <b>무슨 고민을 했고 어떤 결정을 내렸는지</b>가 빠졌어요.
                    </p>
                  </div>
                  <div>
                    <div className="work">
                      <small>“내가 고민한 지점과 실제로 내린 결정을 남겨 줘.”</small>행사 전날 대관이 취소돼{' '}
                      <mark>행사를 취소할까 고민했지만</mark>, <mark>인원을 절반으로 줄이고 카페를 빌려</mark>{' '}
                      행사를 열었습니다.
                    </div>
                    <p className="status">
                      ‘유연하게 대처했다’는 평가를 덜어내고 <b>내가 한 선택</b>을 남겼어요.
                    </p>
                  </div>
                </Practice>
              </div>
              <div className="case-story">
                <div className="kicker">1기 수강생 프로젝트 · DraftFit</div>
                <h3>이 기준을 다음 자소서에도 쓸 수 있다면요?</h3>
                <p>
                  한 수강생은 자소서를 고칠 때마다 어떤 맥락이 사라지는지 찾아봤어요. 3주차엔{' '}
                  <strong>경험과 판단의 이유를 보존하는 기준</strong>을 담아 자소서 편집 도구를 만들었습니다.
                </p>
              </div>
            </div>
          </section>
        </details>
        <details className="practice">
          <summary>같은 방식으로 다른 주제의 콘텐츠 만들기</summary>
          <section className="case">
            <div className="kicker lead-in">1기 수강생 프로젝트 · 카드뉴스 제작 웹서비스</div>
            <h2>주제만 바꿨는데, 왜 처음처럼 안 나올까?</h2>
            <div className="content">
              <div className="case-story">
                <p>
                  한 수강생은 AI로 카드뉴스 여섯 장을 만들고, 그 과정을 웹서비스로 옮겼어요. 기능은 돌아갔지만,
                  처음 원했던 수준의 결과가 나오지 않았습니다.
                </p>
                <p>
                  그래서 <strong>완성본과 제작 과정, 받은 피드백</strong>을 AI에 함께 보여주고, 기획부터 편집까지
                  각 단계를 다시 쓸 수 있게 만들었어요.
                </p>
              </div>
              <div className="demo">
                <div className="demo-top">
                  <strong>주제만 바꿔 보기</strong>
                  <span>학습용 가상 예시</span>
                </div>
                <p className="explain">질문으로 시작해 선택 기준을 하나 짚고, 바로 해볼 일로 마무리해요.</p>
                <Practice
                  icon="change"
                  nextLabel="같은 기준으로 ‘인턴 공고’ 보기"
                  backLabel="‘동아리’로 돌아가기"
                >
                  <div className="samplecards">
                    <div>
                      <span>01　질문</span>
                      <b>
                        동아리,
                        <br />
                        어떻게
                        <br />
                        고를까?
                      </b>
                      <svg aria-hidden="true">
                        <use href="#bubble" />
                      </svg>
                    </div>
                    <div>
                      <span>02　기준</span>
                      <b>
                        이름보다
                        <br />
                        지난 학기
                        <br />
                        활동을 봐요
                      </b>
                      <svg aria-hidden="true">
                        <use href="#lens" />
                      </svg>
                    </div>
                    <div>
                      <span>03　행동</span>
                      <b>
                        해보고 싶은
                        <br />
                        활동 하나를
                        <br />
                        골라보세요
                      </b>
                      <svg aria-hidden="true">
                        <use href="#task" />
                      </svg>
                    </div>
                  </div>
                  <div className="samplecards">
                    <div>
                      <span>01　질문</span>
                      <b>
                        인턴 공고,
                        <br />
                        어디부터
                        <br />
                        볼까?
                      </b>
                      <svg aria-hidden="true">
                        <use href="#bubble" />
                      </svg>
                    </div>
                    <div>
                      <span>02　기준</span>
                      <b>
                        직무명보다
                        <br />
                        맡을 일을
                        <br />
                        살펴봐요
                      </b>
                      <svg aria-hidden="true">
                        <use href="#lens" />
                      </svg>
                    </div>
                    <div>
                      <span>03　행동</span>
                      <b>
                        남길 수 있는
                        <br />
                        결과물 하나를
                        <br />
                        적어보세요
                      </b>
                      <svg aria-hidden="true">
                        <use href="#task" />
                      </svg>
                    </div>
                  </div>
                </Practice>
              </div>
            </div>
          </section>
        </details>
      </details>
      <details className="beginner inside">
        <summary>코딩을 한 번도 안 해봤는데 괜찮을까요?</summary>
        <p>네. 운영진과 함께 단계별로 실습하고, 막히는 부분은 현장에서 바로 도움을 받을 수 있습니다.</p>
      </details>

      <section id="join" className="signup inside">
        <div className="apply">
          <div>
            <h2>여울 3기 참가 안내</h2>
            <p className="where">
              2027년 1월 9일–30일 · 매주 토요일 오후 2–5시
              <br />
              연세대학교 도서관 · 12명 · 4주 총 15만 원
            </p>
            <p className="small">
              개인 노트북 · Codex 또는 Claude 앱 준비
              <br />
              AI 유료 플랜 1개 이상 필요 (월 20달러 수준, 별도 부담)
            </p>
          </div>
          <div className="cta">
            <Link href="/apply" className="action">
              여울 3기 신청하기{' '}
              <svg className="arrow" aria-hidden="true">
                <use href="#out" />
              </svg>
            </Link>
            <p className="small">
              신청 후 개별 안내를 드려요.
              <br />
              결제와 참여 확정은 별도로 진행합니다.
            </p>
          </div>
        </div>
        <div className="org">
          <img width="250" height="354" src="/landing/creaiit-symbol.png" alt="" />
          <span>연세대학교 AI 창업학회 CREAI+IT</span>
          <span>여울 AI 스터디</span>
        </div>
        <nav className="utility" aria-label="여울 바로가기">
          <Link href="/blog">여울 저널</Link>
          <Link href="/routes" prefetch={false}>
            멤버 로그인
          </Link>
          <a href="#main">맨 위로 ↑</a>
        </nav>
      </section>
    </main>
  );
}
