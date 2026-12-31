import { BulbOutlineIcon } from '@sanity/icons/BulbOutline'
import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * One key decision, written as:
 * "I needed [goal]. I considered [A] and [B]. I chose [A] because [reason].
 * The cost is [trade-off]."
 */
export const keyDecision = defineType({
  name: 'keyDecision',
  title: 'Key decision',
  type: 'object',
  icon: BulbOutlineIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Decision',
      type: 'string',
      description: 'Short name for the decision, e.g. "PostgreSQL over SQLite".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'goal',
      title: 'Goal',
      type: 'string',
      description: 'What you needed to achieve.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'optionsConsidered',
      title: 'Options considered',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      description: 'The alternatives you weighed up.',
      validation: (rule) =>
        rule.min(2).warning('List at least two options you considered.'),
    }),
    defineField({
      name: 'choice',
      title: 'Choice',
      type: 'string',
      description: 'What you chose.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'reason',
      title: 'Reason',
      type: 'text',
      rows: 3,
      description: 'Why you chose it.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cost',
      title: 'Cost / trade-off',
      type: 'text',
      rows: 2,
      description: 'What the choice cost you or what you gave up.',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'choice' },
    prepare: ({ title, subtitle }) => ({
      title: title || 'Key decision',
      subtitle: subtitle || '',
    }),
  },
})
