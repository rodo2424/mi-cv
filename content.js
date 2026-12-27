'use strict';
// Shared CV content from the owner's LinkedIn text and updated profile PDF.
// Assistant ends February 2026 (owner correction); national role starts February 2026 (updated PDF).
const locales={
  "es": {
    "skip": "Ir al contenido",
    "edition": "PERFIL PROFESIONAL",
    "field": "INGENIERÍA + DATOS",
    "profession": "Ingeniero industrial · Planificación logística · Business Intelligence",
    "headline": "De las rutas rurales a la distribución nacional",
    "intro": "En Embol empecé programando viajes para la flota rural. Después ayudé a reorganizar las rutas de reparto de La Paz y El Alto. Hoy, como Analista Nacional de Distribución, desarrollo tableros en Power BI para que los equipos de logística y la gerencia puedan seguir las entregas en toda Bolivia.",
    "personal": "Me gusta usar los datos para responder preguntas que surgen al planificar el reparto. ¿Cuántos camiones necesitamos para cubrir una zona? ¿Cómo repartimos mejor la carga entre dos centros de distribución?",
    "email": "Escríbeme",
    "copy": "Copiar correo",
    "copied": "Correo copiado",
    "copyError": "No se pudo copiar. Puedes usar el enlace de correo.",
    "brief": "EN BREVE",
    "current": "Analista Nacional de Distribución en Embol S.A.",
    "languages": "Español y portugués a nivel nativo o bilingüe · Inglés a nivel profesional",
    "experience": "Experiencia",
    "skills": "Competencias",
    "education": "Formación",
    "print": "Imprimir / PDF",
    "experienceIntro": "Mi primer trabajo en logística fue en el área de seguridad de un centro de distribución. Desde entonces he trabajado en gestión de flotas, planificación de rutas y análisis de datos.",
    "skillsIntro": "Selecciona una competencia para ver cómo la aplico en mi trabajo o en mi investigación.",
    "closing": "Conversemos sobre logística y datos.",
    "nav": "Navegación principal",
    "filterLabel": "Filtrar experiencia",
    "skillLabel": "Explorar competencias",
    "next": "Cambiar a inglés",
    "changed": "Idioma: español",
    "count": "experiencias visibles",
    "detail": "Ver responsabilidades",
    "filters": [
      "Toda la trayectoria",
      "Datos y BI",
      "Distribución y logística"
    ],
    "dates": [
      "feb. 2026 — Presente",
      "jun. 2025 — feb. 2026",
      "sept. 2023 — jun. 2025",
      "mar. 2023 — jul. 2023",
      "ago. 2021 — jul. 2022",
      "ago. 2021 — dic. 2021",
      "feb. 2021 — jun. 2021"
    ],
    "usa": "Estados Unidos · Remoto",
    "roles": [
      [
        "Analista Nacional de Distribución",
        "Analizo el desempeño de la distribución en todo el país y coordino el seguimiento de las entregas con las áreas involucradas.",
        [
          "Estandarizo los datos logísticos para que los equipos de distribución puedan comparar sus resultados.",
          "Diseño tableros en Power BI para que la gerencia pueda seguir las entregas en todo el país.",
          "Analizo los indicadores de distribución (KPI) para detectar dónde hace falta ajustar la planificación.",
          "Coordino equipos de distribución en operaciones SPOTS y apoyo la gestión de la flota."
        ]
      ],
      [
        "Asistente de Distribución",
        "Ayudé a reorganizar las rutas y las zonas de atención de los centros de distribución de La Paz y El Alto.",
        [
          "Planifiqué rutas con el equipo de Route-to-Market (RTM) según la cobertura y la capacidad de cada centro.",
          "Dimensioné la flota rural y analicé el balanceo de cargas (T2) en rutas rurales, canal moderno y HoReCa.",
          "Automaticé tableros en Power BI para dar seguimiento a los indicadores y a las acciones acordadas por el equipo."
        ]
      ],
      [
        "Analista de Flota",
        "Programé viajes rurales y coordiné el mantenimiento de los vehículos, teniendo en cuenta la cobertura y el costo de cada entrega.",
        [
          "Implementé un calendario de mantenimiento preventivo para reducir el riesgo de fallas en la flota rural.",
          "Ajusté los viajes según la cobertura y el costo de entrega, y controlé los horarios de salida y retorno.",
          "Revisé las liquidaciones diarias y supervisé el cumplimiento de las normas de seguridad y calidad en el transporte."
        ]
      ],
      [
        "Pasante de Seguridad y Logística",
        "Trabajé en la prevención de accidentes y el análisis de riesgos en el centro de distribución de CBN.",
        [
          "Diseñé e implementé un plan de tránsito para proteger al personal en el patio de envases vacíos.",
          "Automaticé reportes de seguridad en Power BI para identificar zonas de riesgo y realicé campañas de prevención."
        ]
      ],
      [
        "Diseñador de Productos",
        "Participé en el desarrollo de un alimento a base de aloe vera y mucílago de tuna y evalué su viabilidad comercial.",
        [
          "Desarrollé una formulación experimental y analicé sus costos de producción.",
          "Estudié el mercado y el perfil de los posibles consumidores para evaluar el lanzamiento del producto."
        ]
      ],
      [
        "Asistente de Operaciones y Enlace con la Comunidad",
        "Coordiné actividades entre mentores y estudiantes de una academia de trading y revisé proyectos para convocatorias internacionales.",
        [
          "Verifiqué que los proyectos cumplieran los requisitos técnicos de cada convocatoria.",
          "Preparé materiales de comunicación para la academia y apoyé la planificación de actividades."
        ]
      ],
      [
        "Coordinador de Operaciones y Marketing",
        "Coordiné la comunicación de proyectos de responsabilidad social y analicé los resultados de las actividades.",
        [
          "Elaboré manuales y protocolos de bioseguridad para orientar a los equipos.",
          "Coordiné entrevistas con especialistas y la producción de materiales audiovisuales."
        ]
      ]
    ],
    "skillNames": [
      "Power BI / DAX / Power Query",
      "Planificación de rutas",
      "Gestión de flotas",
      "Python / SQL",
      "SAP / Roadnet",
      "Excel avanzado",
      "Lean Six Sigma"
    ],
    "skillText": [
      "Preparo los datos logísticos con Power Query y calculo indicadores con DAX. En Power BI diseño los tableros que usa la gerencia para seguir la distribución.",
      "Planifiqué rutas con el equipo de Route-to-Market y participé en el balanceo de cargas entre los centros de La Paz y El Alto. También calculé cuántos vehículos necesitaba la operación rural.",
      "Programé viajes, organicé el mantenimiento preventivo y controlé las salidas y los retornos de los vehículos. También revisé las liquidaciones diarias.",
      "Uso Python y SQL para analizar datos. En mi maestría estudio cómo aplicar el aprendizaje automático a la planificación de rutas de última milla.",
      "Uso SAP y Roadnet para consultar información de la operación y planificar las rutas de reparto.",
      "Organizo y analizo datos operativos en Excel para complementar los reportes y tableros de distribución.",
      "En el diplomado en Lean Six Sigma estudié cómo analizar procesos e identificar oportunidades de mejora continua."
    ],
    "studies": [
      [
        "Postgrado",
        "Maestría en Ciencia de Datos e Inteligencia Artificial",
        "En curso"
      ],
      [
        "Pregrado",
        "Ingeniería Industrial",
        "2017 — 2022"
      ],
      [
        "Diplomado",
        "Lean Six Sigma",
        "2023"
      ]
    ],
    "storyTitle": "Mi trayectoria profesional",
    "timelineLabel": "Recorrer los capítulos de mi trayectoria",
    "chapterLabel": "Capítulo",
    "chapters": [
      [
        "2021 — 2022",
        "Mis primeros proyectos",
        "Producto · coordinación · comunicación",
        "Empecé coordinando actividades en la universidad y en una academia internacional. Más adelante participé en el desarrollo de un alimento, desde las primeras pruebas hasta el análisis de costos y de mercado."
      ],
      [
        "2023 — 2025",
        "Seguridad y gestión de flotas",
        "Tránsito · mantenimiento · viajes",
        "En CBN diseñé un plan de tránsito para que las personas y la maquinaria pudieran circular con mayor seguridad. En Embol pasé a programar viajes rurales y a organizar el mantenimiento de los vehículos."
      ],
      [
        "2025 — feb. 2026",
        "Rutas para dos ciudades",
        "Distribución · planificación · Power BI",
        "Cuando Embol cambió su modelo de reparto en La Paz y El Alto, participé en la revisión de las zonas que atendía cada centro. Para planificar los viajes, analizamos la carga de las rutas y la capacidad de la flota."
      ],
      [
        "feb. 2026 — Presente",
        "Distribución en toda Bolivia",
        "Datos · indicadores · coordinación",
        "Una de las primeras preguntas que me hago al comparar dos zonas del país es si ambas miden lo mismo. Trabajo con los equipos de distribución para que sus datos sigan criterios comunes y podamos interpretar mejor las diferencias."
      ]
    ],
    "educationIntro": "Soy ingeniero industrial y tengo un diplomado en Lean Six Sigma. Actualmente curso la maestría en Ciencia de Datos e Inteligencia Artificial en la Universidad Autónoma Gabriel René Moreno.",
    "nextLabel": "Mi próximo paso",
    "nextTitle": "Quiero liderar proyectos de planificación logística.",
    "nextText": "Me interesan los equipos que deciden cómo organizar las rutas, distribuir la carga y aprovechar mejor la flota. Busco asumir más responsabilidad en distribución o análisis de datos, en Bolivia o en el exterior.",
    "profileSummary": "Soy ingeniero industrial y Analista Nacional de Distribución en Embol. Mi experiencia en consumo masivo abarca la gestión de la flota rural y la planificación de rutas en La Paz y El Alto. Hoy uso Power BI para analizar cómo avanzan las entregas en toda Bolivia. Curso una maestría en Ciencia de Datos e Inteligencia Artificial.",
    "qrTitle": "Mi CV, también en línea",
    "qrHint": "Escanea para ver mi trayectoria y proyectos.",
    "application": "CV para postular",
    "applicationKit": "Carta y correo de postulación",
    "downloadPdf": "Descargar CV Harvard · 2 páginas",
    "viewTwo": "Ver CV Harvard de 2 páginas",
    "onePage": "1 página",
    "twoPages": "2 páginas",
    "cvView": "Currículum",
    "storyView": "Mi trayectoria",
    "experienceTitle": "Experiencia profesional",
    "eduTitle": "Formación académica",
    "projectNav": "Proyectos",
    "formatLabel": "Vista del perfil",
    "langLabel": "Idioma",
    "expand": "Expandir todo",
    "collapse": "Contraer todo",
    "options": "Más opciones de CV",
    "harvard": "Descargar CV Harvard",
    "downloadHarvard": "Descargar CV Harvard · PDF de 1 página",
    "shortLabel": "CV Harvard",
    "more": "Ver en el CV",
    "up": "Volver arriba",
    "printLabel": "Imprimir el currículum",
    "back": "Volver a mi trayectoria",
    "resumeTitle": "Currículum profesional",
    "summaryTitle": "Perfil profesional",
    "recentExperience": "Experiencia reciente",
    "earlierExperience": "Experiencia adicional",
    "appliedSkills": "Competencias y herramientas",
    "technicalSkills": "Otras herramientas y formación",
    "languageTitle": "Idiomas",
    "appliedText": "Planificación de rutas · Gestión de flotas · Balanceo de cargas · Indicadores logísticos · Mejora continua",
    "technicalText": "Power BI · DAX · Power Query · Excel avanzado · SQL · Python · SAP · Roadnet · Lean Six Sigma",
    "valueTitle": "Mi trabajo en Embol",
    "valueIntro": "Tres ejemplos de cómo uso los datos para planificar y seguir las entregas.",
    "contributions": [
      [
        "Indicadores nacionales",
        "Unifico los datos logísticos para que los equipos puedan comparar sus indicadores en Power BI y detectar qué parte del reparto necesita atención."
      ],
      [
        "Rutas de La Paz y El Alto",
        "Ayudé a redefinir las zonas de reparto y a distribuir la carga según la capacidad de cada centro de distribución."
      ],
      [
        "Disponibilidad de la flota",
        "Calculé cuántos vehículos necesitaban las rutas rurales e implementé un calendario de mantenimiento preventivo."
      ]
    ],
    "projectsTitle": "Proyectos de planificación de rutas",
    "projectsIntro": "La planificación de rutas también es el tema de mi investigación de maestría.",
    "projects": [
      [
        "Embol S.A. · jun. — jul. 2025",
        "Balanceo de rutas en La Paz y El Alto",
        "Durante el cambio del modelo de reparto de Embol, ayudé a redefinir qué zonas atendería cada centro de distribución y cómo repartir la carga según la capacidad de cada uno.",
        "Planificación de rutas · análisis de datos · flotas"
      ],
      [
        "UAGRM · Investigación de maestría en desarrollo",
        "Planificación dinámica de rutas de última milla",
        "Investigo cómo usar Python y aprendizaje automático para ajustar las rutas de reparto cuando cambian las condiciones de entrega.",
        "Python · machine learning · última milla"
      ]
    ],
    "certificationsTitle": "Cursos y certificaciones seleccionados",
    "certifications": [
      [
        "Estadística para análisis de datos",
        "LinkedIn Learning",
        "ago. 2023"
      ],
      [
        "Fundamentos de big data",
        "LinkedIn Learning",
        "ago. 2023"
      ],
      [
        "Supply Chain: Administrando la Cadena de Suministro",
        "Udemy",
        "Curso completado"
      ],
      [
        "Excel Avanzado para la Toma de Decisiones",
        "",
        ""
      ],
      [
        "Project 2019 y Project Online Professional esencial",
        "",
        ""
      ],
      [
        "Desarrolla tus habilidades en gestión de proyectos",
        "",
        ""
      ],
      [
        "Aspectos básicos de la asistencia técnica",
        "",
        ""
      ]
    ],
    "residence": "La Paz, Bolivia",
    "availability": "Disponible para reubicación o trabajo remoto",
    "supplementaryTitle": "Formación complementaria",
    "supplementaryTraining": "Excel Skills for Business · Macquarie University",
    "applicationCertifications": [
      [
        "Excel Avanzado para la Toma de Decisiones",
        "",
        ""
      ],
      [
        "Project 2019 y Project Online Professional esencial",
        "",
        ""
      ],
      [
        "Estadística para análisis de datos",
        "LinkedIn Learning",
        "ago. 2023"
      ],
      [
        "Fundamentos de big data",
        "LinkedIn Learning",
        "ago. 2023"
      ],
      [
        "Supply Chain: Administrando la Cadena de Suministro",
        "Udemy",
        "Curso completado"
      ]
    ]
  },
  "en": {
    "skip": "Skip to content",
    "edition": "PROFESSIONAL PROFILE",
    "field": "ENGINEERING + DATA",
    "profession": "Industrial engineer · Distribution planning · Business intelligence",
    "headline": "From rural routes to nationwide distribution",
    "intro": "I started at Embol scheduling trips for the rural fleet. Later, I helped plan delivery routes in La Paz and El Alto. Today, as National Distribution Analyst, I build Power BI dashboards that help managers track distribution performance across Bolivia.",
    "personal": "I like working on questions I know from the field. How many trucks do we need for rural deliveries? How can two distribution centres share the workload more evenly?",
    "email": "Get in touch",
    "copy": "Copy email",
    "copied": "Email copied",
    "copyError": "Unable to copy. You can use the email link.",
    "brief": "AT A GLANCE",
    "current": "National Distribution Analyst at Embol S.A.",
    "languages": "Native or bilingual Spanish and Portuguese · Professional working proficiency in English",
    "experience": "Experience",
    "skills": "Skills",
    "education": "Education",
    "print": "Print / PDF",
    "experienceIntro": "My first logistics role focused on safety in a distribution centre. Since then, I’ve worked in fleet management, route planning and nationwide distribution analysis.",
    "skillsIntro": "Select a skill to see where I’ve used it.",
    "closing": "Let’s talk about your distribution team.",
    "nav": "Main navigation",
    "filterLabel": "Filter experience",
    "skillLabel": "Explore skills",
    "next": "Switch to Portuguese",
    "changed": "Language: English",
    "count": "roles shown",
    "detail": "View responsibilities",
    "filters": [
      "All experience",
      "Data & BI",
      "Distribution & logistics"
    ],
    "dates": [
      "Feb 2026 — Present",
      "Jun 2025 — Feb 2026",
      "Sep 2023 — Jun 2025",
      "Mar 2023 — Jul 2023",
      "Aug 2021 — Jul 2022",
      "Aug 2021 — Dec 2021",
      "Feb 2021 — Jun 2021"
    ],
    "usa": "United States · Remote",
    "roles": [
      [
        "National Distribution Analyst",
        "I work with distribution teams across Bolivia to understand how deliveries are going and where plans need adjusting.",
        [
          "Standardise logistics data across Bolivia so teams can compare distribution performance.",
          "Build interactive Power BI dashboards and analyse national KPIs to identify areas for improvement.",
          "Coordinate distribution teams on SPOTS operations and assist with fleet management.",
          "Keep planning and distribution teams informed about the progress of deliveries."
        ]
      ],
      [
        "Distribution Assistant",
        "I helped redesign delivery routes in La Paz and El Alto as Embol changed how it served customers in both cities.",
        [
          "Planned routes with the Route-to-Market team and helped rebalance loads between two distribution centres.",
          "Assessed fleet needs and analysed loads (T2) for rural, modern retail and hospitality (HoReCa) routes.",
          "Built automated Power BI dashboards to track distribution KPIs and follow-up actions in the Action Log."
        ]
      ],
      [
        "Fleet Analyst",
        "I scheduled rural deliveries and coordinated vehicle maintenance, taking into account costs, coverage and truck availability.",
        [
          "Introduced a preventive maintenance schedule to help keep rural delivery trucks in service.",
          "Planned rural trips based on delivery costs and coverage, and tracked dispatch and return times.",
          "Checked daily settlements and monitored compliance with transport safety and quality standards."
        ]
      ],
      [
        "Safety and Logistics Intern",
        "I worked on yard safety and automated reporting at a distribution centre.",
        [
          "Designed and implemented a traffic plan to protect staff working in the empty-container yard.",
          "Automated safety reports in Power BI to highlight high-risk areas and ran safety campaigns for fleet teams."
        ]
      ],
      [
        "Product Designer",
        "I helped develop a food product and assessed its costs, potential customers and commercial viability.",
        [
          "Developed a prototype using aloe vera and prickly pear mucilage.",
          "Analysed production costs and researched potential customers to assess commercial viability."
        ]
      ],
      [
        "Operations Assistant & Community Liaison",
        "I coordinated activities for mentors and students at an international trading academy.",
        [
          "Reviewed projects against the technical requirements of international calls for proposals.",
          "Created visual materials for internal and external communications."
        ]
      ],
      [
        "Operations and Marketing Coordinator",
        "I coordinated communications and helped run university social responsibility projects.",
        [
          "Wrote biosafety manuals and protocols and coordinated expert interviews and video production.",
          "Analysed project data to assess results and help plan resources."
        ]
      ]
    ],
    "skillNames": [
      "Power BI / DAX / Power Query",
      "Route planning",
      "Fleet management",
      "Python / SQL",
      "SAP / Roadnet",
      "Advanced Excel",
      "Lean Six Sigma"
    ],
    "skillText": [
      "I use Power Query to prepare logistics data and DAX to calculate the KPIs managers track in my Power BI dashboards.",
      "I worked with the Route-to-Market team to plan routes in La Paz and El Alto. I also estimated how many vehicles the rural operation needed.",
      "I scheduled rural trips and preventive maintenance, tracked dispatch and return times and checked daily settlements.",
      "I use Python and SQL for data analysis. In my master’s research, I’m exploring machine learning for last-mile route planning.",
      "I use SAP and Roadnet to review operational data and plan deliveries.",
      "I use Excel to organise and analyse the operational data behind my reports and dashboards.",
      "My Lean Six Sigma diploma focused on process analysis and continuous improvement."
    ],
    "studies": [
      [
        "Postgraduate",
        "Master’s in Data Science & Artificial Intelligence",
        "In progress"
      ],
      [
        "Undergraduate",
        "Industrial Engineering",
        "2017 — 2022"
      ],
      [
        "Diploma",
        "Lean Six Sigma",
        "2023"
      ]
    ],
    "storyTitle": "My career so far",
    "timelineLabel": "Explore the chapters of my career",
    "chapterLabel": "Chapter",
    "chapters": [
      [
        "2021 — 2022",
        "My first projects",
        "Product development · coordination · communications",
        "I coordinated activities for mentors and students, helped run university projects and worked on a new food product. Product development gave me a chance to weigh production costs against what customers wanted."
      ],
      [
        "2023 — 2025",
        "On the ground in logistics",
        "Safety · fleet management · scheduling",
        "At CBN, I used Power BI to flag safety risks in the distribution centre. When I joined Embol, I started planning rural trips and scheduling maintenance for the trucks that made those deliveries."
      ],
      [
        "2025 — Feb 2026",
        "Planning routes for two cities",
        "Distribution · route planning · Power BI",
        "In La Paz and El Alto, I helped review which areas each distribution centre served and how to divide delivery loads between them. I also built dashboards to track performance and follow-up actions."
      ],
      [
        "Feb 2026 — Present",
        "Distribution across Bolivia",
        "Logistics data · performance · coordination",
        "I now work with distribution teams across the country. I standardise the data they use, build dashboards for managers and analyse where deliveries could run more smoothly."
      ]
    ],
    "educationIntro": "I studied industrial engineering and earned a diploma in Lean Six Sigma. I’m now pursuing a master’s degree in Data Science and Artificial Intelligence with a focus on last-mile delivery.",
    "nextLabel": "What’s next",
    "nextTitle": "Where I’d like to make a difference",
    "nextText": "I’m looking for a role in Bolivia or abroad where I can take on more responsibility for distribution planning or lead an analytics team. I’m especially interested in helping teams decide how to allocate vehicles, plan routes and meet delivery needs.",
    "profileSummary": "I’m an industrial engineer and National Distribution Analyst at Embol, where I standardise logistics data and build Power BI dashboards for managers across Bolivia. My background in consumer goods distribution includes scheduling rural deliveries, assessing fleet capacity and helping redesign delivery routes in La Paz and El Alto. I’m pursuing a master’s degree in Data Science and Artificial Intelligence.",
    "qrTitle": "My CV, online",
    "qrHint": "Scan to explore my career and projects.",
    "application": "Application CV",
    "applicationKit": "Cover letter and application email",
    "downloadPdf": "Download Harvard CV · 2 pages",
    "viewTwo": "View 2-page Harvard CV",
    "onePage": "1 page",
    "twoPages": "2 pages",
    "cvView": "Résumé",
    "storyView": "My story",
    "experienceTitle": "Professional experience",
    "eduTitle": "Education",
    "projectNav": "Projects",
    "formatLabel": "Profile view",
    "langLabel": "Language",
    "expand": "Expand all",
    "collapse": "Collapse all",
    "options": "More résumé options",
    "harvard": "Download Harvard CV",
    "downloadHarvard": "Download Harvard-style CV · 1-page PDF",
    "shortLabel": "Harvard CV",
    "more": "View in résumé",
    "up": "Back to top",
    "printLabel": "Print résumé",
    "back": "Back to my story",
    "resumeTitle": "Professional résumé",
    "summaryTitle": "Professional profile",
    "recentExperience": "Recent experience",
    "earlierExperience": "Additional experience",
    "appliedSkills": "Core skills and tools",
    "technicalSkills": "Other tools and training",
    "languageTitle": "Languages",
    "appliedText": "FMCG distribution · Route planning · Fleet sizing · Load balancing · KPI analysis · Continuous improvement",
    "technicalText": "Power BI · DAX · Power Query · Advanced Excel · SQL · Python · SAP · Roadnet · Lean Six Sigma",
    "valueTitle": "What I bring to a distribution team",
    "valueIntro": "At Embol, I’ve worked on three aspects of distribution that shape how teams plan deliveries.",
    "contributions": [
      [
        "Tracking performance",
        "I bring national logistics data into a common format so managers can compare distribution KPIs in Power BI."
      ],
      [
        "Planning routes",
        "I helped rebalance delivery loads between the distribution centres in La Paz and El Alto."
      ],
      [
        "Keeping trucks available",
        "I introduced a preventive maintenance schedule for the rural fleet and tracked when trucks left and returned."
      ]
    ],
    "projectsTitle": "Route planning projects",
    "projectsIntro": "I’ve worked on how two cities share delivery loads. My current research explores how routes can adapt as conditions change.",
    "projects": [
      [
        "Embol S.A. · Jun — Jul 2025",
        "Route balancing in La Paz and El Alto",
        "I helped redraw delivery territories and redistribute loads between the two centres to match their capacity with customer needs.",
        "Route planning · data analysis · fleet management"
      ],
      [
        "UAGRM · Master’s research in progress",
        "Dynamic last-mile routing",
        "I’m investigating how to use Python and machine learning to adjust delivery routes automatically as conditions change.",
        "Python · machine learning · last mile"
      ]
    ],
    "certificationsTitle": "Selected courses and certificates",
    "certifications": [
      [
        "Statistics for Data Analysis",
        "LinkedIn Learning",
        "Aug 2023"
      ],
      [
        "Big Data Foundations",
        "LinkedIn Learning",
        "Aug 2023"
      ],
      [
        "Supply Chain: Managing the Supply Chain",
        "Udemy",
        "Course completed"
      ],
      [
        "Advanced Excel for Decision-Making",
        "",
        ""
      ],
      [
        "Project 2019 and Project Online Professional Essential Training",
        "",
        ""
      ],
      [
        "Develop Your Project Management Skills",
        "",
        ""
      ],
      [
        "Technical Support Fundamentals",
        "",
        ""
      ]
    ],
    "residence": "La Paz, Bolivia",
    "availability": "Open to relocation or remote work",
    "supplementaryTitle": "Additional training",
    "supplementaryTraining": "Excel Skills for Business · Macquarie University",
    "applicationCertifications": [
      [
        "Advanced Excel for Decision-Making",
        "",
        ""
      ],
      [
        "Project 2019 and Project Online Professional Essential Training",
        "",
        ""
      ],
      [
        "Statistics for Data Analysis",
        "LinkedIn Learning",
        "Aug 2023"
      ],
      [
        "Big Data Foundations",
        "LinkedIn Learning",
        "Aug 2023"
      ],
      [
        "Supply Chain: Managing the Supply Chain",
        "Udemy",
        "Course completed"
      ]
    ]
  },
  "pt": {
    "skip": "Ir para o conteúdo",
    "edition": "PERFIL PROFISSIONAL",
    "field": "ENGENHARIA + DADOS",
    "profession": "Engenheiro industrial · Logística e distribuição · Business Intelligence",
    "headline": "Da frota rural à distribuição nacional",
    "intro": "Comecei na Embol programando viagens para a zona rural. Depois, ajudei a planejar rotas e a equilibrar as cargas entre os centros de distribuição de La Paz e El Alto. Hoje, como Analista Nacional de Distribuição, crio painéis no Power BI para acompanhar a operação em toda a Bolívia.",
    "personal": "Gosto de usar dados para responder a perguntas do dia a dia. De quantos veículos precisamos para atender uma região? Como dividir a carga entre as rotas?",
    "email": "Entre em contato",
    "copy": "Copiar e-mail",
    "copied": "E-mail copiado",
    "copyError": "Não foi possível copiar. Você pode usar o link de e-mail.",
    "brief": "EM RESUMO",
    "current": "Analista Nacional de Distribuição na Embol S.A.",
    "languages": "Espanhol e português em nível nativo ou bilíngue · Inglês em nível profissional",
    "experience": "Experiência",
    "skills": "Competências",
    "education": "Formação",
    "print": "Imprimir / PDF",
    "experienceIntro": "Na Embol, passei por três funções. A experiência com a frota me ajudou a entender o que as equipes precisam saber ao planejar e acompanhar uma entrega.",
    "skillsIntro": "Selecione uma competência para ver como a uso no trabalho ou na pesquisa.",
    "closing": "Vamos conversar sobre dados e operações.",
    "nav": "Navegação principal",
    "filterLabel": "Filtrar experiência",
    "skillLabel": "Explorar competências",
    "next": "Mudar para espanhol",
    "changed": "Idioma: português",
    "count": "experiências visíveis",
    "detail": "Ver responsabilidades",
    "filters": [
      "Toda a trajetória",
      "Dados e BI",
      "Distribuição e logística"
    ],
    "dates": [
      "fev. 2026 — Atual",
      "jun. 2025 — fev. 2026",
      "set. 2023 — jun. 2025",
      "mar. 2023 — jul. 2023",
      "ago. 2021 — jul. 2022",
      "ago. 2021 — dez. 2021",
      "fev. 2021 — jun. 2021"
    ],
    "usa": "Estados Unidos · Remoto",
    "roles": [
      [
        "Analista Nacional de Distribuição",
        "Acompanho os indicadores de distribuição da Embol em todo o país e trabalho com as equipes que planejam e executam as entregas.",
        [
          "Padronizo os dados logísticos para que as equipes usem os mesmos critérios em todo o país.",
          "Crio painéis no Power BI para acompanhar os indicadores de distribuição (KPIs) e identificar desvios.",
          "Mantenho as equipes de planejamento e distribuição informadas sobre o andamento das entregas.",
          "Coordeno equipes de distribuição nas operações SPOTS e apoio a gestão da frota."
        ]
      ],
      [
        "Assistente de Distribuição",
        "Ajudei a reorganizar as rotas e as áreas de atendimento de La Paz e El Alto durante a mudança do modelo de distribuição.",
        [
          "Planejei rotas com a equipe de Route-to-Market (RTM), considerando a cobertura e a capacidade de atendimento.",
          "Dimensionei a frota rural e analisei as cargas (T2) da zona rural, do varejo moderno e do canal HoReCa.",
          "Automatizei painéis no Power BI para acompanhar os indicadores e as ações da equipe."
        ]
      ],
      [
        "Analista de Frota",
        "Programei viagens para a zona rural e acompanhei a disponibilidade dos veículos, os custos de entrega e a segurança no transporte.",
        [
          "Implantei um cronograma de manutenção preventiva para reduzir o risco de falhas na frota rural.",
          "Ajustei a programação das viagens de acordo com a cobertura das rotas e o custo das entregas.",
          "Monitorei saídas e retornos, acertos diários e o cumprimento das normas de segurança e qualidade."
        ]
      ],
      [
        "Estagiário de Segurança e Logística",
        "Trabalhei na prevenção de acidentes e na análise dos dados de segurança do centro de distribuição da CBN.",
        [
          "Elaborei e implantei um plano de tráfego para proteger as equipes no pátio de embalagens vazias.",
          "Automatizei relatórios no Power BI para identificar áreas de risco e promovi campanhas de segurança."
        ]
      ],
      [
        "Designer de Produtos",
        "Ajudei a desenvolver um alimento à base de aloe vera e mucilagem de palma e avaliei sua viabilidade comercial.",
        [
          "Desenvolvi uma formulação experimental e analisei os custos de produção.",
          "Pesquisei o mercado e o perfil dos consumidores para avaliar o potencial do produto."
        ]
      ],
      [
        "Assistente de Operações e Relacionamento com a Comunidade",
        "Organizei atividades para mentores e alunos de uma academia internacional de trading e revisei projetos para editais internacionais.",
        [
          "Coordenei atividades entre mentores e alunos e preparei materiais de comunicação.",
          "Verifiquei se os projetos atendiam aos requisitos técnicos dos editais."
        ]
      ],
      [
        "Coordenador de Operações e Marketing",
        "Coordenei a comunicação de projetos de responsabilidade social e analisei os resultados das atividades.",
        [
          "Elaborei manuais e protocolos de biossegurança para orientar as equipes.",
          "Coordenei entrevistas com especialistas e a produção de materiais audiovisuais."
        ]
      ]
    ],
    "skillNames": [
      "Power BI / DAX / Power Query",
      "Rotas e planejamento",
      "Gestão de frotas",
      "Python / SQL",
      "SAP / Roadnet",
      "Excel avançado",
      "Lean Six Sigma"
    ],
    "skillText": [
      "Preparo os dados no Power Query, calculo indicadores com DAX e crio painéis no Power BI para que os gestores acompanhem a distribuição.",
      "Planejei rotas com a equipe de Route-to-Market, dimensionei a frota rural e ajudei a equilibrar as cargas entre os centros de La Paz e El Alto.",
      "Programei viagens, organizei o calendário de manutenção preventiva e acompanhei as saídas e os retornos dos veículos.",
      "Uso Python e SQL para analisar dados. No mestrado, estudo como aplicar o aprendizado de máquina à roteirização de entregas de última milha.",
      "Uso SAP e Roadnet para consultar informações da operação e planejar rotas de distribuição.",
      "Uso o Excel para organizar e analisar os dados operacionais que complementam os painéis de gestão.",
      "Na formação em Lean Six Sigma, estudei como analisar processos e identificar oportunidades de melhoria contínua."
    ],
    "studies": [
      [
        "Pós-graduação",
        "Mestrado em Ciência de Dados e Inteligência Artificial",
        "Em andamento"
      ],
      [
        "Graduação",
        "Engenharia Industrial",
        "2017 — 2022"
      ],
      [
        "Diplomado",
        "Lean Six Sigma",
        "2023"
      ]
    ],
    "storyTitle": "Minha trajetória profissional",
    "timelineLabel": "Explorar os capítulos da minha trajetória",
    "chapterLabel": "Capítulo",
    "chapters": [
      [
        "2021 — 2022",
        "Primeiros projetos",
        "Produto · coordenação · comunicação",
        "Organizei atividades para alunos e mentores, participei de projetos de responsabilidade social e ajudei a desenvolver um produto alimentício. Nesse último projeto, estudei os custos de produção e o perfil dos consumidores."
      ],
      [
        "2023 — 2025",
        "Segurança e gestão de frotas",
        "Segurança · manutenção · viagens",
        "Comecei na logística com um estágio na CBN, onde criei um plano de tráfego para o pátio do centro de distribuição. Na Embol, passei a programar viagens para a zona rural e a organizar a manutenção da frota."
      ],
      [
        "2025 — fev. 2026",
        "Rotas de La Paz e El Alto",
        "Distribuição · planejamento · Power BI",
        "Quando a Embol mudou o modelo de entrega, ajudei a rever as rotas e as áreas atendidas por cada centro de distribuição. Também criei painéis para a equipe acompanhar os indicadores e as ações em andamento."
      ],
      [
        "fev. 2026 — Atual",
        "Distribuição em todo o país",
        "Dados · indicadores · coordenação",
        "Hoje, padronizo dados de distribuição de todo o país e crio painéis para os gestores. Também coordeno equipes nas operações SPOTS, o que me mantém próximo da rotina das entregas."
      ]
    ],
    "educationIntro": "Sou engenheiro industrial, com formação em Lean Six Sigma. No mestrado em Ciência de Dados e Inteligência Artificial, pesquiso como ajustar rotas de entrega à medida que as condições da operação mudam.",
    "nextLabel": "Meu próximo passo",
    "nextTitle": "Quero liderar projetos de logística e análise de dados.",
    "nextText": "Busco oportunidades na Bolívia ou no exterior em gestão da distribuição, planejamento logístico ou liderança de equipes de análise de dados. Quero ajudar as equipes a decidir como distribuir as cargas, dimensionar a frota e organizar as entregas.",
    "profileSummary": "Sou engenheiro industrial e Analista Nacional de Distribuição na Embol. Comecei na gestão da frota rural e participei do planejamento de rotas em La Paz e El Alto. Hoje, padronizo dados logísticos e crio painéis no Power BI para acompanhar a distribuição de bens de consumo em toda a Bolívia. Curso mestrado em Ciência de Dados e Inteligência Artificial.",
    "qrTitle": "Meu CV, também on-line",
    "qrHint": "Escaneie para ver minha trajetória e meus projetos.",
    "application": "CV para candidaturas",
    "applicationKit": "Carta e e-mail de candidatura",
    "downloadPdf": "Baixar CV Harvard · 2 páginas",
    "viewTwo": "Ver CV Harvard de 2 páginas",
    "onePage": "1 página",
    "twoPages": "2 páginas",
    "cvView": "Currículo",
    "storyView": "Minha trajetória",
    "experienceTitle": "Experiência profissional",
    "eduTitle": "Formação acadêmica",
    "projectNav": "Projetos",
    "formatLabel": "Visualização do perfil",
    "langLabel": "Idioma",
    "expand": "Expandir tudo",
    "collapse": "Recolher tudo",
    "options": "Mais opções de currículo",
    "harvard": "Baixar CV Harvard",
    "downloadHarvard": "Baixar CV Harvard · PDF de 1 página",
    "shortLabel": "CV Harvard",
    "more": "Ver no currículo",
    "up": "Voltar ao topo",
    "printLabel": "Imprimir currículo",
    "back": "Voltar à minha trajetória",
    "resumeTitle": "Currículo profissional",
    "summaryTitle": "Perfil profissional",
    "recentExperience": "Experiência recente",
    "earlierExperience": "Experiência adicional",
    "appliedSkills": "Competências e ferramentas",
    "technicalSkills": "Outras ferramentas e formação",
    "languageTitle": "Idiomas",
    "appliedText": "Planejamento de rotas · Gestão de frotas · Balanceamento de cargas · Indicadores logísticos · Melhoria contínua",
    "technicalText": "Power BI · DAX · Power Query · Excel avançado · SQL · Python · SAP · Roadnet · Lean Six Sigma",
    "valueTitle": "Meu trabalho na Embol",
    "valueIntro": "Três exemplos de como uso dados para planejar e acompanhar as entregas.",
    "contributions": [
      [
        "Indicadores nacionais",
        "Padronizo os dados logísticos e crio painéis no Power BI para que os gestores acompanhem a distribuição no país."
      ],
      [
        "Rotas e cargas",
        "Ajudei a redefinir as áreas de atendimento e a equilibrar as cargas entre os centros de distribuição de La Paz e El Alto."
      ],
      [
        "Disponibilidade da frota",
        "Dimensionei a frota rural, programei viagens e implantei um calendário de manutenção preventiva."
      ]
    ],
    "projectsTitle": "Projetos de distribuição e pesquisa",
    "projectsIntro": "O planejamento de rotas faz parte da minha experiência na Embol e é o tema da minha pesquisa de mestrado.",
    "projects": [
      [
        "Embol S.A. · jun. — jul. 2025",
        "Balanceamento de rotas em La Paz e El Alto",
        "Ajudei a redistribuir as cargas e a redefinir as áreas de atendimento de acordo com a capacidade de cada centro de distribuição.",
        "Planejamento · análise de dados · frotas"
      ],
      [
        "UAGRM · Pesquisa de mestrado em desenvolvimento",
        "Roteirização dinâmica de última milha",
        "Investigo como usar Python e aprendizado de máquina para ajustar automaticamente as rotas na etapa final da entrega.",
        "Python · machine learning · última milha"
      ]
    ],
    "certificationsTitle": "Cursos e certificados selecionados",
    "certifications": [
      [
        "Estatística para análise de dados",
        "LinkedIn Learning",
        "ago. 2023"
      ],
      [
        "Fundamentos de big data",
        "LinkedIn Learning",
        "ago. 2023"
      ],
      [
        "Supply Chain: Gestão da Cadeia de Suprimentos",
        "Udemy",
        "Curso concluído"
      ],
      [
        "Excel Avançado para a Tomada de Decisões",
        "",
        ""
      ],
      [
        "Project 2019 e Project Online Professional essencial",
        "",
        ""
      ],
      [
        "Desenvolva Suas Habilidades em Gestão de Projetos",
        "",
        ""
      ],
      [
        "Fundamentos de Suporte Técnico",
        "",
        ""
      ]
    ],
    "residence": "La Paz, Bolívia",
    "availability": "Disponível para realocação ou trabalho remoto",
    "supplementaryTitle": "Formação complementar",
    "supplementaryTraining": "Excel Skills for Business · Macquarie University",
    "applicationCertifications": [
      [
        "Excel Avançado para a Tomada de Decisões",
        "",
        ""
      ],
      [
        "Project 2019 e Project Online Professional essencial",
        "",
        ""
      ],
      [
        "Estatística para análise de dados",
        "LinkedIn Learning",
        "ago. 2023"
      ],
      [
        "Fundamentos de big data",
        "LinkedIn Learning",
        "ago. 2023"
      ],
      [
        "Supply Chain: Gestão da Cadeia de Suprimentos",
        "Udemy",
        "Curso concluído"
      ]
    ]
  }
};
const companies=[
  "Embol S.A.",
  "Embol S.A.",
  "Embol S.A.",
  "Cervecería Boliviana Nacional",
  "Nutrimentos Maybo S.R.L.",
  "Arbitriumfx",
  "Universidad Católica Boliviana"
];
const institutions=[
  "Universidad Autónoma Gabriel René Moreno",
  "Universidad Católica Boliviana “San Pablo”",
  "Universidad Privada Boliviana"
];
const categories=[
  [
    "data",
    "operations"
  ],
  [
    "data",
    "operations"
  ],
  [
    "operations"
  ],
  [
    "data",
    "operations"
  ],
  [],
  [],
  [
    "data"
  ]
];
const chapterRoles=[
  [
    6,
    5,
    4
  ],
  [
    3,
    2
  ],
  [
    1
  ],
  [
    0
  ]
];
