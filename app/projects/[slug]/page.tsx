import StackTag from '@/app/_components/StackTag';
import { client } from '@/app/sanity/client';
import { PROJECT_QUERY } from '@/app/sanity/queries';
import { createImageUrlBuilder, SanityImageSource } from '@sanity/image-url';
import { SanityDocument } from 'next-sanity';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const { projectId, dataset } = client.config();
const urlFor = (source: SanityImageSource) =>
  projectId && dataset
    ? createImageUrlBuilder({ projectId, dataset }).image(source)
    : null;
const options = { next: { revalidate: 30 } };

const page = async({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {

  const project = await client.fetch<SanityDocument>(PROJECT_QUERY, await params, options);

  if (!project) {
    notFound();
  }

  const projectImageUrl = project.image
    ? urlFor(project.image)?.width(550).height(310).url()
    : null;

  return (
    <main className="w-full max-w-3xl px-5 py-6 flex flex-col gap-3">
      <Link href="/projects" className="text-muted-foreground hover:text-foreground font-medium transition-colors">
        ← Back to projects
      </Link>
      {projectImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={projectImageUrl}
          alt={project.title}
          className="aspect-video border-2 border-border"
          width="550"
          height="310"
        />
      )}
      <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
      <div>
        <div className='flex items-center gap-2 flex-wrap'>
          {project.stack && project.stack.map((tag: string) => (
            <StackTag key={tag}>{tag}</StackTag>
          ))}
        </div>
        <p className='mt-4 text-muted-foreground leading-relaxed'>{project.description}</p>
      </div>
    </main>
  );
}

export default page;
