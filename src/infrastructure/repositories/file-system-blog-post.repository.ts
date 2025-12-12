import { BlogPost, type BlogFrontmatter } from "@/core/domain/entities/blog-post.entity";
import { Slug } from "@/core/domain/value-objects/slug.vo";
import matter from "gray-matter";
import fs from "node:fs/promises";
import path from "path";


const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

export class FileSystemBlogPostRepository {
    async getAll() {
        const files = await fs.readdir(CONTENT_DIR);
        const posts = await Promise.all(files.filter(file => file.endsWith(".md")).map(async (file) => {
            const raw = await fs.readFile(path.join(CONTENT_DIR, file), "utf-8");
            const { data, content } = matter(raw);
            const slug = Slug.from(file.replace(/\.md$/, "")).value;
            return new BlogPost(slug, data as BlogFrontmatter, content);
        }));
        return posts;
    }
    async getBySlug(slug: string) {
        const file = `${slug}.md`;
        const full = path.join(CONTENT_DIR, file);
        try {
            const raw = await fs.readFile(full, "utf-8");
            const { data, content } = matter(raw);
            return new BlogPost(slug, data as BlogFrontmatter, content);
        } catch {
            throw new Error(`Post not found: ${slug}`);
        }
    }
}
