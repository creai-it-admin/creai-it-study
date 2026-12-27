import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseApplication, koreaToday, ApplicationInputError, TIME_BLOCKS } from '../lib/education-applications';
const now = new Date('2026-12-27T06:00:00Z');
const input = { id: '80421bb7-3e9e-4d21-b3ab-15a529e78ec2', name: ' 신청 테스트 ', birthDate: '1995-02-28', phone: '010-0000-0000', referral: '지인 추천', consent: true };
test('normalizes contact details and assigns the fixed cohort schedule without asking for availability', () => {
 const row = parseApplication(input, now);
 assert.equal(row.name, '신청 테스트'); assert.equal(row.phone, '01000000000');
 assert.deepEqual(row.timeBlocks, ['sat-14-17']);
 assert.equal(row.availableFrom.toISOString(), '2027-01-09T00:00:00.000Z');
});
test('a stale form cannot change the cohort schedule, even after the start date', () => {
 const row = parseApplication({ ...input, availableFrom: '2027-01-12', timeBlocks: ['sat-15-18'] }, new Date('2027-01-12T03:00:00Z'));
 assert.deepEqual(row.timeBlocks, ['sat-14-17']);
 assert.equal(row.availableFrom.toISOString(), '2027-01-09T00:00:00.000Z');
});
test('admin filters distinguish current and previous Saturday hours', () => {
 assert.equal(TIME_BLOCKS.find(b => b.value === 'sat-14-17')?.label, '토요일 14:00–17:00');
 assert.equal(TIME_BLOCKS.find(b => b.value === 'sat-15-18')?.label, '토요일 15:00–18:00');
});
test('rejects missing consent, invalid birth dates and incomplete contact details', () => {
 for (const [field, value] of [['consent', false], ['birthDate', '1995-02-30'], ['birthDate', '2030-01-01'], ['birthDate', koreaToday(now)], ['phone', 'not-a-phone'], ['referral', ''], ['name', ''], ['id', 'not-a-uuid']] as const) {
  assert.throws(() => parseApplication({ ...input, [field]: value }, now), ApplicationInputError);
 }
 assert.throws(() => parseApplication(null, now), ApplicationInputError);
});
test('calculates today in Korea for birth date validation', () => {
 assert.equal(koreaToday(new Date('2026-09-26T15:00:00Z')), '2026-09-27');
});
