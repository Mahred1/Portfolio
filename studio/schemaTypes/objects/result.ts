import { StarIcon } from '@sanity/icons/Star'
import { defineField, defineType } from 'sanity'

/**
 * Block 5 of the project detail page: one result, as a measured number,
 * real user feedback, or an honest learning.
 */
export const result = defineType({
  name: 'result',
  title: 'Result',
  type: 'object',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'kind',
      title: 'Kind',
      type: 'string',
      options: {
        list: [
          { title: 'Measured number', value: 'measured' },
          { title: 'User feedback', value: 'feedback' },
          { title: 'What I learned', value: 'learning' },
        ],
        layout: 'radio',
      },
      description:
        'Only real numbers and real feedback. If there are no real users yet, pick "What I learned".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'statement',
      title: 'Statement',
      type: 'text',
      rows: 2,
      description:
        'The result in one line. Never invent metrics, users, or testimonials.',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: 'statement', subtitle: 'kind' },
    prepare: ({ title, subtitle }) => ({
      title: title || 'Result',
      subtitle: subtitle || '',
    }),
  },
})
