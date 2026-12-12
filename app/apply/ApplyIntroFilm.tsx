'use client';

import { useRef, type ReactNode } from 'react';
import styles from './apply.module.css';

export default function ApplyGuide({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  return (
    <>
      <button type="button" className={styles.preview} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 7.5 17 12l-7 4.5z" fill="currentColor" />
        </svg>
        소개 영상과 커리큘럼 보기
      </button>
      <dialog className={styles.dialog} ref={dialog} aria-labelledby="guide-title"
        onClose={() => video.current?.pause()}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className={styles.guide}>
          <div className={styles.guideHead}>
            <h2 id="guide-title">여울 수업 미리보기</h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="미리보기 닫기">×</button>
          </div>
          <video ref={video} src="/landing/foundation-intro.mp4" controls playsInline preload="none"
            poster="/landing/foundation-intro-poster.jpg" aria-label="여울 교육 소개 영상">
            <track kind="captions" src="/landing/foundation-intro.ko.vtt" srcLang="ko" label="한국어 자막" default />
          </video>
          {children}
        </div>
      </dialog>
    </>
  );
}
