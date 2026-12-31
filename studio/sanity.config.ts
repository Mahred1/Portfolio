import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemaTypes'
import { structure } from './structure'
import { projectDetailTemplates } from './templates'

export default defineConfig({
  name: 'default',
  title: 'Mahfuz Redwan — Portfolio',

  projectId: 'es7u7gis',
  dataset: 'production',

  plugins: [structureTool({ structure })],

  schema: {
    types: schemaTypes,
    templates: (prev) => [...prev, ...projectDetailTemplates],
  },

  document: {
    // The default "Project" template is replaced by "Project detail page",
    // which opens with the full skill structure ready to fill.
    newDocumentOptions: (prev) =>
      prev.filter((item) => item.templateId !== 'project'),
  },
})
