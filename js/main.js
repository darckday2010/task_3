import { initScene } from "./scene.js";
import { toggleState } from "./animation.js";

document.addEventListener("DOMContentLoaded", () => {
	// 1. Инициализируем 3D сцену и получаем ссылки на кубы
	const { cubeLeft, cubeRight } = initScene("webgl-container");

	// 2. Находим кнопку и вешаем обработчик
	const btn = document.getElementById("toggle-btn");

	btn.addEventListener("click", (e) => {
		e.preventDefault();

		// Запускаем анимацию, передавая 3D объекты и ID SVG круга
		toggleState(cubeLeft, cubeRight, "#target-circle");
	});
});
