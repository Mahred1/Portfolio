import { RobotIcon } from '@sanity/icons/Robot'
import { defineField, defineType } from 'sanity'

/**
 * One entry in the "How I used AI" block: a time the AI got something wrong,
 * answered with the four questions:
 * 1. What the AI said it did
 * 2. What the code really did
 * 3. What would have happened if it had shipped
 * 4. What I changed, and the test that proves it's fixed
 *
 * Honesty rules: only real incidents. Never invent a bug or a test.
 */
export const aiEntry = defineType({
  name: 'aiEntry',
  title: 'AI entry',
  type: 'object',
  icon: RobotIcon,
  fields: [
    defineField({
      name: 'aiSaid',
      title: 'What the AI said it did',
      type: 'text',
      rows: 2,
      description: 'The claim the AI made, in its own words where possible.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'codeDid',
      title: 'What the code really did',
      type: 'text',
      rows: 2,
      description: 'What the code actually did when you checked it.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'ifShipped',
      title: 'What would have happened if it had shipped',
      type: 'text',
      rows: 2,
      description: 'The concrete consequence in production or for users.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'fixed',
      title: 'What I changed, and the test that proves it\u2019s fixed',
      type: 'text',
      rows: 3,
      description:
        'The fix, the test you added, and how you confirmed it now passes.',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: 'aiSaid', subtitle: 'fixed' },
    prepare: ({ title, subtitle }) => ({
      title: title || 'AI entry',
      subtitle: subtitle || '',
    }),
  },
})
