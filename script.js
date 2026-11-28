
// Catálogo de etiquetas HTML

const categories = [
    {
        name: "Estructura y metadatos",
        tags: [
            [
                "html",
                "Es el elemento raíz que contiene el documento HTML completo.",
                '<html lang="es">...</html>',
                "El atributo lang identifica el idioma del documento."
            ],
            [
                "head",
                "Agrupa los metadatos y recursos de configuración del documento.",
                "<head><title>Mi sitio</title></head>",
                "No contiene el contenido principal visible."
            ],
            [
                "title",
                "Establece el título del documento en la pestaña del navegador.",
                "<title>Mi página web</title>",
                "Debe ubicarse dentro de head."
            ],
            [
                "link",
                "Relaciona el documento con un recurso externo.",
                '<link rel="stylesheet" href="styles.css">',
                "Se utiliza habitualmente para vincular hojas de estilo."
            ],
            [
                "meta",
                "Proporciona metadatos sobre el documento.",
                '<meta charset="UTF-8">',
                "UTF-8 permite representar tildes y caracteres especiales."
            ],
            [
                "style",
                "Permite incluir reglas CSS dentro del documento HTML.",
                "<style>p { color: black; }</style>",
                "Se recomienda utilizar archivos CSS externos."
            ],
            [
                "script",
                "Permite incorporar o cargar código JavaScript.",
                '<script src="script.js"></script>',
                "El atributo src permite cargar archivos externos."
            ],
            [
                "body",
                "Contiene el contenido del documento presentado al usuario.",
                "<body><h1>Bienvenidos</h1></body>",
                "Un documento HTML contiene un solo body."
            ]
        ]
    },
    {
        name: "Secciones y encabezados",
        tags: [
            [
                "header",
                "Agrupa contenido introductorio o ayudas de navegación.",
                "<header><h1>Mi sitio web</h1></header>",
                "Puede utilizarse en páginas y artículos."
            ],
            [
                "footer",
                "Representa el pie de una página o sección.",
                "<footer>Derechos reservados</footer>",
                "Puede incluir información de contacto y autoría."
            ],
            [
                "main",
                "Identifica el contenido principal de la página.",
                "<main><p>Contenido principal.</p></main>",
                "Debe existir como máximo un main no oculto."
            ],
            [
                "nav",
                "Agrupa enlaces destinados a la navegación.",
                '<nav><a href="index.html">Inicio</a></nav>',
                "Es útil para menús e índices."
            ],
            [
                "section",
                "Organiza contenido relacionado dentro de una sección temática.",
                "<section><h2>Servicios</h2></section>",
                "Generalmente contiene un encabezado."
            ],
            [
                "article",
                "Representa contenido autónomo e independiente.",
                "<article><h2>Noticia</h2><p>Contenido.</p></article>",
                "Se utiliza en noticias y publicaciones."
            ],
            [
                "aside",
                "Contiene información complementaria al contenido principal.",
                "<aside><p>Artículos recomendados</p></aside>",
                "Puede representar una barra lateral."
            ],
            [
                "address",
                "Indica información de contacto del autor o responsable.",
                '<address><a href="mailto:info@example.com">Contacto</a></address>',
                "Debe estar relacionado con la autoría del contenido."
            ],
            [
                "h1",
                "Define un encabezado de primer nivel.",
                "<h1>Curso de HTML</h1>",
                "Representa el tema principal de la página."
            ],
            [
                "h2",
                "Define un encabezado de segundo nivel.",
                "<h2>Introducción</h2>",
                "Se utiliza para secciones principales."
            ],
            [
                "h3",
                "Define un encabezado de tercer nivel.",
                "<h3>Elementos básicos</h3>",
                "Permite subdividir secciones de nivel h2."
            ],
            [
                "h4",
                "Define un encabezado de cuarto nivel.",
                "<h4>Atributos globales</h4>",
                "Su nivel expresa jerarquía semántica."
            ],
            [
                "h5",
                "Define un encabezado de quinto nivel.",
                "<h5>Consideraciones</h5>",
                "Debe respetar la jerarquía de encabezados."
            ],
            [
                "h6",
                "Define un encabezado de sexto nivel.",
                "<h6>Notas complementarias</h6>",
                "Es el último nivel de encabezados HTML."
            ]
        ]
    },
    {
        name: "Organización del contenido",
        tags: [
            [
                "p",
                "Representa un párrafo de texto.",
                "<p>HTML estructura las páginas web.</p>",
                "Puede contener elementos en línea."
            ],
            [
                "div",
                "Agrupa contenido sin significado semántico específico.",
                '<div class="tarjeta">Contenido</div>',
                "Se utiliza con CSS para organizar componentes."
            ],
            [
                "hr",
                "Marca una separación temática entre contenidos.",
                "<p>Tema uno</p><hr><p>Tema dos</p>",
                "Es una etiqueta vacía."
            ],
            [
                "pre",
                "Muestra texto conservando espacios y saltos de línea.",
                "<pre>Línea 1\n    Línea 2</pre>",
                "Es útil para mostrar código preformateado."
            ],
            [
                "blockquote",
                "Identifica una cita extensa de otra fuente.",
                '<blockquote cite="https://example.com">Una cita extensa.</blockquote>',
                "El atributo cite permite indicar la fuente."
            ],
            [
                "ol",
                "Crea una lista ordenada.",
                "<ol><li>Primero</li><li>Segundo</li></ol>",
                "El atributo start modifica la numeración inicial."
            ],
            [
                "ul",
                "Crea una lista no ordenada.",
                "<ul><li>HTML</li><li>CSS</li></ul>",
                "Las viñetas pueden modificarse mediante CSS."
            ],
            [
                "li",
                "Representa un elemento individual de una lista.",
                "<ul><li>Programación</li></ul>",
                "Se utiliza dentro de ul, ol o menu."
            ],
            [
                "dl",
                "Agrupa términos y sus descripciones.",
                "<dl><dt>HTML</dt><dd>Lenguaje de marcado</dd></dl>",
                "Es útil para glosarios."
            ],
            [
                "dt",
                "Identifica un término dentro de una lista descriptiva.",
                "<dl><dt>CSS</dt><dd>Hojas de estilo</dd></dl>",
                "Normalmente aparece antes de dd."
            ],
            [
                "dd",
                "Representa la descripción de un término.",
                "<dl><dt>Web</dt><dd>Recursos enlazados</dd></dl>",
                "Un término puede tener varias descripciones."
            ],
            [
                "figure",
                "Agrupa contenido autónomo como imágenes o diagramas.",
                '<figure><img src="grafico.png" alt="Ventas"></figure>',
                "Puede contener una leyenda mediante figcaption."
            ],
            [
                "figcaption",
                "Proporciona una leyenda para un elemento figure.",
                '<figure><img src="foto.jpg" alt="Paisaje"><figcaption>Vista del campo</figcaption></figure>',
                "Debe ser el primer o último hijo de figure."
            ],
            [
                "details",
                "Crea una sección que puede expandirse o contraerse.",
                "<details><summary>Ver más</summary><p>Información.</p></details>",
                "El atributo open permite mostrarla expandida."
            ],
            [
                "summary",
                "Define el encabezado visible de un elemento details.",
                "<details><summary>Preguntas frecuentes</summary><p>Respuesta.</p></details>",
                "Debe colocarse como primer hijo de details."
            ]
        ]
    },
    {
        name: "Texto y semántica en línea",
        tags: [
            [
                "a",
                "Crea un hipervínculo hacia otra página o recurso.",
                '<a href="https://example.com">Visitar sitio</a>',
                'target="_blank" permite abrir una nueva pestaña.'
            ],
            [
                "abbr",
                "Identifica una abreviatura o sigla.",
                '<abbr title="HyperText Markup Language">HTML</abbr>',
                "El atributo title indica su significado."
            ],
            [
                "b",
                "Destaca texto sin expresar importancia semántica adicional.",
                "<b>Palabra clave</b>",
                "No debe confundirse con strong."
            ],
            [
                "bdi",
                "Aísla la dirección de escritura de un fragmento.",
                "<p>Usuario: <bdi>علي</bdi></p>",
                "Es útil para textos de diferentes alfabetos."
            ],
            [
                "bdo",
                "Fuerza una dirección de escritura determinada.",
                '<bdo dir="rtl">Hola</bdo>',
                "El atributo dir admite ltr y rtl."
            ],
            [
                "br",
                "Inserta un salto de línea.",
                "Santo Domingo<br>República Dominicana",
                "No debe utilizarse para crear márgenes."
            ],
            [
                "cite",
                "Identifica el título de una obra creativa citada.",
                "<cite>Don Quijote de la Mancha</cite>",
                "No representa por sí solo el nombre de un autor."
            ],
            [
                "code",
                "Identifica un fragmento de código informático.",
                '<code>console.log("Hola")</code>',
                "Puede combinarse con pre."
            ],
            [
                "data",
                "Relaciona contenido visible con un valor interpretable por máquinas.",
                '<data value="P001">Teclado</data>',
                "El atributo value contiene el valor asociado."
            ],
            [
                "dfn",
                "Marca un término que se está definiendo.",
                "<p><dfn>HTML</dfn> es un lenguaje de marcado.</p>",
                "La definición debe aparecer en su contexto."
            ],
            [
                "em",
                "Expresa énfasis semántico en el texto.",
                "<p>Esto es <em>muy</em> importante.</p>",
                "Puede modificar el sentido de una oración."
            ],
            [
                "i",
                "Identifica texto con una voz o naturaleza diferente.",
                "<i>Homo sapiens</i>",
                "Para cursiva meramente visual se recomienda CSS."
            ],
            [
                "kbd",
                "Representa una entrada realizada por el usuario.",
                "<kbd>Ctrl</kbd> + <kbd>S</kbd>",
                "Es útil para documentar atajos de teclado."
            ],
            [
                "mark",
                "Resalta contenido relevante dentro de un contexto.",
                "<mark>Resultado encontrado</mark>",
                "Puede utilizarse para destacar búsquedas."
            ],
            [
                "q",
                "Identifica una cita breve dentro de un texto.",
                "<p>Ella dijo: <q>Buenos días</q>.</p>",
                "El navegador suele agregar las comillas."
            ],
            [
                "rp",
                "Proporciona paréntesis alternativos para anotaciones ruby.",
                "<ruby>漢<rp>(</rp><rt>kan</rt><rp>)</rp></ruby>",
                "Se coloca alrededor de rt como respaldo."
            ],
            [
                "rt",
                "Contiene el texto de una anotación ruby.",
                "<ruby>漢<rt>kan</rt></ruby>",
                "Se utiliza para indicar pronunciaciones."
            ],
            [
                "ruby",
                "Agrupa texto con anotaciones de pronunciación o significado.",
                "<ruby>日<rt>ひ</rt></ruby>",
                "Es común en idiomas asiáticos."
            ],
            [
                "s",
                "Marca contenido que ya no es correcto o relevante.",
                "<s>Precio anterior: RD$500</s>",
                "Para registrar eliminaciones editoriales se utiliza del."
            ],
            [
                "samp",
                "Representa la salida de un programa informático.",
                "<samp>Archivo guardado correctamente</samp>",
                "Es útil en documentación técnica."
            ],
            [
                "small",
                "Representa comentarios secundarios o letra pequeña.",
                "<small>Aplican términos y condiciones.</small>",
                "Se utiliza en aclaraciones y avisos legales."
            ],
            [
                "span",
                "Agrupa contenido en línea sin significado semántico propio.",
                '<span class="destacado">HTML</span>',
                "Facilita la aplicación de estilos CSS."
            ],
            [
                "strong",
                "Expresa importancia, seriedad o urgencia.",
                "<strong>No comparta su contraseña.</strong>",
                "Tiene significado semántico, a diferencia de b."
            ],
            [
                "sub",
                "Presenta texto como subíndice.",
                "H<sub>2</sub>O",
                "Es frecuente en fórmulas químicas."
            ],
            [
                "sup",
                "Presenta texto como superíndice.",
                "2<sup>3</sup> = 8",
                "Se utiliza para exponentes y referencias."
            ],
            [
                "time",
                "Representa una fecha, hora o duración.",
                '<time datetime="2026-11-28">28 de noviembre</time>',
                "datetime permite indicar una fecha normalizada."
            ],
            [
                "u",
                "Marca una anotación no textual.",
                "<u>herror</u>",
                "Puede señalar errores ortográficos."
            ],
            [
                "var",
                "Identifica una variable matemática o informática.",
                "<var>x</var> + 5 = 10",
                "Se utiliza en fórmulas y algoritmos."
            ],
            [
                "wbr",
                "Indica un punto opcional de salto de línea.",
                "programacion<wbr>Web<wbr>Moderna",
                "No obliga al navegador a dividir el texto."
            ]
        ]
    },
    {
        name: "Imágenes y multimedia",
        tags: [
            [
                "img",
                "Incorpora una imagen al documento.",
                '<img src="foto.jpg" alt="Foto de perfil">',
                "El atributo alt proporciona una descripción alternativa."
            ],
            [
                "picture",
                "Ofrece diferentes versiones de una imagen.",
                '<picture><source media="(min-width: 800px)" srcset="grande.jpg"><img src="pequena.jpg" alt="Paisaje"></picture>',
                "Debe incluir img como alternativa final."
            ],
            [
                "source",
                "Especifica recursos multimedia alternativos.",
                '<audio controls><source src="audio.ogg" type="audio/ogg"></audio>',
                "Se utiliza con picture, audio y video."
            ],
            [
                "audio",
                "Incorpora contenido de sonido.",
                '<audio controls src="audio.mp3"></audio>',
                "controls habilita los controles de reproducción."
            ],
            [
                "video",
                "Incorpora contenido audiovisual.",
                '<video controls width="320" src="video.mp4"></video>',
                "poster permite mostrar una imagen inicial."
            ],
            [
                "track",
                "Añade subtítulos u otras pistas de texto temporizado.",
                '<video controls src="video.mp4"><track kind="subtitles" src="es.vtt" srclang="es" label="Español"></video>',
                "Utiliza archivos en formato WebVTT."
            ],
            [
                "map",
                "Define un mapa de imagen con regiones interactivas.",
                '<img src="mapa.png" alt="Mapa" usemap="#zonas"><map name="zonas"><area shape="rect" coords="0,0,100,100" href="zona.html" alt="Zona"></map>',
                "El atributo name se relaciona con usemap."
            ],
            [
                "area",
                "Define una región interactiva de un mapa de imagen.",
                '<map name="zonas"><area shape="circle" coords="50,50,30" href="zona.html" alt="Zona"></map>',
                "shape y coords determinan su forma y ubicación."
            ],
            [
                "iframe",
                "Inserta otro documento HTML en la página actual.",
                '<iframe src="https://example.com" title="Ejemplo"></iframe>',
                "sandbox permite restringir sus capacidades."
            ],
            [
                "embed",
                "Inserta un recurso externo compatible con el navegador.",
                '<embed src="archivo.pdf" type="application/pdf">',
                "Su visualización depende del soporte del navegador."
            ],
            [
                "object",
                "Incorpora un recurso externo con contenido alternativo.",
                '<object data="archivo.pdf" type="application/pdf">Abrir PDF</object>',
                "Puede contener información de respaldo."
            ],
            [
                "canvas",
                "Proporciona una superficie para dibujar gráficos.",
                '<canvas id="grafico" width="300" height="150"></canvas>',
                "Normalmente se utiliza junto con JavaScript."
            ]
        ]
    },
    {
        name: "Tablas",
        tags: [
            [
                "table",
                "Organiza datos en filas y columnas.",
                "<table><tr><td>HTML</td><td>CSS</td></tr></table>",
                "Se utiliza para datos tabulares."
            ],
            [
                "caption",
                "Establece el título descriptivo de una tabla.",
                "<table><caption>Materias</caption><tr><td>HTML</td></tr></table>",
                "Debe ubicarse al inicio de la tabla."
            ],
            [
                "colgroup",
                "Agrupa columnas para aplicar propiedades comunes.",
                '<table><colgroup span="2"></colgroup><tr><td>A</td><td>B</td></tr></table>',
                "Puede contener elementos col."
            ],
            [
                "col",
                "Representa una o varias columnas de una tabla.",
                '<table><colgroup><col class="destacada"></colgroup><tr><td>A</td></tr></table>',
                "Permite aplicar determinadas propiedades CSS."
            ],
            [
                "thead",
                "Agrupa las filas correspondientes a la cabecera.",
                "<table><thead><tr><th>Nombre</th></tr></thead></table>",
                "Distingue los encabezados del cuerpo de datos."
            ],
            [
                "tbody",
                "Agrupa las filas del cuerpo de una tabla.",
                "<table><tbody><tr><td>Programación</td></tr></tbody></table>",
                "Una tabla puede contener varios tbody."
            ],
            [
                "tfoot",
                "Agrupa las filas del pie de una tabla.",
                "<table><tbody><tr><td>100</td></tr></tbody><tfoot><tr><td>Total: 100</td></tr></tfoot></table>",
                "Se utiliza para totales y resúmenes."
            ],
            [
                "tr",
                "Define una fila dentro de una tabla.",
                "<table><tr><td>Nombre</td><td>Edad</td></tr></table>",
                "Contiene celdas th o td."
            ],
            [
                "th",
                "Define una celda de encabezado.",
                '<table><tr><th scope="col">Producto</th></tr><tr><td>Libro</td></tr></table>',
                "scope mejora la accesibilidad."
            ],
            [
                "td",
                "Define una celda de datos.",
                "<table><tr><td>RD$500</td></tr></table>",
                "colspan y rowspan permiten combinar celdas."
            ]
        ]
    },
    {
        name: "Formularios y controles",
        tags: [
            [
                "form",
                "Agrupa controles para capturar y enviar información.",
                '<form action="/registro" method="post"><input name="usuario"><button>Enviar</button></form>',
                "action indica el destino y method el método de envío."
            ],
            [
                "label",
                "Asocia una descripción textual con un control.",
                '<label for="nombre">Nombre</label><input id="nombre">',
                "for debe coincidir con el id del control."
            ],
            [
                "input",
                "Crea un control para introducir información.",
                '<input type="email" name="correo" required>',
                "type determina el comportamiento del campo."
            ],
            [
                "button",
                "Crea un botón que puede activar el usuario.",
                '<button type="button">Guardar</button>',
                'type="submit" permite enviar un formulario.'
            ],
            [
                "select",
                "Permite elegir entre diferentes opciones.",
                "<select><option>HTML</option><option>CSS</option></select>",
                "multiple habilita la selección múltiple."
            ],
            [
                "option",
                "Define una opción dentro de select o datalist.",
                '<select><option value="DO">República Dominicana</option></select>',
                "value identifica el valor asociado."
            ],
            [
                "optgroup",
                "Agrupa opciones relacionadas dentro de select.",
                '<select><optgroup label="Lenguajes"><option>JavaScript</option><option>Python</option></optgroup></select>',
                "label establece el nombre del grupo."
            ],
            [
                "textarea",
                "Crea un campo de texto de varias líneas.",
                '<textarea name="comentario" rows="4" cols="30"></textarea>',
                "rows y cols establecen sus dimensiones iniciales."
            ],
            [
                "fieldset",
                "Agrupa controles de formulario relacionados.",
                '<fieldset><legend>Contacto</legend><input type="email"></fieldset>',
                "disabled permite desactivar los controles del grupo."
            ],
            [
                "legend",
                "Proporciona un título descriptivo para fieldset.",
                '<fieldset><legend>Datos personales</legend><input name="nombre"></fieldset>',
                "Debe aparecer como primer hijo de fieldset."
            ],
            [
                "datalist",
                "Proporciona sugerencias predefinidas para un campo.",
                '<input list="ciudades"><datalist id="ciudades"><option value="Santo Domingo"><option value="Santiago"></datalist>',
                "list debe coincidir con el id de datalist."
            ],
            [
                "output",
                "Representa el resultado de un cálculo o acción.",
                '<output name="total">250</output>',
                "Puede actualizarse dinámicamente con JavaScript."
            ],
            [
                "progress",
                "Representa el avance de una tarea.",
                '<progress value="70" max="100">70%</progress>',
                "Sin value representa un progreso indeterminado."
            ],
            [
                "meter",
                "Representa una medición dentro de un intervalo conocido.",
                '<meter min="0" max="100" value="85">85%</meter>',
                "Se utiliza para niveles y mediciones."
            ]
        ]
    }
];

