const translationEntries = [
  ["Skip to content", "Ir para o conteúdo", "Ir al contenido"],
  ["About", "Sobre", "Sobre mí"],
  ["Background", "Trajetória", "Trayectoria"],
  ["Selected work", "Projetos", "Proyectos"],
  ["Image generation", "Geração de imagens", "Generación de imágenes"],
  ["Connect", "Contato", "Contacto"],
  ["Choose language", "Escolher idioma", "Elegir idioma"],
  ["Lucas Berruezo, back to top", "Lucas Berruezo, voltar ao início", "Lucas Berruezo, volver al inicio"],
  ["Main navigation", "Navegação principal", "Navegación principal"],
  ["Physics-trained.", "Formado em física.", "Formado en física."],
  ["AI-focused.", "Focado em IA.", "Centrado en IA."],
  ["I’m an AI technical director and physics master’s graduate. My work spans AI LangGraph R&D, ComfyUI and Python workflows, and immersive prototypes built with Unreal Engine 5 and Godot.", "Sou diretor técnico de IA e mestre em física. Meu trabalho abrange pesquisa e desenvolvimento em IA com LangGraph, fluxos em ComfyUI e Python e protótipos imersivos criados com Unreal Engine 5 e Godot.", "Soy director técnico de IA y máster en física. Mi trabajo abarca investigación y desarrollo de IA con LangGraph, flujos en ComfyUI y Python y prototipos inmersivos creados con Unreal Engine 5 y Godot."],
  ["Get to know me", "Conheça minha trajetória", "Conoce mi trayectoria"],
  ["See selected work", "Ver projetos", "Ver proyectos"],
  ["Portrait and profile highlights", "Retrato e destaques do perfil", "Retrato y aspectos destacados del perfil"],
  ["Portrait of Lucas Berruezo", "Retrato de Lucas Berruezo", "Retrato de Lucas Berruezo"],
  ["NOW", "ATUALMENTE", "ACTUALMENTE"],
  ["AI Technical Director · AI LangGraph R&D", "Diretor técnico de IA · P&D com LangGraph", "Director técnico de IA · I+D con LangGraph"],
  ["FOUNDATION", "FORMAÇÃO", "FORMACIÓN"],
  ["Master’s in Physics", "Mestrado em Física", "Máster en Física"],
  ["MEET LUCAS", "CONHEÇA LUCAS", "CONOCE A LUCAS"],
  ["01 / ABOUT ME", "01 / SOBRE MIM", "01 / SOBRE MÍ"],
  ["From physical systems to", "Dos sistemas físicos aos", "De los sistemas físicos a los"],
  ["intelligent ones.", "sistemas inteligentes.", "sistemas inteligentes."],
  ["My work combines a foundation in quantum physics with AI LangGraph R&D, hands-on AI development, and immersive technology.", "Meu trabalho une uma base em física quântica à pesquisa e desenvolvimento com LangGraph, à prática em IA e às tecnologias imersivas.", "Mi trabajo combina una base en física cuántica con investigación y desarrollo en LangGraph, desarrollo práctico de IA y tecnología inmersiva."],
  ["At MCSA, I work in AI technical direction and LangGraph research and development. My experience at IMxr includes owning the AI area, creating purpose-built ComfyUI and Python workflows, and developing prototypes with Unreal Engine 5 and Godot, drawing on VR and the 3D art pipeline.", "Na MCSA, atuo na direção técnica de IA e em pesquisa e desenvolvimento com LangGraph. Na IMxr, liderei a área de IA, criei fluxos de trabalho específicos com ComfyUI e Python e desenvolvi protótipos com Unreal Engine 5 e Godot, aplicando experiência em realidade virtual e no pipeline de arte 3D.", "En MCSA trabajo en dirección técnica de IA y en investigación y desarrollo con LangGraph. En IMxr dirigí el área de IA, creé flujos de trabajo específicos con ComfyUI y Python y desarrollé prototipos con Unreal Engine 5 y Godot, aplicando experiencia en realidad virtual y en el flujo de arte 3D."],
  ["My physics research includes quantum optics and international publications. I enjoy turning new technology into practical, testable ideas.", "Minha pesquisa em física inclui óptica quântica e publicações internacionais. Gosto de transformar novas tecnologias em ideias práticas que possam ser testadas.", "Mi investigación en física incluye óptica cuántica y publicaciones internacionales. Me gusta convertir nuevas tecnologías en ideas prácticas que se puedan poner a prueba."],
  ["ROLE", "FUNÇÃO", "FUNCIÓN"],
  ["ORGANIZATION", "ORGANIZAÇÃO", "ORGANIZACIÓN"],
  ["LOCATION", "LOCALIZAÇÃO", "UBICACIÓN"],
  ["Belo Horizonte, Brazil", "Belo Horizonte, Brasil", "Belo Horizonte, Brasil"],
  ["EDUCATION", "FORMAÇÃO", "FORMACIÓN"],
  ["Master’s in Physics · UFMG", "Mestrado em Física · UFMG", "Máster en Física · UFMG"],
  ["Explore my professional profile", "Ver meu perfil profissional", "Ver mi perfil profesional"],
  ["02 / BACKGROUND", "02 / TRAJETÓRIA", "02 / TRAYECTORIA"],
  ["The path", "A trajetória", "El camino"],
  ["behind the work.", "por trás do trabalho.", "detrás del trabajo."],
  ["Research, generative AI, real-time engines and immersive prototyping.", "Pesquisa, IA generativa, motores em tempo real e prototipagem imersiva.", "Investigación, IA generativa, motores en tiempo real y prototipos inmersivos."],
  ["01 / CURRENT", "01 / ATUAL", "01 / ACTUAL"],
  ["AI LangGraph R&D at MCSA", "P&D em IA com LangGraph na MCSA", "I+D de IA con LangGraph en MCSA"],
  ["AI technical direction and research and development with LangGraph at Marcelo Candiotto Sociedade de Advogados.", "Direção técnica de IA e pesquisa e desenvolvimento com LangGraph na Marcelo Candiotto Sociedade de Advogados.", "Dirección técnica de IA e investigación y desarrollo con LangGraph en Marcelo Candiotto Sociedade de Advogados."],
  ["02 / IMMERSIVE R&D", "02 / P&D IMERSIVO", "02 / I+D INMERSIVO"],
  ["At IMxr, developed prototypes and proofs of concept with real-time engines, VR, and the 3D art pipeline.", "Na IMxr, desenvolvi protótipos e provas de conceito com motores em tempo real, realidade virtual e o pipeline de arte 3D.", "En IMxr desarrollé prototipos y pruebas de concepto con motores en tiempo real, realidad virtual y el flujo de arte 3D."],
  ["03 / PHYSICS", "03 / FÍSICA", "03 / FÍSICA"],
  ["Quantum optics research", "Pesquisa em óptica quântica", "Investigación en óptica cuántica"],
  ["BSc (2013) and MSc (2017) in Physics at UFMG. My master’s thesis studied single-photon counting with CCDs in quantum optics experiments.", "Graduação (2013) e mestrado (2017) em Física pela UFMG. Minha dissertação estudou a contagem de fótons individuais com CCDs em experimentos de óptica quântica.", "Grado (2013) y máster (2017) en Física por la UFMG. Mi tesis de máster estudió el conteo de fotones individuales con CCD en experimentos de óptica cuántica."],
  ["04 / GAME DEVELOPMENT", "04 / DESENVOLVIMENTO DE JOGOS", "04 / DESARROLLO DE VIDEOJUEGOS"],
  ["Beyond the lab", "Além do laboratório", "Más allá del laboratorio"],
  ["Specialization in Electronic Game Development at UFRN (2021), connecting technical research with interactive experiences.", "Especialização em Desenvolvimento de Jogos Eletrônicos pela UFRN (2021), conectando pesquisa técnica a experiências interativas.", "Especialización en Desarrollo de Videojuegos en la UFRN (2021), que conecta la investigación técnica con experiencias interactivas."],
  ["TOOLS & FIELDS", "FERRAMENTAS E ÁREAS", "HERRAMIENTAS Y ÁREAS"],
  ["LangGraph · ComfyUI · Python · Generative AI · Unreal Engine 5 · Godot · Virtual Reality · 3D art pipeline", "LangGraph · ComfyUI · Python · IA generativa · Unreal Engine 5 · Godot · Realidade virtual · Pipeline de arte 3D", "LangGraph · ComfyUI · Python · IA generativa · Unreal Engine 5 · Godot · Realidad virtual · Flujo de arte 3D"],
  ["LANGUAGES", "IDIOMAS", "IDIOMAS"],
  ["Portuguese", "Português", "Portugués"],
  ["native", "nativo", "nativo"],
  ["English", "Inglês", "Inglés"],
  ["· English", "· Inglês", "· Inglés"],
  ["advanced / IELTS C1", "avançado / IELTS C1", "avanzado / IELTS C1"],
  ["Spanish", "Espanhol", "Español"],
  ["· Spanish", "· Espanhol", "· Español"],
  ["intermediate", "intermediário", "intermedio"],
  ["Mandarin", "Mandarim", "Mandarín"],
  ["· Mandarin", "· Mandarim", "· Mandarín"],
  ["intermediate / HSK III", "intermediário / HSK III", "intermedio / HSK III"],
  ["SELECTED PUBLICATIONS", "PUBLICAÇÕES SELECIONADAS", "PUBLICACIONES SELECCIONADAS"],
  ["03 / SELECTED WORK", "03 / PROJETOS", "03 / PROYECTOS"],
  ["Ideas made", "Ideias que ganham", "Ideas que cobran"],
  ["interactive.", "interatividade.", "vida interactiva."],
  ["Explore an abstract AI network and three live simulations. Enlarge any experience for a closer look.", "Explore uma rede abstrata de IA e três simulações ao vivo. Amplie qualquer experiência para ver mais de perto.", "Explora una red abstracta de IA y tres simulaciones en vivo. Amplía cualquier experiencia para verla de cerca."],
  ["Three live simulations running together. Enlarge any one to explore its controls.", "Três simulações ao vivo funcionando juntas. Amplie qualquer uma para explorar seus controles.", "Tres simulaciones en vivo funcionando a la vez. Amplía cualquiera para explorar sus controles."],
  ["THREE LIVE SIMULATIONS", "TRÊS SIMULAÇÕES AO VIVO", "TRES SIMULACIONES EN VIVO"],
  ["PAGE FRAME RATE", "TAXA DE QUADROS DA PÁGINA", "FOTOGRAMAS DE LA PÁGINA"],
  ["FPS", "FPS", "FPS"],
  ["Enlarge", "Ampliar", "Ampliar"],
  ["Close", "Fechar", "Cerrar"],
  ["Enlarge Neural Flow", "Ampliar Neural Flow", "Ampliar Neural Flow"],
  ["Neural Flow abstract AI network animation", "Animação Neural Flow de rede abstrata de IA", "Animación Neural Flow de red abstracta de IA"],
  ["Animated neural network", "Rede neural animada", "Red neuronal animada"],
  ["FEATURED / AI VISUALIZATION", "DESTAQUE / VISUALIZAÇÃO DE IA", "DESTACADO / VISUALIZACIÓN DE IA"],
  ["GENERATIVE ANIMATION", "ANIMAÇÃO GENERATIVA", "ANIMACIÓN GENERATIVA"],
  ["Green signals travel along straight branching connections, taking a different route through the network each time. Remix the connections to create a new pattern.", "Sinais verdes percorrem conexões retas e ramificadas, seguindo caminhos diferentes pela rede a cada vez. Reorganize as conexões para criar um novo padrão.", "Señales verdes recorren conexiones rectas y ramificadas, tomando rutas diferentes por la red cada vez. Reorganiza las conexiones para crear un patrón nuevo."],
  ["Enlarge Orbital Field", "Ampliar Orbital Field", "Ampliar Orbital Field"],
  ["Enlarge Watermill Laboratory", "Ampliar Watermill Laboratory", "Ampliar Watermill Laboratory"],
  ["Enlarge Axiom Fractal", "Ampliar Axiom Fractal", "Ampliar Axiom Fractal"],
  ["Orbital Field interactive simulation", "Simulação interativa Orbital Field", "Simulación interactiva Orbital Field"],
  ["Watermill Laboratory interactive simulation", "Simulação interativa Watermill Laboratory", "Simulación interactiva Watermill Laboratory"],
  ["Axiom Fractal interactive simulation", "Simulação interativa Axiom Fractal", "Simulación interactiva Axiom Fractal"],
  ["01 / GRAVITY", "01 / GRAVIDADE", "01 / GRAVEDAD"],
  ["02 / HYDRAULICS", "02 / HIDRÁULICA", "02 / HIDRÁULICA"],
  ["03 / GEOMETRY", "03 / GEOMETRIA", "03 / GEOMETRÍA"],
  ["LIVE SIMULATION", "SIMULAÇÃO AO VIVO", "SIMULACIÓN EN VIVO"],
  ["Change cursor gravity and watch thousands of orbiting bodies shift.", "Altere a gravidade do cursor e observe milhares de corpos em órbita mudarem de trajetória.", "Cambia la gravedad del cursor y observa cómo se desplazan miles de cuerpos en órbita."],
  ["Reshape water flow and observe a wheel and generator respond.", "Modifique o fluxo da água e observe a resposta da roda e do gerador.", "Modifica el flujo del agua y observa la respuesta de la rueda y el generador."],
  ["Steer through a three-dimensional fractal world.", "Navegue por um mundo fractal tridimensional.", "Navega por un mundo fractal tridimensional."],
  ["Open separately ↗", "Abrir separadamente ↗", "Abrir por separado ↗"],
  ["04 / IMAGE GENERATION", "04 / GERAÇÃO DE IMAGENS", "04 / GENERACIÓN DE IMÁGENES"],
  ["ComfyUI in", "ComfyUI na", "ComfyUI en"],
  ["practice.", "prática.", "práctica."],
  ["I design and maintain purpose-built ComfyUI workflows, using Python to turn generative AI into a flexible visual production process. My work ranges from controlled portrait edits and image remastering to concept scenes and polished outputs.", "Crio e mantenho fluxos de trabalho específicos em ComfyUI, usando Python para transformar IA generativa em um processo visual flexível. Meu trabalho vai de edições controladas de retratos e remasterização de imagens a cenas conceituais e resultados refinados.", "Diseño y mantengo flujos de trabajo específicos en ComfyUI y uso Python para convertir la IA generativa en un proceso visual flexible. Mi trabajo abarca desde la edición controlada de retratos y la remasterización de imágenes hasta escenas conceptuales y resultados pulidos."],
  ["The selection changes automatically; explore the full board for more image generation work.", "A seleção muda automaticamente; explore o painel completo para ver mais trabalhos de geração de imagens.", "La selección cambia automáticamente; explora el tablero completo para ver más trabajos de generación de imágenes."],
  ["Show next image", "Mostrar próxima imagem", "Mostrar imagen siguiente"],
  ["View Image Generation on Milanote ↗", "Ver geração de imagens no Milanote ↗", "Ver generación de imágenes en Milanote ↗"],
  ["AI-generated visual from Lucas Berruezo’s portfolio board", "Imagem gerada por IA do portfólio de Lucas Berruezo", "Imagen generada por IA del portafolio de Lucas Berruezo"],
  ["Photorealistic interior generated from a structural reference", "Interior fotorrealista gerado a partir de uma referência estrutural", "Interior fotorrealista generado a partir de una referencia estructural"],
  ["Selected image generation work", "Trabalho selecionado de geração de imagens", "Trabajo seleccionado de generación de imágenes"],
  ["05 / CONNECT", "05 / CONTATO", "05 / CONTACTO"],
  ["Let’s compare", "Vamos trocar", "Compartamos"],
  ["notes.", "ideias.", "ideas."],
  ["Interested in AI, physics, immersive technology or a good problem to work through? Get in touch.", "Interessa-se por IA, física, tecnologia imersiva ou por um bom problema para resolver? Entre em contato.", "¿Te interesan la IA, la física, la tecnología inmersiva o un buen problema por resolver? Ponte en contacto."],
  ["Send an email", "Enviar um e-mail", "Enviar un correo"],
  ["Connect on LinkedIn", "Conectar no LinkedIn", "Conectar en LinkedIn"],
  ["Physics · AI · Exploration", "Física · IA · Exploração", "Física · IA · Exploración"],
  ["Back to top ↑", "Voltar ao início ↑", "Volver arriba ↑"],
  ["Lucas Berruezo — AI Research and Immersive Technology", "Lucas Berruezo — Pesquisa em IA e Tecnologia Imersiva", "Lucas Berruezo — Investigación en IA y Tecnología Inmersiva"],
  ["Lucas Paresqui Berruezo — AI researcher and developer, ComfyUI specialist, immersive technology prototyper and physics master's graduate.", "Lucas Paresqui Berruezo — pesquisador e desenvolvedor de IA, especialista em ComfyUI, prototipagem imersiva e mestre em física.", "Lucas Paresqui Berruezo — investigador y desarrollador de IA, especialista en ComfyUI, prototipos inmersivos y máster en física."]
];

