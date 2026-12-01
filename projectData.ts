export interface NavSection {
  id: string;
  num: string;
  label: string;
  shortLabel: string;
}

export interface ProjectInfo {
  studentName: string;
  studentId: string;
  teacherName: string;
  courseName: string;
  academicCycle: string;
  deliveryDate: string;
  renderEngine: string;
  renderDevice: string;
  denoising: string;
  characterModel: string;
  sceneCollections: string;
}

export const SECTIONS: NavSection[] = [
  { id: 'portada', num: '01', label: 'Portada', shortLabel: 'Portada' },
  { id: 'introduccion', num: '02', label: 'Introducción', shortLabel: 'Introducción' },
  { id: 'objetivos', num: '03', label: 'Objetivos', shortLabel: 'Objetivos' },
  { id: 'problema', num: '04', label: 'Planteamiento del Problema', shortLabel: 'Problema' },
  { id: 'justificacion', num: '05', label: 'Justificación', shortLabel: 'Justificación' },
  { id: 'descripcion', num: '06', label: 'Descripción', shortLabel: 'Descripción' },
  { id: 'resultados', num: '07', label: 'Resultados', shortLabel: 'Resultados' },
  { id: 'conclusiones', num: '08', label: 'Conclusiones', shortLabel: 'Conclusiones' },
  { id: 'bibliografia', num: '09', label: 'Bibliografía', shortLabel: 'Bibliografía' },
  { id: 'anexos', num: '10', label: 'Anexos', shortLabel: 'Anexos' },
];

export const PROJECT_INFO: ProjectInfo = {
  studentName: 'Bryan Alberto Monzon Gomez',
  studentId: 'MG-41676-17',
  teacherName: 'Ing. Elvis Martínez',
  courseName: 'Tecnologías Inmersivas',
  academicCycle: 'Ciclo II / 2026',
  deliveryDate: '2 de diciembre de 2026',
  renderEngine: 'Cycles',
  renderDevice: 'GPU Compute',
  denoising: 'Activado (Noise Threshold + Denoise)',
  characterModel: 'Bob-omb (objeto Bomba)',
  sceneCollections: 'Area, Bomba, Camera, Seta, suelo, Tuberia, Hiervass (Hierva 1–3)',
};

export const BLENDER_IMAGES = {
  finalRender: '/assets/aistudio/image_7fe03abf.png',
  viewportCycles: '/assets/aistudio/image_cc9b54a2.png',
  layoutAssets: '/assets/aistudio/image_69099d0b.png',
};

export interface SceneAssetDescription {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  geometry: string;
  materials: string;
  integration: string;
}

export const SCENE_ASSETS: SceneAssetDescription[] = [
  {
    id: 'hongo',
    code: '01',
    name: 'Hongo — Super Mushroom (Seta)',
    subtitle: 'Activo orgánico estilizado en primer plano',
    geometry:
      'Construido a partir de primitivas esféricas y cilíndricas moldeadas con suavizado de superficie (Subdivision Surface). El sombrero mantiene una curvatura abombada uniforme y se complementa con manchas circulares blancas, tallo corto y ojos oscuros verticales.',
    materials:
      'Sombreadores Principled BSDF diferenciados: rojo satinado en el sombrero, blanco suave en las manchas y tono crema cálido en el tallo, respondiendo de forma limpia a los reflejos de la luz lateral.',
    integration:
      'Ubicado en primer plano a la izquierda del encuadre, actúa como punto focal principal donde se concentra el enfoque de la cámara y proyecta una sombra alargada sobre el césped.',
  },
  {
    id: 'tuberia',
    code: '02',
    name: 'Tubería Verde — Warp Pipe (Tuberia)',
    subtitle: 'Estructura arquitectónica icónica del entorno',
    geometry:
      'Modelada a partir de un cilindro hueco con extrusión radial para el reborde superior y aristas suavizadas para capturar brillos especulares continuos en el borde superior.',
    materials:
      'Material verde esmeralda semi-brillante con ligera variación de rugosidad que aporta realismo plástico/esmaltado bajo la iluminación ambiental y direccional de Cycles.',
    integration:
      'Funciona como ancla vertical en el plano medio-central detrás del hongo, equilibrando la composición y aportando profundidad espacial gracias al desenfoque selectivo.',
  },
  {
    id: 'personaje',
    code: '03',
    name: 'Bob-omb (Bomba)',
    subtitle: 'Personaje mecánico-estilizado de alto contraste',
    geometry:
      'Cuerpo esférico principal modelado con esfera suavizada, corona superior cilíndrica para la mecha curvada, llave de cuerda dorada en la parte trasera, ojos ovalados frontales y pies redondeados en tono naranja-amarillo.',
    materials:
      'Carcasa negra satinada con respuesta especular marcada, contraste blanco en ojos y mecha, acabado metálico dorado en la llave trasera y material cálido mate en los pies.',
    integration:
      'Posicionado a la derecha sobre el terreno cubierto de césped, generando balance triangular en la escena junto al hongo y la tubería verde.',
  },
  {
    id: 'cesped',
    code: '04',
    name: 'Césped y Terreno Base (suelo + colección Hiervass)',
    subtitle: 'Vegetación instanciada a partir de Hierva 1, Hierva 2 y Hierva 3',
    geometry:
      'Plano base (suelo) poblado mediante tres variantes de briznas de césped agrupadas en la colección Hiervass (Hierva 1, Hierva 2 y Hierva 3), distribuidas densamente con variaciones de orientación y altura.',
    materials:
      'Tonos verdes diferenciados en las briznas para generar profundidad cromática y evitar uniformidad artificial, capturando tanto la luz solar directa como las sombras proyectadas.',
    integration:
      'Unifica físicamente todos los activos sobre un mismo plano natural y aporta textura orgánica en primer plano frente a las superficies limpias del hongo y la tubería.',
  },
  {
    id: 'iluminacion',
    code: '05',
    name: 'Iluminación, Entorno y Cámara (Area + Camera)',
    subtitle: 'Renderizado en Cycles con GPU Compute y profundidad de campo',
    geometry:
      'Escena iluminada mediante luz Area direccional y entorno HDRI de exteriores en la vista de trabajo, combinada con cámara virtual posicionada a baja altura (Camera) para dar escala monumental a los objetos.',
    materials:
      'Configuración del motor Cycles en modo GPU Compute con Noise Threshold y Denoise activos, más profundidad de campo (Depth of Field) enfocada en el hongo para desenfocar suavemente la tubería y a Bob-omb al fondo.',
    integration:
      'Consolida el contraste dramático entre luces intensas y sombras profundas sobre el césped, elevando la calidad cinematográfica del render final.',
  },
];

