'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Arrow, usePageMotion } from '@/components/landing/Study';
import { koreaToday, TIME_BLOCKS } from '@/lib/education-applications';
import styles from './apply.module.css';

const steps = ['기본 정보', '참여 일정', '확인 및 신청'];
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
  const [blocks, setBlocks] = useState<string[]>([]);
  const [start, setStart] = useState('');
  const [contact, setContact] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<{ field?: string; message: string } | null>(null);
  const sending = useRef(false);
  const requestId = useRef<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const selected = TIME_BLOCKS.filter(b => blocks.includes(b.value)).map(b => b.label).join(' / ');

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
    if (field === 'availableFrom' || field === 'timeBlocks') setStep(1);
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
    if (!blocks.length) return fail('참여 가능한 시간대를 하나 이상 선택해 주세요.', 'timeBlocks');
    if (step === 1) return move(2);
    if (!data.has('consent')) return fail('개인정보 수집·이용에 동의해 주세요.', 'consent');

    sending.current = true;
    setBusy(true);
    setError(null);
    requestId.current ??= crypto.randomUUID();
    try {
      const response = await fetch('/api/applications', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: requestId.current, name: data.get('name'), birthDate: data.get('birthDate'),
          phone: data.get('phone'), referral: data.get('referral'), availableFrom: start,
          timeBlocks: blocks, consent: data.get('consent') === 'on',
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
      <div><dt>시작 가능일</dt><dd>{start.replaceAll('-', '. ')}</dd></div>
      <div><dt>참여 시간대</dt><dd>{selected}</dd></div>
    </dl>
  );

  return (
    <div ref={panel} id="application" className={styles.panel} tabIndex={-1} role="region"
      aria-label={done ? '신청 접수 완료' : steps[step]}>
      {done ? (
        <div className={styles.success} role="status">
          <span aria-hidden="true">✓</span>
          <h2>신청이 접수되었습니다.</h2>
          <p>일정이 맞는 분들과 반을 편성한 뒤, 남겨 주신 번호로 장소와 결제 방법을 안내합니다.</p>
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
            <legend>참여 일정</legend>
            <p>4주간 가능한 시간을 모두 골라 주세요. 선택한 시간대 중 하나로 반을 편성합니다.</p>
            <label htmlFor="availableFrom">시작 가능일
              <input id="availableFrom" className={styles.input} name="availableFrom" type="date" min={today}
                value={start} onChange={e => setStart(e.target.value)} required aria-invalid={error?.field === 'availableFrom'}
                aria-describedby={error?.field === 'availableFrom' ? 'availableFrom-error' : undefined} />
              {message('availableFrom')}
            </label>
            {(['토요일', '일요일'] as const).map(day => (
              <fieldset className={styles.day} key={day}>
                <legend>{day}</legend>
                <div className={styles.slots}>
                  {TIME_BLOCKS.filter(block => block.day === day).map(block => (
                    <label key={block.value}>
                      <input type="checkbox" name="timeBlocks" value={block.value} aria-label={block.label}
                        aria-invalid={error?.field === 'timeBlocks'} aria-describedby={error?.field === 'timeBlocks' ? 'timeBlocks-error' : undefined}
                        checked={blocks.includes(block.value)}
                        onChange={e => setBlocks(prev => e.target.checked ? [...prev, block.value] : prev.filter(v => v !== block.value))} />
                      <span>{block.time}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            {message('timeBlocks')}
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
            <small id="consent-info">CREAI+IT는 이름, 생년월일, 전화번호, 유입 경로, 가능 일정을 반 편성과 참여 안내에 사용합니다. 동의를 거부할 수 있으나 신청 접수는 어렵습니다.</small>
            {message('consent')}
          </fieldset>
          {error && (!error.field || ['form', 'id'].includes(error.field)) && <p role="alert" className={styles.error}>{error.message}</p>}
          <div className={styles.actions}>
            {step > 0 && <button className={styles.previous} type="button" disabled={busy} onClick={() => move(step - 1)}>이전</button>}
            <button className={styles.next} disabled={busy} type="submit">
              {busy ? '접수 중…' : ['참여 일정 선택하기', '신청 내용 확인하기', '참가 신청하기'][step]}
              <Arrow />
            </button>
          </div>
          <p role="status" className={styles.note}>{busy ? '신청서를 보내고 있습니다.' : '일정과 장소를 확인한 뒤 참여를 확정합니다.'}</p>
        </form>
      )}
    </div>
  );
}
