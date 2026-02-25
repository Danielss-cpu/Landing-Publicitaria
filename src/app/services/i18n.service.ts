import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

export type Language = 'es' | 'en';

@Injectable({ providedIn: 'root' })
export class I18nService {
    private currentLang = new BehaviorSubject<Language>('es');
    lang$ = this.currentLang.asObservable();
    private isBrowser: boolean;

    constructor(@Inject(PLATFORM_ID) platformId: Object) {
        this.isBrowser = isPlatformBrowser(platformId);
        if (this.isBrowser) {
            const saved = localStorage.getItem('lang') as Language;
            if (saved) this.currentLang.next(saved);
        }
    }

    get lang(): Language { return this.currentLang.value; }

    setLang(lang: Language) {
        this.currentLang.next(lang);
        if (this.isBrowser) localStorage.setItem('lang', lang);
    }

    toggle() { this.setLang(this.lang === 'es' ? 'en' : 'es'); }

    t(key: string): string {
        const parts = key.split('.');
        let result: any = translations[this.lang];
        for (const part of parts) { result = result?.[part]; }
        return result ?? key;
    }

    ta(key: string): any[] {
        const parts = key.split('.');
        let result: any = translations[this.lang];
        for (const part of parts) { result = result?.[part]; }
        return result ?? [];
    }
}

