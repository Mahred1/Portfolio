import { BugIcon } from '@sanity/icons/Bug'
import { defineField, defineType } from 'sanity'

/**
 * Block 8 of the project detail page: the hardest problem, told as
 * symptom -> what I tried -> cause -> fix and how it was confirmed.
 */
export const hardestProblem = defineType({
  name: 'hardestProblem',
  title: 'Hardest problem',
  type: 'object',
  icon: BugIcon,
  fields: [
    defineField({
      name: 'symptom',
      title: 'Symptom',
      type: 'text',
      rows: 3,
      description: 'What you saw go wrong.',
    }),
    defineField({
      name: 'whatITried',
      title: 'What I tried',
      type: 'text',
      rows: 3,
      description: 'Wrong guesses and failed attempts.',
    }),
    defineField({
      name: 'cause',
      title: 'Cause',
      type: 'text',
      rows: 3,
      description: 'The real root cause.',
    }),
    defineField({
      name: 'fix',
      title: 'Fix and how I checked it',
      type: 'text',
      rows: 3,
      description: 'The fix, how you confirmed it worked, and the commit if you have one.',
    }),
  ],
  preview: {
    select: { subtitle: 'symptom' },
    prepare: ({ subtitle }) => ({
      title: 'Hardest problem',
      subtitle: subtitle || '',
    }),
  },
})
