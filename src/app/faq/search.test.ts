import { test } from 'node:test'
import assert from 'node:assert/strict'

import { faqCategories } from './content'
import { filterFaqCategories } from './search'

test('FAQ content has five categories with clearly marked placeholder answers', () => {
  assert.deepEqual(faqCategories.map(({ title }) => title), [
    'General Information',
    'Eligibility',
    'Submissions and Nominations',
    'Judging and Selection',
    'Winners and Recognition',
  ])
  for (const category of faqCategories) {
    assert.ok(category.title)
    assert.ok(category.entries.length > 0)
    for (const entry of category.entries) {
      assert.ok(entry.question)
      assert.match(entry.answer, /placeholder/i)
    }
  }
})

test('search matches questions and answers case-insensitively without mutating content', () => {
  const categories = [{ title: 'Test', entries: [
    { question: 'How do I JOIN?', answer: 'An answer' },
    { question: 'Another question?', answer: 'Find the Secret' },
  ] }]
  assert.deepEqual(filterFaqCategories(categories, ' join ')[0].entries, [categories[0].entries[0]])
  assert.deepEqual(filterFaqCategories(categories, 'SECRET')[0].entries, [categories[0].entries[1]])
  assert.deepEqual(filterFaqCategories(categories, 'not present'), [])
  assert.deepEqual(filterFaqCategories(categories, ''), categories)
  assert.deepEqual(filterFaqCategories(categories, '   '), categories)
  assert.equal(categories[0].entries.length, 2)
})