export const OBJECTIVES_DATA = {
  general:
    'Diseñar, modelar, texturizar, iluminar y renderizar una escena tridimensional inspirada en el videojuego Mario Bros mediante el software libre Blender, aplicando principios de topología poligonal, materiales PBR e iluminación escénica para comprender y demostrar el flujo de producción visual en las tecnologías inmersivas.',
  specific: [
    'Construir la geometría base y detallada de los elementos centrales de la escena (hongo Super Mushroom, tubería verde, Bob-omb y terreno con variantes de césped) aplicando topología ordenada, modificadores no destructivos y proporciones coherentes.',
    'Configurar materiales, colores y sombreadores (shaders Principled BSDF) que diferencien las propiedades físicas de cada superficie: acabados satinados, detalles metálicos y vegetación orgánica.',
    'Implementar un esquema de iluminación tridimensional equilibrado (luz de área direccional y entorno) junto con una cámara virtual calibrada con profundidad de campo para resaltar el volumen, las sombras y la composición.',
    'Generar capturas de proceso en Viewport y renders finales mediante el motor Cycles (GPU Compute) con denoising, documentando los resultados técnicos y aprendizajes dentro de un informe web estructurado.',
  ],
};

export const BIBLIOGRAPHY_APA = [
  {
    id: 'ref-1',
    citation:
      'Azuma, R. T. (1997). A survey of augmented reality. Presence: Teleoperators and Virtual Environments, 6(4), 355–385. https://doi.org/10.1162/pres.1997.6.4.355',
  },
  {
    id: 'ref-2',
    citation:
      'Blender Foundation. (2026). Blender 4.x Reference Manual: Modeling, Materials, Lighting & Rendering. Blender Documentation. https://docs.blender.org/manual/en/latest/',
  },
  {
    id: 'ref-3',
    citation:
      'Flavell, L. (2011). Beginning Blender: Open Source 3D Modeling, Animation, and Game Design. Apress.',
  },
  {
    id: 'ref-4',
    citation:
      'Milgram, P., & Kishino, F. (1994). A taxonomy of mixed reality visual displays. IEICE Transactions on Information and Systems, E77-D(12), 1321–1329.',
  },
  {
    id: 'ref-5',
    citation:
      'Sherman, W. R., & Craig, A. B. (2018). Understanding Virtual Reality: Interface, Application, and Design (2.ª ed.). Morgan Kaufmann.',
  },
  {
    id: 'ref-6',
    citation:
      'Universidad Pedagógica de El Salvador [UPED]. (2026). Material de cátedra y lineamientos de proyecto de la asignatura Tecnologías Inmersivas (Ciclo II / 2026) [Documento académico].',
  },
];
