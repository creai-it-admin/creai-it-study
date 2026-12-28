'use client';
import { type ReactNode, useState } from 'react';

const weeks = [
  {
    prompt: (
      <span>
        AI 시대, <strong>내가 뭘 하면서 나아가야 할지</strong>가 막연하고 걱정된다.
      </span>
    ),
    question: '누구나 전문가의 지식을 빌려 쓸 수 있다면, 내 분야에서 어떤 전제가 변할까?',
    title: '압도적인 AI 인재가 되기 위한 필수 마인드셋',
    practice: '‘AI와 함께라면 어디까지 할 수 있을까?’ 어떤 일이든 이 질문으로 시작하는 습관을 기릅니다.',
  },
  {
    prompt: (
      <span>
        AI를 매일 쓰기는 하는데, <strong>‘잘 쓴다’는 게 뭘지</strong> 공허하다.
      </span>
    ),
    question: '내 AI가 다른 사람의 AI와 직접 일을 주고받기 시작하면, 세상은 어떻게 달라질까?',
    title: 'AI가 AI를 쓰게 만드는 법',
    practice:
      '하나의 AI가 여러 AI에 조사와 반론을 나눠 맡깁니다. 원문에 비춰 결과를 검증하고, 잘된 방식은 스킬로 남깁니다.',
  },
  {
    prompt: (
      <span>
        대부분의 일을 AI로 하기는 하는데, <strong>뭔가 쌓이는 느낌이 없다.</strong>
      </span>
    ),
    question: '앞으로 AI 시대를 선도할 우리는 매일을 어떻게 살아가야 할까?',
    title: '나만의 AI 조직 만들기',
    practice:
      '운영진의 T3 Code 시연을 따라 여러 프로젝트를 한 보드에서 지휘하고, 내 결정이 필요한 일만 따로 모아봅니다.',
  },
  {
    prompt: (
      <span>
        AI 시대에 <strong>나만의 강점이 무엇일지</strong>에 대해 막연하다.
      </span>
    ),
    question: '모두가 강력한 AI를 쓸 때, 어떤 문제가 생기면 사람들이 나를 찾을까?',
    title: '자동화 루프로 나만의 레버리지 만들기',
    practice:
      'AI가 매주 내 프로젝트의 성과와 피드백을 모아 다음 시도를 제안하도록 설정합니다. 내가 실행한 결과를 다음 주 분석에 반영해, 새로운 기회를 열어 줄 실력의 증거를 쌓습니다.',
  },
];

export function Course({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<number[]>([]);
  function toggle(week: number) {
    setSelected((current) =>
      current.includes(week) ? current.filter((n) => n !== week) : [...current, week].sort((a, b) => a - b),
    );
  }
  return (
    <>
      <section className="voices inside" aria-labelledby="who">
        <div className="rowhead">
          <h2 id="who">이 중에 내 얘기가 있나요?</h2>
          <span role="status" id="selection">
            {selected.length === weeks.length
              ? '4주 모두 해당돼요'
              : selected.length
                ? selected.join('·') + '주차에서 다뤄요'
                : '여러 개 골라도 돼요'}
          </span>
        </div>
        <div className="choices">
          {weeks.map(({ prompt, title }, i) => (
            <label key={title}>
              <input type="checkbox" checked={selected.includes(i + 1)} onChange={() => toggle(i + 1)} />
              {prompt}
            </label>
          ))}
        </div>
      </section>
      <section className="pillars" aria-labelledby="why">
        <p className="bridge">하나라도 내 얘기라면,</p>
        <h2 id="why">
          여울이 여러분을 <br className="small-only" />
          <em>압도적인 AI 인재</em>로 이끕니다.
        </h2>
        <ol>
          <li>
            <h3>
              <svg aria-hidden="true" className="axisIcon">
                <use href="#eye" />
              </svg>{' '}
              AI 시대를 앞서 보는 안목
            </h3>
            <p>AI가 사람들의 행동과 산업을 어떻게 바꾸는지 읽고, 내 분야에서 남보다 먼저 기회를 발견합니다.</p>
          </li>
          <li>
            <h3>
              <svg aria-hidden="true" className="axisIcon">
                <use href="#act" />
              </svg>{' '}
              AI를 극한까지 활용하는 실행력
            </h3>
            <p>여러 AI를 내 기준대로 움직이는 팀으로 꾸려, 발견한 기회를 내 힘으로 실현합니다.</p>
          </li>
        </ol>
      </section>
      <section id="curriculum" className="course inside" aria-labelledby="how">
        <h2 id="how">
          그래서 여울에선
          <br />
          구체적으로 뭘 가르쳐 주나요?
        </h2>
        <p className="guide">
          매주 한 가지 질문으로 시작해요. AI로 직접 실험한 뒤, 각자의 생각이 어떻게 달라졌는지 토론합니다.
        </p>
        <div className="syllabus">
          <div className="axis-row axis-head">
            <span>4주 과정</span>
            <span>
              <svg aria-hidden="true" className="axisIcon">
                <use href="#eye" />
              </svg>{' '}
              AI 시대를 읽는 질문
            </span>
            <span>
              <svg aria-hidden="true" className="axisIcon">
                <use href="#act" />
              </svg>{' '}
              AI로 실행하는 법
            </span>
          </div>
          {weeks.map(({ question, title, practice }, i) => (
            <section
              className={selected.includes(i + 1) ? 'axis-row week match' : 'axis-row week'}
              id={'w' + (i + 1)}
              key={title}
            >
              <h3>
                <span>{i + 1}주차</span>
              </h3>
              <div className="seeing">
                <span className="mobile-axis">
                  <svg aria-hidden="true" className="axisIcon">
                    <use href="#eye" />
                  </svg>{' '}
                  안목
                </span>
                <p>{question}</p>
              </div>
              <div className="doing">
                <span className="mobile-axis">
                  <svg aria-hidden="true" className="axisIcon">
                    <use href="#act" />
                  </svg>{' '}
                  실행
                </span>
                <div>
                  <strong>{title}</strong>
                  <p>{practice}</p>
                </div>
              </div>
            </section>
          ))}
        </div>
        {children}
      </section>
    </>
  );
}
