import { TagIcon } from '@sanity/icons/Tag'
import { defineField, defineType } from 'sanity'

/**
 * A review shown on the /reviews page. Matches the fields the frontend reads.
 */
export const review = defineType({
  name: 'review',
  title: 'Review',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'position',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'company',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'source',
      title: 'Source',
      type: 'string',
      description: 'Where the review was posted, e.g. LinkedIn.',
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'company' },
  },
})
