# Lychee - Experto en Análisis de Arte 🎨🔍

**Lychee - Experto en Análisis de Arte** es una plataforma web full-stack diseñada para analizar obras de arte utilizando Inteligencia Artificial avanzada (a través de la API de Google Gemini). La aplicación ofrece retroalimentación y análisis adaptados dinámicamente según la perspectiva del usuario (Artista, Curador, Estudiante o Coleccionista). Además, proporciona a los artistas herramientas para emitir **Certificados de Autenticidad (COA)** en formato PDF con códigos QR interactivos y registro en una base de datos segura.

---

## 🚀 Características Principales

### 1. Análisis Multiperspectiva de Arte (Gemini 2.5 Flash)
La IA adapta sus respuestas de forma contextual e instructiva según el perfil seleccionado:
*   **Artista:** Recibe críticas constructivas sobre técnicas de ejecución, composición, uso del color, sugerencias de mejora y una estimación de rango de precios de venta de taller.
*   **Curador:** Analiza el contexto histórico-artístico de la obra, su inserción en el discurso contemporáneo, su potencial de exhibición en galerías y su valor comercial estimado en el mercado secundario.
*   **Estudiante:** Desglosa los elementos formales (línea, color, textura, equilibrio y ritmo) desde una óptica educativa e incluye sugerencias de artistas de referencia y preguntas para la reflexión.
*   **Coleccionista:** Evalúa la calidad, las pautas clave para la inspección y verificación del estado de conservación, así como su potencial de inversión a largo plazo.

### 2. Generador de Certificados de Autenticidad (COA)
Los usuarios con perfil de **Artista** pueden generar certificados oficiales en PDF que incluyen:
*   Campos editables: Nombre del artista, título de la obra, año de creación, técnica, dimensiones y notas de procedencia.
*   Miniatura incrustada de la obra subida.
*   Número de serie generado automáticamente con formato único (`COA-YYYYMMDD-XXXX`).
*   Código QR dinámico que contiene el enlace de verificación correspondiente a la base de datos de la aplicación.

### 3. Registro y Verificación en Base de Datos (Backend + DB)
*   **Autenticación de Administrador/Artista:** Panel de inicio de sesión seguro en el frontend que intercambia credenciales por un token JWT.
*   **Registro Seguro:** Los certificados creados por usuarios autenticados se guardan de forma permanente en la base de datos MySQL mediante un endpoint protegido por JWT (`POST /api/coa`).
*   **Verificación Pública:** Acceso al endpoint público (`GET /api/verify`) mediante el escaneo del código QR para comprobar la validez del certificado y los datos originales registrados.

### 4. Experiencia de Usuario y Diseño Premium
*   **Selector de Idioma:** Soporte nativo y dinámico para **Español (es)** e **Inglés (en)**.
*   **Modo Oscuro / Claro:** Selector de temas integrado con almacenamiento y persistencia en el navegador (`localStorage`).
*   **Interfaz Fluida:** Diseñada con Tailwind CSS, microanimaciones reactivas, drag & drop de imágenes e instrucciones/consejos personalizados de subida según el perfil elegido.

---

## 📂 Estructura del Proyecto

El repositorio está organizado en dos partes principales: el Frontend (React + Vite) en la raíz, y el Backend (Node.js + Express) en el directorio `/server`.

```text
lychee.app-V1.2/
├── App.tsx                     # Componente React principal (estados, temas, layout principal)
├── index.tsx                   # Punto de entrada de React
├── index.html                  # Plantilla HTML con configuraciones de importación y Tailwind
├── index.css                   # Archivo de estilos base
├── constants.ts                # Constantes y generador de prompts del sistema
├── vite.config.ts              # Configuración de Vite (puerto 3000, proxy API a puerto 4000)
├── package.json                # Dependencias del frontend (React 19, Vite, @google/genai, pdf-lib, qrcode)
├── .env.local                  # Variable de entorno de API Key de Gemini
├── components/                 # Componentes visuales y lógicos de la interfaz
│   ├── HomePage.tsx            # Pantalla de selección de perfil inicial
│   ├── Header.tsx              # Cabecera con selector de tema, idioma y botón de login admin
│   ├── ImageUploader.tsx       # Zona de carga y vista previa con drag & drop
│   ├── UploadGuidelines.tsx    # Guía interactiva según el perfil seleccionado
│   ├── AnalysisDisplay.tsx     # Visor del reporte markdown de análisis generado
│   ├── CertificateGenerator.tsx# Formulario y lógica de renderizado/registro del COA en PDF
│   ├── AdminLogin.tsx          # Modal de inicio de sesión de administrador/artista
│   ├── LanguageSwitcher.tsx    # Componente para alternar idiomas
│   ├── Loader.tsx              # Pantalla de carga animada durante el análisis
│   ├── Footer.tsx              # Pie de página con el aviso legal del análisis de IA
│   └── IconComponents.tsx      # Colección de componentes SVG reutilizables
├── hooks/
│   └── useLocalization.ts      # Custom hook para el control de idiomas persistente
├── localization/
│   ├── en.ts                   # Diccionario y prompts del sistema en inglés
│   └── es.ts                   # Diccionario y prompts del sistema en español
├── services/
│   └── geminiService.ts        # Servicio de integración con la API de Google Gen AI
├── public/                     # Recursos públicos e imágenes de marca (favicon, logo)
└── server/                     # Servidor Backend API (Express + MySQL)
    ├── index.js                # Archivo servidor de Express (rutas API, JWT middleware y MySQL pool)
    ├── package.json            # Dependencias del servidor (express, cors, mysql2, jsonwebtoken, dotenv)
    ├── .env.example            # Plantilla de variables de entorno de base de datos y administrador
    └── db/
        └── create_tables.sql   # Script SQL para la inicialización de tablas de la base de datos
```

