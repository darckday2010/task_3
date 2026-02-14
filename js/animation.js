// Конфигурация анимации
const CONFIG = {
	colors: {
		start: new THREE.Color("#00ff00"),
		end: new THREE.Color("#ff0000"),
	},
	positions: {
		start: 2.2, // Разъехались
		end: 0.7, // Съехались
	},
	duration: 1.2,
	ease: "power2.inOut",
};

let isActive = false; // Текущее состояние

/**
 * Переключает состояние сцены (Active <-> Inactive)
 * @param {THREE.Mesh} cubeLeft - Левый куб
 * @param {THREE.Mesh} cubeRight - Правый куб
 * @param {string} svgSelector - Селектор SVG элемента
 */
export function toggleState(cubeLeft, cubeRight, svgSelector) {
	isActive = !isActive;

	const targetPos = isActive ? CONFIG.positions.end : CONFIG.positions.start;
	const targetColor = isActive ? CONFIG.colors.end : CONFIG.colors.start;
	const svgFill = isActive ? "#ff0000" : "#00ff00";

	// Создаем Timeline
	const tl = gsap.timeline({
		defaults: { duration: CONFIG.duration, ease: CONFIG.ease },
	});

	// 1. Анимация 3D (Позиция)
	tl.to(cubeLeft.position, { x: -targetPos }, "start");
	tl.to(cubeRight.position, { x: targetPos }, "start");

	// 2. Анимация 3D (Цвет)
	// Анимируем R, G, B компоненты материала
	tl.to(
		cubeLeft.material.color,
		{
			r: targetColor.r,
			g: targetColor.g,
			b: targetColor.b,
		},
		"start",
	);

	tl.to(
		cubeRight.material.color,
		{
			r: targetColor.r,
			g: targetColor.g,
			b: targetColor.b,
		},
		"start",
	);

	// 3. Анимация 2D (SVG)
	tl.to(svgSelector, { fill: svgFill }, "start");
}
