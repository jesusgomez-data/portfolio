import { getSupabaseAdmin, getAuthenticatedUser, isCeoEmail } from './_lib/supabaseAdmin.js';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const supabaseAdmin = getSupabaseAdmin();
        const caller = await getAuthenticatedUser(req, supabaseAdmin);

        if (!caller || !isCeoEmail(caller.email)) {
            return res.status(403).json({ error: 'Acceso denegado: se requiere sesión de CEO.' });
        }

        const { email, password } = req.body || {};
        const cleanEmail = String(email || '').trim().toLowerCase();
        const cleanPassword = String(password || '').trim();

        if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return res.status(400).json({ error: 'Email de cliente no válido.' });
        }
        if (cleanPassword.length < 6) {
            return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres.' });
        }

        // Buscar si el usuario ya existe en Supabase Auth
        let existingUser = null;
        let page = 1;
        while (!existingUser && page <= 10) {
            const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 200 });
            if (error) throw error;
            const users = data?.users || [];
            existingUser = users.find((u) => (u.email || '').toLowerCase() === cleanEmail) || null;
            if (users.length < 200) break;
            page++;
        }

        if (existingUser) {
            const { error: updErr } = await supabaseAdmin.auth.admin.updateUserById(existingUser.id, {
                password: cleanPassword,
                email_confirm: true
            });
            if (updErr) throw updErr;
            return res.status(200).json({ ok: true, mode: 'updated', email: cleanEmail });
        } else {
            const { error: createErr } = await supabaseAdmin.auth.admin.createUser({
                email: cleanEmail,
                password: cleanPassword,
                email_confirm: true
            });
            if (createErr) throw createErr;
            return res.status(200).json({ ok: true, mode: 'created', email: cleanEmail });
        }
    } catch (err) {
        console.error('[admin-set-password]', err);
        return res.status(500).json({ error: err.message || 'Error interno al actualizar contraseña.' });
    }
}
