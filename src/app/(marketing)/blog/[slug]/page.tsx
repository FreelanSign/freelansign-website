import { FileSystemBlogPostRepository } from "@/infrastructure/repositories/file-system-blog-post.repository";
import { createBlogPostingSchema } from "@/lib/structured-data";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export async function generateStaticParams() {
  const repo = new FileSystemBlogPostRepository();
  const posts = await repo.getAll();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const repo = new FileSystemBlogPostRepository();

  try {
    const post = await repo.getBySlug(slug);

    return {
      title: `${post.frontmatter.title} | FreelanSign Blog`,
      description: post.frontmatter.title,
      alternates: {
        canonical: `/blog/${slug}`
      },
      openGraph: {
        title: post.frontmatter.title,
        type: 'article',
        publishedTime: post.frontmatter.date,
        tags: post.frontmatter.tags,
        url: `https://freelansign.fr/blog/${slug}`,
      }
    };
  } catch {
    return {};
  }
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const repo = new FileSystemBlogPostRepository();
  const post = await repo.getBySlug(slug);
  if (!post) {
    return notFound();
  }

  const schema = createBlogPostingSchema(post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <article className="mx-auto max-w-3xl p-6">
        <header className="mb-6">
          <h1 className="text-3xl font-bold mb-2">{post.frontmatter.title}</h1>
          <div className="text-sm opacity-70">
            {new Date(post.frontmatter.date).toLocaleDateString("fr-FR")}
            {post.frontmatter.tags?.length ? (
              <span className="ml-2">• {post.frontmatter.tags.join(" · ")}</span>
            ) : null}
          </div>
        </header>
        <div className="prose max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.markdown}
          </ReactMarkdown>
        </div>
      </article>
    </>
  );
}
