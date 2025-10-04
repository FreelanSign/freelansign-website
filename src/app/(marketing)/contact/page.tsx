'use client';
import { useState } from "react";
import toast from "react-hot-toast";

export default function ContactPage() {
    const [loading, setLoading] = useState(false);
    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        setLoading(true);
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.get("name"),
                    email: formData.get("email"),
                    message: formData.get("message"),
                }),
            });
            if (!response.ok) {
                throw new Error("Failed to send email");
            }
            toast.success("Email sent successfully");
            e.currentTarget.reset();
        } catch (error) {
            console.error(error);
            toast.error("Failed to send email");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="mx-auto max-w-3xl p-6">
            <h1 className="text-3xl font-bold mb-6">Contact</h1>
            <form onSubmit={onSubmit} className="space-y-4">
                <input name="name" required placeholder="Votre nom" className="w-full p-2 rounded-md border border-gray-300" />
                <input name="email" required placeholder="Votre email" className="w-full p-2 rounded-md border border-gray-300" />
                <textarea name="message" required placeholder="Votre message" className="w-full p-2 rounded-md border border-gray-300" />
                <button type="submit" className="w-full bg-brand text-white p-2 rounded-md" disabled={loading}>
                    {loading ? "Envoi en cours..." : "Envoyer"}
                </button>
            </form>
        </main>
    );
}
