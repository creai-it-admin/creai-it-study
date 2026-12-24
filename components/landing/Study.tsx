'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { weeks } from './curriculum';
import { examples } from './examples';

export function Arrow() {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 19 19 5M5 5h14v14" /></svg>;
}

const links = [
  ['#curriculum', '커리큘럼'], ['#projects', '프로젝트'], ['#community', '커뮤니티'], ['/blog', '저널'], ['#join', '참가 안내'],
];

export function usePageMotion() {
  useEffect(() => {
    const html = document.documentElement;
    const root = document.querySelector('main');
    if (!root) return;
    html.dataset.type = 'software';
    html.dataset.buttons = 'tonal';
    html.dataset.radius = 'soft';
    html.classList.add('m-enter');
    const timer = setTimeout(() => html.classList.add('m-enter-done'), 700);
    // Load the original browser modules from the landing asset directory only.
    const kit = (name: string) => import(/* webpackIgnore: true */ /* turbopackIgnore: true */ `/landing/assets/${name}.js`);
    let cancelled = false;
    let dispose: (() => void) | undefined;
    void kit('motion/motion').then(m => {
      if (!cancelled) m.init();
    }).catch(() => html.classList.add('m-enter-done'));
    void kit('moments/moments').then(m => {
      if (cancelled) return;
      void m.mountAll(root);
      dispose = () => m.unmountAll(root);
    }).catch(() => { /* Both headings are readable without effects. */ });
    return () => {
      cancelled = true;
      clearTimeout(timer);
      dispose?.();
      html.classList.remove('m-enter', 'm-enter-done');
      delete html.dataset.type;
      delete html.dataset.buttons;
      delete html.dataset.radius;
      delete html.dataset.motion;
      delete html.dataset.momentsReady;
    };
  }, []);
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const active = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setCurrent('#' + entry.target.id);
      }
    }, { rootMargin: '-25% 0px -70%' });
    for (const el of document.querySelectorAll('main.yeoul > section, footer#join')) active.observe(el);
    return () => active.disconnect();
  }, []);

  usePageMotion();

  return (
    <header className="nav" onKeyDown={e => {
      if (open && e.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    }}>
      <div className="wrap">
        <a className="skip-link" href="#main">본문 바로가기</a>
        <a className="wordmark" href="#main" aria-label="CREAI+IT 여울 홈" onClick={() => setOpen(false)}>
          <span className="symbol"><img width="250" height="354" src="/landing/creaiit-symbol.png" alt="" /></span>
          CREAI<span>+</span>IT
        </a>
        <nav id="site-menu" className="nav__links" aria-label="주요 메뉴" data-open={open}>
          {links.map(([target, label]) => <a key={target} href={target} aria-current={current === target ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <Link className="member" href="/routes">멤버 로그인 <Arrow /></Link>
        <button ref={toggle} className="menu-toggle" aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}><span /><span /></button>
      </div>
    </header>
  );
}

export function Curriculum() {
  const [week, choose] = useState(0);
  const lesson = weeks[week];
  return (
    <section className="section course" id="curriculum" aria-labelledby="course-title">
      <div className="wrap">
        <h2 id="course-title">AI와 일하는 법을 바꾸는 4주</h2>
        <div className="course-body">
          <div className="week-list">
            <p className="week-intro">매 회차 3시간은 1부 개념·산업 지식, 2부 실제 작업 시연과 실습, 3부 참여자 교류와 멘토링으로 구성됩니다.</p>
            <div role="group" aria-label="주차별 수업 선택">
              {weeks.map(({ title }, i) => (
                <button key={title} className="week" type="button" aria-pressed={week === i}
                  aria-controls="lesson" onClick={() => choose(i)}>
                  <span>0{i + 1}주</span>{title}<Arrow />
                </button>
              ))}
            </div>
          </div>
          <article id="lesson" aria-labelledby="lesson-question" aria-live="polite" aria-atomic="true">
            <div className="lesson-head">
              <div>
                <span className="lesson-stage">Week 0{week + 1}　/　{lesson.stage}</span>
                <h3 id="lesson-question">{lesson.question}</h3>
              </div>
              <div className="week-art" aria-hidden="true">
                <img data-week={week} src="/landing/week-art.webp" alt="" loading="lazy" width="1254" height="1254" />
              </div>
            </div>
            <p>{lesson.principle}</p>
            <dl>
              {lesson.topics.map(([label, content]) => (
                <div key={label}><dt>{label}</dt><dd>{content}</dd></div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const [selected, choose] = useState(1);
  const project = examples[selected];
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="project-heading">
          <h2 id="projects-title">과제와 개인 프로젝트</h2>
          <p>여울은 세션만 듣고 끝나지 않습니다. 매주 그 주 세션 내용을 내 일에 적용하는 과제를 하고, 해 본 과정을 기록으로 남깁니다.<br />
            3~4주차에는 운영진과의 커피챗으로 내게 레버리지가 가장 크고 유의미한 주제를 정해 개인 프로젝트를 진행하고, 나만의 레퍼런스를 남깁니다.</p>
        </div>
        <div className="project-body">
          <div className="project-list" role="group" aria-label="프로젝트 예시 선택">
            <span className="examples-label">튜터와 함께 살펴볼 참고 프로젝트</span>
            {examples.map((item, i) => (
              <button key={item.image} type="button" aria-pressed={selected === i} onClick={() => choose(i)}>
                {item.title}<Arrow />
              </button>
            ))}
          </div>
          <div className="project-preview" aria-live="polite">
            <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={project.title + ' 새 탭에서 열기'}>
              <span>{project.access ?? '프로젝트 열기'} <Arrow /></span>
              <img loading="lazy" width="1280" height="720" alt={project.alt} src={'/landing/project-examples/' + project.image + '.jpg'} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
