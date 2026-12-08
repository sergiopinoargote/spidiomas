// Emoji ilustrativo para cada palabra del vocabulario, a partir de su traducción al español.
// Funciones puras: sin DOM, para poder probarlas en Node.
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.WordEmoji = api;
})(typeof self !== "undefined" ? self : globalThis, function () {
  // Se evalúan en orden: las frases concretas van antes que las palabras sueltas.
  // El texto se compara en minúsculas y sin tildes ("mañana" -> "manana").
  const RULES = [
    // Saludos y cortesía
    [/buenas noches|esta noche|anoche|por la noche|irse a la cama/, "🌙"],
    [/buenas tardes|por la tarde|tarde\/noche|saludo desde el mediodia/, "🌇"],
    [/buenos dias|buen dia|saludo de la manana|por la manana|manana \(parte|la manana|turno de manana/, "🌅"],
    [/hasta luego|hasta pronto|adios|chao|despedida/, "👋"],
    [/\bhola\b|saludo/, "👋"],
    [/encantad|mucho gusto|al conocer a alguien|con (mucho )?gusto/, "🤝"],
    [/muchas gracias|gracias|agradecimiento/, "🙏"],
    [/de nada/, "😊"],
    [/por favor|peticion|forma cortes|quisiera|queria/, "🙏"],
    [/disculp|perdon|lo siento/, "🙇"],
    [/como estas?|como esta|estas bien|estoy bien|ellos\/as estan bien|muy bien|\bbien\b/, "🙂"],
    [/regular|asi asi/, "😐"],
    [/como te llamas|como se llama|me llamo|mi nombre|nos llamamos|se llama|forma habitual de decir tu nombre|identificarte|pregunta informal por el nombre/, "📛"],
    [/apellid/, "🪪"],
    [/\bnombre\b/, "📛"],
    [/de donde|vengo de|origen|procedencia|ser \/ venir de/, "🌍"],
    [/puede repetir|repit|otra vez|una vez mas/, "🔁"],
    [/no he entendido|entender/, "🤔"],
    [/mas despacio|despacio|menor velocidad/, "🐢"],
    [/como se escribe|deletrear|decir las letras|letras de una palabra/, "🔤"],
    [/abecedario|alfabeto|\bletra\b|caracteres/, "🔤"],

    // Preguntas
    [/a que hora|que hora|son las|es la hora|en punto|a las |las ocho|indicacion horaria|momento del dia/, "🕗"],
    [/cuanto cuesta|cuesta|precio|importe|costar|cantidad de dinero/, "🏷️"],
    [/cuantos anos|que edad|anos de edad|pregunta por la edad|de poca edad/, "🎂"],
    [/donde esta|\bdonde\b|ubicacion/, "📍"],
    [/\bcuando\b|que dia del mes|dia del mes|\bfecha\b/, "📅"],
    [/\bcuanto|cantidad\b/, "🔢"],
    [/a que te dedicas|dedicarse/, "💼"],
    [/que tiempo hace|tiempo \(atmosferico\)/, "🌤️"],
    [/^como$|^que$|pregunta/, "❓"],

    // Personas y familia
    [/abuela/, "👵"],
    [/abuelo/, "👴"],
    [/mis padres|\bpadres\b|familia|parentesco|pariente|familiar|arbol familiar|reagrupacion/, "🫂"],
    [/madre|mama|mujer que tiene hijos/, "👩"],
    [/padre|papa/, "👨"],
    [/hermana/, "👧"],
    [/hermano|hijo o hija de los mismos padres/, "👦"],
    [/\bhija\b/, "👧"],
    [/hijo|nino|infancia/, "🧒"],
    [/espos[ao]|casad|matrimonio/, "💍"],
    [/companero|convivencia|juntos|vecin/, "🤝"],
    [/\bjoven\b/, "🧑"],
    [/\b(yo|tu|usted|el es|soy|nosotros|vosotros|persona)\b/, "🧍"],

    // Profesiones y estudios
    [/\bmedic[oa]\b|doctor|profesional de la medicina/, "🧑‍⚕️"],
    [/enfermer/, "🧑‍⚕️"],
    [/profesor|maestr/, "🧑‍🏫"],
    [/estudiante|persona que cursa estudios/, "🧑‍🎓"],
    [/cociner/, "🧑‍🍳"],
    [/camarer/, "🧑‍🍳"],
    [/mensajero|repartir|entrega|envio|enviar/, "🚚"],
    [/empleado|auxiliar de oficina|ayudante|responsable/, "🧑‍💼"],
    [/oficina|lugar de trabajo administrativo|empresa/, "🏢"],
    [/entrevista|experiencia laboral/, "🤝"],
    [/turno|horario|disponib/, "🗓️"],
    [/trabaj|profesion|jornada/, "💼"],
    [/escuela|jardin infantil|curso|clase|formacion/, "🏫"],
    [/biblioteca/, "📚"],
    [/estudi|aprend/, "📖"],
    [/\bleer?\b|lectura|\blea\b|libro|texto escrito/, "📖"],
    [/escrib|rellenar|formulario|solicitud/, "📝"],
    [/firma/, "✍️"],
    [/escuchar musica|musica/, "🎵"],
    [/escuchar/, "👂"],
    [/hablar|decir|hablo|opinion|argumento|explicar|describir/, "🗣️"],

    // Idiomas y países
    [/japon|yen/, "🇯🇵"],
    [/china|chino|yuan/, "🇨🇳"],
    [/espan/, "🇪🇸"],
    [/brasil|reales/, "🇧🇷"],
    [/portugu/, "🇵🇹"],
    [/frances/, "🇫🇷"],
    [/aleman/, "🇩🇪"],
    [/ingles|libra/, "🇬🇧"],
    [/india|indio|hindi/, "🇮🇳"],
    [/egipto|arabe/, "🇪🇬"],
    [/idioma|lengua/, "🗣️"],
    [/nacionalidad|gentilicio|pais|territorio/, "🌍"],
    [/capital|region|ciudad|afueras|barrio/, "🏙️"],

    // Números, dinero y tiempo
    [/telefono|movil|llamada|llamar|contestador|numero para llamar/, "📱"],
    [/correo electronico|mensajes digitales|mensaje/, "✉️"],
    [/codigo postal|direccion/, "🏠"],
    [/cero|numero que no anade/, "0️⃣"],
    [/uno, dos|seis, siete|numeros del uno/, "🔢"],
    [/\bdiez\b/, "🔟"],
    [/\b(un|uno|una)( \(|$)/, "1️⃣"],
    [/\bdos\b/, "2️⃣"],
    [/\btres\b/, "3️⃣"],
    [/\bocho\b/, "8️⃣"],
    [/numero|cifra|dieciocho|veinte|cien|mil|millon|decenas|novecientos/, "🔢"],
    [/euro|unidad monetaria/, "💶"],
    [/dolar/, "💵"],
    [/tarjeta sanitaria/, "🪪"],
    [/tarjeta/, "💳"],
    [/efectivo|dinero|ahorrar|invertir|presupuesto|anticipo|reembolso|pension/, "💵"],
    [/cuenta|recibo/, "🧾"],
    [/barato|poco dinero/, "🪙"],
    [/\bcaro/, "💎"],
    [/cumpleanos/, "🎂"],
    [/fin de semana|sabado|vacaciones/, "🏖️"],
    [/lunes|martes|viernes|dias de la semana|semana|primer dia laborable/, "📅"],
    [/enero|mayo|\bmes\b|primer mes/, "🗓️"],
    [/primavera/, "🌸"],
    [/verano|calor|temperatura es alta|soleado|buen tiempo/, "☀️"],
    [/otono/, "🍂"],
    [/frio|invierno|temperatura es baja/, "🥶"],
    [/llov|lluev|lluvia/, "🌧️"],
    [/tormenta/, "⛈️"],
    [/ayer|dia anterior|pasado|recuerdo|recordar|historia/, "⏪"],
    [/manana|dia siguiente|futuro|semana que viene|a largo plazo|plazo/, "⏩"],
    [/\bhoy\b|dia en curso|ahora/, "📆"],
    [/siempre|todos los dias|cada dia|diariamente|normalmente|a menudo|habito|todas las ocasiones/, "🔄"],
    [/a veces|algunas ocasiones|quiza/, "🤷"],
    [/retras|\btarde\b|esperar|esperando|paciencia/, "⏳"],
    [/reloj|\bhora\b|tiempo|duracion|despues|mientras|primero|al final|por fin/, "⏰"],

    // Casa
    [/almohada|sabanas|ropa de cama/, "🛏️"],
    [/dormitorio|habitacion destinada a dormir|habitacion doble|\bhabitacion$|una habitacion|la habitacion/, "🛏️"],
    [/bano|ducha|lavabo/, "🚿"],
    [/toalla|pieza de tela para secarse/, "🧺"],
    [/cocina \/ cocinar|cocinar|hervir|olla|preparar|mezclar|receta$|la receta$/, "🍳"],
    [/cocina|donde se preparan alimentos|fregadero|lavavajillas/, "🍽️"],
    [/escritorio/, "🖥️"],
    [/\bmesa\b|mueble con una superficie/, "🪑"],
    [/silla|asiento/, "🪑"],
    [/ventana|ventanilla/, "🪟"],
    [/puerta/, "🚪"],
    [/llave/, "🔑"],
    [/balcon|patio|jardin|parque|campo/, "🌳"],
    [/alquil|inmobiliaria|amueblado|alojamiento|residencia/, "🏘️"],
    [/apartamento|edificio/, "🏢"],
    [/casa|hogar|vivienda/, "🏠"],
    [/aspiradora|limpi|quitar el polvo|ordenar/, "🧹"],
    [/basura|residuo|vaciar|reutilizar|contaminacion|envase/, "♻️"],
    [/dormir/, "😴"],
    [/despertarse|levantarse|salir de la cama/, "⏰"],
    [/cansad|necesit\w* descansar|descansar/, "🥱"],

    // Ciudad y transporte
    [/estacion de metro|\bmetro\b|tren urbano/, "🚇"],
    [/autobus|vehiculo de transporte colectivo/, "🚌"],
    [/estacion|anden|donde paran trenes/, "🚉"],
    [/\btren\b/, "🚆"],
    [/bicicleta/, "🚲"],
    [/billete|taquilla/, "🎫"],
    [/equipaje|bolso|mochila/, "🧳"],
    [/viaj|recorrido|desplaz|ir en|medio de transporte|transbordo/, "🧭"],
    [/a la derecha|lado derecho|\bderecha\b/, "➡️"],
    [/a la izquierda|lado izquierdo|\bizquierda\b/, "⬅️"],
    [/todo recto|sin cambiar de direccion|delante|adelante|seguir/, "⬆️"],
    [/girar/, "↪️"],
    [/cruce|esquina|cruzar|donde se encuentran dos calles/, "🚦"],
    [/puente/, "🌉"],
    [/calle|plaza|espacio publico|kilometro/, "🛣️"],
    [/cerca|al lado|poca distancia|\baqui\b/, "📍"],
    [/lejos|\balli\b/, "🔭"],
    [/encima|arriba|sobre|posicion superior/, "🔼"],
    [/debajo|posicion inferior/, "🔽"],
    [/dentro|\ben\b \/|en \/ dentro/, "📦"],
    [/lleg/, "🛬"],
    [/salida|\bsale\b|salir/, "🛫"],
    [/hospital|centro medico|servicio sanitario|consulta/, "🏥"],
    [/farmacia|donde se venden medicamentos/, "💊"],
    [/banco/, "🏦"],
    [/museo/, "🏛️"],
    [/ayuntamiento|extranjeria/, "🏛️"],
    [/supermercado|mercado|tienda|comprar|consumo/, "🛒"],
    [/cine|pelicula|obra audiovisual|dibujos animados|personaje|trama/, "🎬"],
    [/bar \/ cafeteria|cafeteria/, "☕"],

    // Comida y bebida
    [/cafe|bebida caliente/, "☕"],
    [/\bte\b/, "🍵"],
    [/agua|liquido transparente/, "💧"],
    [/zumo|bebida hecha con fruta/, "🧃"],
    [/leche/, "🥛"],
    [/vaso|taza|beber/, "🥤"],
    [/panecillo de queso|queso/, "🧀"],
    [/\bpan\b|alimento horneado|harina|masa/, "🍞"],
    [/manzana/, "🍎"],
    [/fruta|alimento que producen muchas plantas/, "🍓"],
    [/arroz/, "🍚"],
    [/fideos/, "🍜"],
    [/sushi/, "🍣"],
    [/azucar|sustancia dulce/, "🍬"],
    [/desayun|primera comida/, "🥐"],
    [/menu|carta|lista de platos/, "📋"],
    [/rico|delicioso/, "😋"],
    [/cuchara/, "🥄"],
    [/ingrediente|kilo|unidad de peso|cortar|escurrir|anadir/, "⚖️"],
    [/com[ie]|almorzar|alimento|tomar/, "🍽️"],

    // Ropa y compras
    [/camiseta|camisa/, "👕"],
    [/pantalon/, "👖"],
    [/vestido/, "👗"],
    [/\bropa\b|tela|talla/, "👚"],
    [/paquete|sello|remitente|destinatario/, "📦"],
    [/azul|rojo/, "🎨"],

    // Salud
    [/dolor de cabeza/, "🤕"],
    [/fiebre/, "🤒"],
    [/\btos\b|resfriado|garganta/, "🤧"],
    [/espalda|cuerpo|dolor/, "🩹"],
    [/medic|pastilla|antibiotico|jarabe|dosis|prescripcion|receta medica|desinfectante/, "💊"],
    [/bienestar|sentirse mejor|mejorar/, "💪"],

    // Ocio y acciones
    [/hacer deporte/, "🏃"],
    [/nadar/, "🏊"],
    [/bailar/, "💃"],
    [/fiesta|celebr|festividad|sorpresa/, "🎉"],
    [/juguete|muneca|pelota|escondite|esconder/, "🧸"],
    [/gato/, "🐱"],
    [/foto/, "📷"],
    [/arbol/, "🌳"],
    [/fuego/, "🔥"],
    [/ruido/, "🔊"],
    [/caminar|\bir\b|\bvoy\b|\bfui\b|vaya|volver/, "🚶"],
    [/\bvi\b|mirar|\bver\b|visit/, "👀"],
    [/gust|preferir|querer|quiero|deseo|echar de menos/, "❤️"],
    [/feliz|satisfecho|reir|divert|simpatic|amable|agradable/, "😄"],
    [/tranquil/, "😌"],
    [/preocupacion/, "😟"],
    [/ocupad/, "📌"],
    [/ayud/, "🆘"],
    [/prohibido/, "🚫"],
    [/permiso|puedo|se puede|poder|puede/, "✅"],
    [/documento|certificado|expediente|copia|requisito/, "📄"],
    [/buscar|busqueda|encontr/, "🔍"],
    [/cita|reserv/, "📅"],
    [/grande|alto|gran estatura|mayor/, "📏"],
    [/pequen|bajo|poca estatura|un poco|cantidad pequena/, "🤏"],
    [/bonit/, "✨"],
    [/abr[ei]|abierto/, "🔓"],
    [/acuerdo|confirmar|\bsi\b/, "👍"],
    [/^no\b|\bsin\b|ausencia/, "🚫"],
    [/tambien|ademas|mucho|otro/, "➕"],
    [/tener|poseer|necesit|deber|obligacion/, "🫴"],
    [/vivir|vivo|residir/, "🏡"],
    [/hacer|\bhice\b|usa|uso/, "🛠️"],
    [/empezar/, "▶️"],
    [/terminar/, "🏁"],
    [/objetivo|meta|lograr|proyecto|prioridad/, "🎯"],
    [/decision|elegir|eleccion|alternativa|posibilidad|propuesta/, "🔀"],
    [/saber|consejo|recomendar|experiencia|habilidad/, "💡"]
  ];

  // Emoji del tema, para las palabras abstractas sin ilustración propia.
  const THEMES = [
    [/saludos|greetings|encuentros|chegadas/, "👋"],
    [/datos|details|identidade|contact|contatti/, "🪪"],
    [/famil|family|infanzia|memories/, "🫂"],
    [/work|lavoro|estudios|etudes|rutina|rotina|istruzioni|instructions/, "💼"],
    [/casa|home|maison/, "🏠"],
    [/travel|transporte|ciudad|cidade|citta|city/, "🚌"],
    [/shopping|compras|comida|repas|achats|requests|condizionale/, "🛒"],
    [/health|salute|wellbeing/, "🩺"],
    [/stories|storia|planes|planos|freizeit|loisirs|futuro|future|experiences/, "📖"],
    [/opinions|community/, "🗣️"]
  ];

  const DEFAULT_EMOJI = "💬";

  function normalize(text) {
    return String(text ?? "")
      .toLocaleLowerCase("es")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[¿?¡!…]/g, "")
      .trim();
  }

  function forUnit(unitId) {
    const id = normalize(unitId);
    const theme = THEMES.find(([pattern]) => pattern.test(id));
    return theme ? theme[1] : DEFAULT_EMOJI;
  }

  // Devuelve { emoji, exact }: exact indica si ilustra la palabra o solo su tema.
  function lookup(translation, unitId) {
    const text = normalize(translation);
    if (text) {
      const rule = RULES.find(([pattern]) => pattern.test(text));
      if (rule) return { emoji: rule[1], exact: true };
    }
    return { emoji: forUnit(unitId), exact: false };
  }

  function forWord(translation, unitId) {
    return lookup(translation, unitId).emoji;
  }

  // Ruta de la ilustración 3D (Fluent Emoji de Microsoft, licencia MIT) o null si no hay.
  // Las banderas no están en ese paquete: se muestran con el emoji del sistema.
  function imagePath(emoji) {
    const points = [...String(emoji ?? "")]
      .map((char) => char.codePointAt(0))
      .filter((point) => point !== 0xfe0f);
    if (!points.length || points.some((point) => point >= 0x1f1e6 && point <= 0x1f1ff)) return null;
    return `./assets/emoji/${points.map((point) => point.toString(16)).join("-")}.png`;
  }

  // Escena animada de cada tema (assets/scenes/*.svg, generadas con scripts/build-scenes.py).
  const SCENES = [
    [/saludos|greetings|encuentros|chegadas/, "saludos", "Dos personas se saludan con la mano"],
    [/datos|details|identidade|contact|contatti/, "datos", "Una persona se presenta junto a su documento de identidad"],
    [/famil|family|infanzia|memories/, "familia", "Una familia con una niña delante de su casa"],
    [/work|lavoro|estudios|etudes|rutina|rotina|istruzioni|instructions/, "trabajo", "Una persona trabaja en su escritorio con un portátil"],
    [/casa|home|maison/, "casa", "Una persona enseña su casa, con un árbol y un sofá"],
    [/travel|transporte|ciudad|cidade|citta|city/, "transporte", "Un autobús llega a la parada donde espera una persona"],
    [/shopping|compras|comida|repas|achats|requests|condizionale/, "compras", "Una persona compra fruta en un puesto del mercado"],
    [/stories|storia|planes|planos|freizeit|loisirs|futuro|future|experiences/, "historias", "Una persona lee un libro y recuerda un viaje y una fecha"]
  ];

  // Devuelve { src, alt } o null si el tema no tiene escena.
  function sceneFor(unitId) {
    const id = normalize(unitId);
    const scene = SCENES.find(([pattern]) => pattern.test(id));
    return scene ? { src: `./assets/scenes/${scene[1]}.svg`, alt: scene[2] } : null;
  }

  return { forWord, forUnit, lookup, normalize, imagePath, sceneFor, RULES, THEMES, SCENES };
});
