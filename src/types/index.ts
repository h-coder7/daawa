// types/index.ts

export type Plan = 'free' | 'basic' | 'premium'
export type PaymentStatus = 'pending' | 'confirmed' | 'rejected'
export type PaymentMethod = 'instapay' | 'paymob' | 'fawry'
export type RSVPStatus = 'attending' | 'not_attending'

// ==============================
// Profile
// ==============================
export interface Profile {
    id: string
    full_name: string | null
    email: string
    phone: string | null
    plan: Plan
    plan_expires_at: string | null
    is_admin: boolean
    created_at: string
}

// ==============================
// Template
// ==============================
export interface Template {
    id: string
    name: string
    slug: string
    preview_image: string | null
    is_active: boolean
    created_at: string
}

// ==============================
// Invitation
// ==============================
export interface Invitation {
    id: string
    user_id: string
    template_id: string
    slug: string
    groom_name: string
    bride_name: string
    wedding_date: string
    location_name: string | null
    location_url: string | null
    groom_image: string | null
    bride_image: string | null
    welcome_msg: string | null
    is_published: boolean
    created_at: string
    // Relations
    template?: Template
}

// ==============================
// RSVP
// ==============================
export interface RSVP {
    id: string
    invitation_id: string
    guest_name: string
    guest_phone: string | null
    status: RSVPStatus
    created_at: string
}

// ==============================
// Payment
// ==============================
export interface Payment {
    id: string
    user_id: string
    plan: Exclude<Plan, 'free'>
    amount: number
    method: PaymentMethod
    status: PaymentStatus
    notes: string | null
    created_at: string
    // Relations
    profile?: Profile
}

// ==============================
// Invitation View
// ==============================
export interface InvitationView {
    id: string
    invitation_id: string
    viewed_at: string
    user_agent: string | null
}

// ==============================
// Admin Stats (من الـ View)
// ==============================
export interface AdminStats {
    total_users: number
    basic_users: number
    premium_users: number
    total_invitations: number
    published_invitations: number
    total_payments: number
    total_revenue: number
    pending_payments: number
}

// ==============================
// Form Types
// ==============================
export interface InvitationFormData {
    template_id: string
    groom_name: string
    bride_name: string
    wedding_date: string
    location_name: string
    location_url: string
    welcome_msg: string
    groom_image?: File | null
    bride_image?: File | null
}

export interface RSVPFormData {
    guest_name: string
    guest_phone: string
    status: RSVPStatus
}

export interface PaymentFormData {
    plan: Exclude<Plan, 'free'>
    method: PaymentMethod
    notes: string
}
