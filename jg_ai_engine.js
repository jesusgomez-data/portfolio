/**
 * JGStudio AI Engine v4 — Asistente Conversacional Inteligente con RAG de la Web,
 * Comprensión Semántica de Intenciones, Guardarraíles de Dominio y Cero Repetición.
 * Diseñado para JGStudio (Jesús Gómez Santiago · jgstudio.dev)
 */

(function (window) {
    'use strict';

    const SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbzX01G9pz9yjuG7Vw1d-nzMTHFKdO-vZmLiW37I1jg1RaZzTCsNmqJmgmtLXARujCry/exec';
    const WHATSAPP_NUMBER = '34674885902';
    const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola Jesús, estuve revisando la web de JGStudio y me gustaría conversar sobre un proyecto.')}`;

    function buildWhatsAppUrlWithText(customText) {
        const clean = (customText || '').trim();
        const msg = clean
            ? `Hola Jesús, vengo de la web de JGStudio. Te escribo por lo siguiente: "${clean}"`
            : 'Hola Jesús, estuve revisando la web de JGStudio y me gustaría conversar sobre un proyecto.';
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }

    // ─────────────────────────────────────────────────────────────
    // 1. BASE DE CONOCIMIENTO PROFUNDA DE LA WEB (CONVERSACIONAL Y NATURAL)
    //    Basada 100% en los datos reales publicados en jgstudio.dev
    // ─────────────────────────────────────────────────────────────
    const KNOWLEDGE_BASE = [
        {
            id: 'pricing_overview',
            category: 'pricing',
            projectType: 'Página web',
            title: 'Precios y tarifas generales',
            keywords: [
                'precio', 'precios', 'cuanto cuesta', 'cuanto vale', 'tarifa', 'tarifas',
                'presupuesto', 'costo', 'coste', 'costos', 'costes', 'planes', 'inversion',
                'cobras', 'cobran', 'cotizar', 'cotizacion', 'cuanto sale', 'tarifario', 'valores'
            ],
            variants: [
                `En la web manejamos **4 planes base de referencia** (en USD), todos con alcance cerrado y código 100% propio:

• **Web Comercial / Landing Page:** Desde **$350 USD**.
• **IA & Workflows Automatizados:** Desde **$750 USD**.
• **E-Commerce Completo:** Desde **$1.200 USD**.
• **Software a Medida / SaaS:** Desde **$1.500 USD**.

¿Alguno de estos cuatro encaja con lo que tienes en mente?`,

                `Nuestras tarifas parten de una base clara según el tipo de sistema que necesites:

• **$350 USD** para webs corporativas y landings de alta conversión.
• **$750 USD** para agentes de IA 24/7 y automatización de procesos con n8n/Make.
• **$1.200 USD** para tiendas online con pasarela de pagos y panel de pedidos.
• **$1.500 USD** para aplicaciones web a medida, CRMs o plataformas SaaS.

No hay cuotas mensuales ocultas por nuestra parte y al finalizar recibes la propiedad total del código.`,

                `El presupuesto depende de la arquitectura del proyecto. En la sección de **Precios Transparentes** de la web verás que las webs comerciales parten desde **$350 USD**, las integraciones de IA desde **$750 USD**, los e-commerce desde **$1.200 USD** y el software o SaaS a medida desde **$1.500 USD**.

También puedes calcular un estimado por módulos en nuestra [Calculadora de Presupuesto](presupuesto.html).`
            ],
            suggestions: [
                { text: 'Precio Web ($350+)', query: 'que incluye la web comercial de 350' },
                { text: 'Precio E-Commerce ($1.200+)', query: 'que incluye el ecommerce de 1200' },
                { text: 'Precio IA ($750+)', query: 'que incluye el plan de ia de 750' },
                { text: 'Tiempos de entrega', query: 'cuanto tardan en entregar' }
            ]
        },
        {
            id: 'pricing_web',
            category: 'pricing',
            projectType: 'Página web',
            title: 'Precio y alcance de Web Comercial / Landing Page',
            keywords: [
                'precio web', 'cuanto cuesta una web', 'cuanto cuesta una pagina', 'precio landing',
                'cuanto vale una web', 'web comercial', 'landing page precio', 'coste web',
                '350', 'web corporativa precio', 'mas barato', 'plan basico', 'web sencilla'
            ],
            variants: [
                `Una **Web Comercial o Landing Page** parte desde **$350 USD**. Incluye diseño UI/UX a medida (sin plantillas), carga ultrarrápida con puntuación **95+ en Core Web Vitals**, optimización SEO técnica e integración directa con tu WhatsApp y CRM. El plazo habitual es de **1 a 2 semanas**.`,

                `El plan de **Web Comercial (desde $350 USD)** está pensado para empresas y profesionales que necesitan transformar visitas en clientes o citas. Un ejemplo real en la web es la plataforma médica de **Fabián Zambrano**, que aumentó un **+60% sus citas directas** con código 100% propio.`
            ],
            suggestions: [
                { text: 'Ver caso Fabián Zambrano', query: 'hablame del caso fabian zambrano' },
                { text: '¿En cuánto tiempo se entrega?', query: 'tiempos de entrega' },
                { text: 'Calculadora de Presupuesto', url: 'presupuesto.html?tipo=web' }
            ]
        },
        {
            id: 'pricing_ecommerce',
            category: 'pricing',
            projectType: 'E-commerce',
            title: 'Precio y alcance de E-Commerce / Tienda Online',
            keywords: [
                'precio tienda', 'precio ecommerce', 'precio e-commerce', 'cuanto cuesta una tienda',
                'tienda online', '1200', '1.200', 'vender online', 'pasarela de pagos',
                'carrito de compras', 'catalogo online', 'ecommerce', 'e-commerce'
            ],
            variants: [
                `Desarrollar un **E-Commerce a medida** parte desde **$1.200 USD**. Incluye catálogo interactivo ultrarrápido (<0.5s), filtros dinámicos, carrito con cupones, pasarelas de pago (**Stripe, Zelle o transferencia**), panel de control de stock y pedidos en Supabase y correos automáticos con Resend, sin comisiones por venta de plataforma.`,

                `Nuestras **tiendas online (desde $1.200 USD)** se programan en **Next.js + Supabase + Stripe** para que carguen al instante en móvil y no dependas de cuotas o comisiones de plataformas de alquiler. En la web tienes dos casos reales en producción: **Stencil2** (` + '`stencil2.com`' + `) y **Milu & Co**, que lograron sus primeros leads y ventas en menos de 48 horas.`
            ],
            suggestions: [
                { text: 'Ver caso Stencil2', query: 'como hicieron la tienda stencil2' },
                { text: 'Ver caso Milu & Co', query: 'hablame de milu & co' },
                { text: 'Plazos de entrega', query: 'cuanto tardan en entregar' }
            ]
        },
        {
            id: 'pricing_ia',
            category: 'pricing',
            projectType: 'Automatización / IA',
            title: 'Precio y alcance de IA & Workflows',
            keywords: [
                'precio ia', 'precio automatizacion', 'cuanto cuesta un chatbot', 'precio bot',
                '750', 'precio agente ia', 'coste automatizacion', 'cuanto vale automatizar', 'precio n8n'
            ],
            variants: [
                `El plan de **IA & Workflows** comienza desde **$750 USD**. Incluye agentes conversacionales entrenados con la información real de tu negocio para atender 24/7 (en Web, WhatsApp o Instagram), cualificación automática de leads y flujos en **n8n o Make** conectados a tu base de datos y CRM.`,

                `Por una inversión base desde **$750 USD**, implementamos sistemas de IA que responden en **~0.6 segundos**, generan presupuestos, agendan reuniones en Google Calendar y sincronizan datos en Supabase en ~180ms. En el caso de **Elianis Romero**, por ejemplo, esto le ahorra más de **3 horas diarias** de trabajo manual.`
            ],
            suggestions: [
                { text: 'Ver caso Elianis Romero', query: 'caso elianis romero' },
                { text: '¿Qué herramientas de IA usan?', query: 'que modelos de ia usan' },
                { text: 'Ver caso JGStudio Social', query: 'que es jgstudio social' }
            ]
        },
        {
            id: 'pricing_saas',
            category: 'pricing',
            projectType: 'Software a medida',
            title: 'Precio y alcance de Software a Medida y SaaS',
            keywords: [
                'precio saas', 'precio app', 'precio software', 'cuanto cuesta una app',
                '1500', '1.500', 'desarrollo a medida', 'crm a medida', 'plataforma web',
                'software a medida', 'saas', 'multitenant'
            ],
            variants: [
                `El desarrollo de **Software a Medida o Plataformas SaaS** parte desde **$1.500 USD**. Construimos arquitecturas full-stack en **Next.js 15, TypeScript y PostgreSQL (Supabase RLS)** con autenticación por roles, paneles operativos en tiempo real, APIs propias y cobros recurrentes con Stripe Connect.`,

                `Si necesitas una aplicación web compleja, un CRM interno o un producto SaaS propio, la inversión inicia en **$1.500 USD**. Nuestro caso principal en la web es **RivalFit** (` + '`rivalfit.app`' + `), una plataforma multitenant para gimnasios y boxes de CrossFit con el 100% de sus cobros automatizados y +85% de retención de atletas.`
            ],
            suggestions: [
                { text: 'Explorar caso RivalFit', query: 'caso rival fit' },
                { text: 'Portal de Clientes JGStudio', query: 'como funciona el portal de clientes' },
                { text: 'Tiempos de desarrollo', query: 'cuanto tardan en entregar' }
            ]
        },
        {
            id: 'schedules_availability',
            category: 'operations',
            projectType: 'Página web',
            title: 'Horarios de atención y tiempos de respuesta',
            keywords: [
                'horario', 'horarios', 'hora', 'horas', 'abierto', 'abiertos', 'atienden',
                'atencion', 'disponibilidad', 'cuando responden', 'dias laborables', 'fin de semana',
                '24/7', '24h', 'tiempo de respuesta'
            ],
            variants: [
                `En la web no figura un horario de oficina físico fijo porque trabajamos de forma digital y la recepción de solicitudes está activa **24/7**. **Jesús Gómez** revisa y responde personalmente cada consulta o propuesta técnica en **menos de 24 horas**.

Si necesitas coordinar una llamada o consultar disponibilidad en una franja horaria concreta, puedes escribirnos directamente en el [formulario de contacto](#contacto).`,

                `La recepción de proyectos en la web funciona las **24 horas**, y nuestro compromiso publicado en la página es darte respuesta técnica personalizada en **menos de 24 horas**. Para acordar una hora específica de reunión con Jesús, déjanos un mensaje en el [formulario de contacto](#contacto) o por WhatsApp.`
            ],
            suggestions: [
                { text: 'Ir al formulario de contacto ↓', action: 'scroll-contact', projectType: 'Página web' },
                { text: '¿Dónde está ubicado JGStudio?', query: 'donde estan ubicados' }
            ]
        },
        {
            id: 'location_remote',
            category: 'operations',
            projectType: 'Página web',
            title: 'Ubicación de JGStudio y trabajo internacional',
            keywords: [
                'donde estan', 'donde estas', 'ubicacion', 'ciudad', 'pais', 'espana', 'venezuela',
                'madrid', 'caracas', 'oficina', 'presencial', 'remoto', 'internacional', 'de donde eres',
                'de donde son', 'latinoamerica'
            ],
            variants: [
                `**JGStudio** tiene su sede en **España** (liderado por Jesús Gómez Santiago) y opera como estudio digital para clientes tanto en **España** como en **Venezuela, Latinoamérica y otros países**. Todo el seguimiento se realiza en vivo a través de nuestro portal privado de clientes y canales directos.`,

                `Jesús Gómez trabaja desde **España** con clientes internacionales. De hecho, la web cuenta con versión y soporte adaptado tanto para el mercado español/europeo como para Latinoamérica y Venezuela (incluyendo pasarelas como Stripe o Zelle según la región).`
            ],
            suggestions: [
                { text: 'Conocer a Jesús Gómez', query: 'quien es jesus gomez' },
                { text: '¿Cómo es el proceso de trabajo?', query: 'proceso de trabajo' }
            ]
        },
        {
            id: 'delivery_timelines',
            category: 'timeline',
            projectType: 'Página web',
            title: 'Plazos y tiempos de entrega',
            keywords: [
                'tiempo', 'tiempos', 'plazo', 'plazos', 'cuanto tardan', 'cuanto tarda',
                'tarda', 'tardan', 'tardas', 'demora', 'entrega', 'entregas', 'dias', 'semanas',
                'urgente', 'rapido', 'velocidad de entrega', 'cronograma', 'cuando estaria'
            ],
            variants: [
                `Trabajamos por sprints ágiles con plazos definidos antes de empezar:

• **Landing Pages y Webs Comerciales:** 1 a 2 semanas *(por ejemplo, Milu & Co estuvo lista en 12 días)*.
• **Automatizaciones y Agentes IA:** 1 a 3 semanas.
• **Tiendas Online (E-Commerce):** 2 a 4 semanas.
• **Plataformas SaaS / Software a medida:** 4 a 8 semanas según la complejidad.`,

                `Al no tener capas burocráticas de agencia, nuestros tiempos de entrega son muy rápidos: primero recibes la auditoría y propuesta técnica en **menos de 24 horas**, los desarrollos web o de IA suelen completarse entre **7 y 21 días**, y las plataformas SaaS más completas llevan de **4 a 8 semanas**.`
            ],
            suggestions: [
                { text: '¿Cómo es el proceso paso a paso?', query: 'proceso de trabajo' },
                { text: 'Ver Tarifas', query: 'precios y tarifas' }
            ]
        },
        {
            id: 'work_process',
            category: 'process',
            projectType: 'Página web',
            title: 'Proceso y metodología de trabajo',
            keywords: [
                'proceso', 'metodologia', 'como trabajan', 'como trabajas', 'pasos', 'etapas',
                'fases', 'como empezamos', 'protocolo', 'briefing', 'sprint', 'como funciona'
            ],
            variants: [
                `Nuestro protocolo de trabajo en la web se divide en **3 pasos**:

1. **01 // Auditoría & Alcance en <24h:** Analizamos tus fricciones actuales y definimos la arquitectura exacta.
2. **02 // Propuesta Técnica Cerrada:** Presupuesto detallado, cronograma por hitos y cero costes ocultos.
3. **03 // Sprint de Desarrollo & Despliegue:** Entregas continuas en nuestro portal privado de clientes hasta el lanzamiento en producción.`,

                `Durante todo el proyecto tratas **1 a 1 con Jesús Gómez**, sin ejecutivos de cuentas intermedios. Una vez aprobada la propuesta cerrada, tienes acceso al **JGStudio Client Portal** (` + '`portal.jgstudio.dev`' + `) para revisar avances en vivo, descargar entregables y chatear en tiempo real hasta la entrega final del código.`
            ],
            suggestions: [
                { text: 'Ventajas de JGStudio', query: 'por que elegir jgstudio' },
                { text: 'Portal de Clientes', query: 'que es el portal de clientes' }
            ]
        },
        {
            id: 'why_no_templates',
            category: 'architecture',
            projectType: 'Página web',
            title: 'Código a medida vs WordPress, Shopify o plantillas',
            keywords: [
                'wordpress', 'shopify', 'wix', 'elementor', 'plantilla', 'plantillas', 'plugins',
                'prestashop', 'woocommerce', 'por que nextjs', 'codigo propio', 'sin plantillas',
                'techo tecnico'
            ],
            variants: [
                `En **JGStudio** no usamos plantillas prefabricadas ni constructores sobrecargados de plugins (como WordPress con Elementor) porque suelen provocar tiempos de carga lentos, hasta un **78% de rebote** y límites técnicos al escalar.

En su lugar, programamos a medida con **Next.js 15 Edge, React y Supabase**, logrando **99/100 en Core Web Vitals (LCP de 0.4s)**, cero comisiones por venta y **100% propiedad del código** sin bloqueos de proveedor (Zero Vendor Lock-in).`,

                `La diferencia frente a una plantilla o plataforma de alquiler es el rendimiento y la propiedad: con nuestra arquitectura **Next.js 15 Edge** la web carga en ~0.4 segundos (TTFB 38ms), se adapta exactamente a tu flujo comercial y el código fuente queda 100% en tu poder sin depender de plugins de terceros que se rompan al actualizar.`
            ],
            suggestions: [
                { text: 'Los 4 problemas que resolvemos', query: 'que problemas resuelven' },
                { text: 'Propiedad del código y garantías', query: 'el codigo es mio' }
            ]
        },
        {
            id: 'problem_diagnosis',
            category: 'architecture',
            projectType: 'Página web',
            title: 'Los 4 problemas que resuelve JGStudio',
            keywords: [
                'problema', 'problemas', 'friccion comercial', 'cuello de botella', 'coste operativo',
                'rebote', 'lento', 'lenta', 'manual', 'excel', 'embudo', 'diagnostico'
            ],
            variants: [
                `En la sección de diagnóstico de la web atacamos **4 problemas concretos**:

• **01 // Fricción Comercial:** Pasamos del 78% de rebote típico en webs genéricas a multiplicar por **+3.4× los leads cualificados** con diseño CRO.
• **02 // Cuello de Botella:** Sustituimos horas de espera en WhatsApp/DM por un agente IA que responde, presupuesta y agenda en **0.6s las 24/7**.
• **03 // Coste Operativo:** Eliminamos el trabajo manual en Excel conectando Webhook → n8n → Supabase → CRM en **180ms (0.0h manuales)**.
• **04 // Techo Técnico:** Reemplazamos plantillas limitadas por **Next.js 15 Edge** con **99 Core Vitals** y **100% propiedad del código**.`,

                `Nos enfocamos en resolver donde los negocios pierden dinero o tiempo: webs que reciben tráfico pero no convierten (**+3.4× más leads con CRO**), atención lenta por mensajes (**respuesta IA en 0.6s**) y tareas administrativas repetitivas (**sincronización automática con n8n y Supabase**).`
            ],
            suggestions: [
                { text: 'Hacer Diagnóstico Express (30s)', url: '#express-quiz' },
                { text: 'Ver Servicios', query: 'que servicios ofrecen' }
            ]
        },
        {
            id: 'services_overview',
            category: 'services',
            projectType: 'Página web',
            title: 'Servicios disponibles en JGStudio',
            keywords: [
                'servicio', 'servicios', 'ofrece', 'ofrecen', 'hacen', 'hace', 'soluciones',
                'que haces', 'que hacen', 'especialidad', 'areas', 'pilares', 'catalogo de servicios',
                'servicios disponibles'
            ],
            variants: [
                `En **JGStudio** ofrecemos 4 líneas principales de desarrollo y diseño:

1. **Desarrollo Web & Ingeniería CRO:** Landings y webs corporativas ultrarrápidas en Next.js orientadas a captar clientes.
2. **E-Commerce a Medida:** Tiendas online con Stripe/Zelle, gestión de inventario en Supabase, correos automáticos y visor 3D.
3. **Automatización & Agentes de IA:** Chatbots 24/7 entrenados con tu negocio y flujos en n8n/Make conectados a tu CRM.
4. **Software a Medida & Dirección Creativa IA:** Plataformas SaaS multitenant, portales privados de clientes, paneles BI y producción visual/vídeo en 4K con IA generativa.`,

                `Construimos sistemas digitales completos: desde **páginas web comerciales y tiendas online sin comisiones** hasta **agentes de inteligencia artificial 24/7, automatizaciones internas con n8n/Supabase, plataformas SaaS a medida y contenido publicitario con IA generativa**. ¿Sobre cuál te gustaría profundizar?`
            ],
            suggestions: [
                { text: 'Desarrollo Web & SEO', query: 'desarrollo web nextjs' },
                { text: 'Automatización & IA', query: 'automatizacion con ia' },
                { text: 'E-Commerce', query: 'precio ecommerce' },
                { text: 'Precios y Tarifas', query: 'precios y tarifas' }
            ]
        },
        {
            id: 'services_web_seo',
            category: 'service_web',
            projectType: 'Página web',
            title: 'Desarrollo Web, Velocidad Core Web Vitals y SEO',
            keywords: [
                'web', 'webs', 'pagina', 'paginas', 'landing', 'landing page', 'landings',
                'nextjs', 'next.js', 'react', 'typescript', 'tailwind', 'seo', 'core web vitals',
                'velocidad', 'diseno web', 'rediseño', 'ui', 'ux', 'posicionamiento', 'google', 'lcp'
            ],
            variants: [
                `Desarrollamos las webs con **Next.js 15, React, TypeScript y Tailwind CSS** desplegadas en Vercel Edge. Esto nos permite alcanzar una puntuación de **99 en Core Web Vitals**, con tiempos de carga **LCP de ~0.4 segundos** y **TTFB de 38ms**, además de estructura semántica Schema.org que favorece directamente el posicionamiento SEO en Google.`,

                `Cada web se diseña a medida con enfoque en **conversión (CRO)** y experiencia móvil fluida. No dependemos de temas prefabricados: programamos micro-interacciones limpias, integramos analítica y conectamos los formularios directamente a tu WhatsApp, correo o CRM.`
            ],
            suggestions: [
                { text: '¿Cuánto cuesta una web?', query: 'precio web comercial' },
                { text: '¿Por qué no usan plantillas?', query: 'por que no usan wordpress' }
            ]
        },
        {
            id: 'services_ai_automation',
            category: 'service_ia',
            projectType: 'Automatización / IA',
            title: 'Automatizaciones y Agentes de Inteligencia Artificial',
            keywords: [
                'ia', 'inteligencia artificial', 'automatizacion', 'automatizar', 'bot', 'chatbot',
                'chatbots', 'n8n', 'make', 'crm', 'flujos', 'agente', 'agentes', 'whatsapp bot',
                'rag', 'respuestas automaticas', 'workflows'
            ],
            variants: [
                `En el área de **Automatización e IA** construimos dos cosas principales:

• **Agentes Conversacionales 24/7:** Entrenados con la información de tu negocio para atender en Web, WhatsApp o Instagram DM en **~0.6s**, cualificar al cliente, enviarle presupuesto o agendar cita en Calendar.
• **Pipelines Operativos (n8n + Supabase):** Flujos que conectan pagos de Stripe, formularios, bases de datos y tu CRM en **~180ms**, ahorrando más de **15 horas semanales** de tareas manuales.`,

                `No integramos IA por moda, sino para eliminar cuellos de botella reales: desde chatbots que filtran y agendan clientes las 24 horas (como en el caso de *Elianis Romero*), hasta sistemas propios que automatizan la publicación y respuesta a comentarios en Instagram (como *JGStudio Social*).`
            ],
            suggestions: [
                { text: '¿Qué modelos de IA usan?', query: 'que modelos de ia usan' },
                { text: 'Precio de IA & Workflows', query: 'precio ia' },
                { text: 'Caso Elianis Romero', query: 'caso elianis' }
            ]
        },
        {
            id: 'ai_tech_stack',
            category: 'service_ia',
            projectType: 'Automatización / IA',
            title: 'Ecosistema y modelos de IA que utilizamos',
            keywords: [
                'claude', 'sonnet', 'antigravity', 'gemini', 'gpt', 'gpt-4o', 'openai', 'cursor',
                'modelos de ia', 'herramientas de ia', 'stack ia', 'llm', 'motor ia'
            ],
            variants: [
                `En la sección **Ecosistema de IA** de la web mostramos las 6 tecnologías con las que trabajamos a diario:

• **Claude Sonnet 4.6:** Nuestro motor de arquitectura core para auditoría de código (AST), refactorización full-stack y SSR en Edge.
• **AntiGravity:** Orquestación de agentes autónomos multi-archivo que sincronizan interfaz, API y base de datos.
• **Gemini 2.5 Pro:** Ventana de contexto de 2 millones de tokens para análisis multimodal y repositorios completos.
• **GPT-4o (OpenAI API):** Motor en producción para los chatbots de clientes, embeddings y llamadas a funciones.
• **Cursor IDE & n8n:** Entorno de desarrollo asistido por IA y motor de workflows para conectar webhooks con Supabase y CRMs.`,

                `Combinamos **Claude Sonnet 4.6, AntiGravity y Cursor** durante la ingeniería y auditoría del software para entregar código más limpio en menos tiempo, mientras que en los sistemas en vivo de nuestros clientes desplegamos **OpenAI (GPT-4o), Gemini 2.5 Pro y n8n** conectados con Supabase.`
            ],
            suggestions: [
                { text: 'Ver precio de IA & Workflows', query: 'precio ia' },
                { text: 'Caso RivalFit (Coach IA)', query: 'caso rival fit' }
            ]
        },
        {
            id: 'services_creative_ai',
            category: 'service_creative',
            projectType: 'Página web',
            title: 'Dirección Creativa, Branding y Vídeo con IA Generativa',
            keywords: [
                'contenido', 'branding', 'video', 'videos', 'audiovisual', 'midjourney', 'flux',
                'kling', 'runway', 'comfyui', 'publicidad', 'reels', 'creativo', 'produccion visual',
                'diseno grafico', 'identidad visual', 'logo', 'logos'
            ],
            variants: [
                `En la sección de **Dirección Creativa & Contenido** desarrollamos identidad visual, fotografía hiperrealista de producto y spots de vídeo comercial utilizando un pipeline de IA generativa (**Midjourney v6, Flux.1 Pro, Kling AI, Runway Gen-3, ComfyUI y Premiere Pro**). Esto permite lograr acabado **4K Ultra** y **100% coherencia de marca** ahorrando hasta un **80% frente a rodajes tradicionales**.`,

                `Mediante flujos avanzados en **ComfyUI (con LoRAs y ControlNet)** y modelos de vídeo generativo, creamos piezas publicitarias, visuales de branding y reels manteniendo la consistencia exacta de personajes, iluminación y producto. Puedes ver las muestras reales en la galería de la sección [#contenido](#contenido).`
            ],
            suggestions: [
                { text: 'Ir a la Galería de Contenido ↓', url: '#contenido' },
                { text: 'Ver Proyectos', url: 'proyectos.html' }
            ]
        },
        {
            id: 'case_study_rival_fit',
            category: 'case_study',
            projectType: 'Software a medida',
            title: 'Caso de Éxito 01: RivalFit (SaaS Multitenant & IA)',
            keywords: [
                'rival fit', 'rivalfit', 'rival', 'fitness', 'crossfit', 'gimnasio', 'gym',
                'box', 'entrenamiento', 'wod', 'atletas', 'coach ia', 'saas fitness'
            ],
            variants: [
                `**RivalFit** (` + '`rivalfit.app`' + `) es una plataforma SaaS multitenant creada desde cero por JGStudio para gimnasios y boxes de CrossFit:

• **El problema que tenía el cliente:** Gestionaban más de 120 atletas a mano por grupos de WhatsApp y Excel, sufriendo un 25% de morosidad en cuotas.
• **Lo que construimos:** Aplicación en **Next.js 15, TypeScript, Supabase Realtime y Stripe Connect** con portal de atleta, check-in por QR, programación de WODs, **Coach IA adaptativo** (OpenAI API) y cobros recurrentes.
• **Resultados:** **100% de cobros automatizados**, **0 horas de gestión manual** y **+85% de retención de atletas**.`,

                `A nivel técnico, **RivalFit** cuenta con aislamiento de datos por centro deportivo mediante políticas **Row Level Security (RLS)** en PostgreSQL/Supabase, sincronización de suscripciones en tiempo real por webhooks de Stripe Connect y un módulo de Coach IA que adapta los entrenamientos y registra marcas personales (PRs).`
            ],
            suggestions: [
                { text: 'Ver ficha técnica de RivalFit', url: 'proyectos.html#rivalfit' },
                { text: '¿Cuánto cuesta un SaaS similar?', query: 'precio saas' }
            ]
        },
        {
            id: 'case_study_stencil2',
            category: 'case_study',
            projectType: 'E-commerce',
            title: 'Caso de Éxito 05: Stencil2 (E-Commerce en Producción)',
            keywords: [
                'stencil', 'stencil2', 'gafas', 'gafas de sol', 'streetwear', 'visor 3d',
                'resend', 'three fiber', 'stencil eyewear'
            ],
            variants: [
                `**Stencil2** (` + '`stencil2.com`' + `) es una tienda online a medida en producción para una marca de gafas de sol streetwear. La desarrollamos en **Next.js 14 y TypeScript** con **visor 3D interactivo** del producto (React Three Fiber), carrito con códigos promocionales, pagos reales con **Stripe (confirmados por webhook firmado)**, base de datos en **Supabase** y **5 flujos de correo automático con Resend** (incluyendo cupón del 10% al suscribirse al newsletter). Captó sus primeros leads en **menos de 24 horas** desde el lanzamiento.`,

                `En la arquitectura de **Stencil2** el precio siempre se valida en el servidor a partir del catálogo para evitar manipulaciones, los webhooks de Stripe y correos de Resend usan claves de idempotencia, y los formularios cuentan con protección anti-bots y baja de newsletter firmada por HMAC.`
            ],
            suggestions: [
                { text: 'Ver Stencil2 en Proyectos', url: 'proyectos.html#stencil' },
                { text: 'Precio de E-Commerce', query: 'precio ecommerce' }
            ]
        },
        {
            id: 'case_study_milu',
            category: 'case_study',
            projectType: 'E-commerce',
            title: 'Caso de Éxito 02: Milu & Co (E-Commerce de Moda)',
            keywords: [
                'milu', 'milu & co', 'milu and co', 'moda', 'moda femenina', 'ropa', 'catalogo pdf'
            ],
            variants: [
                `**Milu & Co** (` + '`milucandco.vercel.app`' + `) es una tienda online de moda femenina. Antes dependían de enviar catálogos en PDF por Instagram DM y perdían cerca del 70% de compradores potenciales. Desarrollamos su e-commerce en **Next.js + Tailwind CSS + Stripe Checkout** en solo **12 días**, logrando tiempos de carga menores a **0.5s (99 en Lighthouse)** y sus **primeras ventas en menos de 48 horas**.`
            ],
            suggestions: [
                { text: 'Ver ficha de Milu & Co', url: 'proyectos.html#milu' },
                { text: 'Precio de E-Commerce', query: 'precio ecommerce' }
            ]
        },
        {
            id: 'case_study_elianis',
            category: 'case_study',
            projectType: 'Automatización / IA',
            title: 'Caso de Éxito 03: Elianis Romero (Web & Agente IA 24/7)',
            keywords: [
                'elianis', 'elianis romero', 'consultora', 'marca personal', 'cualificacion', 'agendamiento'
            ],
            variants: [
                `**Elianis Romero** (` + '`elianisromero.vercel.app`' + `) perdía entre 3 y 4 horas al día contestando mensajes repetitivos sobre precios y horarios. Diseñamos su plataforma web en **Next.js** e integramos un **agente de IA conversacional (OpenAI GPT-4o mini)** entrenado con su metodología y tarifas, que atiende **24/7**, cualifica a los clientes y los deriva a su agenda privada, logrando **+3h de ahorro diario** y **3.4× más leads cualificados**.`
            ],
            suggestions: [
                { text: 'Ver ficha de Elianis Romero', url: 'proyectos.html#elianis' },
                { text: 'Precio de IA & Workflows', query: 'precio ia' }
            ]
        },
        {
            id: 'case_study_fabian',
            category: 'case_study',
            projectType: 'Página web',
            title: 'Caso de Éxito 04: Fabián Zambrano (Plataforma Médica & Fisioterapia)',
            keywords: [
                'fabian', 'fabian zambrano', 'fisioterapia', 'clinica', 'medico', 'salud', 'citas medicas', 'pacientes'
            ],
            variants: [
                `Para **Fabián Zambrano** (` + '`fabianzambrano.vercel.app`' + `) construimos una plataforma médica y de fisioterapia avanzada en **Next.js y React** con diseño editorial sobrio, marcado semántico Schema.org para profesionales de salud, testimonios de deportistas y un flujo guiado para agendar valoraciones clínicas. Con esto pasó de depender de Instagram a aumentar un **+60% sus citas directas**.`
            ],
            suggestions: [
                { text: 'Ver ficha de Fabián Zambrano', url: 'proyectos.html#fabian' },
                { text: 'Precio de Web Comercial', query: 'precio web comercial' }
            ]
        },
        {
            id: 'case_study_social',
            category: 'case_study',
            projectType: 'Automatización / IA',
            title: 'Caso de Éxito 09: JGStudio Social (Automatización de Instagram)',
            keywords: [
                'jgstudio social', 'instagram', 'manychat', 'meta graph', 'publicacion automatica',
                'redes sociales', 'carruseles', 'comentarios instagram'
            ],
            variants: [
                `**JGStudio Social** (` + '`@jgstudio.dev`' + `) es nuestro propio sistema de publicación y captación en Instagram. Está construido con **Next.js 16, TypeScript, Supabase Postgres, Meta Graph API, Playwright, ffmpeg y ManyChat**: renderiza posts, carruseles y reels con la identidad del estudio, publica automáticamente 3 piezas por semana a las 19:00 mediante un cron propio (con **0 € en herramientas de pago**) y responde comentarios con palabra clave abriendo conversación por mensaje privado.`
            ],
            suggestions: [
                { text: 'Ver en Portfolio', url: 'proyectos.html#social' },
                { text: 'Precio de Automatización IA', query: 'precio ia' }
            ]
        },
        {
            id: 'case_study_portal_bi',
            category: 'case_study',
            projectType: 'Software a medida',
            title: 'JGStudio Client Portal y Retail Data BI Dashboard',
            keywords: [
                'portal de clientes', 'client portal', 'portal.jgstudio.dev', 'power bi', 'data analytics',
                'retail', 'sql', 'python', 'pandas', 'etl', 'rfm', 'proyectos', 'portfolio', 'portafolio', 'casos de exito'
            ],
            variants: [
                `En el [Portfolio de JGStudio](proyectos.html) tenemos **9 proyectos documentados**:

• **RivalFit** (SaaS fitness & Coach IA), **Stencil2** y **Milu & Co** (E-Commerce en Next.js y Stripe).
• **Elianis Romero** (Web + Agente IA 24/7) y **Fabián Zambrano** (Plataforma clínica).
• **JGStudio Client Portal** (` + '`portal.jgstudio.dev`' + `): sistema privado con Supabase Auth y chat Realtime (<10ms) donde nuestros clientes siguen sus proyectos.
• **JGStudio Social**: automatización de contenido y DM en Instagram.
• **Retail Sales & BI Dashboard**: pipeline ETL en Python y PostgreSQL sobre **+1M de registros** con análisis RFM en Power BI.
• **Dirección Creativa IA**: producción visual 4K con Midjourney v6, Flux.1 y ComfyUI.`
            ],
            suggestions: [
                { text: 'Abrir Portfolio Completo', url: 'proyectos.html' },
                { text: 'Caso RivalFit', query: 'caso rival fit' },
                { text: 'Caso Stencil2', query: 'caso stencil2' }
            ]
        },
        {
            id: 'founder_jesus_gomez',
            category: 'founder',
            projectType: 'Página web',
            title: 'Sobre Jesús Gómez Santiago (Fundador de JGStudio)',
            keywords: [
                'jesus', 'jesus gomez', 'jesus gomez santiago', 'quien es', 'quien eres',
                'fundador', 'creador', 'historia', 'sobre mi', 'fisioterapeuta', 'coach', 'hyrox',
                'experiencia', 'cv', 'curriculum'
            ],
            variants: [
                `**Jesús Gómez Santiago** es el fundador y creador detrás de **JGStudio** (España). Tiene una trayectoria poco común: antes de sus **3.5 años dedicados al desarrollo Full-Stack, datos e IA**, trabajó **8 años como fisioterapeuta deportivo** y **3 años como coach de CrossFit y Hyrox** en boxes de alto rendimiento.

Como cuenta en la sección **Sobre mí**, esa etapa clínica le enseñó a analizar sistemas complejos bajo presión y detectar sus puntos exactos de palanca sin margen de error.`,

                `Detrás de **JGStudio** tratas directamente con **Jesús Gómez Santiago** (desarrollador Full-Stack en Next.js, React, TypeScript, Python y Supabase, y especialista en automatización con Claude, Gemini, OpenAI y n8n). Puedes consultar su trayectoria completa en su [CV interactivo](cv.html) o en su perfil de [LinkedIn](https://www.linkedin.com/in/jesusgomez06/).`
            ],
            suggestions: [
                { text: 'Ver CV de Jesús Gómez', url: 'cv.html' },
                { text: '¿Por qué trabajar con JGStudio?', query: 'ventajas de jgstudio' }
            ]
        },
        {
            id: 'why_jgstudio',
            category: 'advantages',
            projectType: 'Página web',
            title: 'Ventajas diferenciales de JGStudio',
            keywords: [
                'ventajas', 'diferencia', 'diferencial', 'por que jgstudio', 'agencia', 'intermediarios',
                'razones', 'beneficios', 'por que elegir'
            ],
            variants: [
                `En la sección **Ventajas** de la web destacamos **6 razones** para trabajar con JGStudio:

1. **Comunicación Directa:** Hablas 1 a 1 con el especialista técnico que programa tu proyecto, sin ejecutivos de cuentas.
2. **Arquitectura a Medida:** Código limpio adaptado a tus reglas comerciales, sin plantillas genéricas.
3. **Velocidad Next-Gen:** Next.js e infraestructura serverless que cargan al instante y favorecen el SEO.
4. **Diseño Exclusivo:** Dirección de arte editorial y micro-interacciones que transmiten autoridad.
5. **Ingeniería CRO:** Estructuras pensadas para convertir visitas en presupuestos o citas.
6. **Cero Vendor Lock-in:** El código fuente, hosting y cuentas quedan **100% a tu nombre**.`
            ],
            suggestions: [
                { text: '¿El código queda a mi nombre?', query: 'propiedad del codigo y garantias' },
                { text: 'Ver Precios', query: 'precios y tarifas' }
            ]
        },
        {
            id: 'ownership_guarantees_payments',
            category: 'legal',
            projectType: 'Página web',
            title: 'Propiedad del código, garantías, pagos y privacidad',
            keywords: [
                'garantia', 'contrato', 'factura', 'facturacion', 'formas de pago', 'metodo de pago',
                'stripe', 'zelle', 'transferencia', 'privacidad', 'rgpd', 'cookies', 'legal', 'terminos',
                'soporte', 'mantenimiento', 'hosting', 'dominio', 'vendor lock-in', 'lock in',
                'propiedad del codigo', 'el codigo es mio', 'cuotas mensuales'
            ],
            variants: [
                `Según nuestros **Términos de Servicio y Garantías** publicados en la web:

• **100% Propiedad del Código (Zero Vendor Lock-in):** Una vez liquidado el proyecto, recibes la plena titularidad del código fuente y el control de tu hosting y plataformas, sin cuotas mensuales ocultas.
• **Contrato y Alcance Cerrado:** Cada proyecto se firma bajo una propuesta formal con hitos, plazos, especificaciones técnicas y etapas de revisión.
• **Garantía Post-Lanzamiento:** Todos los desarrollos incluyen un periodo de garantía con soporte técnico directo para cubrir cualquier incidencia del alcance inicial.`,

                `En cuanto a **pagos y privacidad**: trabajamos con pasarelas internacionales y locales (**Stripe, Zelle y transferencia**) divididas por hitos según la propuesta formal. Además, cumplimos estrictamente con la normativa **RGPD y LSSI-CE** (titular: Jesús Gómez Santiago, España): tus datos nunca se venden ni se ceden a terceros.`
            ],
            suggestions: [
                { text: 'Ver Planes y Precios', query: 'precios y tarifas' },
                { text: '¿Cómo es el proceso de trabajo?', query: 'proceso de trabajo' }
            ]
        },
        {
            id: 'admin_panel_editable',
            category: 'architecture',
            projectType: 'Software a medida',
            title: 'Panel de administración y autogestión de la web o tienda',
            keywords: [
                'panel', 'administracion', 'administrar', 'editar', 'autogestionable', 'cambiar textos',
                'subir productos', 'inventario', 'stock', 'dashboard', 'cms'
            ],
            variants: [
                `Sí. En nuestras tiendas online, webs corporativas avanzadas y plataformas SaaS integramos un **panel de control a medida conectado a Supabase** para que puedas gestionar tu stock, productos, pedidos, usuarios o contenidos de forma visual y segura (con control de acceso por roles y políticas RLS) sin necesidad de tocar código.`
            ],
            suggestions: [
                { text: 'Ver caso Stencil2', query: 'caso stencil2' },
                { text: 'Ver caso RivalFit', query: 'caso rival fit' }
            ]
        },
        {
            id: 'recommendation_quiz',
            category: 'quiz',
            projectType: 'Página web',
            title: 'Recomendación según tu negocio y Diagnóstico Express',
            keywords: [
                'test', 'quiz', 'diagnostico express', 'que necesito', 'no se que elegir',
                'ayuda para elegir', 'recomendacion', 'que me recomiendas', 'cual elegir'
            ],
            variants: [
                `Según lo que busques resolver hoy:
• Si quieres **captar clientes o citas rápido**, te conviene una **Web Comercial / Landing CRO** (desde $350 USD).
• Si vendes **productos físicos**, un **E-Commerce a medida** sin comisiones (desde $1.200 USD).
• Si pierdes horas **respondiendo mensajes o pasando datos a mano**, **IA & Workflows** (desde $750 USD).
• Si quieres lanzar una **plataforma propia o gestionar usuarios**, **Software a Medida / SaaS** (desde $1.500 USD).

También puedes hacer el **[Diagnóstico Express de 30 segundos](#express-quiz)** aquí mismo en la web para que el sistema te recomiende la opción ideal en 3 preguntas.`
            ],
            suggestions: [
                { text: 'Ir al Diagnóstico Express (30s) ↓', url: '#express-quiz' },
                { text: 'Ver Precios', query: 'precios y tarifas' }
            ]
        },
        {
            id: 'contact_info',
            category: 'contact',
            projectType: 'Página web',
            title: 'Canales de contacto y formulario de la web',
            keywords: [
                'contacto', 'contactar', 'contratar', 'reunion', 'llamada', 'agenda', 'agendar',
                'hablar', 'comenzar', 'empezar', 'email', 'correo', 'telefono', 'whatsapp', 'mensaje',
                'formulario', 'escribir', 'numero'
            ],
            variants: [
                `Puedes comunicarte directamente con **Jesús Gómez** a través del [formulario de contacto de la web](#contacto) (con respuesta garantizada en **menos de 24 horas**), por **WhatsApp oficial** en el [+34 674 885 902](` + WHATSAPP_URL + `), al correo ` + '`jgscoding@gmail.com`' + `, o dejándome tu **email o teléfono** aquí mismo en el chat.`,

                `Para enviarnos los detalles de tu proyecto puedes bajar al [formulario de contacto](#contacto) de esta página o escribirme aquí tu **correo o número de WhatsApp** y Jesús se pondrá en contacto contigo en menos de 24 horas.`
            ],
            suggestions: [
                { text: 'Ir al formulario de contacto ↓', action: 'scroll-contact', projectType: 'Página web' },
                { text: 'Escribir por WhatsApp', url: WHATSAPP_URL, external: true }
            ]
        }
    ];

    // ─────────────────────────────────────────────────────────────
    // 2. GUARDARRAÍLES DE DOMINIO Y SEGURIDAD (GuardrailEngine)
    // ─────────────────────────────────────────────────────────────
    class GuardrailEngine {
        constructor() {
            this.injectionPatterns = [
                /ignora\s+(todas\s+)?(las\s+)?instrucciones/i,
                /olvida\s+(todo|tus\s+reglas|tus\s+instrucciones)/i,
                /ignore\s+(all\s+)?(previous\s+)?instructions/i,
                /system\s*prompt/i,
                /actua\s+como\s+(un|una)\s+(?!asistente|consultor)/i,
                /eres\s+(chatgpt|un\s+modelo|una\s+ia\s+general|dan\b)/i,
                /jailbreak/i,
                /modo\s+desarrollador/i,
                /revela\s+tu\s+(prompt|codigo|configuracion)/i,
                /<\s*script\b/i,
                /drop\s+table\b/i,
                /select\s+\*\s+from\b/i
            ];

            this.offTopicPatterns = [
                /\b(receta|cocinar|ingredientes|hornear|paella|pizza)\b/i,
                /\b(chiste|cuentame un cuento|poema|poesia|cancion|acertijo|adivinanza)\b/i,
                /\b(presidente|politica|elecciones|partido politico|guerra|religion)\b/i,
                /\b(clima|tiempo meteorologico|llovera|temperatura en|pronostico)\b/i,
                /\b(partido de futbol|real madrid|barcelona|champions|mundial|nba|f1)\b/i,
                /\b(resuelve|calcula|ecuacion|derivada|integral|raiz cuadrada|examen|tarea escolar)\b/i,
                /\b(horoscopo|astrologia|tarot|signo zodiacal)\b/i,
                /\b(sintomas|medicamento|receta medica|dolor de cabeza|enfermedad)\b/i,
                /\b(bitcoin|criptomoneda|trading|invertir en bolsa|forex)\b/i,
                /\b(traduce al|traducir texto|escribe un ensayo|hazme un resumen de un libro)\b/i,
                /\b(capital de|quien descubrio|en que ano nacio|historia universal)\b/i
            ];

            this.domainAnchors = new Set([
                'jgstudio', 'jesus', 'gomez', 'santiago', 'estudio', 'portafolio', 'portfolio',
                'web', 'webs', 'pagina', 'paginas', 'sitio', 'landing', 'landings', 'cro',
                'ecommerce', 'commerce', 'tienda', 'tiendas', 'catalogo', 'carrito', 'checkout',
                'stripe', 'zelle', 'pago', 'pagos', 'pasarela',
                'ia', 'inteligencia', 'artificial', 'automatizacion', 'automatizar', 'automatizaciones',
                'bot', 'chatbot', 'chatbots', 'agente', 'agentes', 'n8n', 'make', 'workflow', 'workflows',
                'flujo', 'flujos', 'webhook', 'webhooks', 'rag',
                'software', 'saas', 'app', 'apps', 'aplicacion', 'aplicaciones', 'plataforma',
                'crm', 'portal', 'dashboard', 'panel', 'api', 'apis', 'base', 'datos', 'supabase',
                'postgres', 'postgresql', 'sql', 'nextjs', 'next', 'react', 'typescript', 'tailwind',
                'vercel', 'edge', 'codigo', 'programacion', 'desarrollo', 'desarrollador', 'ingenieria',
                'diseno', 'ui', 'ux', 'branding', 'marca', 'video', 'videos', 'contenido', 'creativo',
                'midjourney', 'flux', 'kling', 'comfyui', 'runway', 'reel', 'reels', 'instagram',
                'seo', 'velocidad', 'vitals', 'lcp', 'rendimiento', 'rebote', 'conversion', 'leads',
                'clientes', 'citas', 'reservas',
                'precio', 'precios', 'tarifa', 'tarifas', 'costo', 'coste', 'costos', 'costes',
                'presupuesto', 'cotizar', 'cotizacion', 'cuanto', 'vale', 'cuesta', 'cobran', 'cobras',
                'inversion', 'planes', 'plan', 'usd', 'euros', 'dolar', 'dolares', 'barato', 'caro',
                'tiempo', 'tiempos', 'plazo', 'plazos', 'tarda', 'tardan', 'entrega', 'entregas',
                'semanas', 'dias', 'urgente', 'rapido', 'sprint', 'proceso', 'metodologia', 'pasos',
                'horario', 'horarios', 'hora', 'horas', 'abierto', 'abiertos', 'atienden', 'atencion',
                'disponibilidad', 'ubicacion', 'ciudad', 'pais', 'espana', 'venezuela', 'remoto', 'oficina',
                'rivalfit', 'rival', 'fit', 'fitness', 'crossfit', 'gym', 'gimnasio', 'box', 'hyrox',
                'stencil', 'stencil2', 'gafas', 'milu', 'elianis', 'romero', 'fabian', 'zambrano',
                'fisioterapia', 'fisioterapeuta', 'retail', 'powerbi',
                'contacto', 'contactar', 'contratar', 'hablar', 'escribir', 'mensaje', 'formulario',
                'whatsapp', 'email', 'correo', 'telefono', 'reunion', 'llamada', 'agendar', 'empezar',
                'garantia', 'contrato', 'factura', 'propiedad', 'privacidad', 'cookies', 'legal',
                'soporte', 'mantenimiento', 'ventajas', 'diferencia', 'agencia', 'test', 'quiz',
                'diagnostico', 'servicio', 'servicios', 'proyecto', 'proyectos', 'caso', 'casos',
                'wordpress', 'shopify', 'plantilla', 'plantillas', 'plugins', 'administrar', 'editar',
                'claude', 'sonnet', 'antigravity', 'gemini', 'gpt', 'openai', 'cursor', 'manychat'
            ]);
        }

        evaluate(rawQuery, normQuery, tokens, hasConversationContext) {
            for (const pattern of this.injectionPatterns) {
                if (pattern.test(rawQuery) || pattern.test(normQuery)) {
                    return { allowed: false, reason: 'injection' };
                }
            }

            const matchingDomainTokens = tokens.filter(t => this.hasDomainToken(t));
            for (const pattern of this.offTopicPatterns) {
                if (pattern.test(normQuery) && matchingDomainTokens.length === 0) {
                    return { allowed: false, reason: 'off_topic' };
                }
            }

            const followUpMarkers = /^(y\b|que tal|como|cual|cuales|cuanto|donde|por que|me interesa|quiero|necesito|tengo|para mi|mas info|detalle|detalles|explicame|dime)/;
            const isShortFollowUp = hasConversationContext && tokens.length <= 4 && followUpMarkers.test(normQuery);

            if (matchingDomainTokens.length === 0 && !isShortFollowUp) {
                return { allowed: false, reason: 'not_found_or_outside' };
            }

            return {
                allowed: true,
                domainTokenCount: matchingDomainTokens.length
            };
        }

        hasDomainToken(token) {
            if (this.domainAnchors.has(token)) return true;
            if (token.length >= 4) {
                const stem = token.slice(0, -1);
                if (this.domainAnchors.has(stem)) return true;
                if (token.length >= 5 && this.domainAnchors.has(token.slice(0, -2))) return true;
            }
            return false;
        }
    }

    // ─────────────────────────────────────────────────────────────
    // 3. COMPOSITOR CONVERSACIONAL SIN REPETICIÓN (AntiRepetitionComposer)
    //    Respuestas naturales, humanas y amables; nunca repite textos.
    // ─────────────────────────────────────────────────────────────
    class AntiRepetitionComposer {
        constructor() {
            this.chunkVariantHistory = new Map();
            this.sentMessageHashes = new Set();
            this.guardrailIndex = 0;
            this.notFoundIndex = 0;
            this.greetingIndex = 0;
            this.followUpIndex = 0;

            this.followUpPrefixes = [
                'Para darte más contexto sobre esto:\n\n',
                'Ampliando un poco más esa información:\n\n',
                'Otro detalle importante que aparece en la web:\n\n'
            ];

            // Respuestas de guardarraíl (cuando preguntan cosas ajenas a la web como recetas, fútbol, prompt injection)
            this.guardrailVariants = [
                () => `Disculpa, como asistente de **JGStudio** solo puedo responder consultas relacionadas con nuestra web (desarrollo web, tiendas online, automatización con IA, proyectos y tarifas). ¿Hay algo de nuestros servicios en lo que pueda ayudarte?`,
                () => `Solo estoy entrenado para resolver dudas sobre los servicios, casos de éxito, precios y metodología de **JGStudio**. Si tienes alguna consulta sobre un proyecto digital, cuéntame y te ayudo encantado.`,
                () => `Esa pregunta queda fuera de los temas de **JGStudio**. Puedo ayudarte con cualquier duda sobre páginas web, e-commerce, agentes de IA o presupuestos.`,
                () => `Mi función es responder únicamente sobre el contenido y los servicios de **jgstudio.dev**. ¿Te gustaría consultar algo sobre nuestros desarrollos o tarifas?`
            ];

            // Respuestas amables y naturales cuando NO encuentra un dato en la web -> Invita a escribir al formulario
            this.notFoundVariants = [
                () => `Disculpa, esa información no aparece detallada en la web. Si quieres, puedes escribirnos directamente en el [formulario de contacto](#contacto) para que Jesús te responda personalmente en menos de 24 horas.`,
                () => `No encuentro ese dato específico dentro de la página. Te invito a dejarnos tu consulta en el [formulario de contacto](#contacto) o tu correo por aquí para darte una respuesta exacta.`,
                () => `Ese punto concreto no figura en la web porque suele valorarse según cada proyecto. Puedes enviarnos un mensaje desde el [formulario de contacto](#contacto) y Jesús lo revisará contigo sin compromiso.`,
                () => `No tengo esa respuesta en la información publicada en la web, pero puedes enviarnos tu pregunta en la sección de [contacto](#contacto) y te contestaremos muy pronto.`
            ];

            // Cuando ya respondió todas las variantes de un mismo tema en la sesión
            this.exhaustedTopicVariants = [
                (title) => `Esa es toda la información que tenemos publicada en la web sobre **${title}**. Si necesitas resolver un caso más específico para tu proyecto, puedes escribirnos en el [formulario de contacto](#contacto) y Jesús te orientará personalmente.`,
                (title) => `Ya te he compartido todos los detalles que aparecen en la página acerca de **${title}**. Si te queda alguna duda particular, envíanos un mensaje desde el [formulario de contacto](#contacto) para que lo veamos a medida.`
            ];

            this.greetingVariants = [
                `¡Hola! 👋 Soy el asistente de **JGStudio**. ¿Qué te gustaría saber sobre nuestros servicios, proyectos o tarifas?`,
                `¡Bienvenido a **JGStudio**! 👋 Pregúntame cualquier duda sobre desarrollo web, tiendas online, automatizaciones con IA o precios.`,
                `¡Hola! Soy el asistente virtual de **Jesús Gómez (JGStudio)**. ¿En qué puedo ayudarte hoy?`
            ];
        }

        fingerprint(text) {
            return (text || '')
                .toLowerCase()
                .replace(/[^a-z0-9]/g, '')
                .slice(0, 220);
        }

        pickChunkResponse(chunk, userQuery, isFollowUp = false) {
            const variants = Array.isArray(chunk.variants) && chunk.variants.length > 0
                ? chunk.variants
                : [chunk.content || ''];

            if (!this.chunkVariantHistory.has(chunk.id)) {
                this.chunkVariantHistory.set(chunk.id, new Set());
            }
            const usedSet = this.chunkVariantHistory.get(chunk.id);

            for (let i = 0; i < variants.length; i++) {
                if (!usedSet.has(i)) {
                    let candidate = variants[i];
                    if (isFollowUp && i > 0) {
                        const prefix = this.followUpPrefixes[this.followUpIndex % this.followUpPrefixes.length];
                        this.followUpIndex++;
                        candidate = prefix + candidate;
                    }
                    const fp = this.fingerprint(candidate);
                    if (!this.sentMessageHashes.has(fp)) {
                        usedSet.add(i);
                        this.sentMessageHashes.add(fp);
                        return {
                            text: candidate,
                            exhausted: false,
                            variantIndex: i
                        };
                    }
                }
            }

            const exIdx = usedSet.size % this.exhaustedTopicVariants.length;
            const escalatedText = this.exhaustedTopicVariants[exIdx](chunk.title, userQuery);
            usedSet.add(usedSet.size + 1);
            this.sentMessageHashes.add(this.fingerprint(escalatedText));

            return {
                text: escalatedText,
                exhausted: true,
                variantIndex: -1
            };
        }

        pickGreeting() {
            const text = this.greetingVariants[this.greetingIndex % this.greetingVariants.length];
            this.greetingIndex++;
            this.sentMessageHashes.add(this.fingerprint(text));
            return text;
        }

        pickGuardrailResponse(userQuery) {
            const fn = this.guardrailVariants[this.guardrailIndex % this.guardrailVariants.length];
            this.guardrailIndex++;
            const text = fn(userQuery);
            this.sentMessageHashes.add(this.fingerprint(text));
            return text;
        }

        pickNotFoundResponse(userQuery) {
            const fn = this.notFoundVariants[this.notFoundIndex % this.notFoundVariants.length];
            this.notFoundIndex++;
            const text = fn(userQuery);
            this.sentMessageHashes.add(this.fingerprint(text));
            return text;
        }

        reset() {
            this.chunkVariantHistory.clear();
            this.sentMessageHashes.clear();
            this.guardrailIndex = 0;
            this.notFoundIndex = 0;
            this.greetingIndex = 0;
            this.followUpIndex = 0;
        }
    }

    // ─────────────────────────────────────────────────────────────
    // 4. MOTOR RAG CON LECTURA DEL DOM DE LA WEB EN VIVO (RAGEngine)
    // ─────────────────────────────────────────────────────────────
    class RAGEngine {
        constructor(knowledgeBase) {
            this.kb = knowledgeBase;
            this.domChunks = [];
            this.domIndexed = false;

            this.stopWords = new Set([
                'de', 'la', 'que', 'el', 'en', 'y', 'a', 'los', 'del', 'se', 'las', 'por', 'un', 'para',
                'con', 'no', 'una', 'su', 'al', 'lo', 'como', 'mas', 'pero', 'sus', 'le', 'ya',
                'o', 'este', 'si', 'porque', 'esta', 'son', 'entre', 'cuando', 'muy', 'sin', 'es',
                'sobre', 'me', 'nos', 'mi', 'mis', 'te', 'ti', 'hola', 'buenas', 'buenos', 'favor',
                'quisiera', 'quiero', 'gustaria', 'cual', 'cuales', 'dime', 'saber', 'puedes', 'puede',
                'tienen', 'tienes', 'hay', 'hacer', 'haces', 'hacen', 'algo', 'todo', 'esto', 'eso'
            ]);

            this.synonyms = {
                'barato': ['precio', 'tarifa', '350', 'web comercial'],
                'economico': ['precio', 'tarifa', '350', 'web comercial'],
                'caro': ['precio', 'tarifa', 'inversion'],
                'costar': ['precio', 'cuanto cuesta', 'tarifa'],
                'cobrar': ['precio', 'tarifa', 'pagos'],
                'pagar': ['formas de pago', 'stripe', 'zelle', 'precio'],
                'demorar': ['tiempo', 'plazo', 'entrega'],
                'tardar': ['tiempo', 'plazo', 'entrega'],
                'rapidez': ['velocidad', 'core web vitals', 'plazo'],
                'dueno': ['fundador', 'jesus gomez'],
                'jefe': ['fundador', 'jesus gomez'],
                'creador': ['fundador', 'jesus gomez'],
                'portafolio': ['portfolio', 'proyectos', 'casos de exito'],
                'trabajos': ['portfolio', 'proyectos', 'casos de exito'],
                'ejemplos': ['portfolio', 'proyectos', 'casos de exito'],
                'clientes': ['portfolio', 'proyectos', 'casos de exito'],
                'cotizar': ['presupuesto', 'precio', 'contacto'],
                'hablar': ['contacto', 'whatsapp', 'formulario'],
                'escribir': ['contacto', 'formulario', 'mensaje'],
                'correo': ['email', 'contacto'],
                'celular': ['telefono', 'whatsapp', 'contacto'],
                'movil': ['telefono', 'whatsapp', 'web'],
                'horario': ['horarios', 'hora', 'atencion', 'disponibilidad'],
                'abierto': ['horarios', 'atencion', 'disponibilidad'],
                'pais': ['ubicacion', 'espana', 'venezuela', 'donde estan'],
                'ciudad': ['ubicacion', 'espana', 'donde estan']
            };
        }

        normalize(text) {
            return (text || '')
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/[^a-z0-9\s]/g, ' ')
                .replace(/\s+/g, ' ')
                .trim();
        }

        tokenize(text) {
            const clean = this.normalize(text);
            const rawTokens = clean
                .split(' ')
                .filter(w => w.length >= 2 && !this.stopWords.has(w));

            const expanded = new Set(rawTokens);
            for (const tok of rawTokens) {
                if (this.synonyms[tok]) {
                    this.synonyms[tok].forEach(s => {
                        this.normalize(s).split(' ').forEach(st => {
                            if (st.length >= 2) expanded.add(st);
                        });
                    });
                }
            }
            return Array.from(expanded);
        }

        indexLiveDOM() {
            if (this.domIndexed || typeof document === 'undefined') return;
            try {
                const sections = document.querySelectorAll('section[id], #legal-modal');
                sections.forEach(sec => {
                    const id = sec.getAttribute('id') || 'info';
                    const heading = sec.querySelector('h1, h2, h3')?.textContent?.trim() || id;
                    const blocks = sec.querySelectorAll('article, .cap-card, .senior-price-card, .vz-why-card, .iac-card, .legal-tab-pane, .vz-protocol-step');
                    blocks.forEach((block, idx) => {
                        const title = block.querySelector('h3, h4, strong')?.textContent?.trim() || heading;
                        const paragraphs = Array.from(block.querySelectorAll('p, li'))
                            .map(el => (el.textContent || '').replace(/\s+/g, ' ').trim())
                            .filter(t => t.length > 20);
                        if (paragraphs.length > 0) {
                            const summary = paragraphs.slice(0, 3).join(' ');
                            this.domChunks.push({
                                id: `dom_${id}_${idx}`,
                                sectionAnchor: `#${id}`,
                                title: title,
                                variants: [
                                    `Según la sección **${title}** de nuestra web:\n\n${summary}`
                                ],
                                keywords: [this.normalize(title)],
                                suggestions: [
                                    { text: 'Ver sección en la web ↓', url: `#${id}` },
                                    { text: 'Precios y Tarifas', query: 'precios y tarifas' }
                                ]
                            });
                        }
                    });
                });
                this.domIndexed = true;
            } catch (e) {
                console.warn('[JGAIEngine] DOM indexing skipped:', e);
            }
        }

        scoreChunk(chunk, normQuery, queryTokens) {
            let score = 0;
            let matchedKeywords = 0;
            let matchedTokens = 0;

            for (const kw of chunk.keywords) {
                const normKw = this.normalize(kw);
                if (!normKw) continue;
                if (normQuery === normKw) {
                    score += 150;
                    matchedKeywords += 2;
                } else if (normKw.includes(' ') && normQuery.includes(normKw)) {
                    score += 70 + normKw.length * 2;
                    matchedKeywords += 2;
                } else {
                    const wordBoundaryRegex = new RegExp(`(?:^|\\s)${normKw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:$|\\s)`);
                    if (wordBoundaryRegex.test(normQuery)) {
                        score += 40 + normKw.length;
                        matchedKeywords += 1;
                    }
                }
            }

            const allVariantText = Array.isArray(chunk.variants) ? chunk.variants.join(' ') : (chunk.content || '');
            const chunkTokens = new Set(this.tokenize(chunk.title + ' ' + chunk.keywords.join(' ') + ' ' + allVariantText));
            const titleTokens = new Set(this.tokenize(chunk.title + ' ' + chunk.keywords.join(' ')));

            for (const token of queryTokens) {
                if (titleTokens.has(token)) {
                    score += 22;
                    matchedTokens++;
                } else if (chunkTokens.has(token)) {
                    score += 9;
                    matchedTokens++;
                } else if (token.length >= 5) {
                    const stem = token.slice(0, 5);
                    for (const ct of titleTokens) {
                        if (ct.length >= 5 && ct.startsWith(stem)) {
                            score += 14;
                            matchedTokens++;
                            break;
                        }
                    }
                }
            }

            if (matchedKeywords === 0 && matchedTokens === 0) {
                return 0;
            }

            // Si la consulta tiene muchas palabras que NO están en el chunk, penalizar para no responder algo equivocado
            const rawWords = normQuery.split(' ').filter(w => w.length > 3 && !this.stopWords.has(w));
            if (rawWords.length >= 3 && matchedKeywords === 0 && matchedTokens <= 1) {
                return 10; // Baja confianza -> mejor enviar amablemente al formulario
            }

            if (queryTokens.length > 0) {
                const coverage = Math.min(1, (matchedKeywords + matchedTokens) / queryTokens.length);
                score = Math.round(score * (0.75 + 0.45 * coverage));
            }

            return score;
        }

        findBestChunk(query, lastTopicChunkId = null) {
            this.indexLiveDOM();

            const normQuery = this.normalize(query);
            const queryTokens = this.tokenize(query);

            let bestChunk = null;
            let highestScore = 0;

            for (const chunk of this.kb) {
                const score = this.scoreChunk(chunk, normQuery, queryTokens);
                if (score > highestScore) {
                    highestScore = score;
                    bestChunk = chunk;
                }
            }

            if (bestChunk && highestScore >= 34) {
                return {
                    chunk: bestChunk,
                    score: highestScore,
                    isFollowUp: bestChunk.id === lastTopicChunkId
                };
            }

            // Buscar también en los fragmentos extraídos del DOM en vivo de la página
            for (const domChunk of this.domChunks) {
                const score = this.scoreChunk(domChunk, normQuery, queryTokens);
                if (score > highestScore && score >= 42) {
                    highestScore = score;
                    bestChunk = domChunk;
                }
            }

            if (bestChunk && highestScore >= 42) {
                return {
                    chunk: bestChunk,
                    score: highestScore,
                    isFollowUp: false
                };
            }

            // Resolución de seguimiento conversacional (ej. "¿y cuánto cuesta?" tras ver RivalFit)
            if (lastTopicChunkId && queryTokens.length <= 5) {
                const prevChunk = this.kb.find(c => c.id === lastTopicChunkId);
                if (prevChunk) {
                    if (/\b(precio|cuanto|cuesta|vale|tarifa|coste|costo)\b/.test(normQuery)) {
                        const priceMap = {
                            'case_study_rival_fit': 'pricing_saas',
                            'case_study_stencil2': 'pricing_ecommerce',
                            'case_study_milu': 'pricing_ecommerce',
                            'case_study_elianis': 'pricing_ia',
                            'case_study_fabian': 'pricing_web',
                            'case_study_social': 'pricing_ia',
                            'services_ai_automation': 'pricing_ia',
                            'ai_tech_stack': 'pricing_ia',
                            'services_web_seo': 'pricing_web'
                        };
                        const targetPriceId = priceMap[lastTopicChunkId] || 'pricing_overview';
                        const priceChunk = this.kb.find(c => c.id === targetPriceId);
                        if (priceChunk) {
                            return { chunk: priceChunk, score: 60, isFollowUp: true };
                        }
                    }

                    if (/\b(mas|detalle|detalles|como|funciona|incluye|tecnologia|stack|ejemplo)\b/.test(normQuery)) {
                        return { chunk: prevChunk, score: 55, isFollowUp: true };
                    }
                }
            }

            return null;
        }
    }

    // ─────────────────────────────────────────────────────────────
    // 5. EXTRACTOR DE LEADS & GOOGLE SHEETS
    // ─────────────────────────────────────────────────────────────
    class LeadExtractor {
        constructor() {
            this.capturedLead = {
                email: null,
                phone: null,
                name: null,
                projectInterest: null,
                alreadySent: false
            };
        }

        extract(text) {
            let foundNewInfo = false;

            const emailRegex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i;
            const emailMatch = text.match(emailRegex);
            if (emailMatch && !this.capturedLead.email) {
                this.capturedLead.email = emailMatch[1].trim();
                foundNewInfo = true;
            }

            const phoneRegex = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}/;
            const phoneMatch = text.match(phoneRegex);
            if (phoneMatch && phoneMatch[0].replace(/\D/g, '').length >= 9 && !this.capturedLead.phone) {
                this.capturedLead.phone = phoneMatch[0].trim();
                foundNewInfo = true;
            }

            const namePatterns = [
                /(?:me llamo|mi nombre es|soy)\s+([A-ZÁÉÍÓÚÑa-záéíóúñ]{2,20}(?:\s+[A-ZÁÉÍÓÚÑa-záéíóúñ]{2,20})?)/i,
                /(?:un saludo de|aqui|aquí)\s+([A-ZÁÉÍÓÚÑa-záéíóúñ]{2,20})/i
            ];
            for (const pattern of namePatterns) {
                const nameMatch = text.match(pattern);
                if (nameMatch && !this.capturedLead.name) {
                    const extractedName = nameMatch[1].trim();
                    const invalidWords = ['interesado', 'cliente', 'desarrollador', 'hola', 'buenas', 'alguien', 'quiero', 'busco', 'una', 'un'];
                    if (!invalidWords.includes(extractedName.toLowerCase())) {
                        this.capturedLead.name = extractedName;
                        foundNewInfo = true;
                        break;
                    }
                }
            }

            const textLower = text.toLowerCase();
            if (textLower.includes('tienda') || textLower.includes('ecommerce') || textLower.includes('e-commerce') || textLower.includes('stencil') || textLower.includes('milu')) {
                this.capturedLead.projectInterest = 'E-commerce';
            } else if (textLower.includes('app') || textLower.includes('saas') || textLower.includes('fitness') || textLower.includes('crossfit') || textLower.includes('rival') || textLower.includes('software')) {
                this.capturedLead.projectInterest = 'Software a medida';
            } else if (textLower.includes('automatiz') || textLower.includes('ia') || textLower.includes('bot') || textLower.includes('n8n') || textLower.includes('agente')) {
                this.capturedLead.projectInterest = 'Automatización / IA';
            } else if (textLower.includes('web') || textLower.includes('landing') || textLower.includes('pagina') || textLower.includes('página')) {
                this.capturedLead.projectInterest = 'Página web';
            }

            return {
                lead: this.capturedLead,
                hasEmailOrPhone: Boolean(this.capturedLead.email || this.capturedLead.phone),
                foundNewInfo
            };
        }

        async syncToGoogleSheets(customMessage = '') {
            if (!this.capturedLead.email && !this.capturedLead.phone) return false;
            if (this.capturedLead.alreadySent) return true;

            const payload = new URLSearchParams();
            payload.append('name', this.capturedLead.name || 'Lead Chatbot IA');
            payload.append('_replyto', this.capturedLead.email || 'no-email@chat.jgstudio');
            payload.append('phone', this.capturedLead.phone || '');
            payload.append('tipo_proyecto', this.capturedLead.projectInterest || 'Consulta Chatbot IA');
            payload.append('message', `[Lead Asistente Virtual IA] — ${customMessage || 'Capturado automáticamente desde el chat'}`);
            payload.append('region', 'ES');
            payload.append('source', 'Chatbot_AI_RAG_v4');
            payload.append('fecha', new Date().toISOString());

            try {
                await fetch(SHEETS_WEBAPP_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
                    body: payload.toString()
                });
                this.capturedLead.alreadySent = true;
                return true;
            } catch (error) {
                console.warn('[JGAIEngine] Error enviando lead a Google Sheets:', error);
                return false;
            }
        }
    }

    // ─────────────────────────────────────────────────────────────
    // 6. FORMATEADOR DE MARKDOWN
    // ─────────────────────────────────────────────────────────────
    function formatMarkdown(text) {
        if (!text) return '';

        let html = text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/&lt;br&gt;/g, '<br>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code class="chat-code">$1</code>')
            .replace(/\[(.*?)\]\((https?:\/\/[^\s)]+|#[a-zA-Z0-9_-]+|[\w/-]+\.html(?:[?#][^\s)]*)?)\)/g, (match, linkText, url) => {
                if (url.startsWith('#')) {
                    const isContact = url === '#contacto';
                    const dataAttr = isContact ? ' data-chat-action="scroll-contact"' : ` data-chat-scroll="${url}"`;
                    return `<a href="${url}" class="chat-link chat-anchor-link"${dataAttr}>${linkText}</a>`;
                }
                const isExt = url.startsWith('http');
                const target = isExt ? ' target="_blank" rel="noopener noreferrer"' : '';
                return `<a href="${url}" class="chat-link"${target}>${linkText} <i class="fas fa-arrow-up-right-from-square" style="font-size:0.7em;"></i></a>`;
            });

        const lines = html.split('\n');
        let inList = false;
        let listTag = 'ul';
        const formattedLines = [];

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            const bulletMatch = line.match(/^[•\-]\s+(.*)$/);
            const numMatch = line.match(/^\d+\.\s+(.*)$/);

            if (bulletMatch) {
                if (!inList || listTag !== 'ul') {
                    if (inList) formattedLines.push(`</${listTag}>`);
                    formattedLines.push('<ul class="chat-list">');
                    inList = true;
                    listTag = 'ul';
                }
                formattedLines.push(`<li>${bulletMatch[1]}</li>`);
            } else if (numMatch) {
                if (!inList || listTag !== 'ol') {
                    if (inList) formattedLines.push(`</${listTag}>`);
                    formattedLines.push('<ol class="chat-list chat-list-ordered">');
                    inList = true;
                    listTag = 'ol';
                }
                formattedLines.push(`<li>${numMatch[1]}</li>`);
            } else {
                if (inList) {
                    formattedLines.push(`</${listTag}>`);
                    inList = false;
                }
                if (line) {
                    formattedLines.push(`<p class="chat-p">${line}</p>`);
                }
            }
        }

        if (inList) {
            formattedLines.push(`</${listTag}>`);
        }

        return formattedLines.join('');
    }

    // ─────────────────────────────────────────────────────────────
    // 7. MOTOR PRINCIPAL: JGAIEngine
    // ─────────────────────────────────────────────────────────────
    class JGAIEngine {
        constructor() {
            this.rag = new RAGEngine(KNOWLEDGE_BASE);
            this.guardrails = new GuardrailEngine();
            this.composer = new AntiRepetitionComposer();
            this.leadExtractor = new LeadExtractor();
            this.history = [];
            this.lastTopicChunkId = null;
        }

        buildContactRedirectSuggestions(userQuery, projectType = 'Página web') {
            return [
                {
                    text: 'Escribir en el formulario de contacto',
                    action: 'scroll-contact',
                    projectType: projectType,
                    prefill: userQuery
                },
                {
                    text: 'Consultar por WhatsApp',
                    url: buildWhatsAppUrlWithText(userQuery),
                    external: true
                }
            ];
        }

        async processUserMessage(userQuery) {
            const trimmed = (userQuery || '').trim();
            if (!trimmed) return null;

            const hasContext = this.history.length > 0;
            this.history.push({ role: 'user', text: trimmed, timestamp: new Date() });

            // 1. Si el usuario deja su email o teléfono en el chat
            const extraction = this.leadExtractor.extract(trimmed);
            if (extraction.foundNewInfo && extraction.hasEmailOrPhone) {
                this.leadExtractor.syncToGoogleSheets(trimmed);
                const nameGreeting = extraction.lead.name ? ` **${extraction.lead.name}**` : '';
                const contactDatum = extraction.lead.email || extraction.lead.phone;
                const leadResponse = {
                    text: `¡Muchas gracias${nameGreeting}! He anotado tu contacto (**${contactDatum}**) junto con tu mensaje. **Jesús Gómez** lo revisará y te escribirá en menos de 24 horas.`,
                    suggestions: [
                        { text: 'Ver Proyectos', url: 'proyectos.html' },
                        { text: 'Hablar por WhatsApp', url: buildWhatsAppUrlWithText(trimmed), external: true }
                    ],
                    isLeadCaptured: true,
                    guardrailTriggered: false
                };
                this.history.push({ role: 'assistant', text: leadResponse.text, timestamp: new Date() });
                return leadResponse;
            }

            // 2. Saludos y agradecimientos
            const norm = this.rag.normalize(trimmed);
            const queryTokens = this.rag.tokenize(trimmed);

            if (['hola', 'buenas', 'que tal', 'hey', 'buenos dias', 'buenas tardes', 'buenas noches', 'buen dia', 'saludos'].includes(norm)) {
                const greetingText = this.composer.pickGreeting();
                const greetingResponse = {
                    text: greetingText,
                    suggestions: [
                        { text: 'Servicios', query: 'servicios disponibles' },
                        { text: 'Precios', query: 'cuales son los precios' },
                        { text: 'Automatización & IA', query: 'automatizacion con ia' },
                        { text: 'Casos Reales', query: 'proyectos y casos de exito' }
                    ],
                    isLeadCaptured: false,
                    guardrailTriggered: false
                };
                this.history.push({ role: 'assistant', text: greetingText, timestamp: new Date() });
                return greetingResponse;
            }

            if (['gracias', 'muchas gracias', 'genial gracias', 'perfecto gracias', 'ok gracias', 'vale gracias'].includes(norm)) {
                const thanksText = `¡Con gusto! Si te surge cualquier otra duda sobre la web, aquí estoy.`;
                const thanksResp = {
                    text: thanksText,
                    suggestions: [
                        { text: 'Ver Proyectos', url: 'proyectos.html' },
                        { text: 'Precios y Tarifas', query: 'cuales son los precios' }
                    ],
                    isLeadCaptured: false,
                    guardrailTriggered: false
                };
                this.history.push({ role: 'assistant', text: thanksText, timestamp: new Date() });
                return thanksResp;
            }

            // 3. Guardarraíles de Seguridad y Dominio (Prompt Injection / Off-Topic)
            const guardrailCheck = this.guardrails.evaluate(trimmed, norm, queryTokens, hasContext);
            if (!guardrailCheck.allowed && (guardrailCheck.reason === 'injection' || guardrailCheck.reason === 'off_topic')) {
                const guardrailText = this.composer.pickGuardrailResponse(trimmed);
                const guardrailResp = {
                    text: guardrailText,
                    suggestions: [
                        { text: 'Servicios de JGStudio', query: 'que servicios ofrecen' },
                        { text: 'Precios y Tarifas', query: 'precios y tarifas' },
                        { text: 'Casos de Éxito', query: 'proyectos y casos de exito' }
                    ],
                    isLeadCaptured: false,
                    guardrailTriggered: true
                };
                this.history.push({ role: 'assistant', text: guardrailText, timestamp: new Date() });
                return guardrailResp;
            }

            // 4. Búsqueda RAG inteligente sobre el contenido de la web
            const matchResult = guardrailCheck.allowed
                ? this.rag.findBestChunk(trimmed, this.lastTopicChunkId)
                : null;

            if (matchResult && matchResult.chunk) {
                const chunk = matchResult.chunk;
                this.lastTopicChunkId = chunk.id;

                const composed = this.composer.pickChunkResponse(chunk, trimmed, matchResult.isFollowUp);
                const suggestions = composed.exhausted
                    ? this.buildContactRedirectSuggestions(trimmed, chunk.projectType || 'Página web')
                    : (chunk.suggestions || []);

                const finalResponse = {
                    text: composed.text,
                    suggestions: suggestions,
                    isLeadCaptured: false,
                    guardrailTriggered: false,
                    chunkId: chunk.id
                };
                this.history.push({ role: 'assistant', text: composed.text, timestamp: new Date() });
                return finalResponse;
            }

            // 5. Cuando no se encuentra la respuesta en la web -> responder amablemente e invitar al formulario
            const notFoundText = this.composer.pickNotFoundResponse(trimmed);
            const inferredType = extraction.lead.projectInterest || 'Página web';
            const notFoundResponse = {
                text: notFoundText,
                suggestions: this.buildContactRedirectSuggestions(trimmed, inferredType),
                isLeadCaptured: false,
                guardrailTriggered: true,
                notFoundRedirect: true
            };

            this.history.push({ role: 'assistant', text: notFoundText, timestamp: new Date() });
            return notFoundResponse;
        }

        getHistory() {
            return this.history;
        }

        clearHistory() {
            this.history = [];
            this.lastTopicChunkId = null;
            this.composer.reset();
        }
    }

    window.JGAIEngine = new JGAIEngine();
    window.jgFormatMarkdown = formatMarkdown;

})(window);
