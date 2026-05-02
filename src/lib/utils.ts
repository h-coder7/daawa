// lib/utils.ts
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// shadcn utility
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

// توليد slug فريد للدعوة
export function generateSlug(groomName: string, brideName: string): string {
    const clean = (str: string) =>
        str
            .toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^a-z0-9-]/g, '')

    const random = Math.random().toString(36).substring(2, 7)
    return `${clean(groomName)}-${clean(brideName)}-${random}`
}

// تنسيق التاريخ بالعربي
export function formatDateArabic(date: string): string {
    return new Date(date).toLocaleDateString('ar-EG', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
}

// حساب الوقت المتبقي
export function getTimeRemaining(targetDate: string) {
    const total = new Date(targetDate).getTime() - new Date().getTime()
    if (total <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }

    return {
        days: Math.floor(total / (1000 * 60 * 60 * 24)),
        hours: Math.floor((total / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((total / 1000 / 60) % 60),
        seconds: Math.floor((total / 1000) % 60),
        expired: false,
    }
}

// URL صورة من Supabase Storage
export function getImageUrl(path: string | null): string {
    if (!path) return '/placeholder.jpg'
    if (path.startsWith('http')) return path
    return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/wedding-images/${path}`
}

// اختصار النص
export function truncate(str: string, length: number): string {
    return str.length > length ? str.substring(0, length) + '...' : str
}

// تحويل الخطة لاسم عربي
export function getPlanName(plan: string): string {
    const plans: Record<string, string> = {
        free: 'مجاني',
        basic: 'أساسي',
        premium: 'بريميوم',
    }
    return plans[plan] || plan
}

// تحويل حالة الدفع لاسم عربي
export function getPaymentStatusName(status: string): string {
    const statuses: Record<string, string> = {
        pending: 'في الانتظار',
        confirmed: 'مؤكد',
        rejected: 'مرفوض',
    }
    return statuses[status] || status
}
