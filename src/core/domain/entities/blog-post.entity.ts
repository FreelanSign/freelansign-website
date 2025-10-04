export type BlogFrontmatter = {
    title: string;
    excerpt?: string;
    date: string; // ISO string
    tags?: string[];
    author?: string;
    cover?: string;
};

export class BlogPost {
    constructor(
        public readonly slug: string,
        public readonly frontmatter: BlogFrontmatter,
        public readonly markdown: string,
    ) {}
}
