import { emailjsConfig } from "@/infrastructure/config/emailjs.config";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
    name: z.string().min(1),
    email: z.string().email(),
    message: z.string().min(1),
});

export async function POST(request: Request) {
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.message }, { status: 400 });
    }
    const { name, email, message } = parsed.data;
    const payload = {
        service_id: emailjsConfig.serviceId,
        template_id: emailjsConfig.templateId,
        user_id: emailjsConfig.publicKey,
        accessToken: emailjsConfig.privateKey,
        template_params: {
            name,
            email,
            message,
        },
    };

    const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });
    if (!r.ok) {
        return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }
    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });
}
