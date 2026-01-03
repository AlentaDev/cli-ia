# 🤖 CLI-IA (Perplexity CLI)

Una herramienta de línea de comandos interactiva que combina el poder de Google Gemini AI con búsquedas web en tiempo real usando Tavily, similar a Perplexity AI.

## ✨ Características

- 🔍 **Búsquedas Web en Tiempo Real**: Integración con Tavily API para obtener información actualizada de Internet
- 🧠 **IA Avanzada**: Powered by Google Gemini 2.5 Flash para respuestas inteligentes y contextuales
- 💬 **Chat Interactivo**: Mantiene el historial de conversación durante la sesión
- 🎨 **Interfaz Colorida**: Output formateado con colores para mejor legibilidad
- 📚 **Citación de Fuentes**: Referencias automáticas a las fuentes utilizadas
- ⚡ **Respuestas Rápidas**: Indicadores visuales del progreso con spinners

## 🛠️ Tecnologías

- **[Genkit](https://github.com/firebase/genkit)**: Framework de Google para aplicaciones de IA
- **[Google Gemini AI](https://ai.google.dev/)**: Modelo de lenguaje avanzado de Google
- **[Tavily API](https://tavily.com/)**: API de búsqueda web optimizada para IA
- **Node.js**: Runtime de JavaScript
- **Chalk**: Colores en la terminal
- **Ora**: Spinners elegantes para indicar progreso
- **Zod**: Validación de esquemas

## 📋 Requisitos Previos

- **Node.js** 18 o superior
- **pnpm** 10.27.0 o superior
- API Keys:
  - Google AI API Key ([Obtener aquí](https://aistudio.google.com/app/apikey))
  - Tavily API Key ([Obtener aquí](https://tavily.com/))

## 🚀 Instalación

1. **Clonar el repositorio**

   ```bash
   git clone https://github.com/tu-usuario/cli-ia.git
   cd cli-ia
   ```

2. **Instalar dependencias**

   ```bash
   pnpm install
   ```

3. **Configurar variables de entorno**

   Crea un archivo `.env` en la raíz del proyecto:

   ```env
   TAVILY_API_KEY=tu_tavily_api_key_aqui
   GOOGLE_API_KEY=tu_google_api_key_aqui
   ```

## 💻 Uso

### Modo Interactivo

Inicia el CLI en modo interactivo:

```bash
pnpm start
```

o

```bash
node index.js
```

Una vez iniciado, podrás hacer preguntas directamente:

```
💬 Ask a question (or type "exit" to quit): ¿Cuáles son las últimas noticias sobre IA?
```

### Comandos Disponibles

- `exit` o `quit`: Salir de la aplicación
- `Ctrl+C`: Salir de la aplicación

## 📖 Ejemplos de Uso

```bash
# Pregunta sobre información actual
💬 Ask a question: ¿Cuál es el precio actual del Bitcoin?

# Pregunta técnica
💬 Ask a question: Explícame qué es Kubernetes

# Investigación
💬 Ask a question: ¿Cuáles son las mejores prácticas de seguridad en Node.js 2026?
```

## 🏗️ Estructura del Proyecto

```
cli-ia/
├── src/
│   ├── agents.js      # Definición del agente de chat y herramientas
│   └── search.js      # Funciones de búsqueda web con Tavily
├── index.js           # Punto de entrada de la aplicación
├── package.json       # Dependencias y scripts
├── .env              # Variables de entorno (no incluido en git)
└── README.md         # Documentación
```

## 🔧 Desarrollo

Para ejecutar en modo desarrollo con Genkit:

```bash
pnpm dev
```

Esto iniciará el servidor de desarrollo de Genkit con el dashboard interactivo.

## 🧩 Arquitectura

El proyecto utiliza una arquitectura modular:

1. **Agent System**: Define un agente de chat que puede usar herramientas (tools)
2. **Search Tool**: Herramienta que permite al agente buscar información en la web
3. **Interactive CLI**: Interfaz de línea de comandos que gestiona la conversación

### Flujo de Trabajo

```
Usuario → CLI → Chat Agent → Google Gemini AI
                    ↓
              Search Tool
                    ↓
              Tavily API → Web Search
                    ↓
              Resultados → Respuesta Formateada
```

## 📝 Scripts Disponibles

- `pnpm start`: Inicia la aplicación en modo producción
- `pnpm dev`: Inicia la aplicación con Genkit en modo desarrollo
- `pnpm test`: Ejecuta los tests (pendiente de implementación)

## 🔐 Seguridad

- **Nunca** commitees el archivo `.env` con tus API keys
- Mantén tus API keys seguras y no las compartas públicamente
- El archivo `.env` está incluido en `.gitignore` por defecto

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

## 👨‍💻 Autor

**AlentaDev - Juan Ginés Alentà**

## 🙏 Agradecimientos

- Google por Gemini AI y Genkit
- Tavily por su excelente API de búsqueda
- La comunidad de código abierto

---

⭐ Si este proyecto te resulta útil, considera darle una estrella en GitHub