const translationMap = new Map(translationEntries.map(([en, pt, es]) => [en, { pt, es }]));
const textNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (translationMap.has(node.nodeValue.trim())) textNodes.push([node, node.nodeValue, node.nodeValue.trim()]);
}
const attributes = [];
for (const element of document.querySelectorAll('[aria-label], [alt], [title], meta[name="description"]')) {
  for (const name of ['aria-label', 'alt', 'title', 'content']) {
    const original = element.getAttribute(name);
    if (original && translationMap.has(original)) attributes.push([element, name, original]);
  }
}
const originalTitle = document.title;
let activeLanguage = 'en';

function translate(key) {
  return translationMap.get(key)?.[activeLanguage] || key;
}

function setLanguage(language) {
  activeLanguage = ['en', 'pt', 'es'].includes(language) ? language : 'en';
  document.documentElement.lang = activeLanguage === 'pt' ? 'pt-BR' : activeLanguage;
  for (const [node, original, key] of textNodes) {
    if (node.isConnected) node.nodeValue = original.replace(key, translate(key));
  }
  for (const [element, name, original] of attributes) {
    element.setAttribute(name, translate(original));
  }
  document.title = translate(originalTitle);
  document.querySelectorAll('[data-language]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === activeLanguage));
  });
  try { localStorage.setItem('portfolio-language', activeLanguage); } catch {}
  window.dispatchEvent(new CustomEvent('portfolio-language-change', { detail: { language: activeLanguage } }));
}

window.portfolioI18n = { translate, get language() { return activeLanguage; } };
document.querySelectorAll('[data-language]').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});
let savedLanguage = 'en';
try { savedLanguage = localStorage.getItem('portfolio-language') || 'en'; } catch {}
setLanguage(savedLanguage);
