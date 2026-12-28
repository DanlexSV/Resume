# Daniel Silva Vera

**Software & AI Engineer · AI Agent Developer**  
Madrid, España · Híbrido en Madrid o remoto · Preaviso de 15 días

[daniel.silva.v.dev@gmail.com](mailto:daniel.silva.v.dev@gmail.com) · 689 93 12 99 · [LinkedIn](https://www.linkedin.com/in/danielsilvav/) · [GitHub](https://github.com/DanlexSV)

Soy ingeniero informático y desarrollo software para concesionarios en **Imaweb** desde 2022. Me especializo en backend e integración de APIs. En mi [plataforma de Discord](#bots-de-discord) conecté modelos de tres proveedores y programé cómo se reparten los turnos entre los asistentes.

[IA aplicada](#ia-aplicada) · [Experiencia](#experiencia-profesional) · [Proyectos](#proyectos) · [Formación](#formación) · [Tecnologías](#tecnologías) · [Idiomas](#idiomas)

## IA aplicada

### Agentes de IA

Trabajo con **Codex**, **Claude**, **Codex CLI** y **Gemini**. Los uso para planificar cambios, implementar funcionalidades y comparar alternativas de refactorización. También les pido que generen pruebas y documenten el comportamiento de la aplicación.

Antes de integrar un cambio, reviso el código y las pruebas que propone el agente y decido qué incorporar.

### Bots de Discord

**Febrero de 2025 – abril de 2025** · Python, discord.py, FastAPI, Laravel y MySQL

Creé una plataforma para que asistentes basados en modelos de lenguaje (LLM) de **OpenAI, Google (Gemini) y xAI (Grok)** participaran en una misma conversación. El reto era coordinar quién respondía en cada turno y adaptar los mensajes al formato de cada proveedor.

- **Comunicación con Discord.** Desarrollé los bots con Python y discord.py para recibir y enviar mensajes en el canal.
- **Integración de modelos.** Construí una API REST con FastAPI que adapta las peticiones a la interfaz de cada proveedor.
- **Turnos y persistencia.** Implementé en Laravel la lógica que determina qué asistente interviene a continuación. Guardé en MySQL la configuración, el historial y el estado de cada conversación.

Esta separación me permitió mantener las reglas de conversación en Laravel y concentrar las diferencias entre proveedores en la API de Python.

## Experiencia profesional

### Imaweb

**Full Stack Developer PHP** · Junio de 2022 – actualidad · Automoción

Desarrollo y mantengo aplicaciones para concesionarios con **PHP, Symfony 3, MySQL y Docker**.

- Creo y consumo APIs para intercambiar datos entre las aplicaciones de los concesionarios y otros servicios.
- Refactorizo código para mejorar el rendimiento y colaboro con el equipo de QA en la resolución de incidencias en producción.
- Desde 2026 participo en el desarrollo de microservicios con **RabbitMQ** para la mensajería y **CQRS** para separar las operaciones de lectura y escritura. Aplico principios SOLID y de arquitectura limpia.

### Desarrollo freelance

**Aplicaciones web e integraciones** · Octubre de 2024 – mayo de 2025

Integré sistemas CRM y pagos con **Stripe** mediante APIs REST y webhooks. Desarrollé módulos en Laravel y Filament con MySQL y colaboré en la conexión del backend con interfaces de Vue 3 y React.

### ItegGO Consulting

**QA Tester en prácticas** · Marzo de 2022 – junio de 2022 · Proyecto NDC de Iberia

Automaticé con **Groovy** pruebas del proceso de compra de vuelos. Validé los mensajes XML que intercambiaban los servicios SOAP y comprobé las correcciones de las incidencias detectadas.

## Proyectos

### Análisis de imágenes creadas por personas y por IA

**Abril de 2025 – junio de 2025** · Python, OpenCV, pandas, NumPy, Matplotlib y Seaborn

Estudié cómo variaban las dimensiones, la intensidad de los píxeles y la distribución del color entre los dos grupos de imágenes. Comprobé los valores ausentes y los registros duplicados antes de comparar las muestras.

Calculé la media y la desviación estándar de los canales rojo, verde y azul. Usé histogramas y diagramas de caja para comparar tanto pares de imágenes como la variación dentro de cada grupo.

[Código del análisis](https://github.com/DanlexSV/DataAnalysis/blob/main/main.py) · [Gráficos generados](https://github.com/DanlexSV/DataAnalysis/tree/main/GraficsGenerated)

### Coordenadas de los municipios de Madrid

**Diciembre de 2025** · Python, Requests y Beautiful Soup

Automaticé la extracción de coordenadas de **179 municipios** de la Comunidad de Madrid. El programa recorre las páginas de resultados, extrae el nombre de cada municipio y convierte la latitud y la longitud a valores numéricos. Descarta las filas que no puede interpretar y reúne los datos en un CSV.

[Cuaderno de Python](https://github.com/DanlexSV/scraping-madrid-coords/blob/main/Scrap_Coordenadas_Madrid.ipynb) · [CSV con los 179 municipios](https://github.com/DanlexSV/scraping-madrid-coords/blob/main/pueblos_madrid_coords.csv)

### Riego automático

**Mayo de 2025 – junio de 2025** · C++, Arduino y HTTP

Programé un controlador que convierte la lectura del sensor de humedad en un porcentaje. Cuando la humedad del suelo baja del **40 %**, el dispositivo consulta una API para decidir si debe regar y durante cuánto tiempo. El controlador acciona la bomba mediante un relé y registra el riego.

[Código del controlador](https://github.com/DanlexSV/system-irrigation-controller/blob/main/main/main.ino)

### Otros desarrollos

- **Juego narrativo** · Marzo de 2024 – junio de 2024. Programé el juego en C# con Unity.
- **Juego para Android** · Marzo de 2024 – mayo de 2024. Implementé un juego con sistema de puntuación en Android Studio.
- **Conversión de Word a HTML** · Febrero de 2023 – abril de 2023. Escribí un script en PHP para convertir documentos de Word en páginas HTML.

## Formación

### Grado en Ingeniería Informática

**Universidad Europea** · Octubre de 2022 – junio de 2026

**White Camel** · Febrero de 2026 – junio de 2026

En este proyecto académico de educación gamificada desarrollé una API REST con **Java 17, Spring Boot y PostgreSQL**. Implementé el control de acceso por roles, la validación de datos y la gestión centralizada de errores. Conecté la API con la interfaz en React y TypeScript. El equipo superó las **106 pruebas de backend**.

### Técnico Superior en Desarrollo de Aplicaciones Multiplataforma

**Teide IV** · Agosto de 2020 – junio de 2022

Ciclo formativo de grado superior centrado en programación, bases de datos y desarrollo de aplicaciones móviles.

## Tecnologías

| Área | Herramientas y conocimientos |
| --- | --- |
| Agentes de IA | Codex, Claude, Codex CLI y Gemini |
| Integración de modelos | APIs de OpenAI, Google (Gemini) y xAI (Grok), discord.py, gestión de turnos y estado conversacional |
| Backend e integraciones | Python, FastAPI, PHP 8, Symfony, Laravel, Filament, Java 17, Spring Boot, REST, SOAP y webhooks |
| Datos y mensajería | SQL, MySQL, PostgreSQL y RabbitMQ |
| Análisis de datos e imágenes | OpenCV, pandas, NumPy, Matplotlib y Seaborn |
| Arquitectura y calidad | Microservicios, CQRS, SOLID, Clean Architecture, JUnit y pruebas de extremo a extremo |
| Frontend y móvil | TypeScript, React, Vue 3, Kotlin y Firebase |
| Entornos y despliegue | Git, Docker, Kubernetes, Linux, Apache y CI/CD |

## Idiomas

Español nativo · Inglés B1
