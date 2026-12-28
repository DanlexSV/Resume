# Daniel Silva Vera

[Ver el CV](https://danlexsv.github.io/Resume/) · [Versión completa](https://danlexsv.github.io/Resume/completo.html) · [PDF de presentación](https://danlexsv.github.io/Resume/CV.pdf) · [PDF completo](https://danlexsv.github.io/Resume/CV-completo.pdf)

[CV.md](CV.md) contiene el perfil, la experiencia, los proyectos y la formación. Cada cambio publicado en `main` genera las páginas y los dos PDF mediante [GitHub Actions](https://github.com/DanlexSV/Resume/actions/workflows/pages.yml). GitHub Pages recibe una única publicación con todos los archivos.

<details>
<summary>Edición y generación local</summary>

### Actualizar el CV

1. Edita [CV.md](https://github.com/DanlexSV/Resume/edit/main/CV.md) y guarda los cambios en `main` o fusiona una solicitud de cambios.
2. Usa un mensaje técnico como `docs(cv): update backend experience`.
3. Comprueba el resultado en [Actions](https://github.com/DanlexSV/Resume/actions/workflows/pages.yml). Si falla una validación, se mantiene la última versión publicada. La opción **Run workflow** permite repetir la publicación.

### Qué lee cada versión

- El **resumen** usa el nombre del primer título, los cuatro párrafos de cabecera (rol, disponibilidad, contacto y presentación), las entradas con fecha, la tabla de tecnologías y los idiomas.
- La **versión completa** incluye los detalles, listas y secciones nuevas. Para añadir un proyecto al resumen, copia una entrada con título de nivel tres de «IA aplicada» o «Proyectos». Debajo del título escribe la fecha y las tecnologías separadas por `·`. Deja una línea vacía antes de cada párrafo. El primer párrafo describe el proyecto en el resumen.
- En «Experiencia profesional» y «Experiencia freelance» la línea de datos contiene el puesto, las fechas y el sector. En «Formación» contiene el centro y las fechas.
- Si el resumen ya no cabe en una página o falta la estructura básica de cabecera, el enlace principal también ofrece la versión completa. Se evita cortar contenido. Los archivos generados incluyen la huella SHA-256 del Markdown de origen.
- Solo se publican los archivos de `dist/`. La foto, la tipografía, los estilos y los iconos proceden de `assets/`. No se necesitan credenciales ni servicios de IA para generar el CV.

### Ejecutar localmente

Con Node.js 24 y npm, ejecuta desde la raíz del proyecto los siguientes comandos.

```sh
npm ci --ignore-scripts
npx playwright install --only-shell chromium
npm run check
```

En Linux, si faltan dependencias del sistema, Playwright admite `npx playwright install --with-deps --only-shell chromium`. Abre `dist/index.html` para revisar el sitio.

</details>

Diseño adaptado de [FernandoSilvaVera/Resume](https://github.com/FernandoSilvaVera/Resume). [Créditos y licencias](assets/NOTICE.txt).
