import { WrenchIcon } from '@sanity/icons/Wrench'
import { defineField, defineType } from 'sanity'

/**
 * Block 9 of the project detail page: tests, error handling, security,
 * performance, a short folder tour, and files worth reading.
 */
export const qualityAndCode = defineType({
  name: 'qualityAndCode',
  title: 'Quality and code',
  type: 'object',
  icon: WrenchIcon,
  fields: [
    defineField({
      name: 'tests',
      title: 'Tests',
      type: 'string',
      description: 'What you tested and how.',
    }),
    defineField({
      name: 'errorHandling',
      title: 'Error handling',
      type: 'string',
      description: 'How errors and empty states are handled.',
    }),
    defineField({
      name: 'security',
      title: 'Security',
      type: 'string',
      description: 'Auth, input validation, secrets, etc.',
    }),
    defineField({
      name: 'performance',
      title: 'Performance',
      type: 'string',
      description: 'Any measured performance work.',
    }),
    defineField({
      name: 'folderTour',
      title: 'Folder tour',
      type: 'text',
      rows: 3,
      description: 'A short walk through the folder layout.',
    }),
    defineField({
      name: 'filesWorthReading',
      title: 'Files worth reading',
      type: 'array',
      of: [{ type: 'string' }],
      description: '2-3 files a developer should read first.',
    }),
  ],
  preview: {
    select: { subtitle: 'tests' },
    prepare: ({ subtitle }) => ({
      title: 'Quality and code',
      subtitle: subtitle || '',
    }),
  },
})
