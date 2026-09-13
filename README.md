# 🤖 VocacioNext Bot — Asistente Vocacional Conversacional RIASEC 2025

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![NodeJS](https://img.shields.io/badge/Node.js-24-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Telegraf](https://img.shields.io/badge/Telegram_Bot-Telegraf-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)

**VocacioNext Bot** es un **Bot Conversacional Inteligente** orientado al diagnóstico vocacional y recomendación de carreras del siglo XXI. Sustituye la navegación web estática tradicional por una experiencia interactiva **estilo Chatbot / IA en tiempo real** alimentada por el **Modelo Científico RIASEC de John Holland**.

---

## 🌟 Características Principales del Bot

- 🤖 **Experiencia 100% Conversacional con IA**: Diálogo dinámico paso a paso que solicita el nombre del usuario y adapta cada respuesta de forma personalizada.
- 🌌 **Fondo Azul Fluido Animado (60 FPS)**: Efecto visual de ondas aurorales continuas y limpias sin marcas de agua.
- 🕹️ **Estética Retro Synthwave & Neón**: Tipografías retro (`VT323` y `Share Tech Mono`), efectos de luces neón cian/rosa y botones arcade interactivos.
- 💬 **Soporte Híbrido Web + Telegram Bot**:
  - **Web Chatbot App**: Interfaz interactiva a pantalla completa (`100vh`) con gráfico de radar embebido en el stream de chat y mapas de ruta.
  - **Bot Oficial de Telegram (Node.js + Telegraf)**: Integración lista para producción con comandos (`/start`, `/carreras`, `/ayuda`), teclado interactivo inline y respuestas automáticas.
- 🎯 **Evaluación RIASEC (6 Dimensiones)**: *Realista, Investigativo, Artístico, Social, Emprendedor y Convencional*.
- 👥 **Adaptación Multi-Edad**: Enfoque personalizado para estudiantes (15-18), jóvenes adultos (19-25), reinvención de carrera (26-45) y seniors (46+).
- 📊 **Gráficos de Radar Embebidos**: Renderizado dinámico de la distribución dimensional en tiempo real.
- 🗺️ **Hojas de Ruta (Roadmaps 1-3 años)**: Desglose de estudios año por año accesible desde el chat.
- 📚 **Catálogo de Carreras Integrado**: Buscador y filtro por modalidad (*Remoto, Híbrido, Presencial*).

---

## 🛠️ Arquitectura del Proyecto

```
Test_vocacional_2025/
├── bot/                       # Motor del Bot de Telegram (Node.js + TypeScript)
│   ├── index.ts               # Servidor de arranque del Bot de Telegram
│   └── telegramBot.ts         # Comandos (/start, /carreras, /ayuda) e Inline Keyboards
├── src/                       # Aplicación Web Chatbot (React 18 + TypeScript)
│   ├── components/
│   │   ├── ChatBot/           # Chatbot Container & Bubbles
│   │   ├── Explorer/          # Catálogo de carreras
│   │   └── AnimatedBackground.tsx # Fondo azul fluido animado
│   ├── data/                  # Preguntas RIASEC y catálogo de carreras
│   └── utils/                 # Algoritmo de puntuación RIASEC
└── README.md
```

---

## 🚀 Cómo Ejecutar el Bot

### 1. Aplicación Web Chatbot
```bash
npm install
npm run dev
```
Abre [http://localhost:3003](http://localhost:3003) en tu navegador para interactuar con la versión del bot en vivo.

### 2. Bot Oficial de Telegram
1. Crea un bot en Telegram a través de [@BotFather](https://t.me/BotFather) y copia tu `BOT_TOKEN`.
2. Crea un archivo `.env` en la raíz del proyecto:
   ```env
   TELEGRAM_BOT_TOKEN=tu_token_aqui
   ```
3. Ejecuta el bot de Telegram:
   ```bash
   npx ts-node bot/index.ts
   ```

---

## 📄 Descripción Corta para GitHub (Repository About / Description)

> **VocacioNext Bot**: Asistente Vocacional Conversacional IA basado en el Modelo Científico RIASEC de Holland. Creado con React 18, Vite, TypeScript, Tailwind CSS, Telegraf (Telegram Bot) y gráficos de radar dinámicos.

---

## 📄 Licencia
Este proyecto está bajo la Licencia MIT. ¡Siéntete libre de utilizarlo, clonarlo y compartirlo en tu GitHub!
