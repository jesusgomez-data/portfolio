import { createClient } from '@supabase/supabase-js';

export function getSupabaseAdmin() {
    const url = process.env.SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !serviceKey) {
        throw new Error('Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en Vercel.');
    }
    return createClient(url, serviceKey, {
        auth: { autoRefreshToken: false, persistSession: false }
    });
}

export async function getAuthenticatedUser(req, supabaseAdmin) {
    const authHeader = req.headers.authorization || req.headers.Authorization || '';
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match) return null;

    const { data, error } = await supabaseAdmin.auth.getUser(match[1]);
    if (error || !data?.user) return null;
    return data.user;
}

export function isCeoEmail(email) {
    const allowed = (process.env.CEO_EMAIL || 'jesusgomez.s@hotmail.com')
        .split(',')
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean);
    return !!email && allowed.includes(String(email).trim().toLowerCase());
}