---

## 🛠️ Requisitos Previos

Asegúrate de tener instalado en tu máquina:
*   [Node.js](https://nodejs.org/) (Versión 18 o superior recomendada)
*   [MySQL Server](https://www.mysql.com/) corriendo localmente o en un servidor accesible.
*   Una API Key de **Google Gemini**. Puedes obtenerla en [Google AI Studio](https://aistudio.google.com/).

---

## ⚙️ Configuración y Ejecución

### 1. Configuración de la Base de Datos (MySQL)
1. Abre tu gestor de base de datos MySQL (por ejemplo MySQL Workbench, phpMyAdmin o terminal).
2. Crea una base de datos llamada `lychee_app`:
   ```sql
   CREATE DATABASE lychee_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
3. Ejecuta el script de creación de tablas ubicado en `server/db/create_tables.sql` para generar la tabla `coa_records`.

### 2. Configuración y Ejecución del Servidor Backend
1. Navega a la carpeta del servidor:
   ```bash
   cd server
   ```
2. Instala las dependencias necesarias:
   ```bash
   npm install
   ```
3. Copia el archivo `.env.example` y renómbralo a `.env`:
   ```bash
   cp .env.example .env
   ```
4. Abre `.env` y configura tus credenciales de base de datos y de administración:
   ```env
   PORT=4000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=tu_usuario_mysql
   DB_PASSWORD=tu_contraseña_mysql
   DB_NAME=lychee_app
   
   # Credenciales de administración para emisión de COA
   ADMIN_USER=admin
   ADMIN_PASS=lychee
   JWT_SECRET=tu_secreto_para_jwt
   ```
5. Inicia el servidor de desarrollo:
   *   En modo desarrollo (recarga automática con nodemon):
       ```bash
       npm run dev
       ```
   *   En modo producción:
       ```bash
       npm start
       ```
   El backend estará escuchando en `http://localhost:4000`.

### 3. Configuración y Ejecución del Frontend
1. Regresa al directorio raíz de la aplicación:
   ```bash
   cd ..
   ```
2. Instala las dependencias del frontend:
   ```bash
   npm install
   ```
3. Abre el archivo `.env.local` en el directorio raíz y coloca tu API Key de Gemini:
   ```env
   GEMINI_API_KEY=tu_api_key_de_gemini
   ```
4. Inicia el servidor de desarrollo de Vite:
   ```bash
   npm run dev
   ```
5. Abre en tu navegador la dirección indicada en la consola (por defecto: `http://localhost:3000`).

---

## 📝 Notas Adicionales y Flujo de Trabajo

1.  **Carga de Imágenes:** Al seleccionar un perfil, se presentarán pautas de subida en la sección izquierda. Sigue estas recomendaciones (como evitar reflejos, tomar fotos con luz natural directa o incluir detalles de la firma) para que el análisis de la IA sea lo más preciso y verídico posible.
2.  **Generación de COA:**
    *   Sube la obra.
    *   Haz clic en "Iniciar Sesión" en la esquina superior derecha y entra con el usuario y contraseña configurados en el `.env` del servidor (por defecto `admin`/`lychee`).
    *   Selecciona el perfil **Artista**.
    *   Haz clic en **"Generar Certificado (PDF)"**.
    *   Completa el formulario y haz clic en **"Emitir Certificado"**.
    *   Se registrará el serial en la base de datos y se descargará automáticamente el PDF listo para imprimir o firmar, que incluye el código QR para que cualquier persona pueda escanearlo y verificar los datos en línea.

