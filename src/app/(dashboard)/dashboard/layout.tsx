// app/(dashboard)/dashboard/layout.tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { LayoutDashboard, Mail, LogOut } from 'lucide-react'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* السايدبار */}
            <aside className="w-64 bg-white border-l shadow-sm p-6 flex flex-col justify-between">
                <div>
                    <div className="mb-8">
                        <h2 className="text-xl font-bold text-pink-600">دعوة فرح 💍</h2>
                        <p className="text-sm text-gray-500 mt-1">{user.email}</p>
                    </div>

                    <nav className="space-y-2">
                        <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded-lg hover:bg-pink-50 text-gray-700 transition">
                            <LayoutDashboard size={20} />
                            <span>الرئيسية</span>
                        </Link>
                        <Link href="/dashboard/invitations" className="flex items-center gap-3 p-3 rounded-lg hover:bg-pink-50 text-gray-700 transition">
                            <Mail size={20} />
                            <span>الدعوات</span>
                        </Link>
                    </nav>
                </div>

                <form action="/api/auth/logout" method="POST">
                    <button type="submit" className="flex items-center gap-3 p-3 w-full rounded-lg hover:bg-red-50 text-red-600 transition">
                        <LogOut size={20} />
                        <span>تسجيل الخروج</span>
                    </button>
                </form>
            </aside>

            {/* المحتوى الرئيسي */}
            <main className="flex-1 p-8">
                {children}
            </main>
        </div>
    )
}