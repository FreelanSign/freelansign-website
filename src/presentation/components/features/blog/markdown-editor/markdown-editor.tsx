'use client';
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function MarkdownEditor() {
    const [value, setValue] = useState<string>("# Nouveau post\n\n Écris ici...");
    return (
        <div className="grid md:grid-cols-2 gap-4">
            <textarea
                className="min-h-[60vh] w-full rounded-lg border p-3 font-mono"
                value={value} onChange={(e) => setValue(e.target.value)}
                rows={20}
            />
            <div className="min-h-[60vh] w-full rounded-lg border p-3 bg-white/70">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown>
            </div>
        </div>
    )
}
