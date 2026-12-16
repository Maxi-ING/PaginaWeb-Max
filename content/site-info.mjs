// El carrusel y los créditos comparten una única ficha por fotografía.
export const photos = [
  {
    id: 'muza', author: 'Carlos Muza',
    url: 'https://unsplash.com/photos/laptop-computer-on-glass-top-table-hpjSkU2UYSU',
    alt: ['Portátil con un panel de indicadores sobre una mesa de vidrio', 'Laptop displaying a dashboard on a glass table'],
  },
  {
    id: 'ried', author: 'Chris Ried',
    url: 'https://unsplash.com/photos/a-computer-screen-with-a-bunch-of-code-on-it-ieic5Tq8YMk',
    alt: ['Código de programación en un monitor', 'Source code on a computer monitor'],
  },
  {
    id: 'chesser', author: 'Luke Chesser',
    url: 'https://unsplash.com/photos/graphs-of-performance-analytics-on-a-laptop-screen-JKUTrJ4vK00',
    alt: ['Gráficos de rendimiento sobre un fondo oscuro', 'Performance charts on a dark screen'],
  },
];

export const infoPages = {
  privacy: { paths: ['privacidad', 'privacy'], title: ['Privacidad', 'Privacy'] },
  credits: { paths: ['creditos', 'credits'], title: ['Créditos y licencias', 'Credits and licenses'] },
};

export function siteInfo(id, t, email) {
  const mail = `<a href="mailto:${email}">${email}</a>`;
  const section = (title, body) => `<section><h2>${title}</h2><p>${body}</p></section>`;
  const content = id === 'privacy' ? [
    section(t('Quién responde por este sitio', 'Who runs this site'), t(
      `Soy Max Huaman Tocto, de Lima, Perú. Gestiono este portafolio y Academy. Puedes consultar su uso de datos en ${mail}. Para explorar el contenido y descargar el CV no necesitas una cuenta ni proporcionar datos de contacto.`,
      `I’m Max Huaman Tocto, based in Lima, Peru. I manage this portfolio and Academy. For privacy questions, contact ${mail}. You can browse and download my CV without an account or contact details.`,
    )),
    section(t('Preferencias y búsquedas', 'Preferences and searches'), t(
      'Si cambias el idioma o el tema, el navegador guarda tu elección en el almacenamiento local hasta que la cambies o borres los datos del sitio. Si valoras tus respuestas en Academy, se guardan en este navegador los identificadores de los temas, sus intervalos y las próximas fechas. Puedes borrarlos en Repaso activo. Las búsquedas se filtran en tu dispositivo. En Academy, el texto que escribes se guarda después de # en el enlace, por lo que puede aparecer en tu historial o en un enlace compartido. Evita escribir datos personales.',
      'When you change the language or theme, your browser saves your choice in local storage until you change it or clear site data. When you rate an answer in Academy, topic IDs, intervals and upcoming review dates are stored in this browser. You can clear them in Active review. Searches are filtered on your device. Academy puts new search text after # in the link, so it can appear in your history or shared links. Avoid entering personal details.',
    )),
    section(t('Alojamiento y enlaces externos', 'Hosting and external links'), t(
      'Vercel aloja el sitio y puede tratar datos técnicos como la dirección IP, la ruta y la hora de solicitud para entregar las páginas y proteger el servicio. El proveedor puede procesarlos fuera del Perú, incluso en Estados Unidos. La conservación de sus registros depende del servicio y de sus necesidades de seguridad. Consulta el <a href="https://vercel.com/legal/dpa">acuerdo de tratamiento de Vercel</a>. Este sitio no incorpora publicidad ni píxeles de seguimiento. Cuando abres un enlace externo, rige el aviso del sitio de destino.',
      'Vercel hosts the site and may process technical data such as your IP address, requested path and time to deliver pages and protect the service. It may process data outside Peru, including in the United States. Log retention depends on the service and its security needs. See <a href="https://vercel.com/legal/dpa">Vercel’s data processing agreement</a>. This site does not embed ads or tracking pixels. External sites have their own privacy notices.',
    )),
    section(t('Correo y derechos', 'Email and your rights'), t(
      `Escribir es opcional. El enlace de correo abre tu aplicación. Si envías un mensaje, recibo en Gmail tu dirección y el contenido para responder y dar seguimiento a tu consulta. Conservo la conversación mientras sea necesaria para atenderla o cumplir obligaciones legales. No la utilizo para publicidad. Para solicitar acceso, rectificación, cancelación u oposición al tratamiento de tus datos, escribe a ${mail} indicando tu solicitud. También puedes acudir a la <a href="https://www.gob.pe/anpd">Autoridad Nacional de Protección de Datos Personales</a>.`,
      `Email is optional. The link opens your mail app. If you send a message, I receive your address and message through Gmail to answer and follow up. I keep correspondence as long as needed to handle your inquiry or meet legal obligations. I do not use it for advertising. To request access, correction, deletion or to object to processing, write to ${mail} describing your request. You may also contact <a href="https://www.gob.pe/anpd">Peru’s data protection authority</a>.`,
    )),
  ] : [
    section(t('Trabajo y datos', 'Work and data'), t(
      'La mención de autoría cubre el contenido original de Max Huaman Tocto. Cada proyecto enlaza sus fuentes y cálculos. NexaMart y la limpieza de ventas usan datos simulados. El panel comercial utiliza Online Sales Dataset. La segmentación adapta <a href="https://doi.org/10.24432/C5CG6D">Online Retail II de D. Chen</a> con filtros y cálculos propios bajo <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.',
      'The copyright notice covers original content by Max Huaman Tocto. Each project links to its sources and calculations. NexaMart and the sales cleaning project use simulated data. The sales dashboard uses Online Sales Dataset. Customer segmentation applies filters and calculations to <a href="https://doi.org/10.24432/C5CG6D">D. Chen’s Online Retail II</a>, licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.',
    )),
    section(t('Fotografías de «Sobre mí»', 'About me photography'), t(
      'Imágenes ilustrativas adaptadas al formato de la página bajo la <a href="https://unsplash.com/license">licencia de Unsplash</a>. Las capturas de proyectos se presentan por separado.',
      'Illustrative photographs adapted to the page layout under the <a href="https://unsplash.com/license">Unsplash license</a>. Project screenshots are shown separately.',
    ) + ' ' + photos.map(p => `<a href="${p.url}">${p.author}</a>`).join(' · ')),
    section(t('Tipografía e iconos', 'Type and icons'), t(
      'Las fuentes locales <a href="/assets/fonts/fraunces-OFL.txt">Fraunces</a> y <a href="/assets/fonts/OFL.txt">Geist</a> se utilizan bajo SIL Open Font License 1.1. Iconos de <a href="/assets/Lucide.txt">Lucide</a> y <a href="/assets/SimpleIcons.md">Simple Icons</a>. Las marcas pertenecen a sus respectivos titulares.',
      'Local fonts <a href="/assets/fonts/fraunces-OFL.txt">Fraunces</a> and <a href="/assets/fonts/OFL.txt">Geist</a> use the SIL Open Font License 1.1. Icons from <a href="/assets/Lucide.txt">Lucide</a> and <a href="/assets/SimpleIcons.md">Simple Icons</a>. Trademarks belong to their respective owners.',
    )),
  ];
  return `<article class="wrap section info-page"><p class="eyebrow">Max Huaman Tocto · ${t('15 de diciembre de 2026', 'December 15, 2026')}</p><h1>${t(...infoPages[id].title)}<em>.</em></h1>${content.join('')}</article>`;
}
