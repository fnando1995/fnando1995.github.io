// Contenido del CV. Edita aquí para actualizar la página.
{
  const HOY = 2026 + 11 / 12; // fin de la línea de tiempo ("Actual")
  const DESDE = 2018, HASTA = 2027;

  const trabajos = [
    {
      org: 'Banco Guayaquil', rol: 'Business Scientist',
      inicio: [2025, 8], fin: null, etiqueta: '2025/08 – Actual',
      texto: 'Contribuyo a la toma de decisiones estratégicas basadas en datos y al fortalecimiento de la relación con los usuarios a través del análisis de datos estructurados y no estructurados.'
    },
    {
      org: 'Universidad San Gregorio de Portoviejo', rol: 'Docente',
      url: 'https://sangregorio.edu.ec/maestria-gestion-analitica-datos/',
      inicio: [2025, 6], fin: null, etiqueta: '2025/06 – Actual',
      texto: 'Maestría de Gestión y Analítica de Datos y Diplomado en Analítica de Datos.'
    },
    {
      org: 'MobIASolutions', rol: 'Emprendimiento',
      url: 'https://www.mobiasolutions.dev/',
      inicio: [2025, 1], fin: null, etiqueta: '2025 – Actual',
      texto: 'Diseño y desarrollo de soluciones basadas en inteligencia artificial, analítica de datos y visión por computadora, orientadas a la automatización de procesos, la optimización operativa y la generación de valor mediante tecnologías innovadoras.'
    },
    {
      org: 'Almacenes TIA S.A.', rol: 'Ingeniero de Inteligencia Artificial',
      inicio: [2018, 2], fin: [2025, 4], etiqueta: '2018/02 – 2025/04',
      texto: 'Lideré y coordiné los proyectos de inteligencia artificial de la empresa, con soluciones innovadoras para la industria retail, especialmente en detección de objetos y sistemas distribuidos.'
    }
  ];

  const grupos = [
    {
      nombre: 'Datos y plataformas',
      items: [
        ['Data Warehouse Laminchile', 'Arquitectura de datos basada en el modelo Medallion que integra la información del ERP Odoo 16 mediante procesos ETL automatizados. Un Data Warehouse para fortalecer la inteligencia de negocios y sentar las bases de futuros modelos predictivos de demanda.'],
        ['Data Ownership CRM', 'Levantamiento integral de las fuentes de entrada y salida del CRM Microsoft Dynamics 365: oportunidades de optimización, eliminación de silos, calendarización de procesos y una gestión de errores más sólida.', 'Microsoft'],
        ['Ingesta y consumo de datos omnicanal', 'Coordiné la implementación de la plataforma omnicanal de Microsoft, asegurando la calidad y viabilidad de los flujos de datos hasta plataformas de visualización como Power BI.', 'Microsoft']
      ]
    },
    {
      nombre: 'Visión por computadora',
      items: [
        ['Conteo automático de sacos de arroz por cámaras', 'Solución de inteligencia artificial que detecta, sigue, cuenta y clasifica sacos de arroz en líneas de producción, con modelos de Deep Learning optimizados para operar en tiempo real y mejorar la trazabilidad y la eficiencia operativa.'],
        ['Medidor de tráfico de clientes', 'Soluciones que entregan información detallada sobre el tráfico de clientes y mejoran la eficiencia operativa: mapas de calor, seguimiento de personas, estimación de edad y género, y alertas por aglomeración.']
      ]
    },
    {
      nombre: 'Educación',
      items: [
        ['Diseño, planificación y mejoras del programa de diplomado', 'Lideré las reuniones de rediseño del diplomado de Python fullstack: minutas y convergencia de ideas para potenciar el programa según las necesidades previstas y solicitadas por los estudiantes.']
      ]
    }
  ];

  const publicaciones = [
    ['2025/08', 'Synthetic Data Generation in Virtual Environments for Automated Shelf Auditing in Supermarkets', 'IEEE Xplore', 'https://ieeexplore.ieee.org/document/11165945'],
    ['2023/11', 'Towards a Robust Solution for the Supermarket Shelf Audit Problem: Obsolete Price Tags', 'Springer', 'https://link.springer.com/chapter/10.1007/978-3-031-49018-7_19'],
    ['2023/02', 'Towards a Robust Solution for the Supermarket Shelf Audit Problem', 'DOI 10.5220/0011747000003417', 'https://doi.org/10.5220/0011747000003417']
  ];

  const educacion = [
    ['Maestría en Ciencias de la Computación', 'Escuela Superior Politécnica del Litoral', '2021/06 – 2024/03'],
    ['Ingeniería en Telemática', 'Escuela Superior Politécnica del Litoral', '2012/04 – 2018/09']
  ];

  const cursos = [
    ['Databricks Fundamentals', 'Databricks', 'https://credentials.databricks.com/ab6f8a94-b29c-4d8e-9f21-6ca43fe53266'],
    ['Generative AI', 'DeepLearning.AI', 'https://coursera.org/share/c7627a043d1b151f7b7415adf331c872'],
    ['How to Manage Remote Teams', 'Coursera y GitLab', 'https://coursera.org/share/e3f4bef9d4a15820abadea641b0d0bd5'],
    ['Deep Learning Specialization', 'Coursera y DeepLearning.AI', 'https://www.credly.com/badges/2e804de9-88a9-4669-bcb2-95a512b94f16/linked_in_profile']
  ];

  const habilidades = ['Data Analytics', 'Business Intelligence', 'Modelamiento de datos', 'Visión por computadora', 'Inteligencia artificial', 'Automatización de procesos', 'Estrategia de datos', 'Resolución de problemas', 'Adaptabilidad', 'Comunicación efectiva', 'Pensamiento crítico'];

  const $ = id => document.getElementById(id);
  const pos = ([a, m]) => ((a + (m - 1) / 12) - DESDE) / (HASTA - DESDE) * 100;
  const nombreOrg = t => t.url ? `<a href="${t.url}" rel="noopener">${t.org}</a>` : t.org;

  const anios = [];
  for (let a = DESDE; a <= HASTA; a++) anios.push(`<span class="${(a - DESDE) % 2 ? 'impar' : ''}" style="left:${(a - DESDE) / (HASTA - DESDE) * 100}%">${a}</span>`);
  $('years').innerHTML = anios.join('');

  $('jobs').innerHTML = trabajos.map(t => {
    const ini = pos(t.inicio);
    const fin = t.fin ? pos(t.fin) : (HOY - DESDE) / (HASTA - DESDE) * 100;
    return `<li>
      <div class="track"><i class="${t.fin ? '' : 'open'}" style="left:${ini}%;width:${fin - ini}%"></i></div>
      <div class="job">
        <p class="when">${t.etiqueta}</p>
        <div>
          <h3>${t.rol}</h3>
          <p class="org">${nombreOrg(t)}</p>
          <p>${t.texto}</p>
        </div>
      </div>
    </li>`;
  }).join('');

  $('groups').innerHTML = grupos.map(g => `
    <div class="group">
      <h3>${g.nombre}</h3>
      <ul>${g.items.map(([n, d, tag]) => `<li><h4>${n}${tag ? ` <small>${tag}</small>` : ''}</h4><p>${d}</p></li>`).join('')}</ul>
    </div>`).join('');

  $('pubs').innerHTML = publicaciones.map(([f, t, v, u]) => `
    <li><p class="when">${f}</p><div><h3><a href="${u}" rel="noopener">${t}</a></h3><p>${v}</p></div></li>`).join('');

  $('edu').innerHTML = educacion.map(([t, i, f]) => `<li><strong>${t}</strong><span>${i}</span><span>${f}</span></li>`).join('');
  $('courses').innerHTML = cursos.map(([t, i, u]) => `<li><strong><a href="${u}" rel="noopener">${t}</a></strong><span>${i}</span></li>`).join('');
  $('skills').innerHTML = habilidades.map(h => `<li>${h}</li>`).join('');
}
