// app/(public)/register/page.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

export default function RegisterPage() {
    const router = useRouter()
    const supabase = createClient()
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        full_name: '',
        email: '',
        phone: '',
        password: '',
        confirm_password: '',
    })

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()

        if (form.password !== form.confirm_password) {
            toast.error('كلمة المرور مش متطابقة')
            return
        }

        if (form.password.length < 6) {
            toast.error('كلمة المرور لازم تكون 6 أحرف على الأقل')
            return
        }

        setLoading(true)

        const { error } = await supabase.auth.signUp({
            email: form.email,
            password: form.password,
            options: {
                data: { full_name: form.full_name },
            },
        })

        if (error) {
            toast.error('حصل خطأ، جرب تاني')
            setLoading(false)
            return
        }

        // تحديث الـ phone في الـ profile
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
            await supabase
                .from('profiles')
                .update({ phone: form.phone })
                .eq('id', user.id)
        }

        toast.success('تم إنشاء الحساب! أهلاً بيك 🎉')
        router.push('/dashboard')
        router.refresh()
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-8">

                {/* Logo */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">دعوة 💌</h1>
                    <p className="text-gray-500 mt-1 text-sm">إنشاء حساب جديد</p>
                </div>

                {/* Form */}
                <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            الاسم كامل
                        </label>
                        <input
                            type="text"
                            required
                            value={form.full_name}
                            onChange={e => setForm({ ...form, full_name: e.target.value })}
                            placeholder="محمد أحمد"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            البريد الإلكتروني
                        </label>
                        <input
                            type="email"
                            required
                            value={form.email}
                            onChange={e => setForm({ ...form, email: e.target.value })}
                            placeholder="example@gmail.com"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                            dir="ltr"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            رقم الموبايل
                        </label>
                        <input
                            type="tel"
                            value={form.phone}
                            onChange={e => setForm({ ...form, phone: e.target.value })}
                            placeholder="01xxxxxxxxx"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                            dir="ltr"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            كلمة المرور
                        </label>
                        <input
                            type="password"
                            required
                            value={form.password}
                            onChange={e => setForm({ ...form, password: e.target.value })}
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                            dir="ltr"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            تأكيد كلمة المرور
                        </label>
                        <input
                            type="password"
                            required
                            value={form.confirm_password}
                            onChange={e => setForm({ ...form, confirm_password: e.target.value })}
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                            dir="ltr"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-rose-500 hover:bg-rose-600 disabled:opacity-50 text-white font-medium py-2.5 rounded-xl transition-colors"
                    >
                        {loading ? 'جاري الإنشاء...' : 'إنشاء حساب'}
                    </button>
                </form>

                {/* Footer */}
                <p className="text-center text-sm text-gray-500 mt-6">
                    عندك حساب؟{' '}
                    <Link href="/login" className="text-rose-500 font-medium hover:underline">
                        تسجيل الدخول
                    </Link>
                </p>
            </div>
        </div>
    )
}
