import { describe, expect, it } from 'vitest'
import { experience } from './experience'

const roles = experience.flatMap(({ company, roles }) =>
  roles.map((role) => [`${company}, ${role.role}`, role] as const),
)

describe('experience', () => {
  // A typo here would silently stop the Technologies filter from marking the line
  it.each(roles)('%s tags bullets only with tech from its own list', (_, role) => {
    const tagged = (role.bullets ?? []).flatMap((bullet) => bullet.tech ?? [])
    expect(role.tech ?? []).toEqual(expect.arrayContaining(tagged))
  })
})
