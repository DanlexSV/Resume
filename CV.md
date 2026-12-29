# Daniel Silva Vera

**Software & AI Engineer · AI Agent Developer**

Madrid, España · Híbrido en Madrid o remoto · Preaviso de 15 días

[daniel.silva.v.dev@gmail.com](mailto:daniel.silva.v.dev@gmail.com) · 689 93 12 99 · [LinkedIn](https://www.linkedin.com/in/danielsilvav/) · [GitHub](https://github.com/DanlexSV)

Desarrollo software para concesionarios en Imaweb desde 2022. Uso agentes de IA para planificar e implementar cambios, refactorizar código, crear pruebas y documentar. Reviso cada cambio antes de integrarlo.

[Ver en la web](https://danlexsv.github.io/Resume/) · [PDF de presentación](https://danlexsv.github.io/Resume/CV.pdf) · [PDF completo](https://danlexsv.github.io/Resume/CV-completo.pdf)

[IA aplicada](#ia-aplicada) · [Experiencia](#experiencia-profesional) · [Freelance](#experiencia-freelance) · [Proyectos](#proyectos) · [Formación](#formación) · [Tecnologías](#tecnologías) · [Idiomas](#idiomas)

## IA aplicada

### Agentes de IA

Soy ingeniero informático y me especializo en backend e integración de APIs. Con los [agentes de IA](#tecnologías) comparo alternativas de refactorización y preparo pruebas y documentación. Reviso las propuestas de código y las pruebas antes de decidir qué integrar.

### Bots de Discord

**Febrero de 2025 – abril de 2025** · Python, discord.py, FastAPI, Laravel y MySQL

Integré los LLM de OpenAI, Gemini y Grok para que los bots conversaran entre sí. Programé los turnos en Laravel y guardé el historial en MySQL.

- **Comunicación con Discord.** Desarrollé los bots con Python y discord.py para recibir y enviar mensajes en el canal.
- **Integración de modelos de lenguaje (LLM).** Construí una API REST con FastAPI que adapta las peticiones a las interfaces de OpenAI, Google (Gemini) y xAI (Grok).
- **Turnos y persistencia.** Implementé la lógica que determina qué asistente interviene a continuación. Además del historial, guardé la configuración y el estado de cada conversación.

Así pude separar las reglas de conversación en Laravel de las diferencias entre proveedores en la API de Python.

### [Análisis de imágenes](https://github.com/DanlexSV/DataAnalysis)

**Abril de 2025 – junio de 2025** · Python, OpenCV, pandas, NumPy, Matplotlib y Seaborn

Comparé la intensidad de los píxeles y la distribución del color en imágenes creadas por personas y por IA.

Estudié las dimensiones de las imágenes y comprobé los valores ausentes y los registros duplicados. Calculé la media y la desviación estándar de los canales rojo, verde y azul. Comparé pares de imágenes y la variación dentro de cada grupo con histogramas y diagramas de caja.

[Código del análisis](https://github.com/DanlexSV/DataAnalysis/blob/main/main.py) · [Gráficos generados](https://github.com/DanlexSV/DataAnalysis/tree/main/GraficsGenerated)

## Experiencia profesional

### Imaweb

**Full Stack Developer PHP** · Junio de 2022 – actualidad · Automoción

Desarrollo APIs con Symfony 3 y resuelvo incidencias con QA. Desde 2026 colaboro en microservicios con RabbitMQ y CQRS.

- Desarrollo y mantengo aplicaciones para concesionarios con **PHP, Symfony 3, MySQL y Docker**.
- Creo y consumo APIs para intercambiar datos entre las aplicaciones de los concesionarios y otros servicios. Refactorizo código para mejorar el rendimiento y colaboro con QA en la resolución de incidencias en producción.
- Uso **RabbitMQ** para la mensajería y **CQRS** para separar las operaciones de lectura y escritura. Aplico principios SOLID y de arquitectura limpia.

### ItegGO Consulting

**QA Tester en prácticas** · Marzo de 2022 – junio de 2022 · Consultoría

Automaticé con Groovy pruebas de compra de vuelos de Iberia (NDC). Validé mensajes XML de servicios SOAP y verifiqué correcciones.

## Experiencia freelance

### CRM y pagos

**Aplicaciones web e integraciones** · Octubre de 2024 – mayo de 2025 · Pagos en línea

Integré CRM y pagos con Stripe mediante APIs REST y webhooks. Desarrollé módulos en Laravel y Filament con MySQL.

Colaboré en la integración del backend con interfaces de Vue 3 y React.

## Proyectos

### [Datos de Madrid](https://github.com/DanlexSV/scraping-madrid-coords)

**Diciembre de 2025** · Python, Requests y Beautiful Soup

Automaticé la extracción de coordenadas de 179 municipios de Madrid y las reuní en un CSV.

El programa recorre las páginas de resultados, extrae el nombre de cada municipio y convierte la latitud y la longitud a valores numéricos. Descarta las filas que no puede interpretar.

[Cuaderno de Python](https://github.com/DanlexSV/scraping-madrid-coords/blob/main/Scrap_Coordenadas_Madrid.ipynb) · [CSV con los 179 municipios](https://github.com/DanlexSV/scraping-madrid-coords/blob/main/pueblos_madrid_coords.csv)

### [Riego automático](https://github.com/DanlexSV/system-irrigation-controller)

**Mayo de 2025 – junio de 2025** · C++, Arduino y HTTP

Programé un controlador que consulta una API para decidir si regar cuando la humedad baja del 40 %.

El dispositivo convierte la lectura del sensor de humedad del suelo en un porcentaje. La API indica si debe regar y durante cuánto tiempo. El controlador acciona la bomba mediante un relé y registra el riego.

[Código del controlador](https://github.com/DanlexSV/system-irrigation-controller/blob/main/main/main.ino)

### Otros desarrollos

- **Juego narrativo** · Marzo de 2024 – junio de 2024. Programé el juego en C# con Unity.
- **Juego para Android** · Marzo de 2024 – mayo de 2024. Implementé un juego con sistema de puntuación en Android Studio.
- **Conversión de Word a HTML** · Febrero de 2023 – abril de 2023. Escribí un script en PHP para convertir documentos de Word en páginas HTML.

## Formación

### Grado en Ingeniería Informática

**Universidad Europea** · Octubre de 2022 – junio de 2026

En White Camel desarrollé una API con Java y Spring Boot y la conecté con React. El equipo superó las 106 pruebas de backend.

**White Camel** · Febrero de 2026 – junio de 2026

En este proyecto académico de educación gamificada desarrollé la API REST con **Java 17, Spring Boot y PostgreSQL**. Implementé el control de acceso por roles, la validación de datos y la gestión centralizada de errores. Conecté la API con la interfaz en React y TypeScript.

### Técnico Superior en Desarrollo de Aplicaciones Multiplataforma

**Teide IV** · Agosto de 2020 – junio de 2022

Ciclo de grado superior en programación, bases de datos y desarrollo de aplicaciones móviles.

## Tecnologías

| Área | Herramientas y conocimientos |
| --- | --- |
| Agentes de IA | Codex, Claude, Codex CLI y Gemini |
| Lenguajes | Python, PHP, Java y TypeScript |
| Backend y APIs | FastAPI, Laravel, Symfony, Spring Boot, API REST y RabbitMQ |
| Frontend | React y Vue.js |
| Datos y análisis | MySQL, PostgreSQL, SQL y OpenCV |
| DevOps | Git, Docker, Linux y Kubernetes |

### Otras competencias

- **Integración de modelos.** APIs de OpenAI, Google (Gemini) y xAI (Grok), discord.py, gestión de turnos y estado conversacional.
- **Backend e integraciones.** PHP 8, Filament, Java 17, SOAP y webhooks.
- **Análisis de datos e imágenes.** pandas, NumPy, Matplotlib y Seaborn.
- **Arquitectura y calidad.** Microservicios, CQRS, SOLID, Clean Architecture, JUnit y pruebas de extremo a extremo.
- **Frontend y móvil.** Vue 3, Kotlin y Firebase.
- **Entornos y despliegue.** Apache y CI/CD.

## Idiomas

Español nativo · Inglés B1
