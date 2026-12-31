import { CheckmarkCircleIcon } from '@sanity/icons/CheckmarkCircle'
import { defineField, defineType } from 'sanity'

/**
 * One feature of the project, written as what the user can now do:
 * "[User] can [action], so [benefit]."
 */
export const feature = defineType({
  name: 'feature',
  title: 'Feature',
  type: 'object',
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({
      name: 'action',
      title: 'What the user can now do',
      type: 'string',
      description: 'e.g. "reserve a slot without phoning".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'benefit',
      title: 'Benefit',
      type: 'string',
      description: 'The "so [benefit]" part. e.g. "no one has to wait for a callback".',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: 'action', subtitle: 'benefit' },
    prepare: ({ title, subtitle }) => ({
      title: title || 'Feature',
      subtitle: subtitle ? `so ${subtitle}` : '',
    }),
  },
})
