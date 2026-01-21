'use client';

import { useState, FormEvent } from 'react';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export default function InvitationForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validate full name
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Пожалуйста, укажите ваше ФИО';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'ФИО должно содержать минимум 3 символа';
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Пожалуйста, укажите email';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Пожалуйста, укажите корректный email';
    }

    // Validate phone
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Пожалуйста, укажите номер телефона';
    } else if (phoneDigits.length < 10) {
      newErrors.phone = 'Пожалуйста, укажите корректный номер телефона';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatPhone = (value: string): string => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    
    // Format as +7 (XXX) XXX-XX-XX
    if (digits.length === 0) return '';
    if (digits.length <= 1) return '+' + digits;
    if (digits.length <= 4) return '+' + digits.slice(0, 1) + ' (' + digits.slice(1);
    if (digits.length <= 7) return '+' + digits.slice(0, 1) + ' (' + digits.slice(1, 4) + ') ' + digits.slice(4);
    if (digits.length <= 9) return '+' + digits.slice(0, 1) + ' (' + digits.slice(1, 4) + ') ' + digits.slice(4, 7) + '-' + digits.slice(7);
    return '+' + digits.slice(0, 1) + ' (' + digits.slice(1, 4) + ') ' + digits.slice(4, 7) + '-' + digits.slice(7, 9) + '-' + digits.slice(9, 11);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setFormData({ ...formData, phone: formatted });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Ошибка при отправке');
      }

      setIsSubmitted(true);
    } catch (error) {
      console.error('Submit error:', error);
      setSubmitError('Произошла ошибка. Пожалуйста, попробуйте позже или свяжитесь с нами по телефону.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success state
  if (isSubmitted) {
    return (
      <div className="glass-card rounded-lg p-8 md:p-12 text-center success-animation">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-500/20 flex items-center justify-center">
          <svg className="w-10 h-10 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h4 className="font-display text-2xl md:text-3xl text-gold-400 mb-4">
          Благодарим вас!
        </h4>
        
        <p className="font-body text-cream/80 mb-2">
          Ваше подтверждение принято.
        </p>
        
        <p className="font-body text-cream/60">
          Будем рады видеть вас <span className="text-gold-400">14 февраля</span>!
        </p>
        
        <div className="mt-8 pt-6 border-t border-gold-500/20">
          <p className="font-body text-cream/50 text-sm">
            {formData.fullName}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-lg p-8 md:p-10">
      <div className="space-y-6">
        {/* Full Name */}
        <div>
          <label 
            htmlFor="fullName" 
            className="block font-body text-cream/70 text-sm mb-2 tracking-wide"
          >
            ФИО <span className="text-gold-500">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className={`input-elegant ${errors.fullName ? 'border-red-400/50' : ''}`}
            placeholder="Иванов Иван Иванович"
            disabled={isSubmitting}
          />
          {errors.fullName && (
            <p className="mt-2 text-red-400/80 text-sm">{errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label 
            htmlFor="email" 
            className="block font-body text-cream/70 text-sm mb-2 tracking-wide"
          >
            Email <span className="text-gold-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={`input-elegant ${errors.email ? 'border-red-400/50' : ''}`}
            placeholder="email@example.com"
            disabled={isSubmitting}
          />
          {errors.email && (
            <p className="mt-2 text-red-400/80 text-sm">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label 
            htmlFor="phone" 
            className="block font-body text-cream/70 text-sm mb-2 tracking-wide"
          >
            Телефон <span className="text-gold-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handlePhoneChange}
            className={`input-elegant ${errors.phone ? 'border-red-400/50' : ''}`}
            placeholder="+7 (___) ___-__-__"
            disabled={isSubmitting}
          />
          {errors.phone && (
            <p className="mt-2 text-red-400/80 text-sm">{errors.phone}</p>
          )}
        </div>

        {/* Submit Error */}
        {submitError && (
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-400/30">
            <p className="text-red-400/90 text-sm">{submitError}</p>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-elegant w-full flex items-center justify-center gap-3"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle 
                    className="opacity-25" 
                    cx="12" 
                    cy="12" 
                    r="10" 
                    stroke="currentColor" 
                    strokeWidth="4"
                    fill="none"
                  />
                  <path 
                    className="opacity-75" 
                    fill="currentColor" 
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span>Отправка...</span>
              </>
            ) : (
              <span>Подтвердить участие</span>
            )}
          </button>
        </div>
      </div>

      {/* Privacy Note */}
      <p className="mt-6 text-center text-cream/40 text-xs">
        Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
      </p>
    </form>
  );
}
