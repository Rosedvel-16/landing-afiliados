import { images, img } from './images';

const REGISTER_URL = 'https://lernymart.com/register';

interface ValueProp {
  icon: string;
  title: string;
  description: string;
  image: string;
}

interface Benefit {
  icon: string;
  title: string;
  description: string;
}

interface Step {
  number: string;
  title: string;
  description: string;
  image: string;
}

interface CourseCategory {
  icon: string;
  tag: string;
  title: string;
  description: string;
  commission: string;
  image: string;
}

interface Testimonial {
  name: string;
  role: string;
  country: string;
  quote: string;
  image: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface GalleryItem {
  src: string;
  alt: string;
  layout: 'tall' | 'cell' | 'circle' | 'wide';
  label?: string;
}

const valueProps: ValueProp[] = [
  {
    icon: 'ri-money-dollar-circle-line',
    title: 'Tú decides cuánto ganar',
    description: 'Comisiones justas y transparentes en cada curso que promociones.',
    image: images.valueStrip[0],
  },
  {
    icon: 'ri-time-line',
    title: 'A tu propio ritmo',
    description: 'Sin horarios ni metas obligatorias. Comparte cuando quieras.',
    image: images.valueStrip[1],
  },
  {
    icon: 'ri-share-line',
    title: 'Tu enlace, tus ingresos',
    description: 'Un link único por curso. Rastrea clics y ventas en tiempo real.',
    image: images.valueStrip[2],
  },
  {
    icon: 'ri-graduation-cap-line',
    title: 'Cursos de alto valor',
    description: 'Formación profesional con certificación internacional Intercet.',
    image: images.valueStrip[3],
  },
];

const benefits: Benefit[] = [
  {
    icon: 'ri-percent-line',
    title: 'Comisiones justas para todos',
    description:
      'Cada curso define su porcentaje de forma transparente. Sin favoritismos: todos los afiliados acceden a las mismas condiciones.',
  },
  {
    icon: 'ri-links-line',
    title: 'Enlaces únicos por curso',
    description:
      'Explora el marketplace, elige los cursos que encajan con tu audiencia y obtén un link exclusivo para cada uno.',
  },
  {
    icon: 'ri-dashboard-line',
    title: 'Panel de afiliado',
    description:
      'Monitorea clics, conversiones y ganancias acumuladas desde tu dashboard en Lernymart.',
  },
  {
    icon: 'ri-award-line',
    title: 'Certificación Intercet',
    description:
      'Promociona cursos con respaldo de Intercet, empresa certificadora de ISOs reconocidas internacionalmente.',
  },
  {
    icon: 'ri-smartphone-line',
    title: 'Ideal para creadores',
    description:
      'Diseñado para influencers y creadores de contenido en Instagram, TikTok, YouTube, LinkedIn y más.',
  },
  {
    icon: 'ri-wallet-3-line',
    title: 'Sin inversión inicial',
    description:
      'No compras inventario ni kits. Solo regístrate, elige un curso y empieza a compartir.',
  },
];

const steps: Step[] = [
  {
    number: '01',
    title: 'Regístrate gratis',
    description: 'Crea tu cuenta en Lernymart en minutos. Sin costo de entrada ni permanencia.',
    image: images.steps[0],
  },
  {
    number: '02',
    title: 'Explora el marketplace',
    description:
      'Navega cientos de cursos: negocios, tecnología, certificaciones ISO, desarrollo personal y más.',
    image: images.steps[1],
  },
  {
    number: '03',
    title: 'Selecciona un curso',
    description:
      'Afíliate al curso que mejor conecte con tu audiencia y recibe tu enlace único al instante.',
    image: images.steps[2],
  },
  {
    number: '04',
    title: 'Comparte y gana',
    description:
      'Publica tu link en redes, stories o comunidad. Cada venta confirmada genera tu comisión.',
    image: images.steps[3],
  },
];

const courseCategories: CourseCategory[] = [
  {
    icon: 'ri-shield-check-line',
    tag: 'Certificación ISO',
    title: 'Auditor Líder en Sistemas de Gestión',
    description:
      'ISO 9001, 37001, 45001, 14001, 27001 y más. Formación con certificación internacional Intercet.',
    commission: 'Hasta 35%',
    image: images.courses[0],
  },
  {
    icon: 'ri-file-list-3-line',
    tag: 'Normativa',
    title: 'Tetranorma',
    description:
      'Domina la gestión normativa y posiciónate como referente en cumplimiento y calidad.',
    commission: 'Hasta 30%',
    image: images.courses[1],
  },
  {
    icon: 'ri-briefcase-4-line',
    tag: 'Negocios',
    title: 'Emprendimiento y liderazgo',
    description:
      'Cursos de gestión, ventas y habilidades blandas para audiencias profesionales.',
    commission: 'Hasta 40%',
    image: images.courses[2],
  },
  {
    icon: 'ri-code-s-slash-line',
    tag: 'Tecnología',
    title: 'Desarrollo y herramientas digitales',
    description:
      'Programación, marketing digital, IA y productividad — alto demanda en redes sociales.',
    commission: 'Hasta 35%',
    image: images.courses[3],
  },
];

const testimonials: Testimonial[] = [
  {
    name: 'Carla M.',
    role: 'Creadora de contenido',
    country: 'Perú',
    quote:
      'Encontré cursos de ISO que mi audiencia de LinkedIn buscaba. En el primer mes recuperé el tiempo invertido con tres ventas.',
    image: images.testimonials[0],
  },
  {
    name: 'Andrés R.',
    role: 'Influencer tech',
    country: 'México',
    quote:
      'Me gusta que puedo afiliarme curso por curso. Elijo lo que encaja con mi nicho y el panel me muestra todo en tiempo real.',
    image: images.testimonials[1],
  },
  {
    name: 'Valentina S.',
    role: 'Coach profesional',
    country: 'Colombia',
    quote:
      'La certificación Intercet le da credibilidad a lo que promociono. Mis seguidores confían y eso se nota en las conversiones.',
    image: images.testimonials[2],
  },
];

const galleryItems: GalleryItem[] = [
  { src: images.gallery[0], alt: 'Equipo aprendiendo en línea', layout: 'tall', label: 'Comunidad activa' },
  { src: images.gallery[1], alt: 'Graduación y formación premium', layout: 'cell', label: 'Cursos premium' },
  { src: images.gallery[2], alt: 'Reunión de negocios', layout: 'circle' },
  { src: images.gallery[3], alt: 'Creadores digitales en acción', layout: 'wide', label: 'Creadores digitales' },
  { src: images.gallery[4], alt: 'Profesionales colaborando', layout: 'cell' },
  { src: images.gallery[5], alt: 'Sesión de capacitación ISO', layout: 'cell', label: 'Formación ISO' },
];

const faqs: FaqItem[] = [
  {
    question: '¿Quién puede ser afiliado en Lernymart?',
    answer:
      'Cualquier persona con presencia en redes sociales, blog, newsletter o comunidad online. No necesitas ser instructor ni tener experiencia previa en ventas.',
  },
  {
    question: '¿Cuánto puedo ganar como afiliado?',
    answer:
      'Depende del curso que promociones y de tu alcance. Cada curso muestra su porcentaje de comisión de forma transparente. Usa nuestra calculadora para estimar tus ganancias mensuales.',
  },
  {
    question: '¿Necesito invertir dinero para empezar?',
    answer:
      'No. A diferencia de programas con kits de inicio, en Lernymart solo te registras, exploras el marketplace y eliges los cursos a los que quieres afiliarte.',
  },
  {
    question: '¿Qué es la certificación Intercet?',
    answer:
      'Intercet es una empresa certificadora de sistemas ISO. Los cursos promovidos por Intercet en Lernymart incluyen certificación internacional en normas como ISO 9001, 37001, 45001, 14001 y 27001.',
  },
  {
    question: '¿Cómo recibo mis comisiones?',
    answer:
      'Las ventas realizadas con tu enlace único se registran automáticamente en tu panel de afiliado. Los pagos se procesan según el calendario definido en tu cuenta.',
  },
  {
    question: '¿Puedo promocionar varios cursos a la vez?',
    answer:
      'Sí. Puedes afiliarte a tantos cursos como desees y tendrás un enlace único para cada uno. Así adaptas tu estrategia a distintas audiencias.',
  },
];

function createNav(): string {
  return `
    <nav class="nav">
      <div class="container nav__inner">
        <a href="#" class="nav__logo">
          <span class="nav__logo-mark">L</span>
          Lerny<span class="nav__logo-accent">mart</span>
        </a>
        <ul class="nav__links">
          <li><a href="#beneficios">Beneficios</a></li>
          <li><a href="#cursos">Cursos</a></li>
          <li><a href="#ganancias">Ganancias</a></li>
          <li><a href="#como-funciona">Cómo funciona</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>
        <a href="#registro" class="btn btn--sm btn--primary">Únete gratis</a>
      </div>
    </nav>
  `;
}

function createHero(): string {
  return `
    <section class="hero">
      <div class="container hero__inner">
        <div class="hero__content">
          <span class="badge"><i class="ri-vip-crown-line"></i> Programa de Afiliados</span>
          <h1 class="hero__title">
            Monetiza tu influencia promoviendo
            <span class="highlight-text">cursos de calidad</span>
          </h1>
          <p class="hero__subtitle">
            Si tienes audiencia en redes sociales, Lernymart te da las herramientas para
            ganar comisiones justas. Regístrate, explora el marketplace, elige un curso
            y comparte tu enlace único.
          </p>
          <div class="hero__actions">
            <a href="#registro" class="btn btn--primary btn--lg">
              <i class="ri-user-add-line"></i> Empezar ahora
            </a>
            <a href="#ganancias" class="btn btn--outline">
              <i class="ri-calculator-line"></i> Calcula tus ganancias
            </a>
          </div>
          <div class="hero__stats">
            <div class="stat">
              <strong>+500</strong>
              <span>Cursos disponibles</span>
            </div>
            <div class="stat">
              <strong>Hasta 40%</strong>
              <span>Comisión por venta</span>
            </div>
            <div class="stat">
              <strong>$0</strong>
              <span>Inversión inicial</span>
            </div>
          </div>
        </div>
        <div class="hero__visual">
          <div class="hero-stage">
            <figure class="hero-stage__main">
              ${img(images.hero.main, 'Afiliado promocionando cursos en Lernymart', 'frame', 'eager')}
            </figure>
            <figure class="hero-stage__secondary">
              ${img(images.hero.secondary, 'Estudiante aprendiendo en plataforma online', 'diagonal')}
            </figure>
            <figure class="hero-stage__accent">
              ${img(images.hero.accent, 'Equipo celebrando resultados', 'circle')}
            </figure>
            <div class="hero-stage__cards">
              <div class="hero-stage__card hero-stage__card--link">
                <i class="ri-link-m"></i>
                <div>
                  <span>Tu enlace único</span>
                  <strong>tu-link.lernymart.com</strong>
                </div>
              </div>
              <div class="hero-stage__card hero-stage__card--earnings">
                <i class="ri-line-chart-line"></i>
                <div>
                  <span>Comisiones del mes</span>
                  <strong>S/ 2,450</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function createValueStrip(): string {
  const items = valueProps
    .map(
      (v) => `
      <article class="value-card">
        <div class="value-card__media">
          ${img(v.image, v.title, 'wave')}
          <div class="value-card__overlay"></div>
          <i class="${v.icon} value-card__icon"></i>
        </div>
        <div class="value-card__body">
          <h3>${v.title}</h3>
          <p>${v.description}</p>
        </div>
      </article>
    `,
    )
    .join('');

  return `<section class="value-strip"><div class="container value-strip__grid">${items}</div></section>`;
}

function createVisualGallery(): string {
  const items = galleryItems
    .map(
      (g) => `
      <figure class="gallery-item gallery-item--${g.layout}">
        <div class="gallery-item__frame">
          ${img(g.src, g.alt, 'frame')}
        </div>
        ${g.label ? `<figcaption class="gallery-item__label">${g.label}</figcaption>` : ''}
      </figure>
    `,
    )
    .join('');

  return `
    <section class="gallery-section">
      <div class="container">
        <div class="gallery-section__header">
          <span class="section__eyebrow">Vida real, resultados reales</span>
          <h2>Educación que se <strong>ve y se siente</strong></h2>
        </div>
        <div class="gallery-bento">${items}</div>
      </div>
    </section>
  `;
}

function createBenefits(): string {
  const cards = benefits
    .map(
      (b) => `
      <article class="benefit-card">
        <div class="benefit-card__icon"><i class="${b.icon}"></i></div>
        <h3>${b.title}</h3>
        <p>${b.description}</p>
      </article>
    `,
    )
    .join('');

  return `
    <section id="beneficios" class="section">
      <div class="container">
        <div class="benefits-showcase">
          <div class="benefits-showcase__media">
            <div class="benefits-showcase__badge">
              <i class="ri-award-fill"></i>
              <span>Certificación Intercet</span>
            </div>
            <div class="benefits-showcase__collage">
              <div class="benefits-showcase__primary">
                ${img(images.benefits.wide, 'Entrega de certificado ISO Intercet', 'frame')}
              </div>
              <div class="benefits-showcase__secondary">
                ${img(images.benefits.detail, 'Equipo Intercet', 'frame')}
              </div>
            </div>
          </div>
          <div class="benefits-showcase__content">
            <span class="section__eyebrow">¿Por qué Lernymart?</span>
            <h2>Todo lo que necesitas para <strong>monetizar tu contenido</strong></h2>
            <p>
              Herramientas pensadas para creadores digitales que quieren promover
              educación online con respaldo profesional.
            </p>
            <div class="benefits-grid benefits-grid--compact">${cards}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function createSteps(): string {
  const items = steps
    .map(
      (s) => `
      <article class="step-card">
        <div class="step-card__media">
          ${img(s.image, s.title, 'frame')}
          <span class="step-card__number">${s.number}</span>
        </div>
        <div class="step-card__body">
          <h3>${s.title}</h3>
          <p>${s.description}</p>
        </div>
      </article>
    `,
    )
    .join('');

  return `
    <section id="como-funciona" class="section section--soft">
      <div class="container">
        <div class="section__header">
          <span class="section__eyebrow">Proceso simple</span>
          <h2>Empieza a ganar en <strong>4 pasos</strong></h2>
          <p>Sin inventario, sin kits de bienvenida. Solo tu influencia y cursos de valor.</p>
        </div>
        <div class="steps-grid">${items}</div>
      </div>
    </section>
  `;
}

function createEarningsCalculator(): string {
  return `
    <section id="ganancias" class="section">
      <div class="container">
        <div class="earnings-layout">
          <div class="earnings-layout__visual">
            <div class="earnings-visual">
              ${img(images.earnings, 'Vendedores calculando comisiones de ventas', 'frame')}
              <div class="earnings-visual__card">
                <span>Meta mensual</span>
                <strong id="calc-result-preview">S/ 897</strong>
              </div>
            </div>
          </div>
          <div class="earnings-layout__content">
            <span class="section__eyebrow">Tú decides cuánto ganar</span>
            <h2>Calcula tus <strong>ganancias potenciales</strong></h2>
            <p>
              Cada curso define su comisión de forma transparente. Mueve los controles
              y descubre cuánto podrías ganar al mes promoviendo en tus redes.
            </p>
            <div class="calculator-card">
              <div class="calculator-card__result">
                <span>Ganancia estimada al mes</span>
                <strong id="calc-result">S/ 0</strong>
              </div>
              <div class="calculator-field">
                <label for="calc-sales">
                  Ventas al mes: <strong id="calc-sales-value">10</strong>
                </label>
                <input type="range" id="calc-sales" min="1" max="100" value="10" />
              </div>
              <div class="calculator-field">
                <label for="calc-price">
                  Precio promedio del curso: <strong id="calc-price-value">S/ 299</strong>
                </label>
                <input type="range" id="calc-price" min="49" max="999" step="10" value="299" />
              </div>
              <div class="calculator-field">
                <label for="calc-commission">
                  Comisión del curso: <strong id="calc-commission-value">30%</strong>
                </label>
                <input type="range" id="calc-commission" min="10" max="40" value="30" />
              </div>
              <p class="calculator-note">
                <i class="ri-information-line"></i>
                Estimación referencial. La comisión real depende del curso que elijas afiliar.
              </p>
            </div>
            <ul class="earnings-perks">
              <li><i class="ri-check-line"></i> Comisiones justas e iguales para todos los afiliados</li>
              <li><i class="ri-check-line"></i> Sin techo: a más ventas, más ingresos</li>
              <li><i class="ri-check-line"></i> Diferentes cursos, diferentes porcentajes</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}

function createCourses(): string {
  const cards = courseCategories
    .map(
      (c) => `
      <article class="course-card">
        <div class="course-card__image">
          ${img(c.image, c.title, 'wave')}
          <span class="course-card__commission">${c.commission}</span>
        </div>
        <div class="course-card__body">
          <div class="course-card__top">
            <span class="course-card__tag">${c.tag}</span>
            <div class="course-card__icon"><i class="${c.icon}"></i></div>
          </div>
          <h3>${c.title}</h3>
          <p>${c.description}</p>
          <a href="#registro" class="course-card__link">Afiliarme <i class="ri-arrow-right-line"></i></a>
        </div>
      </article>
    `,
    )
    .join('');

  return `
    <section id="cursos" class="section section--soft">
      <div class="container">
        <div class="section__header">
          <span class="section__eyebrow">Marketplace</span>
          <h2>Cursos que tu audiencia <strong>quiere comprar</strong></h2>
          <p>
            Desde certificaciones ISO con respaldo Intercet hasta formación en negocios
            y tecnología. Elige los que mejor encajen con tu nicho.
          </p>
        </div>
        <div class="courses-grid">${cards}</div>
        <div class="intercet-banner">
          <div class="intercet-banner__media">
            ${img(images.intercet, 'Certificado de registro ISO Intercet', 'frame')}
          </div>
          <div class="intercet-banner__content">
            <div class="intercet-banner__icon"><i class="ri-award-fill"></i></div>
            <h3>Certificación internacional Intercet</h3>
            <p>
              Promociona cursos avalados por Intercet, empresa certificadora de ISOs
              como 9001, 37001, 45001, 14001 y 27001. Un diferenciador que genera
              confianza y mejores conversiones.
            </p>
            <a href="#registro" class="btn btn--primary">Promocionar cursos ISO</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function createTestimonials(): string {
  const cards = testimonials
    .map(
      (t) => `
      <article class="testimonial-card">
        <div class="testimonial-card__photo">
          ${img(t.image, t.name, 'circle')}
        </div>
        <div class="testimonial-card__stars">★★★★★</div>
        <p class="testimonial-card__quote">"${t.quote}"</p>
        <div class="testimonial-card__author">
          <div>
            <strong>${t.name}</strong>
            <span>${t.role} · ${t.country}</span>
          </div>
        </div>
      </article>
    `,
    )
    .join('');

  return `
    <section class="section testimonials-section">
      <div class="testimonials-section__bg" aria-hidden="true">
        ${img(images.gallery[3], '', 'panorama')}
      </div>
      <div class="container testimonials-section__inner">
        <div class="section__header section__header--light">
          <span class="section__eyebrow section__eyebrow--light">Comunidad</span>
          <h2>Creadores que ya <strong>ganan con Lernymart</strong></h2>
          <p>Historias reales de afiliados que convirtieron su audiencia en ingresos.</p>
        </div>
        <div class="testimonials-grid">${cards}</div>
        <div class="community-stats">
          <div class="community-stat">
            <strong>+1.200</strong>
            <span>Afiliados activos</span>
          </div>
          <div class="community-stat">
            <strong>+500</strong>
            <span>Cursos en marketplace</span>
          </div>
          <div class="community-stat">
            <strong>8</strong>
            <span>Países latinoamericanos</span>
          </div>
          <div class="community-stat">
            <strong>ISO</strong>
            <span>Certificación Intercet</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

function createFaq(): string {
  const items = faqs
    .map(
      (f, i) => `
      <details class="faq-item" ${i === 0 ? 'open' : ''}>
        <summary>${f.question}</summary>
        <p>${f.answer}</p>
      </details>
    `,
    )
    .join('');

  return `
    <section id="faq" class="section section--soft">
      <div class="container faq-layout">
        <div class="faq-layout__media">
          ${img(images.faq, 'Aula virtual con estudiantes', 'arch')}
          <div class="faq-layout__badge">
            <strong>+500</strong>
            <span>cursos para afiliarte</span>
          </div>
        </div>
        <div class="faq-layout__content">
          <div class="section__header section__header--left">
            <span class="section__eyebrow">Resolvemos tus dudas</span>
            <h2>Preguntas <strong>frecuentes</strong></h2>
          </div>
          <div class="faq-list">${items}</div>
        </div>
      </div>
    </section>
  `;
}

function createCta(): string {
  return `
    <section id="registro" class="section cta-section">
      <div class="cta-section__bg" aria-hidden="true">
        ${img(images.cta, 'Grupo de profesionales en capacitación', 'panorama')}
        <div class="cta-section__overlay"></div>
      </div>
      <div class="container">
        <div class="cta-card">
          <div class="cta-card__content">
            <span class="section__eyebrow section__eyebrow--light">Únete hoy</span>
            <h2>Estás a un paso de monetizar tu audiencia</h2>
            <p>
              Regístrate gratis, explora el marketplace de Lernymart, selecciona
              un curso y empieza a compartir tu enlace único.
            </p>
            <ul class="cta-perks">
              <li><i class="ri-check-line"></i> Registro en minutos</li>
              <li><i class="ri-check-line"></i> Sin inversión inicial</li>
              <li><i class="ri-check-line"></i> Comisiones justas desde el día uno</li>
            </ul>
            <div class="cta-card__faces">
              ${img(images.testimonials[0], '', 'circle')}
              ${img(images.testimonials[1], '', 'circle')}
              ${img(images.testimonials[2], '', 'circle')}
              <span>+1.200 afiliados ya están dentro</span>
            </div>
          </div>
          <div class="cta-register">
            <h3>Registro fácil y 100% gratis</h3>
            <p class="cta-register__lead">
              Crea tu cuenta en Lernymart en pocos pasos. Sin tarjeta, sin permanencia
              y con acceso inmediato al programa de afiliados.
            </p>
            <ul class="cta-register__steps">
              <li><i class="ri-user-add-line"></i> Completa tus datos básicos</li>
              <li><i class="ri-google-fill"></i> O continúa con tu cuenta de Google</li>
              <li><i class="ri-links-line"></i> Recibe tu enlace y empieza a promocionar</li>
            </ul>
            <a href="${REGISTER_URL}" class="btn btn--google btn--lg btn--full" target="_blank" rel="noopener noreferrer">
              <i class="ri-google-fill"></i> Continuar con Google
            </a>
            <a href="${REGISTER_URL}" class="btn btn--primary btn--lg btn--full" target="_blank" rel="noopener noreferrer">
              <i class="ri-rocket-line"></i> Crear cuenta gratis
            </a>
            <p class="cta-register__note">
              <i class="ri-shield-check-line"></i>
              Te llevamos a <strong>lernymart.com/register</strong> · Sin costo · Empieza hoy
            </p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function createFooter(): string {
  return `
    <footer class="footer">
      <div class="container footer__inner">
        <div class="footer__brand">
          <a href="#" class="nav__logo nav__logo--footer">
            <span class="nav__logo-mark">L</span>
            Lerny<span class="nav__logo-accent">mart</span>
          </a>
          <p>Plataforma de cursos online con certificación internacional.</p>
        </div>
        <div class="footer__links">
          <a href="#">Marketplace</a>
          <a href="#">Términos</a>
          <a href="#">Privacidad</a>
          <a href="#">Contacto</a>
        </div>
        <p class="footer__copy">&copy; ${new Date().getFullYear()} Lernymart. Todos los derechos reservados.</p>
      </div>
    </footer>
  `;
}

function formatCurrency(amount: number): string {
  return `S/ ${amount.toLocaleString('es-PE', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

function setupEarningsCalculator(root: HTMLElement): void {
  const salesInput = root.querySelector<HTMLInputElement>('#calc-sales');
  const priceInput = root.querySelector<HTMLInputElement>('#calc-price');
  const commissionInput = root.querySelector<HTMLInputElement>('#calc-commission');
  const resultEl = root.querySelector<HTMLElement>('#calc-result');
  const previewEl = root.querySelector<HTMLElement>('#calc-result-preview');
  const salesValueEl = root.querySelector<HTMLElement>('#calc-sales-value');
  const priceValueEl = root.querySelector<HTMLElement>('#calc-price-value');
  const commissionValueEl = root.querySelector<HTMLElement>('#calc-commission-value');

  if (!salesInput || !priceInput || !commissionInput || !resultEl) return;

  const update = (): void => {
    const sales = Number(salesInput.value);
    const price = Number(priceInput.value);
    const commission = Number(commissionInput.value);
    const earnings = sales * price * (commission / 100);
    const formatted = formatCurrency(earnings);

    if (salesValueEl) salesValueEl.textContent = String(sales);
    if (priceValueEl) priceValueEl.textContent = formatCurrency(price);
    if (commissionValueEl) commissionValueEl.textContent = `${commission}%`;
    resultEl.textContent = formatted;
    if (previewEl) previewEl.textContent = formatted;
  };

  salesInput.addEventListener('input', update);
  priceInput.addEventListener('input', update);
  commissionInput.addEventListener('input', update);
  update();
}

export function renderLanding(container: HTMLElement): void {
  container.innerHTML = [
    createNav(),
    createHero(),
    createValueStrip(),
    createVisualGallery(),
    createBenefits(),
    createSteps(),
    createEarningsCalculator(),
    createCourses(),
    createTestimonials(),
    createFaq(),
    createCta(),
    createFooter(),
  ].join('');

  setupEarningsCalculator(container);
}
