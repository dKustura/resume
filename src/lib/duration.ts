const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "Sep 2022" → months since year 0; "Present" is the current month */
const toMonthIndex = (text: string) => {
  if (text === 'Present') {
    const now = new Date()
    return now.getFullYear() * 12 + now.getMonth()
  }
  const [month, year] = text.split(' ')
  return Number(year) * 12 + MONTHS.indexOf(month)
}

const plural = (count: number, unit: string) => `${count} ${unit}${count === 1 ? '' : 's'}`

/** LinkedIn-style duration ("Sep 2022", "Present" → "4 yrs 4 mos"), counting both end months */
export const formatDuration = (from: string, to: string) => {
  const total = toMonthIndex(to) - toMonthIndex(from) + 1
  const years = Math.floor(total / 12)
  const months = total % 12
  return [years && plural(years, 'yr'), months && plural(months, 'mo')].filter(Boolean).join(' ')
}
