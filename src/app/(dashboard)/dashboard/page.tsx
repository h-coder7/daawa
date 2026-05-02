// app/(dashboard)/dashboard/page.tsx
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Plus, Eye, Users, Mail } from 'lucide-react'

export default async function DashboardPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // جلب إحصائيات سريعة
    const { count: invitationsCount } = await supabase
        .from('invitations')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user?.id)

    const { count: rsvpCount } = await supabase
        .from('rsvp')
        .select('*', { count: 'exact', head: true })

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-gray-800">مرحباً بيك 💖</h1>
                <Link href="/dashboard/invitations/create" className="bg-pink-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-pink-700 transition">
                    <Plus size={20} />
                    إنشاء دعوة جديدة
                </Link>
            </div>

            {/* الكروت الإحصائية */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
                    <div className="bg-pink-100 p-3 rounded-full text-pink-600"><Mail size={24} /></div>
                    <div>
                        <p className="text-gray-500 text-sm">الدعوات المنشأة</p>
                        <p className="text-2xl font-bold">{invitationsCount || 0}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
                    <div className="bg-green-100 p-3 rounded-full text-green-600"><Users size={24} /></div>
                    <div>
                        <p className="text-gray-500 text-sm">إجمالي الضيوف (RSVP)</p>
                        <p className="text-2xl font-bold">{rsvpCount || 0}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-full text-blue-600"><Eye size={24} /></div>
                    <div>
                        <p className="text-gray-500 text-sm">خطة الاشتراك</p>
                        <p className="text-2xl font-bold">مجاني</p>
                    </div>
                </div>
            </div>
        </div>
    )
}