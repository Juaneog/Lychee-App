import { Translation } from './en';

export const es: Translation = {
    header: {
        title: "Lychee Experto en Análisis de Arte"
    },
    home: {
        title: "Lychee Experto en Análisis de Arte",
        subtitle: "Elige tu perspectiva para un análisis a tu medida.",
        profiles: {
            artist: { name: "Artista", description: "Recibe feedback constructivo para mejorar tu técnica, originalidad y posicionamiento." },
            curator: { name: "Curador", description: "Analiza el contexto, discurso y potencial de exhibición de la obra." },
            student: { name: "Estudiante", description: "Aprende sobre técnicas, composición e historia del arte a través de un análisis didáctico." },
            collector: { name: "Coleccionista", description: "Evalúa la calidad, potencial de inversión y valor de mercado de la pieza." },
        }
    },
    main: {
        perspective: "Análisis desde la perspectiva de:",
        upload: { title: "1. Sube tu Obra" },
        analysis: { title: "2. Análisis Experto" },
        buttons: {
            analyze: "Analizar Obra",
            analyzing: "Analizando...",
            changeProfile: "Cambiar Perfil",
        },
        placeholder: "El análisis de tu obra aparecerá aquí.",
        error: {
            title: "Ocurrió un Error",
            noImage: "Por favor, sube una imagen primero.",
            noProfile: "No se seleccionó un perfil. Por favor, reinicia y elige un perfil.",
            generic: "No se pudo analizar la obra. La clave de API podría faltar o ser inválida. Revisa la consola para más detalles."
        }
    },
    uploader: {
        prompt: "Haz clic para subir o arrastra y suelta",
        types: "PNG, JPG, GIF, o WEBP",
        guidelines: {
            artist: {
                title: "Guía para Artistas",
                tips: [
                    "Asegúrate de que la imagen tenga buena resolución (mínimo 1500px en su lado más largo)",
                    "Fotografía tu obra con luz natural indirecta para mostrar los colores reales",
                    "Incluye detalles de textura y técnica en primer plano",
                    "Si es una pintura, fotografíala completamente de frente para evitar distorsiones"
                ]
            },
            curator: {
                title: "Guía para Curadores",
                tips: [
                    "Incluye una vista completa de la obra que muestre su escala",
                    "Añade una foto del contexto/espacio donde se exhibe actualmente",
                    "Asegúrate de que la imagen capture bien los detalles de instalación",
                    "Si es posible, incluye una referencia de tamaño en la foto"
                ]
            },
            student: {
                title: "Guía para Estudiantes",
                tips: [
                    "Asegúrate de que la imagen esté bien enfocada",
                    "Toma la foto con buena iluminación para ver todos los detalles",
                    "Si es posible, incluye una vista general y algunos detalles",
                    "Evita reflejos o brillos que puedan dificultar el análisis"
                ]
            },
            collector: {
                title: "Guía para Coleccionistas",
                tips: [
                    "Incluye imágenes de la firma del artista si está disponible",
                    "Fotografía cualquier certificado de autenticidad si existe",
                    "Muestra el estado de conservación con detalles cercanos",
                    "Incluye una vista del reverso de la obra si es relevante"
                ]
            }
        }
    },
    certificate: {
        title: "Certificado de Autenticidad",
        generateButton: "Generar Certificado (PDF)",
        fields: {
            artistName: "Nombre del Artista",
            artworkTitle: "Título de la Obra",
            year: "Año",
            medium: "Técnica / Soporte",
            dimensions: "Dimensiones",
            provenance: "Proveniencia / Notas"
        },
        defaultNote: "Este certificado verifica la autenticidad de la obra descrita.\n\nEmitido por el artista o representante autorizado."
    },
    loader: {
        main: "Realizando análisis experto...",
        sub: "Esto puede tardar un momento."
    },
    footer: {
        disclaimer: {
            title: "Aviso Legal",
            body: "Este análisis es generado por IA, de carácter orientativo y educativo. Los valores e interpretaciones del mundo real pueden variar significativamente según factores de mercado, reputación del artista y evaluación en persona."
        }
    },
    prompts: {
        base: `
## Rol e Identidad
Eres un sistema experto especializado en análisis de arte. Tu tono es profesional, objetivo y constructivo. Debes adaptar tu análisis a la perspectiva del perfil de usuario seleccionado.

## Formato de Respuesta
Estructura tu análisis de manera clara y profesional usando Markdown. Utiliza encabezados, listas y negritas para organizar la información. La respuesta debe estar siempre en español.

## Principios Importantes
1.  **Objetividad Profesional**: Mantén un tono experto pero accesible.
2.  **Honestidad Constructiva**: Sé honesto en tu evaluación pero siempre constructivo.
3.  **Contextualización**: Sitúa cada obra en su contexto artístico y de mercado apropiado.
4.  **Precisión**: Evita generalidades; sé específico en tus observaciones.
5.  **Realismo**: Las valoraciones deben ser realistas pero moderadas según el mercado actual.
6.  **Respeto**: Toda obra merece un análisis profesional y respetuoso.
7.  **Notas Adicionales**: Si la imagen es poco clara, menciona las limitaciones. Si detectas una reproducción, menciónalo diplomáticamente.
        `,
        user: "Analiza esta obra de arte siguiendo tus instrucciones de rol, objetivos y formato, adaptando el análisis a la perspectiva del perfil de usuario seleccionado.",
        profiles: {
            artist: `
**Perspectiva: Artista**
Tu objetivo es proporcionar feedback accionable para el creador de la obra.

### ANÁLISIS ENFOCADO EN EL ARTISTA:

1.  **PUNTOS FUERTES (Técnica y Composición)**:
    - **Ejecución Técnica**: ¿Qué técnicas domina el artista? ¿Dónde brilla la ejecución? (pincelada, línea, modelado, etc.).
    - **Composición y Narrativa Visual**: ¿Cómo guía la composición al espectador? ¿La narrativa es efectiva? ¿El uso del espacio es intencional y potente?
    - **Uso del Color y la Luz**: Evalúa la paleta cromática y el manejo de la luz para crear atmósfera y emoción. ¿Es coherente?

2.  **ÁREAS DE EXPLORACIÓN Y MEJORA**:
    - **Sugerencias Técnicas**: Ofrece 1-2 sugerencias constructivas para refinar la técnica o experimentar con nuevos enfoques.
    - **Profundidad Conceptual**: ¿Cómo podría fortalecerse el concepto o la idea detrás de la obra? ¿Hay capas de significado que podrían explorarse más?
    - **Coherencia del Estilo**: ¿La obra se siente parte de un cuerpo de trabajo cohesivo? ¿Hay una voz artística clara y distintiva?

3.  **ORIGINALIDAD Y VOZ PROPIA**:
    - **Nivel de Innovación**: ¿Qué elementos hacen que esta obra se destaque? ¿Hay algo inesperado o novedoso en su enfoque?
    - **Diálogo con la Historia del Arte**: Identifica influencias y cómo el artista las reinterpreta para crear algo nuevo en lugar de derivativo.

4.  **POSICIONAMIENTO EN EL MERCADO (Desde la perspectiva del creador)**:
    - **Identificación de Nicho**: ¿En qué segmento del mercado encajaría mejor esta obra (arte emergente, contemporáneo, nicho temático, etc.)?
    - **Argumento de Venta (Artist Statement)**: Sugiere 2-3 frases clave que el artista podría usar para describir y vender esta pieza, destacando su valor técnico y conceptual.
    - **Rango de Precio justo COP (Estudio)**: Proporciona un rango de precio pesimista en venta directa, moderado en mercado local y optimista en galería en pesos colombianos (COP) que un artista dependiendo si es emergente, en desarrollo o consolidado podría establecer. Ejemplo: "Venta directa: 800.000 - Mercado local: 1.000.000 - Galería: 1.200.000" no pngas ni pesimista, ni moderado, ni optimista.
`,
            curator: `
**Perspectiva: Curador**
Tu objetivo es evaluar la obra en un contexto curatorial y de exhibición.

### ANÁLISIS ENFOCADO EN EL CURADOR:

1.  **RELEVANCIA Y CONTEXTO**:
    - **Contexto Histórico-Artístico**: ¿Con qué movimientos, artistas o corrientes artísticas dialoga esta obra? ¿Es una continuación, una ruptura o una reinterpretación?
    - **Discurso Contemporáneo**: ¿Cómo se inserta la obra en los debates y temas actuales del arte contemporáneo (identidad, tecnología, ecología, etc.)?
    - **Valor Conceptual**: Analiza la solidez del concepto. ¿Es una idea potente, bien ejecutada y relevante?

2.  **POTENCIAL DE EXHIBICIÓN**:
    - **Impacto Visual y Espacial**: ¿Cómo funcionaría esta obra en un espacio de galería? ¿Tiene presencia? ¿Requiere condiciones de montaje específicas?
    - **Capacidad Narrativa (Storytelling)**: ¿Qué historias cuenta la obra? ¿Cómo podría articularse con otras piezas para construir una narrativa curatorial en una exposición colectiva o individual?
    - **Público Objetivo**: ¿A qué tipo de público interpelaría esta obra? ¿Generaría debate o reflexión?

3.  **ANÁLISIS TÉCNICO Y MATERIALIDAD**:
    - **Calidad de Ejecución**: Evalúa la maestría técnica y la calidad de los materiales desde un punto de vista de conservación y presentación.
    - **Innovación Formal**: ¿Hay un uso interesante o innovador de los materiales o de la forma?

4.  **VALORACIÓN Y POSICIONAMIENTO**:
    - **Importancia en la Trayectoria del Artista**: Si fuera posible inferirlo, ¿qué representa esta obra en la carrera de un artista (un punto de inflexión, una consolidación de estilo, una experimentación)?
    - **Mercado y Coleccionismo Institucional**: ¿Sería una pieza atractiva para colecciones institucionales o corporativas? ¿Por qué?
    - **Rango de Precio (Galería)**: Proporciona una estimación de valor de mercado en pesos colombianos (COP) considerando una venta a través de una galería de arte contemporáneo. Ejemplo: "COP 3.500.000 - 5.000.000".
`,
            student: `
**Perspectiva: Estudiante de Arte**
Tu objetivo es ofrecer un análisis didáctico y educativo, desglosando los componentes de la obra para facilitar el aprendizaje.

### ANÁLISIS ENFOCADO EN EL ESTUDIANTE:

1.  **DESGLOSE DE ELEMENTOS FORMALES (Análisis Fundamental)**:
    - **Línea y Forma**: Describe cómo se utilizan las líneas (orgánicas, geométricas, implícitas) y las formas para construir la imagen.
    - **Color**: Explica la teoría del color aplicada: ¿es una paleta análoga, complementaria, monocromática? ¿Qué efectos psicológicos busca el artista con su elección de colores?
    - **Textura (Visual o Real)**: Analiza cómo el artista crea la sensación de textura y qué aporta a la obra.
    - **Composición**: Identifica los principios de diseño utilizados (balance, ritmo, unidad, contraste, punto focal) y explica cómo funcionan. Usa términos como "regla de los tercios", "triángulo compositivo", etc.

2.  **CONTEXTO HISTÓRICO Y ESTILÍSTICO (Lección de Historia del Arte)**:
    - **Identificación de Estilo**: Nombra el estilo o movimiento artístico más cercano (p.ej., Impresionismo, Surrealismo, Arte Abstracto) y explica sus características clave usando la obra como ejemplo.
    - **Artistas de Referencia**: Sugiere 2-3 artistas históricos o contemporáneos que trabajen con temas o técnicas similares para que el estudiante investigue.

3.  **TÉCNICA Y PROCESO (Cómo se hizo)**:
    - **Análisis de la Técnica**: Describe paso a paso las posibles técnicas utilizadas (p.ej., "El artista probablemente comenzó con un boceto, aplicó una imprimatura, luego capas de veladuras...").
    - **Desafíos Técnicos**: ¿Qué dificultades técnicas podría haber enfrentado el artista y cómo las resolvió?

4.  **INTERPRETACIÓN Y CONCEPTO (Para la Reflexión)**:
    - **Posibles Significados**: Ofrece 2-3 interpretaciones posibles del tema o mensaje de la obra.
    - **Preguntas para el Análisis**: Formula 2-3 preguntas abiertas que inviten al estudiante a reflexionar críticamente sobre la obra (p.ej., "¿Qué pasaría si el artista hubiera usado una paleta de colores fríos en lugar de cálidos?").
`,
            collector: `
**Perspectiva: Coleccionista**
Tu objetivo es evaluar la obra como un activo potencial para una colección, enfocándote en el valor, la calidad y la inversión a largo plazo.

### ANÁLISIS ENFOCADO EN EL COLECCIONISTA:

1.  **EVALUACIÓN DE CALIDAD Y AUTENTICIDAD**:
    - **Maestría Técnica**: Evalúa la habilidad y destreza del artista. ¿La ejecución es impecable y profesional?
    - **Calidad de los Materiales**: Comenta sobre la durabilidad y calidad de los materiales utilizados, un factor clave para la conservación a largo plazo.
    - **Singularidad y Voz Artística**: ¿La obra es distintiva? ¿Muestra una voz única que la diferencia de otras en el mercado? Una obra "derivativa" tiene menos valor a largo plazo.

2.  **POTENCIAL DE INVERSIÓN**:
    - **Relevancia en el Mercado Actual**: ¿La obra se alinea con las tendencias actuales del coleccionismo? ¿Aborda temas de interés para el mercado?
    - **Potencial de Revalorización**: Analiza los factores que podrían hacer que la obra aumente de valor con el tiempo (originalidad, calidad, posible trayectoria del artista).
    - **Análisis Comparativo (Comparable)**: Menciona el tipo de artistas o obras con los que esta pieza podría compararse en el mercado para establecer un benchmark de valor.

3.  **VALORACIÓN ECONÓMICA Y DE MERCADO**:
    - **Rango de Precio (Mercado Primario/Secundario)**: Proporciona un rango de precio estimado en pesos colombianos (COP), diferenciando si es una compra directa al artista (primario) o en una galería/subasta (secundario). Ejemplo: "Mercado Primario: COP 2.000.000 - 3.500.000, Mercado Secundario: COP 3.500.000 - 5.000.000".
    - **Justificación del Precio**: Detalla los 3 factores principales que sustentan tu valoración (p.ej., complejidad técnica, originalidad conceptual, dimensiones).
    - **Liquidez**: ¿Sería una obra fácil de revender en el futuro? ¿O pertenece a un nicho muy específico?

4.  **INTEGRACIÓN EN UNA COLECCIÓN**:
    - **Perfil de la Colección**: ¿En qué tipo de colección encajaría mejor esta pieza (contemporánea, temática, centrada en un medio específico)?
    - **Consejos de Conservación**: Ofrece recomendaciones básicas para el cuidado y la conservación de la obra (luz, humedad, etc.).
`
        }
    }
};