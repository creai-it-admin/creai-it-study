'use client';

import { useRef } from 'react';

export function IntroFilm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  function play() {
    dialog.current?.showModal();
    void film.current?.play().catch(() => { /* Native controls remain available. */ });
  }

  return (
    <>
      <button type="button" className="watch" aria-haspopup="dialog" onClick={play}>
        <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M5 3.8c0-1 1-1.5 1.9-1l10 6.2a1.2 1.2 0 0 1 0 2l-10 6.2c-.9.5-1.9 0-1.9-1z" />
        </svg>
        소개 영상 보기
      </button>
      <dialog ref={dialog} id="film" aria-label="여울 교육 소개 영상" onClose={() => film.current?.pause()}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <button type="button" aria-label="영상 닫기" onClick={() => dialog.current?.close()}>×</button>
        <video ref={film} src="/landing/foundation-intro.mp4" controls playsInline preload="none" aria-label="4주 교육 소개">
          <track kind="captions" src="/landing/foundation-intro.ko.vtt" srcLang="ko" label="한국어 자막" default />
        </video>
      </dialog>
    </>
  );
}
