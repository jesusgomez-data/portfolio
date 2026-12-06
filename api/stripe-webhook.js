import Stripe from 'stripe';
import { getSupabaseAdmin } from './_lib/supabaseAdmin.js';

export const config = {
    api: {
        bodyParser: false
    }
};

async function readRawBody(req) {
    const chunks = [];
    for await (const chunk of req) {
        chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    }
    return Buffer.concat(chunks);
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!stripeKey || !webhookSecret) {
        return res.status(500).json({ error: 'Faltan variables de Stripe en el servidor.' });
    }

    const stripe = new Stripe(stripeKey);
    const sig = req.headers['stripe-signature'];

    let event;
    try {
        const rawBody = await readRawBody(req);
        event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
    } catch (err) {
        console.error('[stripe-webhook] Firma inválida:', err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    try {
        const supabaseAdmin = getSupabaseAdmin();

        if (event.type === 'checkout.session.completed') {
            const session = event.data.object;
            if (session.payment_status !== 'paid') {
                return res.status(200).json({ received: true, skipped: 'unpaid' });
            }

            const proyectoId = session.metadata?.proyecto_id || session.client_reference_id;
            if (!proyectoId) {
                return res.status(200).json({ received: true, skipped: 'no_project_id' });
            }

            const now = new Date();
            const periodo = session.metadata?.periodo ||
                `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
            const monto = (session.amount_total || 0) / 100;
            const moneda = (session.currency || 'usd').toUpperCase();

            let receiptUrl = null;
            if (session.payment_intent) {
                try {
                    const pi = await stripe.paymentIntents.retrieve(String(session.payment_intent), {
                        expand: ['latest_charge']
                    });
                    receiptUrl = pi.latest_charge?.receipt_url || null;
                } catch (e) {
                    console.warn('[stripe-webhook] No se pudo obtener receipt_url:', e.message);
                }
            }

            // 1. Registrar pago de forma idempotente (evita duplicados en reintentos de Stripe)
            const { error: payErr } = await supabaseAdmin
                .from('pagos')
                .upsert(
                    {
                        proyecto_id: proyectoId,
                        periodo,
                        monto,
                        moneda: moneda === 'EUR' ? 'EUR' : 'USD',
                        estado: 'paid',
                        metodo: 'stripe',
                        stripe_session_id: session.id,
                        receipt_url: receiptUrl,
                        paid_at: new Date().toISOString()
                    },
                    { onConflict: 'stripe_session_id' }
                );

            if (payErr) {
                console.warn('[stripe-webhook] Aviso insertando en pagos:', payErr.message);
            }

            // 2. Actualizar el estado del proyecto a 'paid'
            const { error: projErr } = await supabaseAdmin
                .from('proyectos')
                .update({ mantenimiento: 'paid' })
                .eq('id', proyectoId);

            if (projErr) throw projErr;
        }

        return res.status(200).json({ received: true });
    } catch (err) {
        console.error('[stripe-webhook] Error procesando evento:', err);
        return res.status(500).json({ error: 'Error interno procesando webhook.' });
    }
}
