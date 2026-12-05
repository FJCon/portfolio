export const languages = { en: "English", es: "Español" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function getLang(locale: string | undefined): Lang {
	return locale === "es" ? "es" : "en";
}

/** Builds an internal URL for a language. English has no prefix, Spanish uses /es. */
export function url(lang: Lang, path = "/"): string {
	const prefix = lang === defaultLang ? "" : `/${lang}`;
	const full = `${prefix}${path}` || "/";
	return `${BASE}${full}`;
}

/**
 * Given the current pathname, returns the path (without base or language
 * prefix) so the same page can be linked in the other language.
 */
export function stripLangFromPath(pathname: string): string {
	let p = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
	p = p.replace(/^\/es(?=\/|$)/, "");
	return p || "/";
}

const en = {
	meta: {
		description:
			"Fernando Conil — full stack developer. Websites, online stores, mobile apps and custom software.",
		ogDescription: "Full stack developer building web & mobile products.",
	},
	nav: { home: "Home", posts: "Posts", projects: "Projects", about: "About" },
	theme: { day: "Day mode", night: "Night mode" },
	langSwitch: "Español",
	langSwitchLabel: "Ver este sitio en español",
	home: {
		title: "Fernando Conil",
		badge: "Available for new projects",
		heroLead: "Hi, I'm Fernando.",
		heroAccent: "I build web & mobile products.",
		intro:
			"Full stack developer based in Argentina. I turn ideas into online stores, apps and custom systems that people actually use.",
		contact: "Contact me",
		viewProjects: "View projects",
		servicesTitle: "How I can help",
		techTitle: "Technologies I work with",
		separatorProjects: "Check out my projects",
		separatorWriting: "Some of my writing",
		services: [
			{ icon: "🛒", title: "Websites & online stores", text: "Fast, SEO-friendly sites and e-commerce built to convert." },
			{ icon: "📱", title: "Mobile apps", text: "Cross-platform apps with React Native for iOS and Android." },
			{ icon: "⚙️", title: "Custom software", text: "Tailored systems that fit how your business really works." },
			{ icon: "🔗", title: "Integrations", text: "Connect your websites, apps and third-party services." },
			{ icon: "🧩", title: "WordPress plugins", text: "Custom plugins and extensions for any WordPress need." },
			{ icon: "🎨", title: "Website design", text: "Clean, modern interfaces that look great on any device." },
		],
		projectsTitle: "My Projects",
		projectsIntro:
			"Here are some of my recent projects. I'm always working on something new, so check back often!",
		viewAllProjects: "View All My Projects",
		postsTitle: "My Posts",
		postsIntro:
			"I like to share about problems I solved or progress in my professional life. Here are some of my recent posts.",
		viewAllPosts: "View All My Writing",
	},
	about: {
		title: "About Me",
		description:
			"Hello 👋 I'm a Fullstack Developer from Santa Fe, Argentina. I build web and mobile applications, turning real business needs into reliable, well-crafted software.",
		imageAlt: "Fernando Conil working",
		bioTitle: "Short Bio",
		bio: [
			"I'm a Fullstack Developer who builds web and mobile applications end to end. Before moving into software, I spent several years in engineering and industrial roles, from mechanical design to leading field teams abroad. That background taught me to work with precision, take ownership of results, and collaborate across disciplines.",
			"Since 2024, I've also been working independently, and I currently develop web solutions for businesses that want to establish their online presence.",
			"I enjoy solving practical problems, learning new technologies, and shipping software that people actually use. I also work comfortably in English, which I've kept improving through ongoing private lessons, and I'm used to communicating clearly in professional, multicultural settings.",
		],
		experienceTitle: "Professional Experience",
		connectTitle: "Let's Connect",
		connectBefore: "If you want to stay up to date with my work be sure to ",
		connectLinkedin: "follow me on Linkedin",
		connectMiddle: ", or you can send me an ",
		connectEmail: "email",
		connectAfter: " and I'll be sure to get back to you.",
		sendEmail: "Send me an email",
	},
	posts: {
		title: "My Writing",
		description:
			"Notes and write-ups about the projects I build, the problems I run into and what I learn along the way.",
		postedOn: "Posted on",
		notice: "",
	},
	projects: {
		title: "My Projects",
		description:
			"Here are some of the current projects I've been working on. I really enjoy creating new projects and coming up with new ideas. I'm always working on something new, so check back often!",
		ctaTitle: "Have a project in mind?",
		ctaText: "Let's talk about how I can help you build it.",
		ctaButton: "Contact me",
		status: { "in-progress": "In progress", finished: "Finished" },
	},
};

const es: typeof en = {
	meta: {
		description:
			"Fernando Conil — desarrollador full stack. Sitios web, tiendas online, apps móviles y software a medida.",
		ogDescription: "Desarrollador full stack que crea productos web y móviles.",
	},
	nav: { home: "Inicio", posts: "Artículos", projects: "Proyectos", about: "Sobre mí" },
	theme: { day: "Modo día", night: "Modo noche" },
	langSwitch: "English",
	langSwitchLabel: "View this site in English",
	home: {
		title: "Fernando Conil",
		badge: "Disponible para nuevos proyectos",
		heroLead: "Hola, soy Fernando.",
		heroAccent: "Creo productos web y móviles.",
		intro:
			"Desarrollador full stack radicado en Argentina. Convierto ideas en tiendas online, apps y sistemas a medida que la gente realmente usa.",
		contact: "Contactame",
		viewProjects: "Ver proyectos",
		servicesTitle: "Cómo puedo ayudarte",
		techTitle: "Tecnologías con las que trabajo",
		separatorProjects: "Mirá mis proyectos",
		separatorWriting: "Algunos de mis artículos",
		services: [
			{ icon: "🛒", title: "Sitios web y tiendas online", text: "Sitios rápidos, optimizados para SEO y e-commerce pensado para convertir." },
			{ icon: "📱", title: "Apps móviles", text: "Apps multiplataforma con React Native para iOS y Android." },
			{ icon: "⚙️", title: "Software a medida", text: "Sistemas hechos a la medida de cómo trabaja realmente tu negocio." },
			{ icon: "🔗", title: "Integraciones", text: "Conectá tus sitios, apps y servicios de terceros." },
			{ icon: "🧩", title: "Plugins de WordPress", text: "Plugins y extensiones personalizadas para cualquier necesidad en WordPress." },
			{ icon: "🎨", title: "Diseño web", text: "Interfaces limpias y modernas que se ven bien en cualquier dispositivo." },
		],
		projectsTitle: "Mis proyectos",
		projectsIntro:
			"Estos son algunos de mis proyectos recientes. Siempre estoy trabajando en algo nuevo, ¡así que volvé a visitarme seguido!",
		viewAllProjects: "Ver todos mis proyectos",
		postsTitle: "Mis artículos",
		postsIntro:
			"Me gusta compartir los problemas que resolví y los avances en mi vida profesional. Estos son algunos de mis artículos recientes.",
		viewAllPosts: "Ver todos mis artículos",
	},
	about: {
		title: "Sobre mí",
		description:
			"Hola 👋 Soy desarrollador Fullstack de Santa Fe, Argentina. Creo aplicaciones web y móviles, convirtiendo necesidades reales de negocio en software confiable y bien hecho.",
		imageAlt: "Fernando Conil trabajando",
		bioTitle: "Breve biografía",
		bio: [
			"Soy un desarrollador Fullstack que crea aplicaciones web y móviles de punta a punta. Antes de dedicarme al software, pasé varios años en roles de ingeniería e industria, desde el diseño mecánico hasta liderar equipos de campo en el exterior. Esa experiencia me enseñó a trabajar con precisión, hacerme cargo de los resultados y colaborar entre disciplinas.",
			"Desde 2024 también trabajo de forma independiente y actualmente desarrollo soluciones web para negocios que quieren establecer su presencia online.",
			"Disfruto resolver problemas prácticos, aprender nuevas tecnologías y entregar software que la gente realmente usa. También me manejo con comodidad en inglés, que sigo mejorando con clases particulares, y estoy acostumbrado a comunicarme con claridad en entornos profesionales y multiculturales.",
		],
		experienceTitle: "Experiencia profesional",
		connectTitle: "Conectemos",
		connectBefore: "Si querés estar al tanto de mi trabajo, ",
		connectLinkedin: "seguime en LinkedIn",
		connectMiddle: ", o mandame un ",
		connectEmail: "email",
		connectAfter: " y te respondo a la brevedad.",
		sendEmail: "Enviame un email",
	},
	posts: {
		title: "Mis artículos",
		description:
			"Notas y relatos sobre los proyectos que construyo, los problemas con los que me encuentro y lo que aprendo en el camino.",
		postedOn: "Publicado el",
		notice: "",
	},
	projects: {
		title: "Mis proyectos",
		description:
			"Estos son algunos de los proyectos en los que estuve trabajando. Disfruto mucho crear proyectos nuevos y pensar nuevas ideas. Siempre estoy trabajando en algo, ¡así que volvé a visitarme seguido!",
		ctaTitle: "¿Tenés un proyecto en mente?",
		ctaText: "Hablemos de cómo puedo ayudarte a hacerlo realidad.",
		ctaButton: "Contactame",
		status: { "in-progress": "En progreso", finished: "Terminado" },
	},
};

export const ui = { en, es };

export function getUi(lang: Lang) {
	return ui[lang];
}

/** Spanish translations of the data in collections/*.json. English is the source of truth. */
export const projectsEs: Record<string, { name: string; description: string }> = {
	"Mi Osito": {
		name: "Mi Osito",
		description: "E-commerce para una tienda de ropa de bebé. Permite recorrer los productos por categoría, buscar en el catálogo y comprar desde un carrito.",
	},
	"Carta Viva": {
		name: "Carta Viva",
		description: "Desarrollo completo de un SaaS para emprendimientos gastronómicos. Permite crear un menú online, gestionar pedidos y envíos, y centralizar los cobros.",
	},
	"Website for a metallurgical company": {
		name: "Sitio web para una empresa metalúrgica",
		description: "Desarrollado con WordPress",
	},
	"Web application for laser-cut pieces with Java Spring Boot and React": {
		name: "Aplicación web para piezas de corte láser con Java Spring Boot y React",
		description: "Aplicación para integrar un software de corte láser con una aplicación de gestión",
	},
	"15th Birthday Invitation": {
		name: "Invitación de cumpleaños de 15",
		description: "Web con información sobre una fiesta de cumpleaños. Alojada en GitHub Pages y desarrollada con React",
	},
	"Booking application for trips": {
		name: "Aplicación de reservas de viajes",
		description: "Proyecto final de la carrera. Creado con Spring Boot, React y MySQL",
	},
	"Wedding Invitation": {
		name: "Invitación de casamiento",
		description: "Invitación virtual para un casamiento. Creada con HTML, CSS y JavaScript puro",
	},
	"To Do App": {
		name: "App de tareas",
		description: "Proyecto que reúne los conceptos y herramientas adquiridos en la materia Frontend II. Una aplicación de tareas clásica pero efectiva",
	},
	"Mechanical Engineer Online Resume": {
		name: "CV online de ingeniero mecánico",
		description: "Sitio creado con HTML, CSS y JavaScript puro. Alojado en GitHub Pages",
	},
};

/** Spanish translations of collections/content/post.json, keyed by the English post link. */
export const postsEs: Record<string, { title: string; description: string; dateFormatted: string }> = {
	"/portfolio/post/wordpress-push-notifications": {
		title: "Notificaciones push desde WordPress a una app móvil",
		description: "Cómo convertí un sitio WordPress en el backend de notificaciones push de una app React Native, con deep links y métricas de entrega.",
		dateFormatted: "25 de noviembre de 2026",
	},
	"/portfolio/post/metalurgica": {
		title: "Sitio web para una empresa metalúrgica",
		description: "Construyendo una identidad digital",
		dateFormatted: "17 de mayo de 2025",
	},
	"/portfolio/post/api-rest-cutting-v2": {
		title: "Actualización 19 de julio: Frontend para el seguimiento de corte láser",
		description: "Creación de interfaces simples para navegar por la aplicación",
		dateFormatted: "19 de julio de 2024",
	},
	"/portfolio/post/api-rest-cutting": {
		title: "API Rest para la aplicación de seguimiento de corte láser",
		description: "Creada con Java Spring Boot para recolectar información en tiempo real.",
		dateFormatted: "23 de junio de 2024",
	},
	"/portfolio/post/simple-script": {
		title: "Un script simple para ahorrar mucho tiempo",
		description: "Un script corto que escribí para filtrar información",
		dateFormatted: "4 de junio de 2024",
	},
	"/portfolio/post/ctd-degree": {
		title: "Diploma de Certified Tech Developer",
		description: "Recibí mi diploma de programación web",
		dateFormatted: "8 de mayo de 2024",
	},
	"/portfolio/post/ctd-final-project": {
		title: "Proyecto final - Certified Tech Developer",
		description: "Creación de una aplicación de reservas",
		dateFormatted: "8 de mayo de 2024",
	},
};

/** Spanish translations of collections/experiences.json, same order as the English file. */
export const experiencesEs: { dates: string; role: string; description: string }[] = [
	{
		dates: "Agosto 2025 · actualidad",
		role: "Desarrollador Fullstack",
		description: "Desarrollo fullstack de aplicaciones web y móviles.",
	},
	{
		dates: "Abril 2024 · Agosto 2025",
		role: "Diseñador mecánico y desarrollador de aplicaciones",
		description: "Modelos 3D y planos con SolidWorks. Desarrollo de una aplicación para gestionar piezas de corte láser.",
	},
	{
		dates: "Noviembre 2023 · Febrero 2024",
		role: "Supervisor eléctrico - Líder de equipo (Tanzania, África)",
		description: "Responsable de coordinar las tareas diarias entre equipos.",
	},
	{
		dates: "Abril 2023 · Noviembre 2023",
		role: "Diseñador mecánico",
		description: "Modelos 3D y planos de equipos para la industria láctea con SolidWorks.",
	},
	{
		dates: "Octubre 2022 · Abril 2023",
		role: "Operador de autoelevador",
		description: "Modelos 3D y planos de equipos para la industria láctea con SolidWorks.",
	},
	{
		dates: "Enero 2018 · Abril 2020",
		role: "Operador de equipos de rayos gamma",
		description: "Operador de equipos de rayos gamma, realizando radiografías de soldaduras en ductos de petróleo y gas.",
	},
];
