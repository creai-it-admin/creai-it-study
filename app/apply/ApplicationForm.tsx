'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Arrow, usePageMotion } from '@/components/landing/Study';
import { koreaToday } from '@/lib/education-applications';
import styles from './apply.module.css';

const steps = ['기본 정보', '일정 확인', '확인 및 신청'];
// 3기 meets on fixed dates, so the form confirms them instead of asking for availability.
const COHORT_START = '2027-01-09';
const COHORT_BLOCK = 'sat-15-18';
const sessions = [['1/9', '마인드셋'], ['1/16', '루프 엔지니어링'], ['1/23', '자동화 허브'], ['1/30', '본질을 보는 시각']];
const fields = [
  { name: 'name', label: '이름', type: 'text', autoComplete: 'name', maxLength: 50, placeholder: '이름을 입력해 주세요' },
  { name: 'birthDate', label: '생년월일', type: 'date', autoComplete: 'bday' },
  { name: 'phone', label: '휴대전화 번호', type: 'tel', autoComplete: 'tel', maxLength: 20, placeholder: '숫자만 입력해도 됩니다' },
  { name: 'referral', label: '여울을 알게 된 경로', type: 'text', maxLength: 100, placeholder: '지인 추천, 인스타그램, 링크드인 등' },
];

export default function ApplicationForm() {
  usePageMotion();
  const [step, setStep] = useState(0);
  const [today, setToday] = useState<string>();
  const [contact, setContact] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<{ field?: string; message: string } | null>(null);
  const sending = useRef(false);
  const requestId = useRef<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => { setToday(koreaToday()); }, []);
  function move(next: number) {
    setError(null);
    setStep(next);
    requestAnimationFrame(() => {
      panel.current?.focus({ preventScroll: true });
      if (window.matchMedia('(max-width: 820px)').matches) panel.current?.scrollIntoView({ block: 'start' });
      else window.scrollTo(0, 0);
    });
  }

  function fail(message: string, field?: string) {
    if (fields.some(f => f.name === field)) setStep(0);
    if (field === 'schedule') setStep(1);
    setError({ field, message });
    requestAnimationFrame(() => panel.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus());
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    for (const input of form.querySelectorAll<HTMLInputElement>('fieldset:not([hidden]) > label > input[required]:not([type=checkbox])')) {
      if (!input.validity.valid || !input.value.trim()) {
        fail(input.validity.rangeUnderflow || input.validity.rangeOverflow
          ? '선택 가능한 날짜를 확인해 주세요.' : '필수 항목을 입력해 주세요.', input.name);
        return;
      }
    }
    if (step === 0) {
      if (data.get('birthDate') === today) return fail('생년월일을 다시 확인해 주세요.', 'birthDate');
      setContact(`${data.get('name')} · ${data.get('phone')}`);
      move(1);
      return;
    }
    if (!data.has('schedule')) return fail('일정을 확인하고 체크해 주세요.', 'schedule');
    if (step === 1) return move(2);
    if (!data.has('consent')) return fail('개인정보 수집·이용에 동의해 주세요.', 'consent');

    sending.current = true;
    setBusy(true);
    setError(null);
    requestId.current ??= crypto.randomUUID();
    const now = koreaToday();
    try {
      const response = await fetch('/api/applications', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: requestId.current, name: data.get('name'), birthDate: data.get('birthDate'),
          phone: data.get('phone'), referral: data.get('referral'), availableFrom: now > COHORT_START ? now : COHORT_START,
          timeBlocks: [COHORT_BLOCK], consent: data.get('consent') === 'on',
        }),
      });
      const result = await response.json();
      if (!response.ok) return fail(result.error || '신청을 저장하지 못했습니다. 다시 시도해 주세요.', result.field);
      setDone(true);
      requestAnimationFrame(() => panel.current?.focus());
    } catch {
      fail('연결을 확인한 뒤 다시 시도해 주세요. 입력 내용은 그대로 유지됩니다.');
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }

  function message(field: string) {
    return error?.field === field && <small id={field + '-error'} role="alert" className={styles.error}>{error.message}</small>;
  }

  const summary = (
    <dl className={styles.summary}>
      <div><dt>연락처</dt><dd>{contact}</dd></div>
      <div><dt>일정</dt><dd>1월 9일부터 4주 · 매주 토요일 오후 3시–6시</dd></div>
      <div><dt>장소</dt><dd>연세대학교 도서관</dd></div>
    </dl>
  );

  return (
    <div ref={panel} id="application" className={styles.panel} tabIndex={-1} role="region"
      aria-label={done ? '신청 접수 완료' : steps[step]}>
      {done ? (
        <div className={styles.success} role="status">
          <span aria-hidden="true">✓</span>
          <h2>신청이 접수되었습니다.</h2>
          <p>운영진이 남겨 주신 번호로 연락드려 세부 공간과 결제 방법을 안내합니다.</p>
          {summary}
          <Link href="/" className={styles.next}>교육 소개로 돌아가기 <Arrow /></Link>
        </div>
      ) : (
        <form method="post" onSubmit={submit} noValidate aria-busy={busy} onChange={() => setError(null)}>
          <ol className={styles.progress} aria-label="신청 순서">
            {steps.map((label, i) => <li key={label} aria-current={step === i ? 'step' : undefined} data-active={i <= step}>
              <span>0{i + 1}</span> {label}
            </li>)}
          </ol>
          <fieldset hidden={step !== 0}>
            <legend>기본 정보</legend>
            <p>모든 항목을 입력해 주세요.</p>
            {fields.map(f => <label key={f.name} htmlFor={f.name}>
              {f.label}
              <input {...f} id={f.name} className={styles.input} required
                min={f.name === 'birthDate' ? '1900-01-01' : undefined} max={f.name === 'birthDate' ? today : undefined}
                aria-invalid={error?.field === f.name} aria-describedby={error?.field === f.name ? f.name + '-error' : undefined} />
              {message(f.name)}
            </label>)}
          </fieldset>
          <fieldset hidden={step !== 1}>
            <legend>3기 일정</legend>
            <p>매주 토요일 오후 3시–6시, 연세대학교 도서관에서 만납니다. 세부 공간은 확정되면 안내합니다.</p>
            <dl className={styles.summary}>
              {sessions.map(([date, topic], i) => <div key={date}><dt>{date} 토</dt><dd>Week {i + 1} · {topic}</dd></div>)}
            </dl>
            <label className={styles.consent}>
              <input type="checkbox" name="schedule" disabled={busy} aria-invalid={error?.field === 'schedule'}
                aria-describedby={error?.field === 'schedule' ? 'schedule-error' : undefined} />
              위 일정으로 참여할 수 있습니다
            </label>
            {message('schedule')}
          </fieldset>
          <fieldset hidden={step !== 2}>
            <legend>확인 및 신청</legend>
            {summary}
            <h2>참여 전에 알아 두세요</h2>
            <ul className={styles.rules}>
              <li>첫 수업 전까지 월 20달러 수준의 AI 유료 플랜을 하나 이상 구독하고 Codex 또는 Claude 앱을 설치해 주세요.</li>
              <li>매주 과제가 있습니다. 과제를 2회 이상 내지 않으면 참가비를 환불받을 수 없습니다.</li>
              <li>2회 이상 결석하면 다음 기수에서 이어서 참여합니다.</li>
              <li>지각하면 1분에 500원, 최대 1만 원을 냅니다.</li>
              <li>수업은 복습을 위해 녹화합니다.</li>
            </ul>
            <label className={styles.consent}>
              <input type="checkbox" name="consent" required disabled={busy} aria-invalid={error?.field === 'consent'}
                aria-describedby={error?.field === 'consent' ? 'consent-error' : 'consent-info'} />
              개인정보 수집·이용에 동의합니다 (필수)
            </label>
            <small id="consent-info">CREAI+IT는 이름, 생년월일, 전화번호, 유입 경로, 일정 확인 내용을 참여 확정과 안내에 사용합니다. 동의를 거부할 수 있으나 신청 접수는 어렵습니다.</small>
            {message('consent')}
          </fieldset>
          {error && (!error.field || ['form', 'id', 'availableFrom', 'timeBlocks'].includes(error.field)) && <p role="alert" className={styles.error}>{error.message}</p>}
          <div className={styles.actions}>
            {step > 0 && <button className={styles.previous} type="button" disabled={busy} onClick={() => move(step - 1)}>이전</button>}
            <button className={styles.next} disabled={busy} type="submit">
              {busy ? '접수 중…' : ['일정 확인하기', '신청 내용 확인하기', '참가 신청하기'][step]}
              <Arrow />
            </button>
          </div>
          <p role="status" className={styles.note}>{busy ? '신청서를 보내고 있습니다.' : '신청만으로 결제나 참여가 확정되지 않습니다.'}</p>
        </form>
      )}
    </div>
  );
}
