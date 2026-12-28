'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// Label positions and signal paths follow the artwork's 1122 × 1402 coordinate system.
const teams = [
  { title: '병원', left: '49.82%', top: '20.40%', path: 'M560 462 L560 288', delay: '0.00s' },
  { title: '유튜브 8개 채널', left: '80.12%', top: '26.46%', path: 'M693 485 L801 365', delay: '0.21s' },
  { title: '원고 집필', left: '86.19%', top: '43.94%', path: 'M789 563 L837 544', delay: '0.42s' },
  { title: '음악 제작', left: '85.56%', top: '65.05%', path: 'M785 738 L856 777', delay: '0.63s' },
  { title: '스튜디오 운영', left: '81.11%', top: '85.31%', path: 'M686 839 L802 1001', delay: '0.14s' },
  { title: '스마트팜', left: '49.91%', top: '92.87%', path: 'M559 866 L559 1050', delay: '0.35s' },
  { title: '조선소', left: '18.27%', top: '85.16%', path: 'M425 838 L313 984', delay: '0.56s' },
  { title: '항만', left: '14.26%', top: '65.12%', path: 'M326 736 L259 774', delay: '0.07s' },
  { title: '물류', left: '13.01%', top: '43.87%', path: 'M322 563 L267 543', delay: '0.28s' },
  { title: '공항', left: '19.34%', top: '26.60%', path: 'M421 486 L319 365', delay: '0.49s' },
];
function CommandMap() {
  return (
    <span className="command-map">
      <img
        width="1122"
        height="1402"
        alt="중앙 관제석의 한 사람이 AI를 통해 열 개 업무를 동시에 지휘하는 모습"
        src="/landing/yeoul-ai-hub.webp"
        loading="lazy"
      />
      <svg className="signals" aria-hidden="true" viewBox="0 0 1122 1402">
        {teams.map(({ title, delay, path }) => (
          <path key={title} pathLength="100" style={{ animationDelay: delay }} d={path} />
        ))}
      </svg>
      {teams.map(({ title, left, top }) => (
        <span key={title} className="workmark" style={{ left, top }}>
          {title}
        </span>
      ))}
      <span className="workmark hub" style={{ left: '50%', top: '56.4%' }}>
        나 · 총괄
      </span>
    </span>
  );
}
function center(viewport: HTMLDivElement | null) {
  if (!viewport) return;
  viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
  viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
}
export function Blueprint() {
  const trigger = useRef<HTMLButtonElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [enlarged, setEnlarged] = useState(true);
  useEffect(() => {
    if (!trigger.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.disconnect();
        }
      },
      { threshold: 0.24 },
    );
    observer.observe(trigger.current);
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    if (viewer.current?.open) center(viewport.current);
  }, [enlarged]);
  function open() {
    viewer.current?.showModal();
    setEnlarged(true);
    center(viewport.current);
  }
  return (
    <>
      <figure className="blueprint">
        <button
          ref={trigger}
          onClick={open}
          className="blueprint-open"
          type="button"
          aria-label="교육이 끝난 후, 우리의 모습 크게 보기"
          aria-haspopup="dialog"
          aria-controls="art-view"
        >
          <CommandMap />
          <span className="enlarge" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5M4 4l6 6m10-6-6 6M4 20l6-6m10 6-6-6" />
            </svg>
          </span>
        </button>
        <figcaption>
          <strong>한 사람이 지휘하는 여러 AI 팀</strong>
          <span>우리가 방향을 정하고 중요한 결정을 내리면, 각 분야의 AI 팀이 동시에 움직입니다.</span>
        </figcaption>
      </figure>
      <dialog ref={viewer} className="art-view" id="art-view" aria-labelledby="art-title">
        <div className="art-toolbar">
          <b id="art-title">교육이 끝난 후, 우리의 모습</b>
          <button type="button" className="art-toggle" onClick={() => setEnlarged(!enlarged)}>
            {enlarged ? '전체 보기' : '확대 보기'}
          </button>
          <button type="button" className="art-close" onClick={() => viewer.current?.close()} aria-label="닫기">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        <div
          ref={viewport}
          className={enlarged ? 'art-viewport enlarged' : 'art-viewport'}
          tabIndex={0}
          aria-label="청사진 확대 영역"
        >
          <CommandMap />
        </div>
      </dialog>
    </>
  );
}
