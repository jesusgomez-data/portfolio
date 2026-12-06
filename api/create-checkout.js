import Stripe from 'stripe';
import { getSupabaseAdmin, getAuthenticatedUser, isCeoEmail } from './_lib/supabaseAdmin.js';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
        return res.status(503).json({
            error: 'Stripe aún no está configurado en el servidor (falta STRIPE_SECRET_KEY).'
        });
    }

    try {
        const supabaseAdmin = getSupabaseAdmin();
        const caller = await getAuthenticatedUser(req, supabaseAdmin);
        if (!caller) {
            return res.status(401).json({ error: 'Debes iniciar sesión para realizar el pago.' });
        }

        const { projectId } = req.body || {};
        if (!projectId) {
            return res.status(400).json({ error: 'Falta el identificador del proyecto.' });
        }

        // Leer datos autoritativos del proyecto en servidor (nunca confiar en importes del cliente)
        const { data: project, error: projErr } = await supabaseAdmin
            .from('proyectos')
            .select('id, nombre_proyecto, cliente_email, monto_mantenimiento, mantenimiento, moneda')
            .eq('id', projectId)
            .single();

        if (projErr || !project) {
            return res.status(404).json({ error: 'Proyecto no encontrado.' });
        }

        const callerEmail = (caller.email || '').toLowerCase();
        const ownerEmail = (project.cliente_email || '').toLowerCase();
        if (callerEmail !== ownerEmail && !isCeoEmail(callerEmail)) {
            return res.status(403).json({ error: 'No tienes permiso para pagar este proyecto.' });
        }

        const amount = Number(project.monto_mantenimiento) || 0;
        if (amount <= 0) {
            return res.status(400).json({ error: 'Este proyecto no tiene una cuota pendiente válida.' });
        }

        const currency = (project.moneda || 'USD').toLowerCase();
        const now = new Date();
        const periodo = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
        const periodoLabel = now.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });

        const proto = req.headers['x-forwarded-proto'] || 'https';
        const host = req.headers['x-forwarded-host'] || req.headers.host || 'jgstudio.dev';
        const origin = `${proto}://${host}`;

        const stripe = new Stripe(stripeKey);
        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            customer_email: project.cliente_email,
            client_reference_id: String(project.id),
            line_items: [
                {
                    quantity: 1,
                    price_data: {
                        currency,
                        unit_amount: Math.round(amount * 100),
                        product_data: {
                            name: `Mantenimiento mensual — ${project.nombre_proyecto}`,
                            description: `Cuota correspondiente a ${periodoLabel} · JGStudio`
                        }
                    }
                }
            ],
            metadata: {
                proyecto_id: String(project.id),
                periodo,
                cliente_email: project.cliente_email,
                nombre_proyecto: project.nombre_proyecto
            },
            success_url: `${origin}/portal.html?payment=success&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/portal.html?payment=cancelled`
        });

        return res.status(200).json({ url: session.url, sessionId: session.id });
    } catch (err) {
        console.error('[create-checkout]', err);
        return res.status(500).json({ error: err.message || 'No se pudo iniciar el pago con Stripe.' });
    }
}
