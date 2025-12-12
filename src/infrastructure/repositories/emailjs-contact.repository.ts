import emailjs from '@emailjs/browser';
import { emailjsConfig } from '../config/emailjs.config';

export interface ContactForm {
    name: string;
    email: string;
    activity: string;
    message: string;
}

export class EmailJSContactRepository {
    async sendContactForm(data: ContactForm): Promise<void> {
        const templateParams = {
            from_name: data.name,
            reply_to: data.email,
            activity_type: data.activity,
            message: data.message,
        };

        try {
            await emailjs.send(
                emailjsConfig.serviceId,
                emailjsConfig.templateId,
                templateParams,
                emailjsConfig.publicKey
            );
        } catch (error) {
            console.error('[EmailJS] Exception during send:', error);
            throw error;
        }
    }
}