const translations: Record<Language, any> = {
    es: {
        nav: {
            features: 'Características',
            howItWorks: 'Cómo Funciona',
            pricing: 'Precios',
            testimonials: 'Testimonios',
            cta: 'Comenzar Gratis'
        },
        promo: {
            text: '🔥 ¡Oferta por tiempo limitado!',
            subtext: 'Primer análisis 100% GRATIS',
            btn: 'Descargar Gratis'
        },
        hero: {
            badgeText: 'Tecnología de IA Avanzada',
            titleLine1: 'Detecta y Gestiona tu Salud con',
            titleHighlight: 'Inteligencia',
            description: 'HerpesDetect utiliza tecnología de inteligencia artificial de última generación para brindarte análisis confidenciales, resultados precisos y un seguimiento personalizado de tu salud. Tu privacidad es nuestra prioridad.',
            btnPrimary: 'Comenzar Ahora',
            btnSecondary: 'Ver Demo',
            stats: [
                { value: 98, suffix: '%', label: 'Precisión' },
                { value: 50, suffix: 'K+', label: 'Usuarios' },
                { value: 100, suffix: '%', label: 'Confidencial' }
            ],
            resultBadge: '✓ Análisis Completo',
            resultLabel: 'Salud Óptima',
            floatingCard1: '100% Privado',
            floatingCard2: 'Resultados Rápidos',
            floatingCard3: 'Alta Precisión',
            scrollText: 'Desliza hacia abajo'
        },
        features: {
            badge: 'Características',
            title: 'Todo lo que Necesitas para',
            titleHighlight: 'Cuidar tu Salud',
            subtitle: 'Tecnología avanzada diseñada con tu privacidad y bienestar como prioridad',
            howItWorks: '¿Cómo funciona?',
            keyBenefits: 'Beneficios clave',
            viewLess: 'Ver menos',
            viewMore: 'Saber más',
            highlightBadge: '🔬 Tecnología Avanzada',
            highlightTitle: 'Análisis Impulsado por',
            highlightTitleGradient: 'Inteligencia Artificial',
            highlightDesc: 'Nuestro algoritmo de IA ha sido entrenado con millones de casos clínicos, ofreciendo una precisión del 98% en la detección temprana. La tecnología de machine learning se actualiza constantemente para mejorar los resultados.',
            highlightList: ['Detección en tiempo real', 'Análisis de patrones avanzados', 'Recomendaciones personalizadas'],
            items: [
                {
                    icon: '🔬', title: 'Análisis con IA',
                    gradient: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(124, 58, 237, 0.1) 100%)',
                    description: 'Algoritmos de machine learning entrenados con millones de casos clínicos para detección precisa.',
                    details: 'Nuestra IA utiliza redes neuronales convolucionales de última generación, entrenadas con más de 5 millones de imágenes clínicas verificadas por dermatólogos. El sistema analiza múltiples patrones visuales simultáneamente para ofrecer resultados con un 98% de precisión.',
                    benefits: ['Precisión del 98% verificada clínicamente', 'Análisis multi-patrón simultáneo', 'Actualización continua del modelo', 'Validación por dermatólogos expertos'],
                    stats: [{ value: '98%', label: 'Precisión' }, { value: '5M+', label: 'Casos entrenados' }, { value: '<3s', label: 'Por análisis' }]
                },
                {
                    icon: '🔒', title: 'Privacidad Total',
                    gradient: 'linear-gradient(135deg, rgba(51, 195, 240, 0.1) 0%, rgba(14, 165, 233, 0.1) 100%)',
                    description: 'Tus datos están encriptados de extremo a extremo. Nunca compartimos tu información con terceros.',
                    details: 'Implementamos encriptación AES-256 de grado militar para proteger todos tus datos. Las imágenes y resultados se procesan localmente en tu dispositivo cuando es posible, y cualquier dato transmitido está protegido con protocolo TLS 1.3.',
                    benefits: ['Encriptación AES-256 de extremo a extremo', 'Cumplimiento HIPAA y GDPR', 'Datos nunca compartidos con terceros', 'Control total sobre tu información'],
                    stats: [{ value: '256-bit', label: 'Encriptación' }, { value: '100%', label: 'Confidencial' }, { value: '0', label: 'Datos vendidos' }]
                },
                {
                    icon: '⚡', title: 'Resultados Rápidos',
                    gradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(249, 115, 22, 0.1) 100%)',
                    description: 'Obtén resultados en segundos. Nuestra tecnología procesa tu análisis de forma instantánea.',
                    details: 'Gracias a nuestra infraestructura optimizada y algoritmos eficientes, procesamos tu análisis en menos de 3 segundos. No más esperas en consultorios o laboratorios. Obtén paz mental al instante desde la comodidad de tu hogar.',
                    benefits: ['Resultados en menos de 3 segundos', 'Procesamiento en dispositivo', 'Sin conexión a internet requerida', 'Historial disponible al instante'],
                    stats: [{ value: '<3s', label: 'Por análisis' }, { value: '24/7', label: 'Disponibilidad' }, { value: '∞', label: 'Sin límites' }]
                },
                {
                    icon: '📊', title: 'Seguimiento Continuo',
                    gradient: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                    description: 'Registra tu historial de salud y observa tu progreso a lo largo del tiempo con gráficos detallados.',
                    details: 'Mantén un registro completo de tu salud con gráficos interactivos y tendencias personalizadas. Nuestro sistema identifica patrones y cambios a lo largo del tiempo, alertándote sobre cualquier variación significativa.',
                    benefits: ['Gráficos interactivos de progreso', 'Alertas de cambios significativos', 'Exportación de reportes PDF', 'Comparativas mensuales automáticas'],
                    stats: [{ value: '365', label: 'Días de historial' }, { value: '50+', label: 'Métricas' }, { value: 'PDF', label: 'Exportable' }]
                },
                {
                    icon: '👨‍⚕️', title: 'Consulta Médica',
                    gradient: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(34, 197, 94, 0.1) 100%)',
                    description: 'Conecta directamente con profesionales de la salud para orientación personalizada cuando lo necesites.',
                    details: 'Accede a nuestra red de dermatólogos y especialistas certificados disponibles las 24 horas. Programa videoconsultas, chats en tiempo real o envía tus resultados para obtener una segunda opinión profesional.',
                    benefits: ['Red de especialistas certificados', 'Videoconsultas desde la app', 'Chat en tiempo real disponible', 'Segunda opinión profesional'],
                    stats: [{ value: '500+', label: 'Especialistas' }, { value: '24/7', label: 'Disponible' }, { value: '<15min', label: 'Tiempo de espera' }]
                },
                {
                    icon: '🔔', title: 'Recordatorios Inteligentes',
                    gradient: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(244, 63, 94, 0.1) 100%)',
                    description: 'Notificaciones personalizadas para tus chequeos, medicamentos y citas médicas importantes.',
                    details: 'Nunca olvides un chequeo o medicamento importante. Nuestro sistema de recordatorios aprende de tus hábitos y te envía notificaciones personalizadas en el momento óptimo para asegurar tu adherencia al tratamiento.',
                    benefits: ['Recordatorios de medicamentos', 'Alertas de chequeos periódicos', 'Sincronización con calendario', 'Notificaciones personalizables'],
                    stats: [{ value: '95%', label: 'Adherencia' }, { value: '∞', label: 'Recordatorios' }, { value: 'Smart', label: 'Adaptativo' }]
                }
            ]
        },
        howItWorks: {
            badge: 'Cómo Funciona',
            title: 'Tres Simples Pasos para',
            titleHighlight: 'Tu Tranquilidad',
            subtitle: 'Un proceso rápido, privado y efectivo diseñado para ti',
            steps: [
                { icon: '📱', title: 'Descarga la App', description: 'Instala HerpesDetect desde App Store o Google Play. El registro es rápido y totalmente anónimo.' },
                { icon: '📸', title: 'Realiza el Análisis', description: 'Toma una foto siguiendo nuestras guías. Nuestra IA procesará la imagen de forma segura y confidencial.' },
                { icon: '✨', title: 'Obtén Resultados', description: 'Recibe un informe detallado con recomendaciones personalizadas y opciones de seguimiento profesional.' }
            ],
            securityTitle: 'Tu Seguridad es Nuestra Prioridad',
            securityDesc: 'Todos los datos están protegidos con encriptación AES-256 de grado militar. Cumplimos con HIPAA y GDPR para garantizar la máxima privacidad de tu información médica.'
        },
        comparison: {
            badge: '📊 Comparativa',
            title: '¿Por qué elegir',
            titleHighlight: 'HerpesDetect',
            subtitle: 'Compara nuestra solución con los métodos tradicionales y descubre la diferencia.',
            comparisonData: [
                { icon: '⚡', feature: 'Velocidad de resultado', herpesDetect: { value: '< 2 minutos', type: 'check' }, visitaMedica: { value: '3-7 días', type: 'warning' }, testFarmacia: { value: '30-60 min', type: 'neutral' } },
                { icon: '💰', feature: 'Costo', herpesDetect: { value: 'Gratis', type: 'check' }, visitaMedica: { value: '$800-3000+', type: 'cross' }, testFarmacia: { value: '$400-1200', type: 'warning' } },
                { icon: '🎯', feature: 'Precisión del análisis', herpesDetect: { value: '98.5%', type: 'check' }, visitaMedica: { value: '95%+', type: 'check' }, testFarmacia: { value: '70-85%', type: 'warning' } },
                { icon: '🔒', feature: 'Privacidad total', herpesDetect: { value: 'Anónimo', type: 'check' }, visitaMedica: { value: 'Expediente', type: 'warning' }, testFarmacia: { value: 'Parcial', type: 'neutral' } },
                { icon: '🏠', feature: 'Desde casa', herpesDetect: { value: 'Sí', type: 'check' }, visitaMedica: { value: 'No', type: 'cross' }, testFarmacia: { value: 'Sí', type: 'check' } },
                { icon: '🤖', feature: 'Análisis por IA', herpesDetect: { value: 'Avanzada', type: 'check' }, visitaMedica: { value: 'No', type: 'cross' }, testFarmacia: { value: 'No', type: 'cross' } },
                { icon: '📊', feature: 'Seguimiento continuo', herpesDetect: { value: 'Incluido', type: 'check' }, visitaMedica: { value: 'Extra', type: 'warning' }, testFarmacia: { value: 'No', type: 'cross' } },
                { icon: '👨‍⚕️', feature: 'Consulta médica', herpesDetect: { value: 'Integrada', type: 'check' }, visitaMedica: { value: 'Presencial', type: 'neutral' }, testFarmacia: { value: 'No', type: 'cross' } }
            ]
        },
        endorsements: {
            badge: '🏆 Respaldado por Expertos',
            title: 'Confianza',
            titleHighlight: 'Profesional',
            subtitle: 'Avalado por instituciones médicas y profesionales de la salud de primer nivel.',
            logosLabel: 'Tecnología validada por',
            institutions: [
                { icon: '🏥', name: 'Instituto Nacional de Dermatología' },
                { icon: '🔬', name: 'Centro de Investigación Biomédica' },
                { icon: '🎓', name: 'Universidad Autónoma de Medicina' },
                { icon: '🏛️', name: 'Sociedad de Infectología' },
                { icon: '🧪', name: 'Laboratorio de IA Médica' }
            ],
            experts: [
                { name: 'Dra. Elena Morales', initials: 'EM', avatarBg: 'linear-gradient(135deg, #0ea5e9, #33C3F0)', title: 'Dermatóloga Especialista', org: 'Hospital Central de México', quote: 'La precisión del algoritmo de HerpesDetect supera muchas herramientas de diagnóstico iniciales. Es un complemento valioso para la atención médica.', credentials: ['MD, PhD', 'Dermatología', '15+ años exp.'] },
                { name: 'Dr. Miguel Herrera', initials: 'MH', avatarBg: 'linear-gradient(135deg, #0284c7, #0ea5e9)', title: 'Investigador en IA Médica', org: 'Centro de Investigación Biomédica', quote: 'El modelo de machine learning utilizado demuestra una capacidad de detección comparable a la de especialistas con años de experiencia.', credentials: ['PhD en IA', 'Machine Learning', '50+ papers'] },
                { name: 'Dra. Sofía Ramírez', initials: 'SR', avatarBg: 'linear-gradient(135deg, #33C3F0, #38bdf8)', title: 'Infectóloga Clínica', org: 'Instituto de Salud Pública', quote: 'Herramientas como HerpesDetect ayudan a reducir el estigma y facilitán el acceso rápido a información de salud de calidad.', credentials: ['Infectología', 'Salud Pública', '12+ años exp.'] }
            ],
            certifications: [
                { icon: '🔐', title: 'HIPAA Compliant', desc: 'Cumplimiento total de privacidad' },
                { icon: '✅', title: 'CE Marking', desc: 'Certificación europea' },
                { icon: '🛡️', title: 'ISO 27001', desc: 'Seguridad de la información' },
                { icon: '📋', title: 'FDA Registered', desc: 'Registro regulatorio' }
            ]
        },
        demo: {
            badge: '📱 Demo Interactiva',
            title: 'Experimenta',
            titleHighlight: 'HerpesDetect',
            titleEnd: 'en acción',
            subtitle: 'Navega por las pantallas de la app y descubre cómo funciona antes de descargarla.',
            screens: [
                { icon: '🏠', label: 'Inicio', description: 'Pantalla principal con acceso rápido a todas las funciones. Revisa tu estado de salud de un vistazo.', features: ['Dashboard personalizado', 'Estadísticas en tiempo real', 'Accesos rápidos'] },
                { icon: '📸', label: 'Escanear', description: 'Captura una imagen con la cámara de tu celular. Nuestro marco de escaneo te guía para obtener la mejor toma.', features: ['Guía de captura inteligente', 'Tips de iluminación', 'Detección automática de zona'] },
                { icon: '📊', label: 'Resultados', description: 'Recibe resultados claros y detallados en segundos, con recomendaciones personalizadas de salud.', features: ['Índice de confianza del 98.5%', 'Recomendaciones personalizadas', 'Historial de análisis'] },
                { icon: '👤', label: 'Perfil', description: 'Gestiona tu cuenta, revisa tu historial completo y configura tus preferencias de privacidad.', features: ['Control total de privacidad', 'Historial detallado', 'Plan personalizable'] }
            ]
        },
        pricing: {
            badge: 'Precios',
            title: 'Planes que se Adaptan a',
            titleHighlight: 'Tus Necesidades',
            subtitle: 'Comienza gratis y actualiza cuando lo necesites',
            currency: '$',
            monthly: 'Mensual',
            annual: 'Anual',
            year: 'año',
            month: 'mes',
            popular: '⭐ Más Popular',
            plans: [
                {
                    icon: '🆓', name: 'Básico', description: 'Para empezar a cuidar tu salud', cta: 'Comenzar Gratis',
                    monthlyPrice: 0, annualPrice: 0,
                    features: [
                        { text: '3 análisis por mes', included: true }, { text: 'Resultados básicos', included: true },
                        { text: 'Historial de 30 días', included: true }, { text: 'Soporte por email', included: true },
                        { text: 'Consulta médica', included: false }, { text: 'Análisis ilimitados', included: false }
                    ]
                },
                {
                    icon: '⚡', name: 'Premium', description: 'Para un cuidado completo', cta: 'Empezar Premium',
                    monthlyPrice: 299, annualPrice: 2990, featured: true,
                    features: [
                        { text: 'Análisis ilimitados', included: true }, { text: 'Resultados detallados con IA', included: true },
                        { text: 'Historial completo', included: true }, { text: 'Soporte prioritario 24/7', included: true },
                        { text: 'Consulta médica incluida', included: true }, { text: 'Reportes PDF exportables', included: true }
                    ]
                },
                {
                    icon: '🏥', name: 'Profesional', description: 'Para profesionales de la salud', cta: 'Contactar Ventas',
                    monthlyPrice: 999, annualPrice: 9990,
                    features: [
                        { text: 'Todo de Premium', included: true }, { text: 'Dashboard profesional', included: true },
                        { text: 'API de integración', included: true }, { text: 'Gestión de pacientes', included: true },
                        { text: 'Reportes avanzados', included: true }, { text: 'Soporte dedicado', included: true }
                    ]
                }
            ],
            trustItems: [
                { icon: '⭐', title: '4.9/5 estrellas', description: 'En App Store' },
                { icon: '🛡️', title: 'SSL Seguro', description: 'Datos protegidos' },
                { icon: '🏆', title: 'App del Año', description: 'Salud Digital 2024' }
            ]
        },
        testimonials: {
            badge: 'Testimonios',
            title: 'Lo que Dicen',
            titleHighlight: 'Nuestros Usuarios',
            subtitle: 'Miles de personas confían en HerpesDetect para cuidar su salud',
            verified: 'Verificado'
        },
        faq: {
            badge: 'FAQ',
            title: 'Preguntas',
            titleHighlight: 'Frecuentes',
            subtitle: 'Resolvemos tus dudas más comunes sobre HerpesDetect',
            ctaTitle: '¿Tienes otra pregunta?',
            ctaSubtitle: 'Nuestro equipo está disponible 24/7 para ayudarte',
            ctaBtn: 'Contactar Soporte',
            items: [
                { question: '¿Qué tan preciso es el análisis de HerpesDetect?', answer: 'HerpesDetect utiliza algoritmos de inteligencia artificial entrenados con más de 5 millones de casos clínicos, logrando una precisión del 98% en la detección. Sin embargo, siempre recomendamos consultar con un profesional médico para un diagnóstico definitivo.' },
                { question: '¿Cómo protegen mi privacidad?', answer: 'Utilizamos encriptación AES-256 de grado militar para todos los datos. Las imágenes se procesan localmente en tu dispositivo cuando es posible, y cualquier dato transmitido está protegido con TLS 1.3. Nunca vendemos ni compartimos tu información con terceros. Cumplimos con HIPAA y GDPR.' },
                { question: '¿Pueden ver mis fotos o resultados?', answer: 'No. Tu privacidad es absoluta. Las imágenes y resultados están encriptados y solo tú tienes acceso. Nuestro equipo no puede ver ni acceder a tus datos personales o médicos bajo ninguna circunstancia.' },
                { question: '¿Puedo usar la app sin conexión a internet?', answer: 'Sí, la funcionalidad de análisis básica está disponible offline. Los resultados se sincronizan automáticamente cuando vuelvas a tener conexión. El historial completo está siempre disponible en tu dispositivo.' },
                { question: '¿Qué incluye la consulta médica del plan Premium?', answer: 'El plan Premium incluye consultas ilimitadas con dermatólogos y especialistas certificados a través de videollamada o chat en tiempo real. Los especialistas pueden revisar tus resultados y proporcionarte orientación personalizada.' },
                { question: '¿Puedo cancelar mi suscripción en cualquier momento?', answer: 'Sí, puedes cancelar tu suscripción en cualquier momento sin penalizaciones. Si cancelas, mantendrás acceso a las funciones premium hasta el final de tu período de facturación actual.' }
            ]
        },
        cta: {
            badge: '🚀 Descarga Ahora',
            title: 'Comienza a Cuidar tu Salud con',
            titleHighlight: 'Inteligencia',
            subtitle: 'Descarga HerpesDetect gratis y obtén tu primer análisis al instante. Disponible en iOS y Android.',
            storeLabel1: 'Descargar en',
            storeLabel2: 'Disponible en',
            qrText: 'Escanea el código QR',
            guarantees: ['100% Confidencial', 'Sin datos vendidos', 'Encriptación militar']
        },
        footer: {
            description: 'Tecnología de IA avanzada para el cuidado de tu salud. Privacidad y precisión en cada análisis.',
            copyright: '© 2024 HerpesDetect. Todos los derechos reservados.',
            privacyBadge1: '🔒 Privacidad Protegida',
            privacyBadge2: '✓ HIPAA Compliant',
            columns: [
                { title: 'Producto', links: [{ label: 'Características', href: '#features' }, { label: 'Precios', href: '#pricing' }, { label: 'Testimonios', href: '#testimonials' }, { label: 'FAQ', href: '#faq' }] },
                { title: 'Empresa', links: [{ label: 'Sobre nosotros', href: '#' }, { label: 'Blog', href: '#' }, { label: 'Prensa', href: '#' }, { label: 'Empleos', href: '#' }] },
                { title: 'Soporte', links: [{ label: 'Centro de ayuda', href: '#' }, { label: 'Contacto', href: '#' }, { label: 'Estado del servicio', href: '#' }, { label: 'Documentación', href: '#' }] },
                { title: 'Legal', links: [{ label: 'Privacidad', href: '#' }, { label: 'Términos', href: '#' }, { label: 'Cookies', href: '#' }, { label: 'Licencias', href: '#' }] }
            ]
        },
        cookie: {
            text: 'Usamos cookies',
            desc: 'para mejorar tu experiencia. Al continuar navegando, aceptas nuestras',
            link: 'políticas de privacidad',
            accept: 'Aceptar',
            essential: 'Solo esenciales'
        },
        chat: {
            botName: 'HerpesDetect Bot',
            status: 'En línea',
            greeting: '¡Hola! 👋 Soy el asistente virtual de HerpesDetect. ¿En qué puedo ayudarte hoy?',
            placeholder: 'Escribe tu mensaje...',
            quickReplies: ['¿Cómo funciona?', 'Precios', 'Privacidad', 'Hablar con un agente'],
            responses: {
                pricing: 'Ofrecemos 3 planes: \n\n• Básico: GRATIS (3 análisis/mes)\n• Premium: $299 MXN/mes (análisis ilimitados, consulta médica)\n• Profesional: $999 MXN/mes (todo Premium + dashboard profesional)\n\n¿Te gustaría saber más de algún plan?',
                privacy: 'Tu privacidad es nuestra prioridad. 🔒 Usamos encriptación AES-256 de grado militar, cumplimos con HIPAA y GDPR. Todos los análisis son 100% anónimos y tus datos nunca se venden a terceros.',
                howItWorks: 'Es muy sencillo:\n\n1️⃣ Descarga la app\n2️⃣ Toma una foto con tu cámara\n3️⃣ Nuestra IA analiza la imagen en segundos\n4️⃣ Recibe resultados con 98.5% de precisión\n\n¡Todo desde la comodidad de tu hogar!',
                accuracy: 'Nuestro algoritmo de IA tiene una precisión del 98.5%, validada por instituciones médicas. Utilizamos modelos de machine learning entrenados con miles de casos clínicos.',
                download: '¡Puedes descargar HerpesDetect gratis! 📱\n\nEstá disponible en App Store (iOS) y Google Play (Android). Tu primer análisis es completamente gratis.',
                agent: 'Entiendo que prefieres hablar con una persona. 🙏 Nuestro equipo de soporte está disponible de lunes a viernes de 9:00 a 18:00 hrs. Puedes escribirnos a soporte@herpesdetect.com y te responderemos lo antes posible.',
                greeting: '¡Hola! 😄 ¿Cómo estás? Estoy aquí para ayudarte con cualquier duda sobre HerpesDetect.',
                thanks: '¡De nada! 😊 Me alegra poder ayudarte. Si tienes más preguntas, no dudes en escribirme.',
                cancel: 'Puedes cancelar tu suscripción en cualquier momento sin penalizaciones. Si cancelas, mantendrás acceso hasta el final de tu período de facturación. Para solicitar un reembolso, contáctanos a soporte@herpesdetect.com.',
                fallback: 'Gracias por tu mensaje. No estoy seguro de entender tu pregunta. ¿Podrías reformularla? También puedes usar los botones de respuesta rápida o escribir sobre: precios, privacidad, cómo funciona, o descargar la app.'
            }
        }
    },
    en: {
        nav: {
            features: 'Features',
            howItWorks: 'How It Works',
            pricing: 'Pricing',
            testimonials: 'Testimonials',
            cta: 'Start Free'
        },
        promo: {
            text: '🔥 Limited time offer!',
            subtext: 'First analysis 100% FREE',
            btn: 'Download Free'
        },
        hero: {
            badgeText: 'Advanced AI Technology',
            titleLine1: 'Detect and Manage Your Health with',
            titleHighlight: 'Intelligence',
            description: 'HerpesDetect uses cutting-edge artificial intelligence technology to provide you with confidential analysis, accurate results, and personalized health monitoring. Your privacy is our priority.',
            btnPrimary: 'Get Started',
            btnSecondary: 'See Demo',
            stats: [
                { value: 98, suffix: '%', label: 'Accuracy' },
                { value: 50, suffix: 'K+', label: 'Users' },
                { value: 100, suffix: '%', label: 'Confidential' }
            ],
            resultBadge: '✓ Analysis Complete',
            resultLabel: 'Optimal Health',
            floatingCard1: '100% Private',
            floatingCard2: 'Fast Results',
            floatingCard3: 'High Accuracy',
            scrollText: 'Scroll down'
        },
        features: {
            badge: 'Features',
            title: 'Everything You Need to',
            titleHighlight: 'Take Care of Your Health',
            subtitle: 'Advanced technology designed with your privacy and well-being as priority',
            howItWorks: 'How does it work?',
            keyBenefits: 'Key benefits',
            viewLess: 'View less',
            viewMore: 'Learn more',
            highlightBadge: '🔬 Advanced Technology',
            highlightTitle: 'Analysis Powered by',
            highlightTitleGradient: 'Artificial Intelligence',
            highlightDesc: 'Our AI algorithm has been trained with millions of clinical cases, offering 98% accuracy in early detection. Machine learning technology is constantly updated to improve results.',
            highlightList: ['Real-time detection', 'Advanced pattern analysis', 'Personalized recommendations'],
            items: [
                {
                    icon: '🔬', title: 'AI Analysis',
                    gradient: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(124, 58, 237, 0.1) 100%)',
                    description: 'Machine learning algorithms trained with millions of clinical cases for precise detection.',
                    details: 'Our AI uses state-of-the-art convolutional neural networks, trained with over 5 million clinical images verified by dermatologists. The system analyzes multiple visual patterns simultaneously to deliver results with 98% accuracy.',
                    benefits: ['98% clinically verified accuracy', 'Simultaneous multi-pattern analysis', 'Continuous model updates', 'Validation by expert dermatologists'],
                    stats: [{ value: '98%', label: 'Accuracy' }, { value: '5M+', label: 'Cases trained' }, { value: '<3s', label: 'Per analysis' }]
                },
                {
                    icon: '🔒', title: 'Total Privacy',
                    gradient: 'linear-gradient(135deg, rgba(51, 195, 240, 0.1) 0%, rgba(14, 165, 233, 0.1) 100%)',
                    description: 'Your data is encrypted end-to-end. We never share your information with third parties.',
                    details: 'We implement military-grade AES-256 encryption to protect all your data. Images and results are processed locally on your device when possible, and any transmitted data is protected with TLS 1.3 protocol.',
                    benefits: ['End-to-end AES-256 encryption', 'HIPAA and GDPR compliance', 'Data never shared with third parties', 'Full control over your information'],
                    stats: [{ value: '256-bit', label: 'Encryption' }, { value: '100%', label: 'Confidential' }, { value: '0', label: 'Data sold' }]
                },
                {
                    icon: '⚡', title: 'Fast Results',
                    gradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(249, 115, 22, 0.1) 100%)',
                    description: 'Get results in seconds. Our technology processes your analysis instantly.',
                    details: 'Thanks to our optimized infrastructure and efficient algorithms, we process your analysis in less than 3 seconds. No more waiting in offices or laboratories. Get peace of mind instantly from the comfort of your home.',
                    benefits: ['Results in less than 3 seconds', 'On-device processing', 'No internet connection required', 'History available instantly'],
                    stats: [{ value: '<3s', label: 'Per analysis' }, { value: '24/7', label: 'Availability' }, { value: '∞', label: 'Unlimited' }]
                },
                {
                    icon: '📊', title: 'Continuous Tracking',
                    gradient: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                    description: 'Record your health history and observe your progress over time with detailed charts.',
                    details: 'Keep a complete record of your health with interactive charts and personalized trends. Our system identifies patterns and changes over time, alerting you about any significant variation.',
                    benefits: ['Interactive progress charts', 'Significant change alerts', 'PDF report export', 'Automatic monthly comparisons'],
                    stats: [{ value: '365', label: 'Days of history' }, { value: '50+', label: 'Metrics' }, { value: 'PDF', label: 'Exportable' }]
                },
                {
                    icon: '👨‍⚕️', title: 'Medical Consultation',
                    gradient: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(34, 197, 94, 0.1) 100%)',
                    description: 'Connect directly with healthcare professionals for personalized guidance when you need it.',
                    details: 'Access our network of certified dermatologists and specialists available 24 hours. Schedule video consultations, real-time chats, or send your results for a professional second opinion.',
                    benefits: ['Network of certified specialists', 'Video consultations from the app', 'Real-time chat available', 'Professional second opinion'],
                    stats: [{ value: '500+', label: 'Specialists' }, { value: '24/7', label: 'Available' }, { value: '<15min', label: 'Wait time' }]
                },
                {
                    icon: '🔔', title: 'Smart Reminders',
                    gradient: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(244, 63, 94, 0.1) 100%)',
                    description: 'Personalized notifications for your check-ups, medications, and important medical appointments.',
                    details: 'Never forget an important check-up or medication. Our reminder system learns from your habits and sends you personalized notifications at the optimal time to ensure your treatment adherence.',
                    benefits: ['Medication reminders', 'Periodic check-up alerts', 'Calendar sync', 'Customizable notifications'],
                    stats: [{ value: '95%', label: 'Adherence' }, { value: '∞', label: 'Reminders' }, { value: 'Smart', label: 'Adaptative' }]
                }
            ]
        },
        howItWorks: {
            badge: 'How It Works',
            title: 'Three Simple Steps to',
            titleHighlight: 'Your Peace of Mind',
            subtitle: 'A fast, private, and effective process designed for you',
            steps: [
                { icon: '📱', title: 'Download the App', description: 'Install HerpesDetect from App Store or Google Play. Registration is quick and completely anonymous.' },
                { icon: '📸', title: 'Perform the Analysis', description: 'Take a photo following our guides. Our AI will process the image securely and confidentially.' },
                { icon: '✨', title: 'Get Results', description: 'Receive a detailed report with personalized recommendations and professional follow-up options.' }
            ],
            securityTitle: 'Your Security is Our Priority',
            securityDesc: 'All data is protected with military-grade AES-256 encryption. We comply with HIPAA and GDPR to ensure maximum privacy of your medical information.'
        },
        comparison: {
            badge: '📊 Comparison',
            title: 'Why choose',
            titleHighlight: 'HerpesDetect',
            subtitle: 'Compare our solution with traditional methods and discover the difference.',
            comparisonData: [
                { icon: '⚡', feature: 'Result Speed', herpesDetect: { value: '< 2 minutes', type: 'check' }, visitaMedica: { value: '3-7 days', type: 'warning' }, testFarmacia: { value: '30-60 min', type: 'neutral' } },
                { icon: '💰', feature: 'Cost', herpesDetect: { value: 'Free', type: 'check' }, visitaMedica: { value: 'MX$ 800-3000+', type: 'cross' }, testFarmacia: { value: 'MX$ 400-1200', type: 'warning' } },
                { icon: '🎯', feature: 'Analysis Accuracy', herpesDetect: { value: '98.5%', type: 'check' }, visitaMedica: { value: '95%+', type: 'check' }, testFarmacia: { value: '70-85%', type: 'warning' } },
                { icon: '🔒', feature: 'Total Privacy', herpesDetect: { value: 'Anonymous', type: 'check' }, visitaMedica: { value: 'Medical Record', type: 'warning' }, testFarmacia: { value: 'Partial', type: 'neutral' } },
                { icon: '🏠', feature: 'From Home', herpesDetect: { value: 'Yes', type: 'check' }, visitaMedica: { value: 'No', type: 'cross' }, testFarmacia: { value: 'Yes', type: 'check' } },
                { icon: '🤖', feature: 'AI Analysis', herpesDetect: { value: 'Advanced', type: 'check' }, visitaMedica: { value: 'No', type: 'cross' }, testFarmacia: { value: 'No', type: 'cross' } },
                { icon: '📊', feature: 'Continuous Tracking', herpesDetect: { value: 'Included', type: 'check' }, visitaMedica: { value: 'Extra', type: 'warning' }, testFarmacia: { value: 'No', type: 'cross' } },
                { icon: '👨‍⚕️', feature: 'Medical Consultation', herpesDetect: { value: 'Integrated', type: 'check' }, visitaMedica: { value: 'In-person', type: 'neutral' }, testFarmacia: { value: 'No', type: 'cross' } }
            ]
        },
        endorsements: {
            badge: '🏆 Expert Endorsed',
            title: 'Professional',
            titleHighlight: 'Trust',
            subtitle: 'Endorsed by top medical institutions and healthcare professionals.',
            logosLabel: 'Technology validated by',
            institutions: [
                { icon: '🏥', name: 'National Institute of Dermatology' },
                { icon: '🔬', name: 'Biomedical Research Center' },
                { icon: '🎓', name: 'Autonomous University of Medicine' },
                { icon: '🏛️', name: 'Infectious Disease Society' },
                { icon: '🧪', name: 'Medical AI Laboratory' }
            ],
            experts: [
                { name: 'Dr. Elena Morales', initials: 'EM', avatarBg: 'linear-gradient(135deg, #0ea5e9, #33C3F0)', title: 'Dermatologist Specialist', org: 'Central Hospital of Mexico', quote: 'HerpesDetect algorithm precision surpasses many initial diagnostic tools. It is a valuable complement to medical care.', credentials: ['MD, PhD', 'Dermatology', '15+ years exp.'] },
                { name: 'Dr. Miguel Herrera', initials: 'MH', avatarBg: 'linear-gradient(135deg, #0284c7, #0ea5e9)', title: 'Medical AI Researcher', org: 'Biomedical Research Center', quote: 'The machine learning model used demonstrates detection capability comparable to that of specialists with years of experience.', credentials: ['PhD in AI', 'Machine Learning', '50+ papers'] },
                { name: 'Dr. Sofia Ramirez', initials: 'SR', avatarBg: 'linear-gradient(135deg, #33C3F0, #38bdf8)', title: 'Clinical Infectologist', org: 'Public Health Institute', quote: 'Tools like HerpesDetect help reduce stigma and facilitate rapid access to quality health information.', credentials: ['Infectology', 'Public Health', '12+ years exp.'] }
            ],
            certifications: [
                { icon: '🔐', title: 'HIPAA Compliant', desc: 'Total privacy compliance' },
                { icon: '✅', title: 'CE Marking', desc: 'European certification' },
                { icon: '🛡️', title: 'ISO 27001', desc: 'Information security' },
                { icon: '📋', title: 'FDA Registered', desc: 'Regulatory registration' }
            ]
        },
        demo: {
            badge: '📱 Interactive Demo',
            title: 'Experience',
            titleHighlight: 'HerpesDetect',
            titleEnd: 'in action',
            subtitle: 'Navigate through the app screens and discover how it works before downloading.',
            screens: [
                { icon: '🏠', label: 'Home', description: 'Main screen with quick access to all functions. Check your health status at a glance.', features: ['Personalized dashboard', 'Real-time statistics', 'Quick access'] },
                { icon: '📸', label: 'Scan', description: 'Capture an image with your phone camera. Our scanning frame guides you to get the best shot.', features: ['Smart capture guide', 'Lighting tips', 'Automatic zone detection'] },
                { icon: '📊', label: 'Results', description: 'Receive clear and detailed results in seconds, with personalized health recommendations.', features: ['98.5% confidence index', 'Personalized recommendations', 'Analysis history'] },
                { icon: '👤', label: 'Profile', description: 'Manage your account, review your full history and configure your privacy preferences.', features: ['Total privacy control', 'Detailed history', 'Customizable plan'] }
            ]
        },
        pricing: {
            badge: 'Pricing',
            title: 'Plans that Adapt to',
            titleHighlight: 'Your Needs',
            subtitle: 'Start free and upgrade when you need to',
            currency: 'MX$',
            monthly: 'Monthly',
            annual: 'Annual',
            year: 'year',
            month: 'month',
            popular: '⭐ Most Popular',
            plans: [
                {
                    icon: '🆓', name: 'Basic', description: 'To start taking care of your health', cta: 'Start Free',
                    monthlyPrice: 0, annualPrice: 0,
                    features: [
                        { text: '3 analyses per month', included: true }, { text: 'Basic results', included: true },
                        { text: '30-day history', included: true }, { text: 'Email support', included: true },
                        { text: 'Medical consultation', included: false }, { text: 'Unlimited analyses', included: false }
                    ]
                },
                {
                    icon: '⚡', name: 'Premium', description: 'For complete care', cta: 'Start Premium',
                    monthlyPrice: 299, annualPrice: 2990, featured: true,
                    features: [
                        { text: 'Unlimited analyses', included: true }, { text: 'Detailed AI results', included: true },
                        { text: 'Complete history', included: true }, { text: 'Priority 24/7 support', included: true },
                        { text: 'Medical consultation included', included: true }, { text: 'Exportable PDF reports', included: true }
                    ]
                },
                {
                    icon: '🏥', name: 'Professional', description: 'For healthcare professionals', cta: 'Contact Sales',
                    monthlyPrice: 999, annualPrice: 9990,
                    features: [
                        { text: 'Everything in Premium', included: true }, { text: 'Professional dashboard', included: true },
                        { text: 'Integration API', included: true }, { text: 'Patient management', included: true },
                        { text: 'Advanced reports', included: true }, { text: 'Dedicated support', included: true }
                    ]
                }
            ],
            trustItems: [
                { icon: '⭐', title: '4.9/5 stars', description: 'On App Store' },
                { icon: '🛡️', title: 'SSL Secure', description: 'Protected data' },
                { icon: '🏆', title: 'App of the Year', description: 'Digital Health 2024' }
            ]
        },
        testimonials: {
            badge: 'Testimonials',
            title: 'What Our',
            titleHighlight: 'Users Say',
            subtitle: 'Thousands of people trust HerpesDetect to take care of their health',
            verified: 'Verified'
        },
        faq: {
            badge: 'FAQ',
            title: 'Frequently',
            titleHighlight: 'Asked Questions',
            subtitle: 'We answer your most common questions about HerpesDetect',
            ctaTitle: 'Have another question?',
            ctaSubtitle: 'Our team is available 24/7 to help you',
            ctaBtn: 'Contact Support',
            items: [
                { question: 'How accurate is HerpesDetect analysis?', answer: 'HerpesDetect uses artificial intelligence algorithms trained with over 5 million clinical cases, achieving 98% detection accuracy. However, we always recommend consulting with a medical professional for a definitive diagnosis.' },
                { question: 'How do you protect my privacy?', answer: 'We use military-grade AES-256 encryption for all data. Images are processed locally on your device when possible, and any transmitted data is protected with TLS 1.3. We never sell or share your information with third parties. We comply with HIPAA and GDPR.' },
                { question: 'Can you see my photos or results?', answer: 'No. Your privacy is absolute. Images and results are encrypted and only you have access. Our team cannot view or access your personal or medical data under any circumstances.' },
                { question: 'Can I use the app without internet connection?', answer: 'Yes, basic analysis functionality is available offline. Results sync automatically when you reconnect. Complete history is always available on your device.' },
                { question: 'What does the Premium plan medical consultation include?', answer: 'The Premium plan includes unlimited consultations with certified dermatologists and specialists via video call or real-time chat. Specialists can review your results and provide personalized guidance.' },
                { question: 'Can I cancel my subscription at any time?', answer: 'Yes, you can cancel your subscription at any time without penalties. If you cancel, you will retain access to premium features until the end of your current billing period.' }
            ]
        },
        cta: {
            badge: '🚀 Download Now',
            title: 'Start Taking Care of Your Health with',
            titleHighlight: 'Intelligence',
            subtitle: 'Download HerpesDetect free and get your first analysis instantly. Available on iOS and Android.',
            storeLabel1: 'Download on',
            storeLabel2: 'Available on',
            qrText: 'Scan the QR code',
            guarantees: ['100% Confidential', 'No data sold', 'Military encryption']
        },
        footer: {
            description: 'Advanced AI technology for your health care. Privacy and precision in every analysis.',
            copyright: '© 2024 HerpesDetect. All rights reserved.',
            privacyBadge1: '🔒 Privacy Protected',
            privacyBadge2: '✓ HIPAA Compliant',
            columns: [
                { title: 'Product', links: [{ label: 'Features', href: '#features' }, { label: 'Pricing', href: '#pricing' }, { label: 'Testimonials', href: '#testimonials' }, { label: 'FAQ', href: '#faq' }] },
                { title: 'Company', links: [{ label: 'About Us', href: '#' }, { label: 'Blog', href: '#' }, { label: 'Press', href: '#' }, { label: 'Careers', href: '#' }] },
                { title: 'Support', links: [{ label: 'Help Center', href: '#' }, { label: 'Contact', href: '#' }, { label: 'Service Status', href: '#' }, { label: 'Documentation', href: '#' }] },
                { title: 'Legal', links: [{ label: 'Privacy', href: '#' }, { label: 'Terms', href: '#' }, { label: 'Cookies', href: '#' }, { label: 'Licenses', href: '#' }] }
            ]
        },
        cookie: {
            text: 'We use cookies',
            desc: 'to improve your experience. By continuing to browse, you accept our',
            link: 'privacy policy',
            accept: 'Accept',
            essential: 'Essential only'
        },
        chat: {
            botName: 'HerpesDetect Bot',
            status: 'Online',
            greeting: 'Hello! 👋 I\'m the HerpesDetect virtual assistant. How can I help you today?',
            placeholder: 'Type your message...',
            quickReplies: ['How does it work?', 'Pricing', 'Privacy', 'Talk to an agent'],
            responses: {
                pricing: 'We offer 3 plans:\n\n• Basic: FREE (3 analyses/month)\n• Premium: MX$299/month (unlimited analyses, medical consultation)\n• Professional: MX$999/month (everything in Premium + pro dashboard)\n\nWould you like to know more about a plan?',
                privacy: 'Your privacy is our priority. 🔒 We use military-grade AES-256 encryption, comply with HIPAA and GDPR. All analyses are 100% anonymous and your data is never sold to third parties.',
                howItWorks: 'It\'s very simple:\n\n1️⃣ Download the app\n2️⃣ Take a photo with your camera\n3️⃣ Our AI analyzes the image in seconds\n4️⃣ Get results with 98.5% accuracy\n\nAll from the comfort of your home!',
                accuracy: 'Our AI algorithm has 98.5% accuracy, validated by medical institutions. We use machine learning models trained with thousands of clinical cases.',
                download: 'You can download HerpesDetect for free! 📱\n\nIt\'s available on the App Store (iOS) and Google Play (Android). Your first analysis is completely free.',
                agent: 'I understand you\'d prefer to talk to a person. 🙏 Our support team is available Monday to Friday from 9:00 AM to 6:00 PM. You can email us at support@herpesdetect.com and we\'ll respond as soon as possible.',
                greeting: 'Hello! 😄 How are you? I\'m here to help you with any questions about HerpesDetect.',
                thanks: 'You\'re welcome! 😊 I\'m glad I could help. If you have more questions, feel free to ask.',
                cancel: 'You can cancel your subscription at any time without penalties. If you cancel, you\'ll keep access until the end of your billing period. To request a refund, contact us at support@herpesdetect.com.',
                fallback: 'Thanks for your message. I\'m not sure I understand your question. Could you rephrase it? You can also use the quick reply buttons or ask about: pricing, privacy, how it works, or downloading the app.'
            }
        }
    }
};
