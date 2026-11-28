import { mailJobId } from './jobs';

/** BullMQ's own rule (bullmq classes/job.js): a custom id with ":" must split into exactly 3 parts. */
const bullAccepts = (id: string) => !id.includes(':') || id.split(':').length === 3;

describe('email job ids', () => {
  it.each([
    'receipt:abc', 'completed:abc', 'completed:abc:resend:2', 'nudge:welcome:u1:c1', 'receipt-resend:o1:1795830000000',
    'waitlist-joined:w1:1795830000000', 'waitlist-confirm:w1:deadbeef', 'launch:w1', 'no-colon',
  ])('%s queues (BullMQ accepts its id)', (key) => expect(bullAccepts(mailJobId(key))).toBe(true));

  it('keeps the ids that already worked, and different keys stay different', () => {
    expect(mailJobId('receipt:abc')).toBe('mail:receipt:abc');
    expect(mailJobId('completed:abc')).toBe('mail:completed:abc');
    expect(mailJobId('completed:abc:resend:1')).not.toBe(mailJobId('completed:abc:resend:2'));
    expect(mailJobId('nudge:welcome:u1:c1')).not.toBe(mailJobId('nudge:tips:u1:c1'));
  });
});
