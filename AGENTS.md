# JGStudio — Reglas de Ingeniería, Diseño y Entrega End-to-End

Estas reglas aplican a todos los agentes que trabajen en **jgstudio.dev** y en proyectos de clientes de **JGStudio** (Jesús Gómez Santiago).

## 1. Estándar de Diseño y UI/UX (Cero plantillas genéricas)
- **Identidad visual:** Estética editorial técnica, alto contraste, jerarquía tipográfica clara (`Cabinet Grotesk` / `Satoshi` o sistema tipográfico definido por el cliente), espaciado generoso y micro-interacciones con propósito.
- **Prohibido el aspecto "web genérica de IA":** No usar tarjetas sobrecargadas de emojis, gradientes arcoíris sin sentido, textos de relleno ni layouts repetitivos sin jerarquía visual.
- **Responsive obligatorio:** Toda interfaz debe verificarse sin solapamientos ni saltos de línea rotos en móvil (`390px`), tablet/laptop estrecho (`900px–1120px`) y escritorio (`1440px+`).
- **Componentes críticos:**
  - Los elementos de navegación (`.nav-logo`, `.nav-links a`, `.nav-cta`) nunca deben partirse en múltiples líneas ni solaparse.
  - Los widgets flotantes (chat, WhatsApp, badges) nunca deben tapar CTAs principales ni botones del footer.
- **Integración con Figma:** Cuando el usuario comparta un enlace de Frame de Figma, respetar con precisión tokens de color, tipografía, espaciados y jerarquía visual antes de añadir variaciones.

## 2. Estándar de Ingeniería Full-Stack
- **Código limpio y mantenible:** Separar claramente presentación, lógica de negocio y capa de datos. Evitar duplicación innecesaria.
- **Bases de datos (Supabase / PostgreSQL):**
  - Activar siempre Row Level Security (RLS) en tablas expuestas al cliente.
  - Usar migraciones versionadas para cualquier cambio de esquema.
- **Pagos e integraciones (Stripe, webhooks, APIs):**
  - Validar siempre firmas de webhooks en servidor.
  - Diseñar operaciones de pago y cambio de estado de forma idempotente (nunca confiar en cálculos de precio enviados desde el cliente).
- **Seguridad y Headers (`vercel.json` / Cloudflare):**
  - Mantener cabeceras de seguridad (`CSP`, `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`) sin bloquear recursos legítimos (por ejemplo, incluir `https://cdn.fontshare.com` en `font-src` si se usa Fontshare).
  - Nunca subir claves privadas, tokens o archivos `.env` al repositorio.

## 3. Copywriting y Conversión
- **Idioma:** Español profesional, directo y orientado a resultados de negocio (ventas, ahorro de horas, automatización, escalabilidad) para clientes en España, Europa y Latinoamérica.
- **Coherencia de marca:** Escribir siempre **JGStudio** y **RivalFit** (una sola palabra) de forma consistente en todas las páginas, y mantener sincronizadas las métricas de prueba social (proyectos desplegados, testimonios, precios).

## 4. Flujo de Verificación Antes de Entregar
1. Revisar que no haya errores en consola (JS ni CSP) ni enlaces/imágenes rotos.
2. Verificar visualmente el cambio en navegador (desktop y móvil) antes de dar una tarea de UI por terminada.
3. En cambios con pagos, autenticación o datos sensibles, ejecutar una revisión de seguridad (OWASP / secrets / RLS).
