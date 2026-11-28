// Efectos visuales: reveal, progreso de scroll, tilt 3D, spotlight y escena Three.js
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");

/* Scroll reveal */
function initReveal() {
	const els = document.querySelectorAll("[data-reveal]");
	if (reduceMotion || !("IntersectionObserver" in window)) {
		for (const el of els) el.classList.add("is-visible");
		return;
	}
	const io = new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				if (e.isIntersecting) {
					e.target.classList.add("is-visible");
					io.unobserve(e.target);
				}
			}
		},
		{ threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
	);
	for (const el of els) io.observe(el);
}

/* Barra de progreso */
function initProgress() {
	const bar = document.getElementById("scrollProgress");
	if (!bar) return;
	let ticking = false;
	const update = () => {
		const max = document.documentElement.scrollHeight - window.innerHeight;
		bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
		ticking = false;
	};
	window.addEventListener(
		"scroll",
		() => {
			if (!ticking) {
				ticking = true;
				requestAnimationFrame(update);
			}
		},
		{ passive: true },
	);
	update();
}

/* Tilt 3D + spotlight que sigue el cursor */
function initCards() {
	const canHover = window.matchMedia("(hover: hover)").matches;
	if (!canHover) return;
	for (const card of document.querySelectorAll(".fx-card")) {
		const max = Number(card.dataset.tilt || 6);
		card.addEventListener("pointermove", (e) => {
			const r = card.getBoundingClientRect();
			const x = (e.clientX - r.left) / r.width;
			const y = (e.clientY - r.top) / r.height;
			card.style.setProperty("--mx", `${x * 100}%`);
			card.style.setProperty("--my", `${y * 100}%`);
			if (!reduceMotion) {
				card.classList.add("is-tilting");
				card.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`);
				card.style.setProperty("--rx", `${-(y - 0.5) * max * 2}deg`);
			}
		});
		card.addEventListener("pointerleave", () => {
			card.classList.remove("is-tilting");
			card.style.setProperty("--rx", "0deg");
			card.style.setProperty("--ry", "0deg");
		});
	}
}

/* Escena 3D del hero */
async function initHero3D() {
	const host = document.getElementById("hero3d");
	if (!host || reduceMotion) return;

	let THREE;
	try {
		THREE = await import("three");
		const test = document.createElement("canvas");
		if (!(test.getContext("webgl2") || test.getContext("webgl"))) return;
	} catch {
		return;
	}

	const renderer = new THREE.WebGLRenderer({
		alpha: true,
		antialias: true,
		powerPreference: "low-power",
	});
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	host.appendChild(renderer.domElement);

	const scene = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
	camera.position.z = 7;

	const c2 = new THREE.Color("#0ea5e9");

	// Estrellas
	const N = 700;
	const pos = new Float32Array(N * 3);
	for (let i = 0; i < N; i++) {
		const r = 2 + Math.random() * 6;
		const th = Math.random() * Math.PI * 2;
		const ph = Math.acos(2 * Math.random() - 1);
		pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
		pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
		pos[i * 3 + 2] = r * Math.cos(ph);
	}
	const pg = new THREE.BufferGeometry();
	pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
	const pm = new THREE.PointsMaterial({
		color: c2,
		size: 0.035,
		transparent: true,
		opacity: 0.8,
		depthWrite: false,
	});
	const points = new THREE.Points(pg, pm);
	scene.add(points);

	function resize() {
		const w = host.clientWidth;
		const h = host.clientHeight;
		if (!w || !h) return;
		renderer.setSize(w, h, false);
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
	}
	resize();
	new ResizeObserver(resize).observe(host);

	const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
	window.addEventListener(
		"pointermove",
		(e) => {
			mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
			mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
		},
		{ passive: true },
	);

	let visible = true;
	new IntersectionObserver(([e]) => {
		visible = e.isIntersecting;
	}).observe(host);

	const dark = () => document.documentElement.classList.contains("dark");
	const clock = new THREE.Clock();
	let scrollY = 0;
	window.addEventListener(
		"scroll",
		() => {
			scrollY = window.scrollY;
		},
		{ passive: true },
	);

	function tick() {
		requestAnimationFrame(tick);
		if (!visible || document.hidden) return;
		const t = clock.getElapsedTime();
		mouse.x += (mouse.tx - mouse.x) * 0.05;
		mouse.y += (mouse.ty - mouse.y) * 0.05;

		points.rotation.y = t * 0.04 + mouse.x * 0.25;
		points.rotation.x = mouse.y * 0.15 + scrollY * 0.0004;

		// Colores según tema
		const isDark = dark();
		pm.opacity = isDark ? 0.9 : 0.6;
		renderer.render(scene, camera);
	}
	tick();
	host.classList.add("ready");
}

function init() {
	initReveal();
	initProgress();
	initCards();
	initHero3D();
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", init);
} else {
	init();
}
