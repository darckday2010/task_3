# 🚀 3D & 2D Interactive Scene (Test Assignment #3)

![Project Status](https://img.shields.io/badge/Status-Completed-success?style=flat-square&color=2ea44f)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

> **Interactive Web Experience:** Синхронизированная анимация 3D-графики (WebGL) и 2D-вектора (SVG) с использованием нативного JavaScript и
> GSAP.

---

## 🌐 Демонстрация

[**Посмотреть Live Demo на GitHub Pages**](https://darckday2010.github.io/task_3/)

---

## 🛠 Технологический стек

Проект реализован на **Vanilla JS (ES6+)** с использованием архитектуры ES Modules, без использования сборщиков (Webpack/Vite), для
демонстрации работы с нативными стандартами браузера.

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Threejs](https://img.shields.io/badge/threejs-black?style=for-the-badge&logo=three.js&logoColor=white)
![GreenSock](https://img.shields.io/badge/green%20sock-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

---

## 🛡️ Архитектурное решение: Почему Three.js?

Для реализации 3D-части проекта была выбрана библиотека **Three.js**. Несмотря на возможность использования нативного WebGL API, выбор в
пользу высокоуровневой абстракции сделан осознанно по следующим причинам:

### 1. Скорость разработки и фокус на бизнес-логике

Нативный WebGL требует написания значительного объема шаблонного кода (шейдеры, буферы, матрицы). Three.js предоставляет удобный граф сцены
(Scene Graph), позволяя сосредоточиться на выполнении требований ТЗ (интерактивность, анимация), а не на низкоуровневой математике
рендеринга.

### 2. Продакшн-качество (Visual Fidelity)

В ТЗ требовалось реализовать освещение и объем.

- **PBR (Physically Based Rendering):** Three.js предоставляет готовые материалы (`MeshStandardMaterial`), которые физически корректно
  реагируют на свет.
- **Тени:** Реализация мягких теней (`PCFSoftShadowMap`) в нативном WebGL — сложная алгоритмическая задача. В Three.js это решается
  конфигурацией рендерера и источников света "из коробки".

### 3. Синергия с GSAP

Three.js идеально интегрируется с анимационными движками. Объекты сцены экспонируют свои свойства (позиция, поворот, компоненты цвета R/G/B)
как доступные для записи поля, что позволяет анимировать их через `gsap.to()` так же легко, как и обычные DOM-элементы.

| Критерий             | Native WebGL                 | Three.js                         |
| :------------------- | :--------------------------- | :------------------------------- |
| **Сложность старта** | Высокая (Context, Shaders)   | Низкая (Scene, Camera, Mesh)     |
| **Кодовая база**     | 500+ строк (boilerplate)     | ~50 строк (logic focus)          |
| **Освещение**        | Ручная реализация математики | Встроено (Ambient + Directional) |
| **Масштабируемость** | Трудно поддерживать          | Стандарт индустрии               |

---

## ✨ Особенности реализации

### 1. Архитектура и Чистый Код

- **ES Modules:** Код разделен на логические модули (`scene.js`, `animation.js`, `main.js`) для улучшения читаемости, тестируемости и
  поддержки.
- **ResizeObserver:** Для отслеживания размеров контейнера 3D-сцены используется современный API `ResizeObserver` вместо устаревшего
  `window.onresize`. Это гарантирует отсутствие искажений пропорций при изменении верстки.

### 2. Графика и Анимация

- **Timeline Synchronization:** Использован `gsap.timeline()` для идеальной синхронизации анимаций в разных контекстах (DOM, SVG, WebGL).
- **Color Interpolation:** Плавный переход цвета 3D-объектов реализован через анимацию отдельных каналов (RGB) материала.

---

## 📂 Структура проекта

```text
task_3/
├── index.html          # Точка входа (HTML структура)
├── css/
│   └── style.css       # Стили (Responsive Grid/Flexbox)
└── js/
    ├── main.js         # Инициализация и обработка событий UI
    ├── scene.js        # Настройка Three.js (Сцена, Камера, Рендер)
    └── animation.js    # Логика переходов GSAP
```
