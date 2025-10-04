import Link from "next/link";
import { FileSystemBlogPostRepository } from "@/infrastructure/repositories/file-system-blog-post.repository";

export default async function BlogPage() {
  const repo = new FileSystemBlogPostRepository();
  const posts = (await repo.getAll()).sort(
    (a, b) => +new Date(b.frontmatter.date) - +new Date(a.frontmatter.date)
  );

  return (
    <main className="mx-auto max-w-4xl p-6 space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Blog</h1>
        <p className="opacity-70">Les coulisses de la marque FreelanSign.</p>
      </header>

      <ul className="space-y-4">
        {posts.map((p) => (
          <li key={p.slug} className="p-5 rounded-xl border bg-white/90">
            <Link href={`/blog/${p.slug}`} className="text-brand font-semibold hover:underline">
              {p.frontmatter.title}
            </Link>
            <div className="text-sm opacity-70 mt-1">
              {new Date(p.frontmatter.date).toLocaleDateString("fr-FR")}
              {p.frontmatter.tags?.length ? (
                <span className="ml-2">• {p.frontmatter.tags.join(" · ")}</span>
              ) : null}
            </div>
            {p.frontmatter.excerpt ? (
              <p className="mt-2">{p.frontmatter.excerpt}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </main>
  );
}
