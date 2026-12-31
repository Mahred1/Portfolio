import { ProjectsIcon } from '@sanity/icons/Projects'
import { StructureResolver } from 'sanity/structure'

/**
 * Studio desk structure. Projects come first, then reviews.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Projects')
        .icon(ProjectsIcon)
        .child(S.documentTypeList('project').title('Projects')),
      S.divider(),
      S.documentTypeListItem('review').title('Reviews'),
    ])
