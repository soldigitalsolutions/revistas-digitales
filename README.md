# Sol - Venta por Catálogo (Revistas Digitales)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)
![Supabase](https://img.shields.io/badge/Backend-Supabase-3ECF8E?style=flat&logo=supabase&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Instalable-5A0FC8?style=flat&logo=pwa&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222222?style=flat&logo=github&logoColor=white)
[![Ver en vivo](https://img.shields.io/badge/Demo-En%20Producci%C3%B3n-2ea44f?style=flat)](https://soldigitalsolutions.github.io/revistas-digitales/)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Apoyar%20Proyecto-FF5E5B?style=flat&logo=ko-fi&logoColor=white)](https://ko-fi.com/soldigitalsolutions)

**Aplicación Web Progresiva (PWA)** para consultar, gestionar y compartir catálogos digitales de venta directa, con catálogo público limpio, panel administrativo independiente (`admin.html`) y actualización automática mediante Service Worker.

🔗 **Kiosco público:** [soldigitalsolutions.github.io/revistas-digitales](https://soldigitalsolutions.github.io/revistas-digitales/)

---

## ¿Qué problema resuelve?

Evita enviar PDFs pesados por mensajería y centraliza campañas, cierres y medios de pago en un solo enlace instalable en Android, iOS y escritorio. El acceso de gestión se mantiene separado de la vista pública (`admin.html` por URL directa o acceso directo del equipo).

---

## Características Principales

- **Kiosco Público Limpio:** Enfocado en catálogos vigentes, fechas de cierre, medios de pago y botón de compartir (sin exponer el acceso de administración en el pie).
- **Administración Independiente:** Gestión de catálogos y ajustes desde `admin.html` con sesión y lectura/escritura respaldadas por Supabase.
- **PWA con Actualización Controlada:** Service Worker con estrategia *network-first* y caché versionada (`sol-catalogos-v5`) para aplicar cambios sin purgas manuales.
- **Flujo Lab → Producción:** Validación previa en `revistas-digitales-lab` y respaldos Git (`backup-v1.0` / `respaldo/v1.0`) antes de publicar en `main`.

---

## Stack Tecnológico

- **Frontend:** HTML5 + Tailwind CSS + JavaScript modular (`js/supabase-config.js`, `js/admin-core.js`, `js/admin-export.js`, `js/onesignal-config.js`)
- **Datos y Auth:** Supabase (`catalogos`, `ajustes`)
- **PWA / Caché:** `manifest.json` y `sw.js` (`sol-catalogos-v5`)
- **Despliegue:** GitHub Pages

---

## Estado del Proyecto

🟢 **En producción activa (v5 — operación diaria):** Catálogo y panel en uso comercial continuo.

---

## Recursos Sociales y Notificaciones

- `banner-social.png` y `banner-social.jpg` se mantienen en el repositorio para previsualizaciones y flujos de compartición.
- La configuración de notificaciones (`js/onesignal-config.js`) centraliza el App ID público del proyecto; las credenciales y políticas de acceso se gestionan fuera del código cliente.

---

## Contacto y Desarrollo

Desarrollado y mantenido por **Sol Digital Solutions by EPamar**.

- **Sitio en vivo:** [https://soldigitalsolutions.github.io/revistas-digitales/](https://soldigitalsolutions.github.io/revistas-digitales/)
- **Contacto profesional:** `soldigitalsolutions@gmail.com`
- **Apoyo al desarrollo abierto (Ko-fi):** [ko-fi.com/soldigitalsolutions](https://ko-fi.com/soldigitalsolutions)
