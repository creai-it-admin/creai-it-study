'use client';
import { type ReactNode, useState } from 'react';

type Props = {
  icon: 'pen' | 'change';
  nextLabel: string;
  backLabel: string;
  children: [ReactNode, ReactNode];
};
export function Practice({ icon, nextLabel, backLabel, children }: Props) {
  const [changed, setChanged] = useState(false);
  return (
    <>
      <div aria-live="polite">{children[changed ? 1 : 0]}</div>
      <button className="try" type="button" aria-pressed={changed} onClick={() => setChanged(!changed)}>
        <svg aria-hidden="true">
          <use href={'#' + icon} />
        </svg>
        <span>{changed ? backLabel : nextLabel}</span>
      </button>
    </>
  );
}
