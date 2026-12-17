import { afterEach, describe, expect, it, vi } from 'vitest'
import { formatDuration } from './duration'

describe('formatDuration', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it.each([
    ['Jan 2020', 'Jan 2020', '1 mo'],
    ['Jul 2017', 'Dec 2017', '6 mos'],
    ['Sep 2022', 'Aug 2026', '4 yrs'],
    ['Feb 2021', 'Feb 2022', '1 yr 1 mo'],
    ['Mar 2019', 'Jan 2021', '1 yr 11 mos'],
  ])('counts %s – %s as %s', (from, to, expected) => {
    expect(formatDuration(from, to)).toBe(expected)
  })

  it('counts up to the current month for "Present"', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 17))
    expect(formatDuration('Sep 2022', 'Present')).toBe('4 yrs 4 mos')
  })
})