// Elementos del documento

const tableBody = document.getElementById("table-body");
const search = document.getElementById("search");
const categorySelect = document.getElementById("category");
const resetButton = document.getElementById("reset");
const count = document.getElementById("count");
const empty = document.getElementById("empty");

const totalTags = categories.reduce(
    (total, category) => total + category.tags.length,
    0
);

// Normalizar texto para facilitar las búsquedas

function normalize(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// Crear una celda de la tabla

function createCell(row, text, className = "") {
    const cell = document.createElement("td");

    cell.textContent = text;
    cell.className = className;

    row.appendChild(cell);

    return cell;
}

// Cargar las opciones del filtro

function loadCategories() {
    categories.forEach(category => {
        const option = document.createElement("option");

        option.value = category.name;
        option.textContent = category.name;

        categorySelect.appendChild(option);
    });
}

// Generar las filas de la tabla

function renderTable() {
    tableBody.replaceChildren();

    const query = normalize(search.value.trim());
    const selectedCategory = categorySelect.value;

    let number = 0;
    let visibleCount = 0;

    categories.forEach(category => {
        const categoryRow = document.createElement("tr");
        const categoryCell = document.createElement("th");
        const categoryCount = document.createElement("span");

        categoryRow.className = "category";
        categoryCell.colSpan = 5;
        categoryCell.textContent = category.name;

        categoryCell.appendChild(categoryCount);
        categoryRow.appendChild(categoryCell);

        let visibleInCategory = 0;

        category.tags.forEach(tag => {
            number++;

            const [name, description, example, additional] = tag;

            const matchesCategory =
                !selectedCategory ||
                selectedCategory === category.name;

            const matchesSearch = normalize(
                tag.join(" ")
            ).includes(query);

            if (!matchesCategory || !matchesSearch) {
                return;
            }

            if (visibleInCategory === 0) {
                tableBody.appendChild(categoryRow);
            }

            const row = document.createElement("tr");

            row.className = "entry";

            createCell(
                row,
                String(number).padStart(3, "0"),
                "number"
            );

            const tagCell = document.createElement("th");
            const tagCode = document.createElement("code");

            tagCell.className = "tag";
            tagCell.scope = "row";
            tagCode.textContent = `<${name}>`;

            tagCell.appendChild(tagCode);
            row.appendChild(tagCell);

            createCell(row, description);

            const exampleCell = document.createElement("td");
            const pre = document.createElement("pre");
            const exampleCode = document.createElement("code");

            exampleCode.textContent = example;

            pre.appendChild(exampleCode);
            exampleCell.appendChild(pre);
            row.appendChild(exampleCell);

            createCell(row, additional);

            tableBody.appendChild(row);

            visibleCount++;
            visibleInCategory++;
        });

        categoryCount.textContent =
            `${visibleInCategory} etiquetas`;
    });

    count.textContent =
        `${visibleCount} de ${totalTags} etiquetas`;

    empty.hidden = visibleCount !== 0;
}

// Eventos del buscador y filtros

search.addEventListener("input", renderTable);

categorySelect.addEventListener("change", renderTable);

resetButton.addEventListener("click", () => {
    search.value = "";
    categorySelect.value = "";

    renderTable();
    search.focus();
});

// Inicializar la página

loadCategories();
renderTable();
