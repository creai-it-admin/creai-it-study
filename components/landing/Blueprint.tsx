'use client';

import { useLayoutEffect, useRef, useState } from 'react';

const studio = (
  <img
    width="1000"
    height="568"
    src="/landing/yeoul-studio.svg"
    alt="한 사람이 책상에서 연구 자료 분석, 영상 제작, 지원 기회 탐색을 맡은 AI 팀들을 지휘하는 모습"
    loading="lazy"
  />
);

export function Blueprint() {
  const viewer = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [enlarged, setEnlarged] = useState(false);

  useLayoutEffect(() => {
    const area = viewport.current;
    if (enlarged && area) {
      area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2;
      area.scrollTop = (area.scrollHeight - area.clientHeight) / 2;
    }
  }, [enlarged]);

  return (
    <>
      <p className="blueprint-intro">
        우리가 방향을 정하고 중요한 결정을 내리면, 각 분야의 AI 팀이 동시에 움직입니다.
      </p>
      <button
        className="blueprint-open"
        type="button"
        aria-label="한 사람이 지휘하는 여러 AI 팀 그림 크게 보기"
        aria-haspopup="dialog"
        aria-controls="art-view"
        onClick={() => {
          viewer.current?.showModal();
          setEnlarged(true);
        }}
      >
        {studio}
        <span className="enlarge" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5M4 4l6 6m10-6-6 6M4 20l6-6m10 6-6-6" />
          </svg>
        </span>
      </button>
      <dialog
        ref={viewer}
        className="art-view"
        id="art-view"
        aria-labelledby="art-title"
        onClose={() => setEnlarged(false)}
      >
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
          {studio}
        </div>
      </dialog>
    </>
  );
}
