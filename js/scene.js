// Конфигурация начального состояния 3D сцены
const START_X = 2.2;

export function initScene(containerId) {
	const container = document.getElementById(containerId);

	// 1. Сцена
	const scene = new THREE.Scene();
	scene.background = new THREE.Color(0xfafafa);

	// 2. Камера
	const aspect = container.clientWidth / container.clientHeight;
	const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 100);
	camera.position.z = 7;

	// 3. Рендерер
	const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
	renderer.setSize(container.clientWidth, container.clientHeight);
	renderer.setPixelRatio(window.devicePixelRatio);
	renderer.shadowMap.enabled = true;
	renderer.shadowMap.type = THREE.PCFSoftShadowMap;
	container.appendChild(renderer.domElement);

	// 4. Свет
	const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
	scene.add(ambientLight);

	const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
	dirLight.position.set(5, 10, 7);
	dirLight.castShadow = true;
	scene.add(dirLight);

	// 5. Объекты (Кубы)
	const geometry = new THREE.BoxGeometry(1, 1, 1);
	const materialLeft = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
	const materialRight = new THREE.MeshStandardMaterial({ color: 0x00ff00 });

	const cubeLeft = new THREE.Mesh(geometry, materialLeft);
	const cubeRight = new THREE.Mesh(geometry, materialRight);

	cubeLeft.position.x = -START_X;
	cubeRight.position.x = START_X;

	// Вращение для объема
	cubeLeft.rotation.set(0.5, 0.5, 0);
	cubeRight.rotation.set(0.5, -0.5, 0);

	cubeLeft.castShadow = true;
	cubeRight.castShadow = true;

	scene.add(cubeLeft);
	scene.add(cubeRight);

	// 6. Ресайз (Адаптивность)
	const resizeObserver = new ResizeObserver(() => {
		const width = container.clientWidth;
		const height = container.clientHeight;
		renderer.setSize(width, height);
		camera.aspect = width / height;
		camera.updateProjectionMatrix();
	});
	resizeObserver.observe(container);

	// 7. Цикл анимации (Render Loop)
	function animate() {
		requestAnimationFrame(animate);

		// Легкое покачивание в простое
		cubeLeft.rotation.y += 0.005;
		cubeRight.rotation.y -= 0.005;

		renderer.render(scene, camera);
	}
	animate();

	// Возвращаем объекты, которыми хотим управлять извне
	return {
		cubeLeft,
		cubeRight,
	};
}
