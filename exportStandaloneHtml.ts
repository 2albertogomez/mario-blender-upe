import {
  BIBLIOGRAPHY_APA,
  BLENDER_IMAGES,
  OBJECTIVES_DATA,
  PROJECT_INFO,
  SCENE_ASSETS,
} from '../data/projectData';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export interface EmbeddedImages {
  finalRender: string;
  viewportCycles: string;
  layoutAssets: string;
}

export function buildStandaloneHtml(images: EmbeddedImages = BLENDER_IMAGES): string {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Diseño y Renderizado en Blender · Mario Bros | UPED Tecnologías Inmersivas</title>
  <meta name="description" content="Proyecto universitario de la Universidad Pedagógica de El Salvador (UPED), asignatura Tecnologías Inmersivas, Ciclo II / 2026 — Bryan Alberto Monzon Gomez." />
  <style>
    :root {
      --bg: #FBF9F5;
      --surface: #FFFFFF;
      --surface-muted: #F3EFE7;
      --text: #1C1917;
      --text-muted: #57534E;
      --border: #E5E0D5;
      --accent: #B91C1C;
      --accent-soft: rgba(185, 28, 28, 0.08);
      --font-serif: Georgia, "Palatino Linotype", "Book Antiqua", Palatino, serif;
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      --radius: 10px;
      --shadow: 0 1px 3px rgba(28, 25, 23, 0.06);
    }

    html.dark {
      --bg: #111113;
      --surface: #18181B;
      --surface-muted: #202024;
      --text: #F4F4F5;
      --text-muted: #A1A1AA;
      --border: #27272A;
      --accent: #F87171;
      --accent-soft: rgba(248, 113, 113, 0.12);
      --shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
    }

    *, *::before, *::after { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-sans);
      line-height: 1.7;
      -webkit-font-smoothing: antialiased;
    }

    a { color: var(--accent); text-decoration: none; }
    a:hover { text-decoration: underline; }
    h1, h2, h3 { font-family: var(--font-serif); line-height: 1.25; margin-top: 0; text-wrap: balance; }
    p { margin: 0 0 1rem; max-width: 72ch; }

    .topbar {
      position: sticky;
      top: 0;
      z-index: 40;
      background: var(--bg);
      border-bottom: 1px solid var(--border);
    }
    .topbar-inner {
      max-width: 1320px;
      margin: 0 auto;
      padding: 0.85rem 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
    }
    .brand {
      font-family: var(--font-serif);
      font-weight: 700;
      font-size: 1.05rem;
      color: var(--text);
      white-space: nowrap;
      flex-shrink: 0;
    }
    .topnav {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      overflow-x: auto;
    }
    .topnav a {
      color: var(--text-muted);
      font-size: 0.875rem;
      font-weight: 500;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .topnav a:hover { color: var(--text); text-decoration: underline; text-underline-offset: 5px; }
    .theme-btn {
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      padding: 0.45rem 0.9rem;
      border-radius: 8px;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .theme-btn:hover { border-color: var(--accent); }

    .layout {
      max-width: 1320px;
      margin: 0 auto;
      padding: 2.5rem 1.5rem 4rem;
      display: grid;
      grid-template-columns: 260px minmax(0, 1fr);
      gap: 3rem;
      align-items: start;
    }
    .sidebar {
      position: sticky;
      top: 4.75rem;
      border: 1px solid var(--border);
      background: var(--surface);
      border-radius: var(--radius);
      padding: 1.25rem;
      box-shadow: var(--shadow);
    }
    .sidebar-title {
      font-family: var(--font-sans);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 0.75rem;
    }
    .toc-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }
    .toc-link {
      display: flex;
      align-items: baseline;
      gap: 0.55rem;
      padding: 0.42rem 0.6rem;
      border-radius: 6px;
      font-size: 0.86rem;
      color: var(--text-muted);
      transition: background 0.15s ease, color 0.15s ease;
    }
    .toc-link:hover, .toc-link.active {
      background: var(--accent-soft);
      color: var(--accent);
      text-decoration: none;
      font-weight: 600;
    }
    .toc-num { font-family: var(--font-mono); font-size: 0.78rem; opacity: 0.8; }
    .print-btn {
      margin-top: 1rem;
      width: 100%;
      padding: 0.55rem 0.9rem;
      border-radius: 7px;
      border: 1px solid var(--border);
      background: var(--surface-muted);
      color: var(--text);
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
    }

    main { min-width: 0; display: flex; flex-direction: column; gap: 3.5rem; }

    .doc-section {
      padding-bottom: 3rem;
      border-bottom: 1px solid var(--border);
      scroll-margin-top: 5.5rem;
    }
    .doc-section:last-of-type { border-bottom: none; }
    .section-kicker {
      font-family: var(--font-mono);
      font-size: 0.82rem;
      color: var(--accent);
      margin-bottom: 0.35rem;
      font-weight: 600;
    }
    .section-heading {
      font-size: clamp(1.65rem, 2.5vw, 2.2rem);
      margin-bottom: 1.25rem;
      color: var(--text);
    }

    .cover-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 2.25rem;
      box-shadow: var(--shadow);
    }
    .cover-header {
      padding-bottom: 1.5rem;
      border-bottom: 1px solid var(--border);
      margin-bottom: 1.75rem;
    }
    .institution-name {
      font-family: var(--font-serif);
      font-size: 1.15rem;
      font-weight: 700;
      margin: 0 0 0.25rem;
    }
    .meta-line { font-size: 0.9rem; color: var(--text-muted); }
    .cover-title { font-size: clamp(1.9rem, 3.2vw, 2.75rem); margin-bottom: 1rem; color: var(--text); }
    .cover-lead { font-size: 1.05rem; color: var(--text-muted); margin-bottom: 1.75rem; }
    .meta-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 1rem 1.5rem;
      padding: 1.25rem 0;
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      margin-bottom: 2rem;
    }
    .meta-item dt {
      font-size: 0.76rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
      margin-bottom: 0.2rem;
    }
    .meta-item dd { margin: 0; font-size: 0.95rem; font-weight: 600; color: var(--text); }

    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1.25rem;
      margin-top: 1.25rem;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.4rem;
      box-shadow: var(--shadow);
    }
    .card h3 { font-size: 1.15rem; margin-bottom: 0.65rem; }

    .objective-box {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.5rem;
      margin-bottom: 1.5rem;
      box-shadow: var(--shadow);
    }
    .objective-list {
      margin: 0;
      padding-left: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .objective-list li { max-width: 72ch; }

    .asset-list { display: flex; flex-direction: column; gap: 1.25rem; margin-top: 1.5rem; }
    .asset-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.5rem;
      box-shadow: var(--shadow);
    }
    .asset-header {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.5rem;
      border-bottom: 1px solid var(--border);
      padding-bottom: 0.75rem;
      margin-bottom: 1rem;
    }
    .asset-cols {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1rem 1.5rem;
    }
    .asset-col h4 {
      margin: 0 0 0.35rem;
      font-size: 0.82rem;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--text-muted);
    }
    .asset-col p { font-size: 0.93rem; margin: 0; }

    .table-wrap { overflow-x: auto; margin: 1.5rem 0; }
    table {
      width: 100%;
      border-collapse: collapse;
      background: var(--surface);
      border: 1px solid var(--border);
      font-size: 0.92rem;
      font-variant-numeric: tabular-nums;
    }
    th, td {
      padding: 0.75rem 1rem;
      text-align: left;
      border-bottom: 1px solid var(--border);
    }
    th {
      background: var(--surface-muted);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--text-muted);
    }

    .media-figure { margin: 0; }
    .media-frame {
      width: 100%;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: #18181B;
      overflow: hidden;
    }
    .aspect-16-9 { aspect-ratio: 16 / 9; }
    .aspect-4-3 { aspect-ratio: 4 / 3; }
    .media-img { width: 100%; height: 100%; object-fit: cover; display: block; cursor: zoom-in; }
    .figure-caption {
      margin-top: 0.55rem;
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 0.84rem;
      color: var(--text-muted);
    }

    .apa-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 1rem; }
    .apa-item { padding-left: 2rem; text-indent: -2rem; font-size: 0.95rem; max-width: 75ch; }

    .lightbox {
      position: fixed;
      inset: 0;
      background: rgba(10, 10, 12, 0.88);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      z-index: 60;
    }
    .lightbox.open { display: flex; }
    .lightbox img { max-width: 92vw; max-height: 86vh; border-radius: 8px; }
    .lightbox-close {
      position: fixed;
      top: 1.25rem;
      right: 1.5rem;
      background: #18181B;
      color: #FFFFFF;
      border: 1px solid #3F3F46;
      border-radius: 8px;
      padding: 0.45rem 0.85rem;
      font-size: 0.9rem;
      cursor: pointer;
    }

    footer {
      max-width: 1320px;
      margin: 0 auto;
      padding: 1.5rem;
      border-top: 1px solid var(--border);
      color: var(--text-muted);
      font-size: 0.84rem;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 1rem;
    }

    @media (max-width: 960px) {
      .layout { grid-template-columns: 1fr; gap: 2rem; }
      .sidebar { position: static; }
      .toc-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); }
      .topnav { display: none; }
    }

    @media print {
      .topbar, .sidebar, .print-btn, .theme-btn { display: none !important; }
      .layout { grid-template-columns: 1fr; padding: 0; }
      .doc-section { break-inside: avoid; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a href="#portada" class="brand">UPED · Tecnologías Inmersivas</a>
      <nav class="topnav" aria-label="Navegación rápida">
        <a href="#portada">Portada</a>
        <a href="#introduccion">Introducción</a>
        <a href="#descripcion">Escena 3D</a>
        <a href="#resultados">Resultados</a>
        <a href="#anexos">Anexos</a>
      </nav>
      <button type="button" class="theme-btn" id="themeToggle">Modo oscuro</button>
    </div>
  </header>

  <div class="layout">
    <aside class="sidebar" aria-label="Índice del documento">
      <div class="sidebar-title">Índice Académico</div>
      <ul class="toc-list">
        <li><a class="toc-link" href="#portada"><span class="toc-num">01</span> Portada</a></li>
        <li><a class="toc-link" href="#introduccion"><span class="toc-num">02</span> Introducción</a></li>
        <li><a class="toc-link" href="#objetivos"><span class="toc-num">03</span> Objetivos</a></li>
        <li><a class="toc-link" href="#problema"><span class="toc-num">04</span> Planteamiento del Problema</a></li>
        <li><a class="toc-link" href="#justificacion"><span class="toc-num">05</span> Justificación</a></li>
        <li><a class="toc-link" href="#descripcion"><span class="toc-num">06</span> Descripción</a></li>
        <li><a class="toc-link" href="#resultados"><span class="toc-num">07</span> Resultados</a></li>
        <li><a class="toc-link" href="#conclusiones"><span class="toc-num">08</span> Conclusiones</a></li>
        <li><a class="toc-link" href="#bibliografia"><span class="toc-num">09</span> Bibliografía</a></li>
        <li><a class="toc-link" href="#anexos"><span class="toc-num">10</span> Anexos</a></li>
      </ul>
      <button type="button" class="print-btn" onclick="window.print()">Imprimir / Guardar PDF</button>
    </aside>

    <main>
      <section id="portada" class="doc-section">
        <div class="section-kicker">01. Portada Institucional</div>
        <article class="cover-card">
          <div class="cover-header">
            <p class="institution-name">Universidad Pedagógica de El Salvador “Dr. Luis Alonso Aparicio” (UPED)</p>
            <div class="meta-line">Asignatura: ${escapeHtml(PROJECT_INFO.courseName)} · ${escapeHtml(PROJECT_INFO.academicCycle)} · Entrega: ${escapeHtml(PROJECT_INFO.deliveryDate)}</div>
          </div>

          <h1 class="cover-title">Diseño y Renderizado de una Escena del Videojuego Mario Bros Utilizando Blender</h1>
          <p class="cover-lead">
            Informe técnico y exhibición visual del entorno tridimensional recreado en Blender, integrando modelado poligonal, materiales PBR, vegetación instanciada e iluminación escénica en Cycles como fundamento para experiencias inmersivas.
          </p>

          <dl class="meta-grid">
            <div class="meta-item">
              <dt>Estudiante / Integrante</dt>
              <dd>${escapeHtml(PROJECT_INFO.studentName)}</dd>
            </div>
            <div class="meta-item">
              <dt>Carnet Universitario</dt>
              <dd>${escapeHtml(PROJECT_INFO.studentId)}</dd>
            </div>
            <div class="meta-item">
              <dt>Docente Titular</dt>
              <dd>${escapeHtml(PROJECT_INFO.teacherName)}</dd>
            </div>
            <div class="meta-item">
              <dt>Ciclo Académico</dt>
              <dd>${escapeHtml(PROJECT_INFO.academicCycle)}</dd>
            </div>
            <div class="meta-item">
              <dt>Fecha de Entrega</dt>
              <dd>${escapeHtml(PROJECT_INFO.deliveryDate)}</dd>
            </div>
          </dl>

          <figure class="media-figure">
            <div class="media-frame aspect-16-9">
              <img src="${images.finalRender}" alt="Render principal de la escena Mario Bros en Blender" class="media-img" />
            </div>
            <figcaption class="figure-caption">Figura 1. Render final desarrollado en Blender (Cycles) mostrando el hongo Super Mushroom, tubería verde, Bob-omb, césped e iluminación con profundidad de campo.</figcaption>
          </figure>
        </article>
      </section>

      <section id="introduccion" class="doc-section">
        <div class="section-kicker">02. Contexto Teórico</div>
        <h2 class="section-heading">Introducción</h2>
        <p>
          Las tecnologías inmersivas comprenden el conjunto de herramientas digitales capaces de extender, superponer o sustituir la percepción física del usuario mediante entornos simulados. Dentro de este ecosistema destacan la <strong>Realidad Virtual (RV)</strong>, que sumerge al participante en un espacio completamente sintético; la <strong>Realidad Aumentada (RA)</strong>, que superpone objetos digitales sobre el entorno real; y la <strong>Realidad Mixta (RM)</strong>, donde los elementos físicos y virtuales coexisten e interactúan en tiempo real.
        </p>
        <p>
          En la base de todas estas experiencias se encuentra el <strong>modelado y renderizado tridimensional (3D)</strong>. Sin activos geométricos bien construidos, materiales coherentes y una iluminación verosímil, ningún visor inmersivo o motor gráfico puede transmitir sensación de presencia, escala o profundidad espacial.
        </p>
        <p>
          En este proyecto se utiliza <strong>Blender</strong>, una suite de creación 3D libre y de código abierto ampliamente adoptada en videojuegos, educación virtual, simulación y entretenimiento audiovisual. Al recrear una escena inspirada en el videojuego <em>Mario Bros.</em> —integrando el hongo (<em>Seta</em>), la tubería verde (<em>Tuberia</em>), Bob-omb (<em>Bomba</em>), césped instanciado (<em>Hiervass</em>) e iluminación en Cycles—, se consolida la comprensión práctica del flujo completo de producción 3D.
        </p>
      </section>

      <section id="objetivos" class="doc-section">
        <div class="section-kicker">03. Propósitos del Proyecto</div>
        <h2 class="section-heading">Objetivos</h2>

        <div class="objective-box">
          <h3>Objetivo General</h3>
          <p>${escapeHtml(OBJECTIVES_DATA.general)}</p>
        </div>

        <div class="objective-box">
          <h3>Objetivos Específicos</h3>
          <ol class="objective-list">
            ${OBJECTIVES_DATA.specific.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n            ')}
          </ol>
        </div>
      </section>

      <section id="problema" class="doc-section">
        <div class="section-kicker">04. Análisis de la Problemática</div>
        <h2 class="section-heading">Planteamiento del Problema</h2>
        <p>
          Al abordar el desarrollo de entornos tridimensionales para tecnologías inmersivas, los estudiantes enfrentan el reto de transitar desde el consumo pasivo de contenido digital hacia la construcción técnica de escenas espaciales coherentes. Comprender la lógica tridimensional implica dominar simultáneamente tres ejes: <strong>geometría limpia</strong>, <strong>comportamiento de materiales ante la luz</strong> y <strong>organización del flujo de trabajo</strong>.
        </p>
        <div class="card-grid">
          <article class="card">
            <h3>Control de Geometría y Topología</h3>
            <p>Un modelado sin control de aristas, normales o densidad poligonal produce artefactos visuales al suavizar superficies y dificulta la optimización hacia motores inmersivos.</p>
          </article>
          <article class="card">
            <h3>Coherencia de Materiales e Iluminación</h3>
            <p>Configurar sombreadores sin comprender la rugosidad, el brillo especular o la dirección de la luz genera escenas planas, artificiales o con sombras mal definidas.</p>
          </article>
          <article class="card">
            <h3>Flujo de Trabajo en Blender</h3>
            <p>La falta de orden en colecciones, escalas relativas, cámaras y parámetros de renderizado incrementa los tiempos de cálculo y complica la integración entre múltiples activos.</p>
          </article>
        </div>
      </section>

      <section id="justificacion" class="doc-section">
        <div class="section-kicker">05. Relevancia Académica y Profesional</div>
        <h2 class="section-heading">Justificación</h2>
        <p>
          El aprendizaje práctico del modelado y renderizado 3D constituye una competencia estratégica dentro de la asignatura <em>Tecnologías Inmersivas</em>, ya que permite materializar escenarios educativos, prototipos interactivos y simulaciones antes de exportarlos a motores en tiempo real o experiencias de RV/RA.
        </p>
        <p>
          El uso de <strong>Blender</strong> democratiza esta formación en la Universidad Pedagógica de El Salvador al ofrecer una herramienta profesional multiplataforma sin restricciones de licencia, fomentando la autonomía técnica y el acceso abierto al conocimiento.
        </p>
      </section>

      <section id="descripcion" class="doc-section">
        <div class="section-kicker">06. Desarrollo Técnico en Blender</div>
        <h2 class="section-heading">Descripción de la Escena y Activos 3D</h2>
        <p>
          La escena recrea un entorno tridimensional estilizado inspirado en <em>Mario Bros.</em>, organizado en el <em>Outliner</em> de Blender mediante los objetos y colecciones: <code>${escapeHtml(PROJECT_INFO.sceneCollections)}</code>.
        </p>

        <div class="asset-list">
          ${SCENE_ASSETS.map(
            (asset) => `<article class="asset-card">
            <div class="asset-header">
              <h3>${escapeHtml(asset.code)}. ${escapeHtml(asset.name)}</h3>
              <span class="meta-line">${escapeHtml(asset.subtitle)}</span>
            </div>
            <div class="asset-cols">
              <div class="asset-col">
                <h4>Modelado y Geometría</h4>
                <p>${escapeHtml(asset.geometry)}</p>
              </div>
              <div class="asset-col">
                <h4>Materiales y Sombreado</h4>
                <p>${escapeHtml(asset.materials)}</p>
              </div>
              <div class="asset-col">
                <h4>Integración en la Escena</h4>
                <p>${escapeHtml(asset.integration)}</p>
              </div>
            </div>
          </article>`
          ).join('\n          ')}
        </div>
      </section>

      <section id="resultados" class="doc-section">
        <div class="section-kicker">07. Evidencias de Renderizado y Logros</div>
        <h2 class="section-heading">Resultados</h2>
        <p>
          La integración de los activos en Blender permitió obtener una composición equilibrada en volumen, contraste lumínico y profundidad de campo. El renderizado en Cycles con cómputo en GPU y denoising conservó la suavidad de las superficies satinadas del hongo y la tubería junto al detalle fino del césped.
        </p>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Parámetro Técnico en Blender</th>
                <th>Configuración Utilizada</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Motor de Renderizado</td><td>${escapeHtml(PROJECT_INFO.renderEngine)}</td></tr>
              <tr><td>Dispositivo de Cómputo</td><td>${escapeHtml(PROJECT_INFO.renderDevice)}</td></tr>
              <tr><td>Muestreo y Reducción de Ruido</td><td>${escapeHtml(PROJECT_INFO.denoising)}</td></tr>
              <tr><td>Personaje Principal de Escena</td><td>${escapeHtml(PROJECT_INFO.characterModel)}</td></tr>
              <tr><td>Objetos y Colecciones (Outliner)</td><td>${escapeHtml(PROJECT_INFO.sceneCollections)}</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card-grid">
          <figure class="media-figure">
            <div class="media-frame aspect-4-3">
              <img src="${images.layoutAssets}" alt="Vista Layout de los activos modelados en Blender" class="media-img" />
            </div>
            <figcaption class="figure-caption">Figura 2. Activos individuales en Object Mode (tubería verde, hongo, Bob-omb y plano de césped).</figcaption>
          </figure>
          <figure class="media-figure">
            <div class="media-frame aspect-4-3">
              <img src="${images.viewportCycles}" alt="Previsualización de escena en Cycles con Outliner" class="media-img" />
            </div>
            <figcaption class="figure-caption">Figura 3. Vista de escena en Cycles mostrando Outliner, entorno HDRI y propiedades de renderizado.</figcaption>
          </figure>
          <figure class="media-figure">
            <div class="media-frame aspect-4-3">
              <img src="${images.finalRender}" alt="Render final en Cycles con profundidad de campo" class="media-img" />
            </div>
            <figcaption class="figure-caption">Figura 4. Render final con iluminación direccional, sombras proyectadas y profundidad de campo.</figcaption>
          </figure>
        </div>
      </section>

      <section id="conclusiones" class="doc-section">
        <div class="section-kicker">08. Síntesis Académica</div>
        <h2 class="section-heading">Conclusiones</h2>
        <div class="card-grid">
          <article class="card">
            <h3>Dominio del Flujo 3D</h3>
            <p>La separación disciplinada entre modelado limpio, sombreado PBR, iluminación direccional y encuadre de cámara reduce errores visuales y mejora notablemente la calidad final del render en Blender.</p>
          </article>
          <article class="card">
            <h3>Impacto en Tecnologías Inmersivas</h3>
            <p>Comprender cómo interactúan la geometría y la luz en un entorno 3D sienta las bases técnicas indispensables para desarrollar escenarios creíbles en Realidad Virtual, Realidad Aumentada y simuladores educativos.</p>
          </article>
          <article class="card">
            <h3>Valor del Software Libre</h3>
            <p>Blender demostró ser una plataforma robusta y accesible para la formación universitaria en El Salvador, permitiendo alcanzar resultados visuales de nivel profesional sin barreras de licenciamiento.</p>
          </article>
        </div>
      </section>

      <section id="bibliografia" class="doc-section">
        <div class="section-kicker">09. Referencias Académicas (APA 7.ª ed.)</div>
        <h2 class="section-heading">Bibliografía</h2>
        <ul class="apa-list">
          ${BIBLIOGRAPHY_APA.map((ref) => `<li class="apa-item">${escapeHtml(ref.citation)}</li>`).join('\n          ')}
        </ul>
      </section>

      <section id="anexos" class="doc-section">
        <div class="section-kicker">10. Evidencias del Proceso en Blender</div>
        <h2 class="section-heading">Anexos</h2>
        <div class="card-grid">
          <figure class="media-figure">
            <div class="media-frame aspect-4-3">
              <img src="${images.layoutAssets}" alt="Anexo A: Vista general de activos en Layout" class="media-img" />
            </div>
            <figcaption class="figure-caption">Anexo A. Preparación de activos por separado en el espacio de trabajo Layout antes de ensamblar la escena.</figcaption>
          </figure>
          <figure class="media-figure">
            <div class="media-frame aspect-4-3">
              <img src="${images.viewportCycles}" alt="Anexo B: Panel Outliner y configuración de Cycles GPU Compute" class="media-img" />
            </div>
            <figcaption class="figure-caption">Anexo B. Panel Outliner (Area, Bomba, Camera, Seta, suelo, Tuberia, Hiervass) y propiedades de Cycles GPU Compute.</figcaption>
          </figure>
        </div>
      </section>
    </main>
  </div>

  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Vista ampliada de imagen">
    <button type="button" class="lightbox-close" id="lightboxClose">Cerrar (ESC)</button>
    <img id="lightboxImg" src="" alt="Vista ampliada" />
  </div>

  <footer>
    <span>Universidad Pedagógica de El Salvador (UPED) · ${escapeHtml(PROJECT_INFO.courseName)} · ${escapeHtml(PROJECT_INFO.academicCycle)}</span>
    <span>Estudiante: ${escapeHtml(PROJECT_INFO.studentName)} (${escapeHtml(PROJECT_INFO.studentId)}) · Docente: ${escapeHtml(PROJECT_INFO.teacherName)}</span>
  </footer>

  <script>
    (function () {
      var root = document.documentElement;
      var toggle = document.getElementById('themeToggle');
      var savedTheme = localStorage.getItem('uped_theme');
      if (savedTheme === 'dark') {
        root.classList.add('dark');
        if (toggle) toggle.textContent = 'Modo claro';
      }
      if (toggle) {
        toggle.addEventListener('click', function () {
          var isDark = root.classList.toggle('dark');
          localStorage.setItem('uped_theme', isDark ? 'dark' : 'light');
          toggle.textContent = isDark ? 'Modo claro' : 'Modo oscuro';
        });
      }

      var links = Array.prototype.slice.call(document.querySelectorAll('.toc-link'));
      var sections = links
        .map(function (link) {
          return document.getElementById(link.getAttribute('href').slice(1));
        })
        .filter(Boolean);

      function updateActiveToc() {
        var scrollPos = window.scrollY + 140;
        var currentId = sections.length ? sections[0].id : '';
        for (var i = 0; i < sections.length; i++) {
          if (sections[i].offsetTop <= scrollPos) {
            currentId = sections[i].id;
          }
        }
        links.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
        });
      }
      window.addEventListener('scroll', updateActiveToc, { passive: true });
      updateActiveToc();

      var lightbox = document.getElementById('lightbox');
      var lightboxImg = document.getElementById('lightboxImg');
      var lightboxClose = document.getElementById('lightboxClose');
      document.addEventListener('click', function (e) {
        if (e.target && e.target.classList && e.target.classList.contains('media-img')) {
          lightboxImg.src = e.target.src;
          lightboxImg.alt = e.target.alt || 'Vista ampliada';
          lightbox.classList.add('open');
        }
      });
      function closeLightbox() { lightbox.classList.remove('open'); }
      if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
      if (lightbox) {
        lightbox.addEventListener('click', function (e) {
          if (e.target === lightbox) closeLightbox();
        });
      }
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeLightbox();
      });
    })();
  </script>
</body>
</html>`;
}
