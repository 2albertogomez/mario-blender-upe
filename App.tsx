import React, { useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { SidebarToc } from './components/SidebarToc';
import { MediaSlot } from './components/MediaSlot';
import { LightboxModal } from './components/LightboxModal';
import {
  BIBLIOGRAPHY_APA,
  BLENDER_IMAGES,
  OBJECTIVES_DATA,
  PROJECT_INFO,
  SCENE_ASSETS,
  SECTIONS,
} from './data/projectData';
import { buildStandaloneHtml } from './utils/exportStandaloneHtml';

async function imageUrlToDataUri(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    if (!response.ok) return url;
    const blob = await response.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === 'string' ? reader.result : url);
      reader.onerror = () => resolve(url);
      reader.readAsDataURL(blob);
    });
  } catch {
    return url;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('portada');
  const [progressPercent, setProgressPercent] = useState<number>(10);
  const [lightboxImage, setLightboxImage] = useState<{ url: string; alt: string } | null>(null);
  const [exportNotice, setExportNotice] = useState<string>('');

  useEffect(() => {
    const saved = localStorage.getItem('uped_theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  }, []);

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('uped_theme', nextDark ? 'dark' : 'light');
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 100;
      setProgressPercent(pct);

      const offset = scrollY + 140;
      let current = SECTIONS[0].id;
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= offset) {
          current = sec.id;
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadHtml = async () => {
    const [finalRender, viewportCycles, layoutAssets] = await Promise.all([
      imageUrlToDataUri(BLENDER_IMAGES.finalRender),
      imageUrlToDataUri(BLENDER_IMAGES.viewportCycles),
      imageUrlToDataUri(BLENDER_IMAGES.layoutAssets),
    ]);

    const htmlContent = buildStandaloneHtml({
      finalRender,
      viewportCycles,
      layoutAssets,
    });
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'proyecto-uped-mario-blender.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportNotice('Archivo HTML único descargado con todas las imágenes integradas.');
    window.setTimeout(() => setExportNotice(''), 4000);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] dark:bg-[#111113] dark:text-[#F4F4F5]">
      <TopNav onDownloadHtml={handleDownloadHtml} />

      {exportNotice && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-[#E5E0D5] bg-white px-4 py-2.5 text-center text-xs font-medium text-[#15803D] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#4ADE80]"
        >
          {exportNotice}
        </div>
      )}

      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[268px_minmax(0,1fr)] lg:gap-12 lg:px-8 lg:py-10">
        <SidebarToc
          activeSectionId={activeSectionId}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          progressPercent={progressPercent}
        />

        <main className="min-w-0 space-y-14">
          {/* =================================================================
              1. PORTADA
              ================================================================= */}
          <section id="portada" className="scroll-mt-20 border-b border-[#E5E0D5] pb-12 dark:border-[#27272A]">
            <p className="font-mono-tech text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
              01. Portada Institucional
            </p>

            <article className="mt-3 rounded-2xl border border-[#E5E0D5] bg-white p-6 shadow-xs dark:border-[#27272A] dark:bg-[#18181B] sm:p-8 lg:p-10">
              <div className="border-b border-[#E5E0D5] pb-6 dark:border-[#27272A]">
                <p className="font-editorial text-lg font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                  Universidad Pedagógica de El Salvador “Dr. Luis Alonso Aparicio” (UPED)
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#57534E] dark:text-[#A1A1AA]">
                  <span>Asignatura: {PROJECT_INFO.courseName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROJECT_INFO.academicCycle}</span>
                  <span aria-hidden="true">·</span>
                  <span>Entrega: {PROJECT_INFO.deliveryDate}</span>
                </div>
              </div>

              <div className="mt-7">
                <h1 className="font-editorial text-3xl font-bold tracking-tight text-[#1C1917] dark:text-[#F4F4F5] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.16]">
                  Diseño y Renderizado de una Escena del Videojuego Mario Bros Utilizando Blender
                </h1>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
                  Informe técnico y exhibición visual del entorno tridimensional recreado en Blender, integrando modelado poligonal, sombreadores PBR, vegetación instanciada e iluminación escénica en Cycles como fundamento práctico de las tecnologías inmersivas.
                </p>
              </div>

              <dl className="mt-7 grid grid-cols-1 gap-x-6 gap-y-5 border-y border-[#E5E0D5] py-6 dark:border-[#27272A] sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                    Estudiante(s) / Integrantes
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#1C1917] dark:text-[#F4F4F5]">
                    {PROJECT_INFO.studentName}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                    Carnet Universitario
                  </dt>
                  <dd className="mt-1 font-mono-tech text-sm font-semibold text-[#1C1917] dark:text-[#F4F4F5]">
                    {PROJECT_INFO.studentId}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                    Docente Titular
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#1C1917] dark:text-[#F4F4F5]">
                    {PROJECT_INFO.teacherName}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                    Ciclo Académico
                  </dt>
                  <dd className="mt-1 font-mono-tech text-sm font-semibold text-[#1C1917] dark:text-[#F4F4F5]">
                    {PROJECT_INFO.academicCycle}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                    Fecha de Entrega
                  </dt>
                  <dd className="mt-1 font-mono-tech text-sm font-semibold text-[#1C1917] dark:text-[#F4F4F5]">
                    {PROJECT_INFO.deliveryDate}
                  </dd>
                </div>
              </dl>

              <div className="mt-7">
                <MediaSlot
                  title="Render final de la escena Mario Bros en Blender (Cycles)"
                  caption="Figura 1. Vista principal del render desarrollado en Blender (Cycles): hongo Super Mushroom, tubería verde, Bob-omb, césped e iluminación con profundidad de campo."
                  imageUrl={BLENDER_IMAGES.finalRender}
                  aspectRatio="16/9"
                  onZoom={(url, alt) => setLightboxImage({ url, alt })}
                />
              </div>
            </article>
          </section>

          {/* =================================================================
              2. INTRODUCCIÓN
              ================================================================= */}
          <section id="introduccion" className="scroll-mt-20 border-b border-[#E5E0D5] pb-12 dark:border-[#27272A]">
            <p className="font-mono-tech text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
              02. Contexto Teórico
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] sm:text-3xl">
              Introducción
            </h2>

            <div className="mt-5 max-w-3xl space-y-4 text-[15.5px] leading-[1.75] text-[#292524] dark:text-[#D4D4D8]">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-editorial first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#B91C1C] dark:first-letter:text-[#F87171]">
                Las tecnologías inmersivas agrupan un conjunto de medios digitales que amplían, superponen o reemplazan la percepción física del entorno mediante representaciones tridimensionales interactivas. Entre sus vertientes principales destacan la <strong>Realidad Virtual (RV)</strong>, que sumerge completamente al usuario en un mundo sintético; la <strong>Realidad Aumentada (RA)</strong>, que superpone información o modelos 3D sobre la realidad inmediata; y la <strong>Realidad Mixta (RM)</strong>, donde lo físico y lo digital interactúan en tiempo real.
              </p>
              <p>
                El cimiento visual de todas estas aplicaciones es el <strong>modelado y renderizado tridimensional</strong>. Sin mallas bien estructuradas, materiales físicamente coherentes e iluminación que comunique volumen y profundidad, los entornos inmersivos pierden credibilidad espacial y eficacia comunicativa.
              </p>
              <p>
                En este proyecto se emplea <strong>Blender</strong> como herramienta libre y de código abierto —utilizada ampliamente en videojuegos, educación, simulación técnica y entretenimiento audiovisual— para diseñar y renderizar una escena inspirada en el universo de <em>Mario Bros.</em>, integrando el hongo (<em>Seta</em>), la tubería verde (<em>Tuberia</em>), Bob-omb (<em>Bomba</em>), césped instanciado (<em>Hiervass</em>) y un esquema lumínico en Cycles.
              </p>
            </div>
          </section>

          {/* =================================================================
              3. OBJETIVOS
              ================================================================= */}
          <section id="objetivos" className="scroll-mt-20 border-b border-[#E5E0D5] pb-12 dark:border-[#27272A]">
            <p className="font-mono-tech text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
              03. Propósitos del Proyecto
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] sm:text-3xl">
              Objetivos
            </h2>

            <div className="mt-6 space-y-5">
              <article className="rounded-xl border border-[#E5E0D5] bg-white p-6 shadow-xs dark:border-[#27272A] dark:bg-[#18181B]">
                <h3 className="font-editorial text-lg font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                  Objetivo General
                </h3>
                <p className="mt-2.5 max-w-3xl text-[15.5px] leading-relaxed text-[#292524] dark:text-[#D4D4D8]">
                  {OBJECTIVES_DATA.general}
                </p>
              </article>

              <article className="rounded-xl border border-[#E5E0D5] bg-white p-6 shadow-xs dark:border-[#27272A] dark:bg-[#18181B]">
                <h3 className="font-editorial text-lg font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                  Objetivos Específicos
                </h3>
                <ol className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#292524] dark:text-[#D4D4D8]">
                  {OBJECTIVES_DATA.specific.map((objective, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="font-mono-tech text-xs font-semibold text-[#B91C1C] pt-1 shrink-0 dark:text-[#F87171]">
                        0{idx + 1}.
                      </span>
                      <span className="max-w-3xl">{objective}</span>
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          </section>

          {/* =================================================================
              4. PLANTEAMIENTO DEL PROBLEMA
              ================================================================= */}
          <section id="problema" className="scroll-mt-20 border-b border-[#E5E0D5] pb-12 dark:border-[#27272A]">
            <p className="font-mono-tech text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
              04. Análisis de la Problemática
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] sm:text-3xl">
              Planteamiento del Problema
            </h2>

            <p className="mt-4 max-w-3xl text-[15.5px] leading-[1.75] text-[#292524] dark:text-[#D4D4D8]">
              El diseño de escenas tridimensionales inmersivas representa un desafío formativo importante: no basta con colocar figuras geométricas básicas en un espacio virtual, sino que se requiere comprender cómo interactúan la topología poligonal, los sombreadores, la iluminación y el encuadre de cámara dentro de un flujo de trabajo disciplinado en Blender.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              <article className="rounded-xl border border-[#E5E0D5] bg-white p-5 shadow-xs dark:border-[#27272A] dark:bg-[#18181B]">
                <h3 className="font-editorial text-base font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                  Geometría y Topología
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
                  Una malla desordenada o con normales invertidas produce deformaciones al aplicar subdivisión o biseles, comprometiendo la limpieza visual y la futura exportación a motores inmersivos.
                </p>
              </article>

              <article className="rounded-xl border border-[#E5E0D5] bg-white p-5 shadow-xs dark:border-[#27272A] dark:bg-[#18181B]">
                <h3 className="font-editorial text-base font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                  Materiales e Iluminación
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
                  Sin calibrar rugosidad, reflejos especulares y dirección lumínica, los objetos lucen planos y carentes de peso, rompiendo la sensación de volumen e inmersión.
                </p>
              </article>

              <article className="rounded-xl border border-[#E5E0D5] bg-white p-5 shadow-xs dark:border-[#27272A] dark:bg-[#18181B]">
                <h3 className="font-editorial text-base font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                  Flujo de Trabajo en Blender
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
                  Desorganizar colecciones, escalas entre activos o muestras de render eleva los tiempos de procesamiento y dificulta la iteración controlada de la escena.
                </p>
              </article>
            </div>
          </section>

          {/* =================================================================
              5. JUSTIFICACIÓN
              ================================================================= */}
          <section id="justificacion" className="scroll-mt-20 border-b border-[#E5E0D5] pb-12 dark:border-[#27272A]">
            <p className="font-mono-tech text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
              05. Relevancia Académica y Profesional
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] sm:text-3xl">
              Justificación
            </h2>

            <div className="mt-4 max-w-3xl space-y-4 text-[15.5px] leading-[1.75] text-[#292524] dark:text-[#D4D4D8]">
              <p>
                Dominar el modelado y renderizado 3D resulta fundamental dentro de la asignatura <strong>Tecnologías Inmersivas</strong>, porque capacita al estudiante para construir los activos espaciales que posteriormente nutren aplicaciones de Realidad Virtual, Realidad Aumentada, recorridos educativos y simulaciones interactivas.
              </p>
              <p>
                Asimismo, el uso de <strong>Blender</strong> en la formación universitaria de la UPED promueve la soberanía tecnológica y el acceso equitativo a herramientas profesionales de código abierto, fortaleciendo competencias de pensamiento espacial, dirección de arte digital y resolución técnica de problemas altamente valoradas en el ámbito profesional.
              </p>
            </div>
          </section>

          {/* =================================================================
              6. DESCRIPCIÓN
              ================================================================= */}
          <section id="descripcion" className="scroll-mt-20 border-b border-[#E5E0D5] pb-12 dark:border-[#27272A]">
            <p className="font-mono-tech text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
              06. Desarrollo Técnico en Blender
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] sm:text-3xl">
              Descripción del Entorno y Activos Modelados
            </h2>

            <p className="mt-4 max-w-3xl text-[15.5px] leading-[1.75] text-[#292524] dark:text-[#D4D4D8]">
              La escena se estructuró en el <em>Outliner</em> de Blender organizando sus elementos y colecciones (<span className="font-mono-tech text-sm">{PROJECT_INFO.sceneCollections}</span>) para modelar cada activo por separado antes de integrarlos sobre el terreno de césped.
            </p>

            <div className="mt-6 space-y-4">
              {SCENE_ASSETS.map((asset) => (
                <article
                  key={asset.id}
                  className="rounded-xl border border-[#E5E0D5] bg-white p-6 shadow-xs dark:border-[#27272A] dark:bg-[#18181B]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E0D5] pb-3.5 dark:border-[#27272A]">
                    <h3 className="font-editorial text-lg font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                      <span className="font-mono-tech mr-2 text-sm text-[#B91C1C] dark:text-[#F87171]">
                        {asset.code}.
                      </span>
                      {asset.name}
                    </h3>
                    <span className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
                      {asset.subtitle}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                        Modelado y Geometría
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#292524] dark:text-[#D4D4D8]">
                        {asset.geometry}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                        Materiales y Sombreado
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#292524] dark:text-[#D4D4D8]">
                        {asset.materials}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                        Integración Escénica
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#292524] dark:text-[#D4D4D8]">
                        {asset.integration}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* =================================================================
              7. RESULTADOS
              ================================================================= */}
          <section id="resultados" className="scroll-mt-20 border-b border-[#E5E0D5] pb-12 dark:border-[#27272A]">
            <p className="font-mono-tech text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
              07. Evidencias de Renderizado y Logros
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] sm:text-3xl">
              Resultados y Observaciones Técnicas
            </h2>

            <p className="mt-4 max-w-3xl text-[15.5px] leading-[1.75] text-[#292524] dark:text-[#D4D4D8]">
              La composición resultante logró integrar de forma armónica las siluetas icónicas del hongo y la tubería verde con el detalle orgánico del césped y la respuesta especular de Bob-omb, validando el renderizado en <strong>Cycles (GPU Compute)</strong> con reducción de ruido y profundidad de campo cinematográfica.
            </p>

            <div className="mt-6 overflow-x-auto rounded-xl border border-[#E5E0D5] bg-white shadow-xs dark:border-[#27272A] dark:bg-[#18181B]">
              <table className="w-full border-collapse text-left text-sm font-mono-tech">
                <thead>
                  <tr className="border-b border-[#E5E0D5] bg-[#F3EFE7] text-xs uppercase tracking-wider text-[#57534E] dark:border-[#27272A] dark:bg-[#202024] dark:text-[#A1A1AA]">
                    <th className="px-4 py-3 font-semibold">Parámetro de Producción en Blender</th>
                    <th className="px-4 py-3 font-semibold">Configuración Aplicada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#27272A]">
                  <tr>
                    <td className="px-4 py-3 font-sans font-medium">Motor de Renderizado</td>
                    <td className="px-4 py-3">{PROJECT_INFO.renderEngine}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-sans font-medium">Dispositivo de Cómputo</td>
                    <td className="px-4 py-3">{PROJECT_INFO.renderDevice}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-sans font-medium">Muestreo y Reducción de Ruido</td>
                    <td className="px-4 py-3">{PROJECT_INFO.denoising}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-sans font-medium">Personaje / Elemento Escénico</td>
                    <td className="px-4 py-3">{PROJECT_INFO.characterModel}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-sans font-medium">Objetos y Colecciones (Outliner)</td>
                    <td className="px-4 py-3">{PROJECT_INFO.sceneCollections}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
              <MediaSlot
                title="Activos individuales en Layout (Object Mode)"
                caption="Figura 2. Separación y modelado de activos: tubería verde, hongo, Bob-omb y superficie base de césped."
                imageUrl={BLENDER_IMAGES.layoutAssets}
                onZoom={(url, alt) => setLightboxImage({ url, alt })}
              />
              <MediaSlot
                title="Previsualización de escena en Cycles y Outliner"
                caption="Figura 3. Vista de trabajo en Blender mostrando Outliner, iluminación, HDRI y ajustes de Cycles GPU Compute."
                imageUrl={BLENDER_IMAGES.viewportCycles}
                onZoom={(url, alt) => setLightboxImage({ url, alt })}
              />
              <MediaSlot
                title="Render final en Cycles con profundidad de campo"
                caption="Figura 4. Resultado final renderizado con sombras definidas y desenfoque selectivo en segundo plano."
                imageUrl={BLENDER_IMAGES.finalRender}
                onZoom={(url, alt) => setLightboxImage({ url, alt })}
              />
            </div>
          </section>

          {/* =================================================================
              8. CONCLUSIONES
              ================================================================= */}
          <section id="conclusiones" className="scroll-mt-20 border-b border-[#E5E0D5] pb-12 dark:border-[#27272A]">
            <p className="font-mono-tech text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
              08. Síntesis Académica
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] sm:text-3xl">
              Conclusiones
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              <article className="rounded-xl border border-[#E5E0D5] bg-white p-5 shadow-xs dark:border-[#27272A] dark:bg-[#18181B]">
                <h3 className="font-editorial text-base font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                  Aprendizaje Técnico en Blender
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
                  El modelado modular de cada activo y la configuración de Cycles (GPU Compute con denoising) permitieron obtener acabados limpios, sombras realistas y reflejos controlados.
                </p>
              </article>

              <article className="rounded-xl border border-[#E5E0D5] bg-white p-5 shadow-xs dark:border-[#27272A] dark:bg-[#18181B]">
                <h3 className="font-editorial text-base font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                  Impacto en Experiencias Inmersivas
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
                  El modelado 3D y la iluminación direccional constituyen la base visual que otorga sensación de escala, presencia y coherencia espacial a cualquier entorno de RV, RA o RM.
                </p>
              </article>

              <article className="rounded-xl border border-[#E5E0D5] bg-white p-5 shadow-xs dark:border-[#27272A] dark:bg-[#18181B]">
                <h3 className="font-editorial text-base font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                  Valor del Ecosistema Abierto
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
                  El uso de Blender consolida competencias profesionales transferibles en educación superior, facilitando el prototipado visual abierto y reproducible.
                </p>
              </article>
            </div>
          </section>

          {/* =================================================================
              9. BIBLIOGRAFÍA
              ================================================================= */}
          <section id="bibliografia" className="scroll-mt-20 border-b border-[#E5E0D5] pb-12 dark:border-[#27272A]">
            <p className="font-mono-tech text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
              09. Referencias Académicas (APA 7.ª ed.)
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] sm:text-3xl">
              Bibliografía
            </h2>

            <ul className="mt-5 max-w-3xl space-y-4 text-[15px] leading-relaxed text-[#292524] dark:text-[#D4D4D8]">
              {BIBLIOGRAPHY_APA.map((item) => (
                <li key={item.id} className="pl-8 -indent-8">
                  {item.citation}
                </li>
              ))}
            </ul>
          </section>

          {/* =================================================================
              10. ANEXOS
              ================================================================= */}
          <section id="anexos" className="scroll-mt-20 pb-8">
            <p className="font-mono-tech text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
              10. Evidencias del Proceso en Blender
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] sm:text-3xl">
              Anexos
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <MediaSlot
                title="Anexo A: Vista Layout con activos independientes"
                caption="Anexo A. Preparación de modelos en Object Mode (tubería verde, Super Mushroom, Bob-omb con llave y plano de césped)."
                imageUrl={BLENDER_IMAGES.layoutAssets}
                onZoom={(url, alt) => setLightboxImage({ url, alt })}
              />
              <MediaSlot
                title="Anexo B: Outliner y configuración Cycles GPU Compute"
                caption="Anexo B. Captura del entorno de trabajo en Blender mostrando jerarquía de colecciones y parámetros de renderizado."
                imageUrl={BLENDER_IMAGES.viewportCycles}
                onZoom={(url, alt) => setLightboxImage({ url, alt })}
              />
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-[#E5E0D5] bg-[#FBF9F5] px-4 py-6 text-xs text-[#57534E] dark:border-[#27272A] dark:bg-[#111113] dark:text-[#A1A1AA] sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3">
          <span>Universidad Pedagógica de El Salvador (UPED) · {PROJECT_INFO.courseName} · {PROJECT_INFO.academicCycle}</span>
          <span>Estudiante: {PROJECT_INFO.studentName} ({PROJECT_INFO.studentId}) · Docente: {PROJECT_INFO.teacherName}</span>
        </div>
      </footer>

      <LightboxModal image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </div>
  );
}
