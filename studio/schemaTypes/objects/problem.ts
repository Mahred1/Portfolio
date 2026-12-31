import { HelpCircleIcon } from '@sanity/icons/HelpCircle'
import { defineField, defineType } from 'sanity'

/**
 * Block 3 of the project detail page: who had the problem, what they did
 * before, why it hurt, and the constraints you worked under.
 */
export const problem = defineType({
  name: 'problem',
  title: 'The problem',
  type: 'object',
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: 'who',
      title: 'Who had it',
      type: 'string',
      description: 'The people who felt this problem.',
    }),
    defineField({
      name: 'before',
      title: 'What they did before',
      type: 'text',
      rows: 2,
      description: 'The old way of working, in a sentence or two.',
    }),
    defineField({
      name: 'whyItHurt',
      title: 'Why it hurt',
      type: 'text',
      rows: 2,
      description: 'The cost of the old way: time, money, errors, frustration.',
    }),
    defineField({
      name: 'constraints',
      title: 'My constraints',
      type: 'text',
      rows: 2,
      description: 'Time, budget, devices, team size, anything that shaped the build.',
    }),
  ],
  preview: {
    select: { subtitle: 'who' },
    prepare: ({ subtitle }) => ({
      title: 'The problem',
      subtitle: subtitle || '',
    }),
  },
})
