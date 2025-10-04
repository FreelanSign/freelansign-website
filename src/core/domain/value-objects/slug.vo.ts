export class Slug {
    private constructor(public readonly value: string) {}
    static from(titleOrSlug: string) {
        const value = titleOrSlug
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-");
        return new Slug(value);
    }
}
