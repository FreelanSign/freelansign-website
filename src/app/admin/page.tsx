import MarkdownEditor from "@/presentation/components/features/blog/markdown-editor/markdown-editor";

export default function Admin() {
    return (
        <main className="mx-auto max-w-6xl p-6 space-y-6">
            <h1 className="text-2xl font-bold">CMS (local) - Éditeur Markdown</h1>
            <MarkdownEditor />
            <p className="text-sm opacity-70">
                (Persistance à venir - pour l&apos;instant, copy/paste le Markdown dans des fichiers sous <code className="mx-1">content/blog</code> et commit.)
            </p>
        </main>
    )
}
