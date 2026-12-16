import { useTranslation } from "react-i18next";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import { BtnLined } from "../../../components/BtnLined/BtnLined";
import { arrow_right_white, check_white } from "../../../data/img/img-data";
import "./FormContact.scss";

interface FormData {
    name: string;
    email: string;
    phone: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    phone?: string;
    message?: string;
}

const FormContact = () => {
    const { t } = useTranslation();
    const formRef = useRef<HTMLFormElement>(null);
    
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errors, setErrors] = useState<FormErrors>({});

    const validateForm = (): FormErrors => {
        const newErrors: FormErrors = {};
        
        if (!formData.name.trim()) {
            newErrors.name = t('contact.form.placeholder.error.nameRequired');
        }
        
        if (!formData.email.trim()) {
            newErrors.email = t('contact.form.placeholder.error.emailRequired');
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = t('contact.form.placeholder.error.emailInvalid');
        }
        
        if (!formData.message.trim()) {
            newErrors.message = t('contact.form.placeholder.error.messageRequired') || 'El mensaje es requerido';
        }
        
        return newErrors;
    };

    const updateField = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        
        let filteredValue = value;
        
        if (name === 'name') {
            filteredValue = value.replace(/[^a-zA-ZáéíóúüñÁÉÍÓÚÜÑ\s]/g, '');
        } else if (name === 'phone') {
            filteredValue = value.replace(/[^0-9]/g, '').slice(0, 15);
        }
        
        setFormData(prev => ({
            ...prev,
            [name]: filteredValue
        }));
        
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({
                ...prev,
                [name]: undefined
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        const newErrors = validateForm();
        
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            const firstErrorField = Object.keys(newErrors)[0];
            formRef.current?.querySelector<HTMLElement>(`[name="${firstErrorField}"]`)?.focus();
            return;
        }
        
        setIsSubmitting(true);
        
        try {
            const templateParams = {
                from_name: formData.name,
                from_email: formData.email,
                from_phone: formData.phone || "No proporcionado",
                message_html: formData.message,
                to_email: "josroes.19@gmail.com",
                date: new Date().toLocaleString(),
            };

            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID_ADMIN,
                templateParams,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID_USER,
                {
                    from_name: formData.name,
                    to_email: formData.email,
                    message_html: formData.message,
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            setIsSuccess(true);
            
            setFormData({
                name: '',
                email: '',
                phone: '',
                message: ''
            });
            
            if (formRef.current) {
                formRef.current.reset();
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            toast.error(t('contact.form.placeholder.error.submitFailed'));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="form-contact-container">
            {!isSuccess ? (
                <div className="form-contact-card">
                    <form ref={formRef} onSubmit={handleSubmit} noValidate>
                        <div className="form-contact-grid">
                            {/* Nombre */}
                            <div className="form-contact-field">
                                <label htmlFor="name">{t('contact.form.name')} *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={updateField}
                                    placeholder={t('contact.form.placeholder.name')}
                                    disabled={isSubmitting}
                                    className={errors.name ? 'error' : ''}
                                    autoComplete="name"
                                    required
                                    aria-invalid={Boolean(errors.name)}
                                    aria-describedby={errors.name ? 'name-error' : undefined}
                                />
                                {errors.name && <span id="name-error" className="form-contact-error">{errors.name}</span>}
                            </div>

                            {/* Email */}
                            <div className="form-contact-field">
                                <label htmlFor="email">{t('contact.form.email')} *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={updateField}
                                    placeholder={t('contact.form.placeholder.email')}
                                    disabled={isSubmitting}
                                    className={errors.email ? 'error' : ''}
                                    autoComplete="email"
                                    autoCorrect="off"
                                    autoCapitalize="none"
                                    spellCheck={false}
                                    required
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={errors.email ? 'email-error' : undefined}
                                />
                                {errors.email && <span id="email-error" className="form-contact-error">{errors.email}</span>}
                            </div>

                            {/* Teléfono */}
                            <div className="form-contact-field">
                                <label htmlFor="phone">{t('contact.form.phone') || "Teléfono"}</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={updateField}
                                    placeholder={t('contact.form.placeholder.phone')}
                                    disabled={isSubmitting}
                                    maxLength={15}
                                    autoComplete="tel"
                                    inputMode="tel"
                                />
                            </div>

                            {/* Mensaje */}
                            <div className="form-contact-field full-width">
                                <label htmlFor="message">{t('contact.form.message') || "Mensaje"} *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={updateField}
                                    placeholder={t('contact.form.placeholder.message')}
                                    disabled={isSubmitting}
                                    rows={5}
                                    className={errors.message ? 'error' : ''}
                                    required
                                    aria-invalid={Boolean(errors.message)}
                                    aria-describedby={errors.message ? 'message-error' : undefined}
                                />
                                {errors.message && <span id="message-error" className="form-contact-error">{errors.message}</span>}
                            </div>
                        </div>

                        <div className="form-contact-button">
                            <BtnLined type="submit" text={t('contact.form.submit')} loading={isSubmitting} loadingText={t('contact.form.sending')} customColor="#9AF5FE" customIcon={arrow_right_white} disabled={isSubmitting} className="form-contact-submit-btn" />
                        </div>
                    </form>
                </div>
            ) : (
                <div className="form-contact-card form-contact-success-card">
                    <img src={check_white.url} alt={check_white.alt} className="form-contact-success-icon" />
                    <h3>{t('contact.form.successTitle')}</h3>
                    <p>{t('contact.form.successMessage')}</p>
                    <BtnLined to="/" text={t('contact.form.backHome')} customColor="#9AF5FE" customIcon={arrow_right_white} className="form-contact-back-btn" />
                </div>
            )}
        </div>
    );
};

export default FormContact;