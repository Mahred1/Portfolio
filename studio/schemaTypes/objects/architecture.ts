import { SplitHorizontalIcon } from '@sanity/icons/SplitHorizontal'
import { defineField, defineType } from 'sanity'

/**
 * Block 6 of the project detail page: one diagram of the parts and how data
 * moves, then a paragraph on why it is shaped that way.
 */
export const architecture = defineType({
  name: 'architecture',
  title: 'Architecture',
  type: 'object',
  icon: SplitHorizontalIcon,
  fields: [
    defineField({
      name: 'diagram',
      title: 'Diagram',
      type: 'image',
      description: 'One diagram of the parts and how data moves.',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          description: 'Describe the diagram for screen readers.',
          validation: (rule) =>
            rule.required().warning('Alt text helps screen readers.'),
        }),
      ],
    }),
    defineField({
      name: 'explanation',
      title: 'Why it is shaped this way',
      type: 'text',
      rows: 4,
      description:
        'One paragraph: why the parts are arranged this way. Leave empty to hide this section.',
    }),
  ],
  validation: (rule) =>
    rule.custom((value) => {
      if (!value) return true
      if (!value.diagram && !value.explanation) {
        return 'Add a diagram, an explanation, or remove this section.'
      }
      return true
    }),
  preview: {
    select: { media: 'diagram' },
    prepare: ({ media }) => ({ title: 'Architecture', media }),
  },
})
