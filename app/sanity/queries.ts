export const PROJECTS_QUERY = `*[_type == "project" && defined(slug.current)]
  { _id, title, slug, image, description, stack, category, liveLink, repoLink }`;

export const PROJECT_QUERY = `*[_type == "project" && slug.current == $slug][0]`;
