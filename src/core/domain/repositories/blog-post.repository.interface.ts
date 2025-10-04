import { BlogPost } from "../entities/blog-post.entity";

export class GetAllPostsUseCase {
    constructor(private repo: IBlogPostRepository) {}
    async execute(){
        const posts = await this.repo.getAll();
        return posts.sort((a, b) => +new Date(b.frontmatter.date) - +new Date(a.frontmatter.date));
    }
}
