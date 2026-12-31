import { PlayIcon } from '@sanity/icons/Play'
import { defineField, defineType } from 'sanity'

/**
 * Block 2 of the project detail page: a 30-90 second screen recording, or a
 * "Try it" link with demo credentials. The strong screenshot lives on the
 * project's `image` field.
 */
export const heroDemo = defineType({
  name: 'heroDemo',
  title: 'Hero demo',
  type: 'object',
  icon: PlayIcon,
  fields: [
    defineField({
      name: 'video',
      title: 'Screen recording',
      type: 'file',
      options: { accept: 'video/*' },
      description:
        'Upload a 30-90 second screen recording. If you only have one strong screenshot, use the project image instead.',
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL',
      type: 'url',
      description:
        'Alternative to uploading: link to a hosted recording (YouTube, Loom, etc.).',
    }),
    defineField({
      name: 'tryItUrl',
      title: 'Try it URL',
      type: 'url',
      description: 'Link to a live demo or sandbox the visitor can use.',
    }),
    defineField({
      name: 'demoLogin',
      title: 'Demo login',
      type: 'string',
      description:
        'Demo credentials for the try-it link, e.g. demo@example.com / demo123.',
    }),
  ],
  preview: {
    select: { subtitle: 'tryItUrl' },
    prepare: ({ subtitle }) => ({
      title: 'Hero demo',
      subtitle: subtitle || 'Video / try-it details',
    }),
  },
})
