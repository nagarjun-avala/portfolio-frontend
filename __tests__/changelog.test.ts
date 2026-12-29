import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

test('the changelog has an entry for the current version', () => {
  const { version } = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string }
  const newest = /^## (\d+\.\d+\.\d+) /m.exec(readFileSync('CHANGELOG.md', 'utf8'))?.[1]
  expect(newest).toBe(version)
})
