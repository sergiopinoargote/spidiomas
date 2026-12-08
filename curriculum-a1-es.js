function createSpanishLesson(spec) {
  const [, grammar, choice, fill, dialogue, production] = spec.steps;
  return {
    id: spec.id,
    title: spec.title,
    minutes: 6,
    objective: spec.objective,
    vocabulary: spec.vocabulary.map(([target, translation, exampleTarget, exampleTranslation]) => ({
      target, translation, exampleTarget, exampleTranslation
    })),
    steps: [
      {
        type: "vocabulary",
        title: "Listen and match",
        instruction: "Listen to the expressions, read the examples and repeat at your own pace.",
        itemIds: spec.vocabulary.map(([target]) => target)
      },
      {
        type: "grammar",
        title: grammar.title,
        explanation: grammar.explanation,
        pattern: grammar.pattern,
        examples: grammar.examples.map(([target, translation]) => ({ target, translation })),
        tip: grammar.tip
      },
      {
        type: "multipleChoice",
        title: choice.title,
        prompt: choice.prompt,
        options: choice.options,
        answer: choice.answer,
        feedback: choice.feedback
      },
      {
        type: "fillBlank",
        title: fill.title,
        prompt: fill.prompt,
        answer: fill.answer,
        ...(fill.acceptedAnswers ? { acceptedAnswers: fill.acceptedAnswers } : {}),
        hint: fill.hint
      },
      {
        type: "dialogue",
        title: dialogue.title,
        scene: dialogue.scene,
        turns: dialogue.turns.map(([speaker, target, translation, options]) => ({
          speaker, target, translation,
          options: options.map(([optionTarget, optionTranslation, correct]) => ({
            target: optionTarget, translation: optionTranslation, correct
          }))
        }))
      },
      {
        type: "production",
        title: production.title,
        prompt: production.prompt,
        options: production.options,
        answer: production.answer,
        model: production.answer,
        translation: production.translation
      }
    ]
  };
}

window.SPANISH_A1_CURRICULUM = {
  metadata: {
    language: "es",
    languageName: "Español",
    speechLanguage: "es-ES",
    supportLanguage: "en",
    level: "A1",
    audience: "English speakers starting Spanish from scratch",
    estimatedMinutes: 174
  },
  roadmap: [
    { id: "es-encuentros", title: "Greetings and introductions", canDo: "Greet people, introduce yourself, spell your name and handle short exchanges.", grammar: "ser, llamarse, pronouns and politeness", sounds: "clear vowels, the letter j and rhythm", vocabulary: "greetings, names and classroom expressions", game: "introduction circle" },
    { id: "es-datos", title: "Personal details and time", canDo: "Share basic details and say where you are from, your age, times and dates.", grammar: "ser/estar/tener, questions and gender", sounds: "question intonation and stress", vocabulary: "countries, numbers, days and months", game: "personal details card" },
    { id: "es-familia", title: "Family and description", canDo: "Introduce people close to you and describe them in simple sentences.", grammar: "articles, plural, adjectives and possessives", sounds: "r and rr; stressed syllables", vocabulary: "family and personal traits", game: "family album" },
    { id: "es-rutina", title: "Study, work and routine", canDo: "Talk about your job, schedules, activities and preferences.", grammar: "present tense, irregular verbs and gustar", sounds: "final consonants and rhythm", vocabulary: "professions, study and habits", game: "daily planner" },
    { id: "es-casa", title: "The home and objects", canDo: "Name rooms and say where objects are in a home.", grammar: "hay/estar, possessives and prepositions of place", sounds: "b/v and linking between words", vocabulary: "rooms, furniture and objects", game: "house hunt" },
    { id: "es-ciudad", title: "The city and getting around", canDo: "Ask where places are, understand directions and talk about transport.", grammar: "ir, poder, the imperative and contractions", sounds: "the z/c and s distinction by region", vocabulary: "places, transport and directions", game: "neighbourhood map" },
    { id: "es-comida", title: "Food, shopping and ordering", canDo: "Order in a café, ask about prices and express simple quantities.", grammar: "articles, querer, demonstratives and quantities", sounds: "request intonation", vocabulary: "food, drinks and money", game: "café menu" },
    { id: "es-planes", title: "Free time, health and plans", canDo: "Talk about something recent, express preferences and suggest plans.", grammar: "common past tense, ir a + infinitive and tener que", sounds: "word stress and connected speech", vocabulary: "leisure, weather and wellbeing", game: "weekend plan" }
  ],
  units: [
    {
      id: "es-encuentros",
      lessons: [
        createSpanishLesson({ id: "es-encuentros-1", title: "Saying hello and goodbye", objective: "Choose greetings and goodbyes that fit the situation.", vocabulary: [
          ["Hola", "hello (the usual, neutral greeting)", "Hola, ¿qué tal?", "Hello, how are you?"],
          ["Buenos días", "good morning", "Buenos días, señora Ruiz.", "Good morning, Mrs Ruiz."],
          ["Buenas tardes", "good afternoon / good evening (from midday until night)", "Buenas tardes, ¿cómo está?", "Good afternoon, how are you? (formal)"],
          ["Hasta luego", "see you later", "Hasta luego, nos vemos mañana.", "See you later, see you tomorrow."]
        ], steps: [
          null,
          { title: "Greetings by time of day and formality", explanation: "Hola works at any time of day and with anyone. Buenos días and buenas tardes tie the greeting to the time of day; buenas noches is used when you arrive or leave at night. In formal situations, ¿cómo está? keeps a respectful distance.", pattern: "Hola, ¿qué tal? · Buenos días.\nBuenas tardes, señora. · Hasta luego.", examples: [["Buenas noches, ¿cómo está usted?", "Good evening, how are you? (formal, at night)"], ["Hola, Marta. ¡Hasta mañana!", "Hi, Marta. See you tomorrow!"]], tip: "«Buenas noches» works as a night-time greeting or a goodbye; it is not only for going to bed." },
          { title: "Choose the greeting", prompt: "Which greeting is usual in the morning?", options: ["Buenos días.", "Buenas noches.", "Hasta luego."], answer: "Buenos días.", feedback: "Buenos días is the morning greeting." },
          { title: "Complete the greeting", prompt: "Buenas ___, señora García. (afternoon greeting)", answer: "tardes", hint: "The greeting for the afternoon is «buenas tardes»." },
          { title: "Arriving at a reception desk", scene: "You arrive at a school's reception desk in the morning.", turns: [["Receptionist", "Buenos días. ¿En qué puedo ayudarle?", "Good morning. How can I help you?", [["Buenos días. Vengo a la clase de español.", "Good morning. I'm here for the Spanish class.", true], ["Buenas noches. Hasta ayer.", "Mixes a night-time greeting with a goodbye that makes no sense.", false]]]] },
          { title: "Choose a goodbye", prompt: "You are saying goodbye to a classmate and will see her again tomorrow.", options: ["Hasta mañana.", "Buenos días, ayer.", "Buenas tardes de nada."], answer: "Hasta mañana.", translation: "See you tomorrow: you say goodbye and make clear you will meet the next day." }
        ] }),
        createSpanishLesson({ id: "es-encuentros-2", title: "Saying your name", objective: "Introduce yourself and ask someone else's name.", vocabulary: [
          ["Me llamo", "my name is (the usual way to say your name)", "Me llamo Elena.", "My name is Elena."],
          ["Mi nombre es", "my name is (a clear, direct way to identify yourself)", "Mi nombre es Pablo.", "My name is Pablo."],
          ["¿Cómo te llamas?", "what's your name? (informal)", "Hola, ¿cómo te llamas?", "Hi, what's your name?"],
          ["Encantado / encantada", "pleased to meet you (said by a man / by a woman)", "Encantada de conocerte, Ana.", "Pleased to meet you, Ana."]
        ], steps: [
          null,
          { title: "Llamarse and the subject pronoun", explanation: "Llamarse is a reflexive verb: the pronoun me goes with the form llamo. The subject yo is usually left out because the verb ending already shows it. To ask informally, use te; in a formal situation, use se.", pattern: "Me llamo Ana. · ¿Cómo te llamas?\n¿Cómo se llama usted? · Soy Marcos.", examples: [["Me llamo Lucía. ¿Y tú?", "My name is Lucía. And you?"], ["¿Cómo se llama la profesora?", "What is the teacher's name?"]], tip: "When you first meet someone, «Encantado/a de conocerte» agrees with the speaker; you can also say «Mucho gusto»." },
          { title: "Choose an introduction", prompt: "Which sentence means you are saying your name?", options: ["Me llamo Diego.", "Me llamas Diego.", "Me llama Diego tú."], answer: "Me llamo Diego.", feedback: "With yo, llamarse takes the form me llamo." },
          { title: "Complete the question", prompt: "¿Cómo te ___? (informal question about someone's name)", answer: "llamas", hint: "With tú, the verb llamarse ends in -as: te llamas." },
          { title: "Meeting a classmate", scene: "You start a course and greet someone new.", turns: [["Nora", "Hola, soy Nora. ¿Cómo te llamas?", "Hi, I'm Nora. What's your name?", [["Me llamo Andrés. Encantado.", "My name is Andrés. Pleased to meet you.", true], ["Me llamas Nora, adiós mañana.", "Uses the wrong verb form and an answer that does not fit.", false]]]] },
          { title: "Introduce yourself", prompt: "Choose a natural introduction for meeting someone.", options: ["Hola, me llamo Sara. Mucho gusto.", "Adiós, me llamas Sara ayer.", "Hola, mi llamo Sara es."], answer: "Hola, me llamo Sara. Mucho gusto.", translation: "Hi, my name is Sara. Nice to meet you." }
        ] }),
        createSpanishLesson({ id: "es-encuentros-3", title: "Politeness and help in class", objective: "Politely ask someone to repeat or to speak more slowly.", vocabulary: [
          ["Por favor", "please", "¿Puede repetirlo, por favor?", "Can you repeat that, please?"],
          ["Gracias", "thank you", "Gracias por la explicación.", "Thank you for the explanation."],
          ["Perdón", "sorry / excuse me", "Perdón, no he entendido.", "Sorry, I didn't understand."],
          ["Más despacio", "more slowly", "¿Puede hablar más despacio?", "Can you speak more slowly?"]
        ], steps: [
          null,
          { title: "Polite requests", explanation: "Por favor and gracias add politeness. To ask something of a person you address as usted, use ¿Puede…? followed by the infinitive: ¿Puede repetirlo? With tú, say ¿Puedes repetirlo?.", pattern: "¿Puede repetirlo, por favor?\n¿Puedes hablar más despacio? · Gracias.", examples: [["Perdón, ¿puede decirlo otra vez?", "Sorry, can you say that again?"], ["¿Puedes ayudarme, por favor?", "Can you help me, please? (informal)"]], tip: "In class, «No lo entiendo» and «¿Puede repetirlo?» are simple, natural phrases." },
          { title: "Asking someone to repeat", prompt: "Which sentence politely asks someone to repeat something?", options: ["¿Puede repetirlo, por favor?", "Repites tú ayer.", "Gracias, ¿dónde estoy repetir?"], answer: "¿Puede repetirlo, por favor?", feedback: "Puede + infinitive makes a respectful request." },
          { title: "Complete the request", prompt: "¿Puede hablar más ___, por favor? (at a lower speed)", answer: "despacio", hint: "The word means «less quickly»." },
          { title: "You don't understand an instruction", scene: "The teacher has just given an instruction too quickly.", turns: [["Teacher", "Abra el libro por la página doce.", "Open the book at page twelve.", [["Perdón, ¿puede repetirlo más despacio?", "Sorry, can you repeat that more slowly?", true], ["Gracias, soy la página doce.", "The answer does not ask for a repetition and makes no sense.", false]]]] },
          { title: "Ask for help in class", prompt: "Choose a polite request for a teacher.", options: ["¿Puede ayudarme, por favor?", "Ayúdame ayer, profesora.", "¿Puede yo ayuda?"], answer: "¿Puede ayudarme, por favor?", translation: "Can you help me, please? (formal, with usted)" }
        ] }),
        createSpanishLesson({ id: "es-encuentros-4", title: "Letters and sounds", objective: "Spell a name and recognise important Spanish sounds.", vocabulary: [
          ["¿Cómo se escribe?", "how do you spell it?", "¿Cómo se escribe tu apellido?", "How do you spell your surname?"],
          ["Deletrear", "to spell", "¿Puedes deletrear tu nombre?", "Can you spell your name?"],
          ["Jota", "the name of the letter j", "Jorge empieza por jota.", "Jorge begins with j."],
          ["Eñe", "the letter ñ of the Spanish alphabet", "España se escribe con eñe.", "España is written with ñ."]
        ], steps: [
          null,
          { title: "Spelling and pronouncing", explanation: "The Spanish alphabet has the letter ñ. The j usually stands for a rough sound made in the throat; the pronunciation of c and z changes by region. Vowels stay clear and steady.", pattern: "¿Cómo se escribe? · J: jota · Ñ: eñe\njota: Jorge · eñe: España", examples: [["¿Puedes deletrear «Jorge»?", "Can you spell «Jorge»? (jota, o, erre, ge, e)"], ["España lleva eñe.", "España has an ñ."]], tip: "Pronouncing z as /θ/ is typical of much of Spain; elsewhere it sounds like /s/." },
          { title: "Recognise the letter", prompt: "Which word contains the letter ñ?", options: ["España", "mesa", "libro"], answer: "España", feedback: "España is written with ñ." },
          { title: "Complete the question", prompt: "¿Cómo se ___ tu apellido? (asking for its letters)", answer: "escribe", hint: "Use the third-person form of escribir: se escribe." },
          { title: "Spelling a surname", scene: "At a hotel reception they are writing down your surname.", turns: [["Receptionist", "¿Cómo se escribe su apellido?", "How do you spell your surname?", [["Se escribe P-I-N-O.", "It's spelled P-I-N-O.", true], ["Se habla Pino de ayer.", "Does not say which letters make up the surname.", false]]]] },
          { title: "Answer the spelling question", prompt: "You are asked how to spell «Lola».", options: ["Ele, o, ele, a.", "Lola se habla ayer.", "Es una letra eñe."], answer: "Ele, o, ele, a.", translation: "L, o, l, a: you name the four letters of «Lola» in order." }
        ] })
      ]
    },
    {
      id: "es-datos",
      lessons: [
        createSpanishLesson({ id: "es-datos-1", title: "Origin and nationality", objective: "Say where you are from and ask where someone else is from.", vocabulary: [
          ["Ser de", "to be from", "Soy de Lima, Perú.", "I'm from Lima, Peru."],
          ["País", "country", "¿De qué país eres?", "What country are you from?"],
          ["Español / española", "Spanish (man / woman)", "Mi vecina es española.", "My neighbour is Spanish."],
          ["¿De dónde eres?", "where are you from? (informal)", "¿De dónde eres, Pablo?", "Where are you from, Pablo?"]
        ], steps: [
          null,
          { title: "Ser for origin and identity", explanation: "Ser expresses origin, nationality and identity: soy de Lima, es española. Nationality words often change with gender and number: español/española, mexicanos/mexicanas.", pattern: "Soy de Chile. · Ella es chilena.\n¿De dónde eres? · Somos españoles.", examples: [["Mis amigos son de Colombia.", "My friends are from Colombia."], ["Inés es argentina.", "Inés is Argentinian."]], tip: "Nationalities are written in lower case: española, peruano, brasileñas." },
          { title: "Choose the correct form", prompt: "How do you say that a woman is from Spain?", options: ["Es española.", "Es español.", "Está española de."], answer: "Es española.", feedback: "Española agrees with the woman: it is feminine." },
          { title: "Complete the origin", prompt: "Soy ___ Argentina. (says which country you are from)", answer: "de", hint: "The expression for saying where you are from is ser de." },
          { title: "Asking where someone is from", scene: "You meet someone at a language exchange.", turns: [["Leo", "¿De dónde eres?", "Where are you from?", [["Soy de Quito, Ecuador.", "I'm from Quito, Ecuador.", true], ["Estoy de Ecuador ayer.", "Confuses estar with origin and adds a time word that does not fit.", false]]]] },
          { title: "Say where you are from", prompt: "Choose a sentence to say you are from Mexico.", options: ["Soy de México.", "Estoy México de.", "Tengo de México."], answer: "Soy de México.", translation: "I'm from Mexico: you give your place of origin with ser de." }
        ] }),
        createSpanishLesson({ id: "es-datos-2", title: "Ser, estar and states", objective: "Tell identity and origin apart from temporary states and location.", vocabulary: [
          ["Ser", "to be (identity, origin and characteristics)", "Soy estudiante.", "I'm a student."],
          ["Estar", "to be (states and location)", "Estoy en la biblioteca.", "I'm in the library."],
          ["Cansado / cansada", "tired (man / woman)", "Hoy estoy cansada.", "I'm tired today."],
          ["Contento / contenta", "happy, pleased (man / woman)", "Está contento con el curso.", "He's happy with the course."]
        ], steps: [
          null,
          { title: "A useful difference: ser and estar", explanation: "Ser identifies or classifies: soy estudiante, es de Madrid. Estar expresses location or state: estoy en casa, está cansado. It is not a «permanent versus temporary» rule for every case; what matters is the meaning.", pattern: "Soy estudiante. · Estoy en clase.\nElla es de Chile. · Hoy está contenta.", examples: [["El café está frío.", "The coffee is cold."], ["Mi hermano es médico y está en el hospital.", "My brother is a doctor and he is at the hospital."]], tip: "People can be in one place and be from another: «Estoy en Valencia, pero soy de Lima»." },
          { title: "Choose the verb", prompt: "Which sentence says where you are now?", options: ["Estoy en casa.", "Soy en casa.", "Tengo en casa."], answer: "Estoy en casa.", feedback: "Estar is used to say where something is." },
          { title: "Complete the state", prompt: "Hoy ___ cansado, necesito descansar. (how you are today)", answer: "estoy", hint: "With yo, estar is conjugated estoy." },
          { title: "Talking about a busy week", scene: "A friend asks how you are after work.", turns: [["Marta", "¿Estás bien?", "Are you OK?", [["Sí, pero estoy un poco cansado.", "Yes, but I'm a bit tired.", true], ["Sí, soy en el trabajo contento ayer.", "Mixes location, identity and a time word.", false]]]] },
          { title: "Tell identity from state", prompt: "Choose a correct sentence for «Mi hermana es profesora».", options: ["Mi hermana es profesora.", "Mi hermana está profesora.", "Mi hermana tiene profesora."], answer: "Mi hermana es profesora.", translation: "My sister is a teacher: a profession is a category, so it takes ser." }
        ] }),
        createSpanishLesson({ id: "es-datos-3", title: "Age and personal details", objective: "Say your age with tener and share made-up details.", vocabulary: [
          ["Tener", "to have (also used for age and possession)", "Tengo veintidós años.", "I'm twenty-two years old."],
          ["¿Cuántos años?", "how old?", "¿Cuántos años tienes?", "How old are you?"],
          ["Teléfono", "telephone", "Mi teléfono empieza por seis.", "My phone number starts with six."],
          ["Correo electrónico", "email", "Mi correo electrónico es ficticio.", "My email address is made up."]
        ], steps: [
          null,
          { title: "Age with tener", explanation: "In Spanish, age is expressed with tener: tengo veinte años, not «soy veinte años». The informal question is ¿Cuántos años tienes?; formally, ¿Cuántos años tiene usted?.", pattern: "Tengo 20 años. · ¿Cuántos años tienes?\nÉl tiene 30 años. · ¿Cuántos años tiene usted?", examples: [["Mi prima tiene dieciocho años.", "My cousin is eighteen."], ["¿Cuántos años tiene el niño?", "How old is the child?"]], tip: "For these exercises, invent the numbers and addresses; there is no need to share private details." },
          { title: "Choose the age expression", prompt: "Which sentence means you are 25 years old?", options: ["Tengo veinticinco años.", "Soy veinticinco años.", "Estoy veinticinco."], answer: "Tengo veinticinco años.", feedback: "Age is expressed with tener." },
          { title: "Complete the question", prompt: "¿Cuántos años ___? (informal question to tú)", answer: "tienes", hint: "With tú, tener takes the form tienes." },
          { title: "Filling in a made-up form", scene: "In a class activity, you use invented details.", turns: [["Classmate", "¿Cuántos años tienes?", "How old are you?", [["Tengo treinta años. Es un dato inventado.", "I'm thirty. It's a made-up detail.", true], ["Soy treinta años de teléfono.", "Does not express age correctly.", false]]]] },
          { title: "Answer the question", prompt: "Choose a grammatically correct answer about age.", options: ["Tengo diecinueve años.", "Estoy diecinueve años.", "Soy de diecinueve años."], answer: "Tengo diecinueve años.", translation: "I'm nineteen: age is said with tener + number + años." }
        ] }),
        createSpanishLesson({ id: "es-datos-4", title: "Numbers and prices", objective: "Understand common numbers and ask how much something costs.", vocabulary: [
          ["Cero", "zero", "El código empieza por cero.", "The code starts with zero."],
          ["Quince", "fifteen", "La clase empieza a las quince.", "The class starts at fifteen hundred (3 p.m.)."],
          ["Cincuenta", "fifty", "El billete cuesta cincuenta euros.", "The ticket costs fifty euros."],
          ["¿Cuánto cuesta?", "how much does it cost?", "¿Cuánto cuesta este cuaderno?", "How much does this notebook cost?"]
        ], steps: [
          null,
          { title: "Numbers and prices", explanation: "Numbers let you give the time, an age, a quantity or a price. ¿Cuánto cuesta? asks about one object; for several, say ¿Cuánto cuestan?.", pattern: "¿Cuánto cuesta el libro? · Cuesta 15 euros.\n¿Cuánto cuestan las entradas? · Cuestan 20 euros.", examples: [["El café cuesta dos euros.", "The coffee costs two euros."], ["¿Cuánto cuestan estas manzanas?", "How much do these apples cost?"]], tip: "In Spain the currency is «euros»; use the name of the currency of wherever you are." },
          { title: "Ask about a price", prompt: "You want to know the price of a notebook. What do you ask?", options: ["¿Cuánto cuesta este cuaderno?", "¿Cuántos cuesta este cuaderno?", "¿Cuánto cuestan este cuaderno?"], answer: "¿Cuánto cuesta este cuaderno?", feedback: "Cuaderno is singular, so we use cuesta." },
          { title: "Complete the number", prompt: "El billete cuesta ___ euros. (five tens)", answer: "cincuenta", hint: "Write the number 50 in words." },
          { title: "Buying a ticket", scene: "You ask at the ticket office how much a ticket costs.", turns: [["Ticket seller", "La entrada cuesta doce euros.", "The ticket costs twelve euros.", [["De acuerdo. Una entrada, por favor.", "OK. One ticket, please.", true], ["La entrada tienen doce.", "The answer does not agree grammatically and is incomplete.", false]]]] },
          { title: "Ask about several products", prompt: "You want to know the price of two books.", options: ["¿Cuánto cuestan estos libros?", "¿Cuánto cuesta estos libros?", "¿Cuántos cuestan este libro?"], answer: "¿Cuánto cuestan estos libros?", translation: "How much do these books cost? You ask about several books, so you use cuestan." }
        ] }),
        createSpanishLesson({ id: "es-datos-5", title: "Days, months and times", objective: "Say when an activity happens and tell the time.", vocabulary: [
          ["Hoy", "today", "Hoy tengo una clase.", "I have a class today."],
          ["Mañana", "tomorrow", "Mañana trabajo por la tarde.", "Tomorrow I work in the afternoon."],
          ["Lunes", "Monday", "La reunión es el lunes.", "The meeting is on Monday."],
          ["Enero", "January", "El curso empieza en enero.", "The course starts in January."]
        ], steps: [
          null,
          { title: "Dates and times", explanation: "Days and months are written in lower case: lunes, enero. For days we say el lunes or los lunes; for months, en enero. With the time, we use a las ocho and a la una.", pattern: "La clase es el martes. · Viajo en julio.\nEmpieza a las ocho. · Es la una.", examples: [["Trabajo los miércoles.", "I work on Wednesdays."], ["La reunión empieza en marzo, a las diez.", "The meeting starts in March, at ten."]], tip: "In Spanish, «mañana» can mean tomorrow or the morning; the context makes it clear." },
          { title: "Choose the date", prompt: "How do you say the course starts during January?", options: ["El curso empieza en enero.", "El curso empieza el enero.", "El curso empieza a enero."], answer: "El curso empieza en enero.", feedback: "With the name of a month, use en: en enero." },
          { title: "Complete the time", prompt: "La clase empieza ___ las ocho. (introduces the time)", answer: "a", hint: "Time expressions start with the preposition a." },
          { title: "Changing the time of a class", scene: "A classmate confirms when the class is.", turns: [["Classmate", "¿La clase es mañana?", "Is the class tomorrow?", [["Sí, mañana a las nueve.", "Yes, tomorrow at nine.", true], ["Sí, en mañana lunes de enero.", "The mix of prepositions and dates is not natural.", false]]]] },
          { title: "Say when it starts", prompt: "Choose the sentence «La reunión es el lunes».", options: ["La reunión es el lunes.", "La reunión está lunes.", "La reunión es en lunes mañana ayer."], answer: "La reunión es el lunes.", translation: "The meeting is on Monday: you give the exact day." }
        ] })
      ]
    },
    {
      id: "es-familia",
      lessons: [
        createSpanishLesson({ id: "es-familia-1", title: "Family members and articles", objective: "Name relatives using articles and simple possessives.", vocabulary: [
          ["Familia", "family", "Mi familia vive en Zaragoza.", "My family lives in Zaragoza."],
          ["Madre", "mother", "Mi madre se llama Elena.", "My mother's name is Elena."],
          ["Hermano / hermana", "brother / sister", "Tengo un hermano y una hermana.", "I have a brother and a sister."],
          ["Abuelos", "grandparents", "Mis abuelos viven cerca.", "My grandparents live nearby."]
        ], steps: [
          null,
          { title: "Articles and possessives", explanation: "Common nouns usually come with an article: la madre, el hermano. Mi and mis agree with the thing possessed: mi madre, mis abuelos; they do not change with the owner.", pattern: "el hermano · la hermana · los abuelos\nmi madre · mis padres · tu familia", examples: [["Mi hermana tiene dos hijos.", "My sister has two children."], ["Los abuelos de Pablo viven en León.", "Pablo's grandparents live in León."]], tip: "Familia is feminine singular: la familia, even though it refers to several people." },
          { title: "Choose the article", prompt: "Which article goes with «madre»?", options: ["la madre", "el madre", "los madre"], answer: "la madre", feedback: "Madre is a feminine singular noun: la madre." },
          { title: "Complete the possessive", prompt: "___ abuelos viven cerca. (talking about my grandparents)", answer: "Mis", hint: "Abuelos is plural, so the possessive must be plural too." },
          { title: "Introducing a relative", scene: "You show a photo to a classmate.", turns: [["Eva", "¿Quién es esta persona?", "Who is this person?", [["Es mi hermana, Clara.", "She's my sister, Clara.", true], ["Es el mi hermana de ayer.", "Combines articles and possessives incorrectly.", false]]]] },
          { title: "Introduce your mother", prompt: "Choose a correct sentence to say your mother's name.", options: ["Mi madre se llama Ana.", "El mi madre se llama Ana.", "Mis madre llaman Ana."], answer: "Mi madre se llama Ana.", translation: "My mother's name is Ana: a singular possessive plus llamarse." }
        ] }),
        createSpanishLesson({ id: "es-familia-2", title: "Describing a person", objective: "Describe looks and character, making the adjective agree.", vocabulary: [
          ["Alto / alta", "tall (man / woman)", "Mi hermano es alto.", "My brother is tall."],
          ["Bajo / baja", "short (man / woman)", "La niña es baja.", "The girl is short."],
          ["Simpático / simpática", "nice, friendly (man / woman)", "La vecina es muy simpática.", "The neighbour is very nice."],
          ["Joven", "young", "Mis primos son jóvenes.", "My cousins are young."]
        ], steps: [
          null,
          { title: "Gender and number agreement", explanation: "The adjective normally agrees with the noun: hermano alto, hermana alta, hermanos altos. Adjectives ending in -e usually have the same form for masculine and feminine: un vecino amable, una vecina amable.", pattern: "el amigo simpático · la amiga simpática\nlos primos jóvenes · las primas jóvenes", examples: [["Mis hermanas son altas.", "My sisters are tall."], ["El profesor es amable.", "The teacher is kind."]], tip: "Joven has no accent in the singular; jóvenes has one in the plural." },
          { title: "Make the adjective agree", prompt: "How do you describe a (female) neighbour who is nice?", options: ["La vecina es simpática.", "La vecina es simpático.", "El vecina está simpáticas."], answer: "La vecina es simpática.", feedback: "Simpática agrees with vecina: feminine singular." },
          { title: "Complete the description", prompt: "Mi hermano es ___. (he is very tall)", answer: "alto", hint: "The masculine adjective for a tall person is alto." },
          { title: "Describing a friend", scene: "A classmate asks what your new friend is like.", turns: [["Luis", "¿Cómo es tu amiga?", "What is your friend like?", [["Es joven, alta y muy simpática.", "She's young, tall and very nice.", true], ["Son joven y simpático.", "The adjectives do not agree with the subject.", false]]]] },
          { title: "Describe a group", prompt: "Choose «Mis primas son jóvenes».", options: ["Mis primas son jóvenes.", "Mi primas son joven.", "Mis primas está jóvenes."], answer: "Mis primas son jóvenes.", translation: "My (female) cousins are young: the possessive, noun and adjective are all plural." }
        ] }),
        createSpanishLesson({ id: "es-familia-3", title: "Possession and relationships", objective: "Say who has something and talk about several people.", vocabulary: [
          ["Tener", "to have", "Tengo dos primos.", "I have two cousins."],
          ["Su", "his / her / your (formal) / their", "Su padre vive en Madrid.", "His (or her) father lives in Madrid."],
          ["Nuestro / nuestra", "our (masculine / feminine)", "Nuestra casa es pequeña.", "Our house is small."],
          ["Casado / casada", "married (man / woman)", "Mis tíos están casados.", "My aunt and uncle are married."]
        ], steps: [
          null,
          { title: "Tener, possessives and the plural", explanation: "Tener expresses possession and relationships: tengo una hermana, tienen dos hijos. Nuestro/nuestra agrees with the thing possessed; su can refer to several people, and the context shows who is meant.", pattern: "Tengo dos hermanos. · Nuestra familia es pequeña.\nSu madre · sus primos · están casados", examples: [["Nuestro abuelo vive con su hermana.", "Our grandfather lives with his sister."], ["Ellas tienen tres hijos.", "They (women) have three children."]], tip: "To avoid doubt about su, you can say «el padre de Ana» or «la familia de ellos»." },
          { title: "Choose the possessive", prompt: "Which sentence says the house is ours?", options: ["Nuestra casa es pequeña.", "Su casa somos pequeña.", "Nuestro casa está pequeñas."], answer: "Nuestra casa es pequeña.", feedback: "Casa is feminine singular, so we use nuestra." },
          { title: "Complete the possession", prompt: "Ellos ___ dos hijos. (they have two children)", answer: "tienen", hint: "With ellos, tener is conjugated tienen." },
          { title: "Talking about your aunt and uncle", scene: "A friend asks about your aunt and uncle.", turns: [["Marta", "¿Tienes tíos en Valencia?", "Do you have an aunt and uncle in Valencia?", [["Sí, mis tíos viven allí y están casados.", "Yes, my aunt and uncle live there and they're married.", true], ["Sí, nuestra tíos es casado.", "The possessive and the adjective do not agree.", false]]]] },
          { title: "Talk about your family", prompt: "Choose a correct sentence about your cousins.", options: ["Mis primos tienen dos perros.", "Mi primos tiene dos perro.", "Mis primos está dos perros."], answer: "Mis primos tienen dos perros.", translation: "My cousins have two dogs: the plural subject needs tienen, and perro is plural too." }
        ] })
      ]
    },
    {
      id: "es-rutina",
      lessons: [
        createSpanishLesson({ id: "es-rutina-1", title: "Professions and studies", objective: "Say what you do and where you study or work.", vocabulary: [
          ["Estudiante", "student", "Soy estudiante de español.", "I'm a student of Spanish."],
          ["Médico / médica", "doctor (man / woman)", "Mi tía es médica.", "My aunt is a doctor."],
          ["Trabajar", "to work", "Trabajo en una tienda.", "I work in a shop."],
          ["Oficina", "office", "La oficina está en el centro.", "The office is in the centre."]
        ], steps: [
          null,
          { title: "Ser for a profession, trabajar for the activity", explanation: "Ser identifies a profession: soy estudiante, es médica. Trabajar describes the work you do and is conjugated in the present: trabajo, trabajas, trabaja. With usted, use the third-person form.", pattern: "Soy estudiante. · Ella es médica.\nTrabajo en una oficina. · Usted trabaja aquí.", examples: [["Mi padre trabaja en un hospital.", "My father works in a hospital."], ["Somos estudiantes de español.", "We are students of Spanish."]], tip: "Professions are usually written in lower case and normally take no un/una: «Soy médica»." },
          { title: "Choose the profession", prompt: "How do you say «I'm a student»?", options: ["Soy estudiante.", "Estoy estudiante.", "Tengo estudiante."], answer: "Soy estudiante.", feedback: "Your occupation is identified with ser." },
          { title: "Complete the verb", prompt: "Yo ___ en una oficina. (your usual job)", answer: "trabajo", hint: "With yo, trabajar ends in -o." },
          { title: "Asking about work", scene: "You meet someone during a break in the course.", turns: [["Álex", "¿A qué te dedicas?", "What do you do?", [["Soy estudiante y trabajo en una tienda.", "I'm a student and I work in a shop.", true], ["Estoy estudiante y trabajo de oficina ayer.", "Confuses ser with estar and mixes up the tense.", false]]]] },
          { title: "Say your profession", prompt: "Choose the correct sentence for «She is a doctor».", options: ["Ella es médica.", "Ella está médica.", "Ella tiene médico."], answer: "Ella es médica.", translation: "She is a doctor: you name her profession with ser." }
        ] }),
        createSpanishLesson({ id: "es-rutina-2", title: "The daily routine", objective: "Describe habits with regular verbs in the present.", vocabulary: [
          ["Levantarse", "to get up", "Me levanto a las siete.", "I get up at seven."],
          ["Desayunar", "to have breakfast", "Desayuno en casa.", "I have breakfast at home."],
          ["Comer", "to eat; also, to have lunch", "Como a las dos.", "I have lunch at two."],
          ["Acostarse", "to go to bed", "Me acuesto temprano.", "I go to bed early."]
        ], steps: [
          null,
          { title: "The present tense and reflexive verbs", explanation: "The present tense expresses routines. In levantarse and acostarse, the pronoun agrees with the subject: me levanto, te levantas, se levanta. Comer changes its vowel in some forms: yo como, ellos comen.", pattern: "Me levanto a las siete. · Desayuno en casa.\nMe acuesto pronto. · Ellos comen a las dos.", examples: [["Nos levantamos temprano los lunes.", "We get up early on Mondays."], ["Ella se acuesta después de cenar.", "She goes to bed after dinner."]], tip: "When you conjugate a reflexive verb, the pronoun goes before the verb: me levanto, not «levántome» in everyday speech." },
          { title: "Choose the routine", prompt: "How do you say you get up at seven?", options: ["Me levanto a las siete.", "Me levantas a las siete.", "Levantarme a las siete."], answer: "Me levanto a las siete.", feedback: "With yo, the pronoun is me and the verb ends in -o." },
          { title: "Complete the habit", prompt: "Ellos ___ a las dos. (comer, a habit)", answer: "comen", hint: "With ellos, comer ends in -en." },
          { title: "Talking about your morning", scene: "A classmate asks what time you start your day.", turns: [["Nuria", "¿A qué hora te levantas?", "What time do you get up?", [["Me levanto a las siete y desayuno en casa.", "I get up at seven and have breakfast at home.", true], ["Me levanto a las siete ayer desayuno.", "Mixes a present habit with a past time word.", false]]]] },
          { title: "Describe a habit", prompt: "Choose the correct sentence for «We go to bed early».", options: ["Nos acostamos temprano.", "Nos acuesta temprano.", "Nos acostar temprano."], answer: "Nos acostamos temprano.", translation: "We go to bed early: with nosotros, acostarse ends in -amos." }
        ] }),
        createSpanishLesson({ id: "es-rutina-3", title: "Schedules and frequency", objective: "Ask about times and say how often you do something.", vocabulary: [
          ["¿A qué hora?", "at what time?", "¿A qué hora empieza la clase?", "What time does the class start?"],
          ["A las ocho", "at eight o'clock", "El tren sale a las ocho.", "The train leaves at eight."],
          ["Siempre", "always", "Siempre estudio por la tarde.", "I always study in the afternoon."],
          ["A veces", "sometimes", "A veces voy a pie.", "Sometimes I go on foot."]
        ], steps: [
          null,
          { title: "Time and frequency", explanation: "To ask what time something happens, use ¿A qué hora…?. Say a la una, but a las dos, a las ocho. The adverbs siempre and a veces usually go before the verb.", pattern: "¿A qué hora sales? · Salgo a las ocho.\nSiempre desayuno aquí. · A veces ceno tarde.", examples: [["El curso empieza a las nueve.", "The course starts at nine."], ["A veces trabajo desde casa.", "Sometimes I work from home."]], tip: "To ask the time now, say «¿Qué hora es?»; for a schedule, «¿A qué hora…?»." },
          { title: "Ask about a schedule", prompt: "You want to know what time the train leaves.", options: ["¿A qué hora sale el tren?", "¿Qué hora sale el tren?", "¿A cuántas sale el tren?"], answer: "¿A qué hora sale el tren?", feedback: "¿A qué hora…? asks what time an activity happens." },
          { title: "Complete the time", prompt: "La clase empieza ___ las nueve. (introduces the time)", answer: "a", hint: "Time expressions start with a." },
          { title: "Arranging to meet", scene: "You agree on what time a meeting starts.", turns: [["Pablo", "¿A qué hora empieza la reunión?", "What time does the meeting start?", [["Empieza a las seis y media.", "It starts at half past six.", true], ["Es siempre a veces nueve.", "The answer does not give a clear time.", false]]]] },
          { title: "Express frequency", prompt: "Choose a sentence meaning you study at night every single time.", options: ["Siempre estudio por la noche.", "Ayer estudio siempre noche.", "Estudio es siempre la noche."], answer: "Siempre estudio por la noche.", translation: "I always study at night: siempre shows the habit happens every time." }
        ] }),
        createSpanishLesson({ id: "es-rutina-4", title: "Likes and preferences", objective: "Say which activities and things you like.", vocabulary: [
          ["Gustar", "to like (literally, to be pleasing)", "Me gusta la música.", "I like music."],
          ["Me gustan", "I like (plural form of gustar)", "Me gustan las películas.", "I like films."],
          ["Leer", "to read", "Me gusta leer novelas.", "I like reading novels."],
          ["También", "also, too", "También me gusta cocinar.", "I also like cooking."]
        ], steps: [
          null,
          { title: "Agreement with gustar", explanation: "With gustar, the thing you like is the subject: me gusta la música (singular), me gustan las canciones (plural). Me shows who feels the liking. Before an infinitive, use gusta: me gusta leer.", pattern: "Me gusta el café. · Me gustan los libros.\n¿Te gusta bailar? · Nos gusta cocinar.", examples: [["A Marta le gustan los museos.", "Marta likes museums."], ["Me gusta caminar por el parque.", "I like walking in the park."]], tip: "Do not say «yo gusto la música» to express a preference; the natural way is «me gusta la música»." },
          { title: "Choose gusta or gustan", prompt: "Which option completes «Me ___ las novelas»?", options: ["gustan", "gusta", "gustamos"], answer: "gustan", feedback: "Novelas is plural, so we use gustan." },
          { title: "Complete the preference", prompt: "Me ___ cocinar. (an activity I enjoy)", answer: "gusta", hint: "Before an infinitive, use gusta." },
          { title: "Talking about hobbies", scene: "A classmate asks what you do in your free time.", turns: [["Celia", "¿Te gusta leer?", "Do you like reading?", [["Sí, me gustan las novelas de viaje.", "Yes, I like travel novels.", true], ["Sí, me gusto novelas leer.", "The structure with gustar is not formed this way.", false]]]] },
          { title: "Say what you like", prompt: "Choose «Nos gustan las películas españolas».", options: ["Nos gustan las películas españolas.", "Nos gusta las películas españoles.", "Nos gustamos película española."], answer: "Nos gustan las películas españolas.", translation: "We like Spanish films: gustan agrees with películas, and españolas is feminine plural too." }
        ] })
      ]
    },
    {
      id: "es-casa",
      lessons: [
        createSpanishLesson({ id: "es-casa-1", title: "Rooms and the home", objective: "Name rooms and say what spaces a house has.", vocabulary: [
          ["Casa", "house, home", "Mi casa tiene dos habitaciones.", "My house has two bedrooms."],
          ["Cocina", "kitchen", "La cocina está al lado del salón.", "The kitchen is next to the living room."],
          ["Dormitorio", "bedroom", "El dormitorio es pequeño.", "The bedroom is small."],
          ["Cuarto de baño", "bathroom", "El cuarto de baño está libre.", "The bathroom is free."]
        ], steps: [
          null,
          { title: "Gender and article of rooms", explanation: "Nouns usually come with an article: la cocina, el dormitorio. To say what a home has, use tener: la casa tiene dos habitaciones. Tener does not change with the object: tengo una cocina, tenemos dos dormitorios.", pattern: "la cocina · el dormitorio · el salón\nMi casa tiene un balcón.", examples: [["El dormitorio tiene una ventana grande.", "The bedroom has a big window."], ["Nuestra casa tiene dos baños.", "Our house has two bathrooms."]], tip: "«Cuarto», «habitación» and «dormitorio» vary by country; in Spain, dormitorio is very clear." },
          { title: "Choose the article", prompt: "Which form is correct?", options: ["la cocina", "el cocina", "los cocina"], answer: "la cocina", feedback: "Cocina is feminine singular: la cocina." },
          { title: "Complete the home", prompt: "Mi casa ___ dos dormitorios. (it has two bedrooms)", answer: "tiene", hint: "With mi casa, tener is conjugated tiene." },
          { title: "Describing a house", scene: "A friend asks about the rooms in your home.", turns: [["Friend", "¿Tu casa tiene balcón?", "Does your house have a balcony?", [["Sí, tiene un balcón pequeño.", "Yes, it has a small balcony.", true], ["Sí, está un balcón pequeñas.", "The structure and the agreement are not correct.", false]]]] },
          { title: "Talk about a room", prompt: "Choose a natural sentence about the kitchen.", options: ["La cocina está junto al salón.", "El cocina es junto la salón.", "La cocina tienen un salón."], answer: "La cocina está junto al salón.", translation: "The kitchen is next to the living room: you say where it is." }
        ] }),
        createSpanishLesson({ id: "es-casa-2", title: "Furniture and location", objective: "Say where objects are with estar and prepositions of place.", vocabulary: [
          ["Mesa", "table", "El libro está sobre la mesa.", "The book is on the table."],
          ["Silla", "chair", "La silla está junto a la ventana.", "The chair is next to the window."],
          ["Encima de", "on top of", "Las llaves están encima de la mesa.", "The keys are on top of the table."],
          ["Debajo de", "under", "La bolsa está debajo de la silla.", "The bag is under the chair."]
        ], steps: [
          null,
          { title: "Estar for locating objects", explanation: "Use estar to say where an object is: el libro está sobre la mesa. Prepositions of place include encima de, debajo de, junto a and delante de.", pattern: "El libro está encima de la mesa.\nLas llaves están debajo de la silla.", examples: [["El móvil está junto al sofá.", "The mobile phone is next to the sofa."], ["La mochila está delante de la puerta.", "The backpack is in front of the door."]], tip: "Estar changes with the subject: el libro está, las llaves están." },
          { title: "Choose the location", prompt: "Which sentence says the keys are on the table?", options: ["Las llaves están encima de la mesa.", "Las llaves son encima la mesa.", "La llave está debajo de la mesas."], answer: "Las llaves están encima de la mesa.", feedback: "We use están with the plural subject las llaves." },
          { title: "Complete the position", prompt: "El gato está ___ de la mesa. (in a lower position)", answer: "debajo", hint: "The expression for a lower position is debajo de." },
          { title: "Looking for the phone", scene: "You cannot find your mobile and ask where it was left.", turns: [["Raúl", "¿Dónde están las llaves?", "Where are the keys?", [["Están encima de la mesa, junto al teléfono.", "They're on top of the table, next to the phone.", true], ["Son encima el sofá.", "Estar expresses location, and the preposition needs de.", false]]]] },
          { title: "Locate the chair", prompt: "Choose «La silla está junto a la ventana».", options: ["La silla está junto a la ventana.", "La silla es junto ventana.", "El silla están junto al ventana."], answer: "La silla está junto a la ventana.", translation: "The chair is next to the window: you locate it with estar and junto a." }
        ] }),
        createSpanishLesson({ id: "es-casa-3", title: "Hay, estar and needs", objective: "Tell existence apart from location and express a simple need.", vocabulary: [
          ["Hay", "there is / there are", "Hay una farmacia cerca.", "There is a pharmacy nearby."],
          ["Está", "is (form of estar with one thing)", "La llave está en la mesa.", "The key is on the table."],
          ["Necesitar", "to need", "Necesito una toalla.", "I need a towel."],
          ["Toalla", "towel", "La toalla está en el baño.", "The towel is in the bathroom."]
        ], steps: [
          null,
          { title: "Hay introduces; estar locates", explanation: "Hay introduces the existence of something: hay una ventana. Estar locates something already known: la ventana está abierta. To express a need, use necesitar + noun or infinitive: necesito agua, necesito descansar.", pattern: "Hay una mesa en la sala.\nLa mesa está junto a la ventana. · Necesito una toalla.", examples: [["Hay dos sillas en la cocina.", "There are two chairs in the kitchen."], ["La farmacia está en la esquina.", "The pharmacy is on the corner."]], tip: "Hay does not change between singular and plural: hay una silla, hay tres sillas." },
          { title: "Choose between hay and está", prompt: "How do you say that a window exists?", options: ["Hay una ventana.", "Está una ventana.", "Es una ventana hay."], answer: "Hay una ventana.", feedback: "Hay introduces something whose existence you mention." },
          { title: "Complete the need", prompt: "___ una toalla, por favor. (I need one)", answer: "Necesito", hint: "Use the verb that says you need something." },
          { title: "Asking for a towel", scene: "At your accommodation, you ask about a towel.", turns: [["Guest", "¿Hay una toalla en el baño?", "Is there a towel in the bathroom?", [["No, pero necesito una, por favor.", "No, but I need one, please.", true], ["No, soy una toalla del baño.", "The answer confuses identity with need.", false]]]] },
          { title: "Locate a known object", prompt: "We already know there is a key. How do you say where it is?", options: ["La llave está en la mesa.", "La llave hay en la mesa.", "La llave es mesa."], answer: "La llave está en la mesa.", translation: "The key is on the table: you use estar to locate a key already identified." }
        ] })
      ]
    },
    {
      id: "es-ciudad",
      lessons: [
        createSpanishLesson({ id: "es-ciudad-1", title: "Places in the city", objective: "Ask where a place is and understand short answers.", vocabulary: [
          ["¿Dónde está?", "where is it?", "¿Dónde está la estación?", "Where is the station?"],
          ["Farmacia", "pharmacy", "Hay una farmacia en la plaza.", "There is a pharmacy in the square."],
          ["Estación", "station", "La estación está en el centro.", "The station is in the centre."],
          ["Cerca de", "near, close to", "El hotel está cerca del museo.", "The hotel is near the museum."]
        ], steps: [
          null,
          { title: "Asking and answering where", explanation: "¿Dónde está…? asks for the location of a known place. To introduce a new place you can say hay: «Hay una farmacia en la plaza». Cerca de expresses a short distance.", pattern: "¿Dónde está la estación? · Está en el centro.\nHay una farmacia cerca del hotel.", examples: [["¿Dónde está el supermercado?", "Where is the supermarket?"], ["La parada está cerca de la plaza.", "The stop is near the square."]], tip: "Hay una parada cerca (you introduce it); la parada está aquí (we already know which one and you locate it)." },
          { title: "Choose the question", prompt: "You want to find a specific station.", options: ["¿Dónde está la estación?", "¿Dónde hay está estación?", "¿Quién estación está?"], answer: "¿Dónde está la estación?", feedback: "¿Dónde está…? asks for the location of a known place." },
          { title: "Complete the location", prompt: "La farmacia está ___ de la plaza. (a short distance away)", answer: "cerca", hint: "The expression means it is a short distance away." },
          { title: "Looking for a bus stop", scene: "You ask someone where the bus stop is.", turns: [["Visitor", "Perdone, ¿dónde está la parada?", "Excuse me, where is the stop?", [["Está cerca del banco, a la derecha.", "It's near the bank, on the right.", true], ["Hay está parada desde ayer.", "Mixes two structures and gives no location.", false]]]] },
          { title: "Ask about the pharmacy", prompt: "Choose a correct question to find a known pharmacy.", options: ["¿Dónde está la farmacia?", "¿Dónde es la farmacia está?", "¿Qué farmacia dónde?"], answer: "¿Dónde está la farmacia?", translation: "Where is the pharmacy? You ask for the location of a pharmacy already identified." }
        ] }),
        createSpanishLesson({ id: "es-ciudad-2", title: "Giving directions", objective: "Understand short instructions for getting somewhere.", vocabulary: [
          ["A la derecha", "to the right, on the right", "Gira a la derecha en la esquina.", "Turn right at the corner."],
          ["A la izquierda", "to the left, on the left", "La farmacia queda a la izquierda.", "The pharmacy is on the left."],
          ["Sigue recto", "go straight on", "Sigue recto hasta la plaza.", "Go straight on as far as the square."],
          ["Esquina", "corner", "Gira en la próxima esquina.", "Turn at the next corner."]
        ], steps: [
          null,
          { title: "The informal imperative for directions", explanation: "With tú, common instructions are gira, sigue and cruza. The imperative of ir is ve; with usted, say gire, siga, cruce and vaya.", pattern: "Sigue recto. · Gira a la derecha.\nCruza la calle. · Vaya hasta la plaza.", examples: [["Gira en la primera calle a la izquierda.", "Turn left at the first street."], ["Sigue todo recto hasta el museo.", "Go straight on as far as the museum."]], tip: "In Spain, z/c before e, i is pronounced differently from s; other varieties pronounce these sounds as s." },
          { title: "Choose the direction", prompt: "Which instruction means «keep going without turning»?", options: ["Sigue recto.", "Gira a la derecha.", "Vuelve a casa."], answer: "Sigue recto.", feedback: "Sigue recto tells you to keep going in the same direction." },
          { title: "Complete the turn", prompt: "Gira a la ___. (towards the left-hand side)", answer: "izquierda", hint: "It is the opposite direction to derecha (right)." },
          { title: "Getting to the square", scene: "You ask how to walk to the square.", turns: [["Neighbour", "¿Cómo llego a la plaza?", "How do I get to the square?", [["Sigue recto y gira a la izquierda en la esquina.", "Go straight on and turn left at the corner.", true], ["Gira ayer y sigue la plaza derecha.", "The instruction has no clear order or direction.", false]]]] },
          { title: "Give an instruction", prompt: "Choose a direction for going on as far as the museum.", options: ["Sigue recto hasta el museo.", "Sigues recto ayer museo.", "Sigue a recto del museo."], answer: "Sigue recto hasta el museo.", translation: "Go straight on as far as the museum." }
        ] }),
        createSpanishLesson({ id: "es-ciudad-3", title: "Transport and possibility", objective: "Say how you get around and ask for help at a station.", vocabulary: [
          ["Autobús", "bus", "Voy al centro en autobús.", "I go to the centre by bus."],
          ["Metro", "underground, metro", "El metro llega en cinco minutos.", "The metro arrives in five minutes."],
          ["Ir en", "to go by (a means of transport)", "Voy en metro al trabajo.", "I go to work by metro."],
          ["¿Puede…?", "can you…? (formal, with usted)", "¿Puede ayudarme?", "Can you help me? (formal)"]
        ], steps: [
          null,
          { title: "Ir en + transport, and poder", explanation: "For the means of transport we use ir en: voy en autobús, vamos en metro. Poder + infinitive expresses ability or possibility. With usted, the polite question is ¿Puede ayudarme?.", pattern: "Voy en autobús al centro.\n¿Puedes decirme dónde está? · ¿Puede ayudarme?", examples: [["Vamos en metro hasta la estación.", "We go by metro as far as the station."], ["¿Puede indicarme la salida?", "Can you show me the exit?"]], tip: "In Spain people say coger el autobús; some countries prefer tomar or agarrar because of regional differences." },
          { title: "Choose the transport", prompt: "How do you say «I go by metro»?", options: ["Voy en metro.", "Soy metro.", "Voy a metro en."], answer: "Voy en metro.", feedback: "The means of transport is expressed with ir en." },
          { title: "Complete the request", prompt: "¿___ ayudarme, por favor? (usted)", answer: "Puede", hint: "With usted, poder is conjugated the same as with él or ella." },
          { title: "Asking for help at the station", scene: "You cannot find the station exit.", turns: [["Traveller", "Perdone, ¿puede ayudarme?", "Excuse me, can you help me?", [["Claro. La salida está al fondo.", "Of course. The exit is at the far end.", true], ["Soy la estación en metro.", "Does not respond to the request for help.", false]]]] },
          { title: "Say how you get to the centre", prompt: "Choose a sentence to explain that you will take the bus.", options: ["Voy en autobús al centro.", "Soy autobús al centro.", "Voy autobús de el centro."], answer: "Voy en autobús al centro.", translation: "I go to the centre by bus: you give the transport and the destination." }
        ] })
      ]
    },
    {
      id: "es-comida",
      lessons: [
        createSpanishLesson({ id: "es-comida-1", title: "Food and drinks", objective: "Name foods and order a simple drink.", vocabulary: [
          ["Agua", "water", "Quiero agua, por favor.", "I'd like some water, please."],
          ["Café", "coffee", "Tomo un café por la mañana.", "I have a coffee in the morning."],
          ["Pan", "bread", "Compro pan en la panadería.", "I buy bread at the bakery."],
          ["Zumo", "juice", "Un zumo de naranja, por favor.", "An orange juice, please."]
        ], steps: [
          null,
          { title: "Querer and ordering something", explanation: "Querer expresses what you want: quiero un café, queremos agua. To soften an order, you can add por favor or use «Quería…» as a polite formula. The article agrees with the noun: un café, una botella.", pattern: "Quiero un café, por favor.\nQuería un zumo de naranja. · ¿Me trae agua?", examples: [["Quiero una tostada y un té.", "I'd like a piece of toast and a tea."], ["Quería una botella de agua, por favor.", "I'd like a bottle of water, please."]], tip: "In Spain people say zumo; several countries in the Americas use jugo." },
          { title: "Choose an order", prompt: "Which sentence orders an orange juice?", options: ["Quiero un zumo de naranja.", "Soy un zumo de naranja.", "Quiero de una naranja zumo."], answer: "Quiero un zumo de naranja.", feedback: "Quiero + article + item makes a simple order." },
          { title: "Complete the drink", prompt: "Quiero ___ café, por favor. (one coffee)", answer: "un", hint: "Café is masculine singular: un café." },
          { title: "Ordering in a café", scene: "You order a drink before going into class.", turns: [["Waiter", "¿Qué desea tomar?", "What would you like?", [["Un zumo de naranja y un café, por favor.", "An orange juice and a coffee, please.", true], ["Deseo ser un zumo ayer.", "The sentence expresses an identity, not an order.", false]]]] },
          { title: "Order water", prompt: "Choose a clear, polite request.", options: ["Un vaso de agua, por favor.", "Soy un vaso y agua.", "Agua un por favor ayer."], answer: "Un vaso de agua, por favor.", translation: "A glass of water, please." }
        ] }),
        createSpanishLesson({ id: "es-comida-2", title: "At a café or restaurant", objective: "Order food and ask for the bill.", vocabulary: [
          ["Carta", "menu", "La carta está en la mesa.", "The menu is on the table."],
          ["Quería", "I'd like (polite form for ordering)", "Quería una ensalada.", "I'd like a salad."],
          ["La cuenta", "the bill", "La cuenta, por favor.", "The bill, please."],
          ["¿Qué recomienda?", "what do you recommend?", "¿Qué recomienda de primero?", "What do you recommend as a starter?"]
        ], steps: [
          null,
          { title: "Quería as a polite request", explanation: "In a café, «Quería…» is a polite formula even though we are talking about a wish right now. You can also say «Quiero…» or «Me pone…», depending on the place and how formal it is.", pattern: "Quería una ensalada, por favor.\n¿Me trae la cuenta? · ¿Qué recomienda?", examples: [["Quería una mesa para dos, si es posible.", "I'd like a table for two, if possible."], ["La cuenta, por favor.", "The bill, please."]], tip: "In Spain it is usual to ask for «la cuenta»; the word «ticket» usually means the receipt." },
          { title: "Ask for the bill", prompt: "Which phrase do you use to pay when you finish?", options: ["La cuenta, por favor.", "La carta, por favor, ayer.", "Quiero una cuenta soy."], answer: "La cuenta, por favor.", feedback: "La cuenta is the amount you pay at the end." },
          { title: "Complete the order", prompt: "___ una ensalada, por favor. (polite request)", answer: "Quería", hint: "Use the polite form of the verb querer that ends in -ía." },
          { title: "Choosing a dish", scene: "You are in a restaurant and ask for a recommendation.", turns: [["Waitress", "El pescado del día está muy bueno.", "The fish of the day is very good.", [["Perfecto, quería ese plato, por favor.", "Perfect, I'd like that dish, please.", true], ["El pescado es una cuenta.", "The answer does not say what you are going to order.", false]]]] },
          { title: "Order something to eat", prompt: "Choose a polite request for a salad.", options: ["Quería una ensalada, por favor.", "Quiero ensalada soy ayer.", "Quería de ensalada una."], answer: "Quería una ensalada, por favor.", translation: "I'd like a salad, please." }
        ] }),
        createSpanishLesson({ id: "es-comida-3", title: "Quantities and preferences", objective: "Express small quantities and say which foods you prefer.", vocabulary: [
          ["Un poco de", "a little, a bit of", "Quiero un poco de leche.", "I'd like a little milk."],
          ["Sin", "without", "Café sin azúcar.", "Coffee without sugar."],
          ["Azúcar", "sugar", "No tomo azúcar.", "I don't take sugar."],
          ["Fruta", "fruit", "Como fruta todos los días.", "I eat fruit every day."]
        ], steps: [
          null,
          { title: "Quantities and sin", explanation: "Un poco de expresses a small amount and is used with uncountable nouns: un poco de agua, de arroz, de leche. Sin shows that something is left out. For preferences, gustar agrees with the food: me gusta la fruta.", pattern: "un poco de leche · café sin azúcar\nMe gusta la fruta. · No me gustan las aceitunas.", examples: [["Quiero un poco de agua sin hielo.", "I'd like a little water without ice."], ["No me gusta el café con azúcar.", "I don't like coffee with sugar."]], tip: "Agua is feminine, but in the singular we say el agua because it starts with a stressed a: «el agua fría»." },
          { title: "Choose the quantity", prompt: "How do you ask for a small amount of milk?", options: ["Un poco de leche.", "Una poco leche.", "Un poco leche de."], answer: "Un poco de leche.", feedback: "The full expression is un poco de + noun." },
          { title: "Complete the preference", prompt: "No me gusta el café ___ azúcar. (with no sugar added)", answer: "sin", hint: "Use the preposition that shows something is missing." },
          { title: "Ordering a coffee", scene: "You explain how you want your coffee.", turns: [["Waiter", "¿Lo quiere con azúcar?", "Would you like it with sugar?", [["No, gracias. Lo prefiero sin azúcar.", "No, thank you. I prefer it without sugar.", true], ["Sí, soy sin café.", "The sentence does not express a natural preference.", false]]]] },
          { title: "Say what you like", prompt: "Choose «Me gusta la fruta, pero sin azúcar».", options: ["Me gusta la fruta, pero sin azúcar.", "Me gustan la fruta, pero azúcar sin.", "Yo gusto fruta de sin."], answer: "Me gusta la fruta, pero sin azúcar.", translation: "I like fruit, but without sugar." }
        ] }),
        createSpanishLesson({ id: "es-comida-4", title: "Prices and shopping", objective: "Ask how much something costs and buy a simple quantity.", vocabulary: [
          ["Precio", "price", "El precio está en la etiqueta.", "The price is on the label."],
          ["Euro", "euro", "Cuesta cinco euros.", "It costs five euros."],
          ["Kilo", "kilo", "Un kilo de manzanas.", "A kilo of apples."],
          ["Barato / barata", "cheap (masculine / feminine)", "La fruta está barata hoy.", "Fruit is cheap today."]
        ], steps: [
          null,
          { title: "Price and quantities", explanation: "¿Cuánto cuesta? asks about one item; ¿Cuánto cuestan? about several. For a quantity we use de: un kilo de manzanas, medio kilo de tomates. Euro becomes euros in the plural.", pattern: "¿Cuánto cuesta el kilo? · Cuesta tres euros.\n¿Cuánto cuestan las manzanas?", examples: [["Un kilo de peras cuesta cuatro euros.", "A kilo of pears costs four euros."], ["¿Cuánto cuestan estas naranjas?", "How much do these oranges cost?"]], tip: "Say «medio kilo de…» to ask for 500 grams." },
          { title: "Choose the question", prompt: "You want to know the price of a kilo of apples.", options: ["¿Cuánto cuesta un kilo?", "¿Cuánto cuestan un kilo?", "¿Cuántos cuesta un kilo?"], answer: "¿Cuánto cuesta un kilo?", feedback: "Kilo is singular, so we use cuesta." },
          { title: "Complete the quantity", prompt: "Quiero un kilo ___ manzanas. (links the weight and the item)", answer: "de", hint: "Quantities are linked to the item with de." },
          { title: "Buying fruit", scene: "At the greengrocer's you ask the price and place an order.", turns: [["Greengrocer", "El kilo cuesta tres euros.", "A kilo costs three euros.", [["Entonces, quiero un kilo, por favor.", "Then I'd like a kilo, please.", true], ["Quiero tres euros de kilo ayer.", "The combination of price and quantity is not natural.", false]]]] },
          { title: "Ask about several oranges", prompt: "Choose how to ask the price of several oranges.", options: ["¿Cuánto cuestan las naranjas?", "¿Cuánto cuesta las naranjas?", "¿Cuántas cuesta la naranja?"], answer: "¿Cuánto cuestan las naranjas?", translation: "How much do the oranges cost? Cuestan agrees with the plural noun naranjas." }
        ] })
      ]
    },
    {
      id: "es-planes",
      lessons: [
        createSpanishLesson({ id: "es-planes-1", title: "Leisure and the past", objective: "Talk about a finished activity with common past forms.", vocabulary: [
          ["Ayer", "yesterday", "Ayer fui al cine.", "Yesterday I went to the cinema."],
          ["Fui", "I went / I was (past of ir or ser with yo)", "Fui al parque con amigos.", "I went to the park with friends."],
          ["Vi", "I saw (past of ver with yo)", "Vi una película española.", "I saw a Spanish film."],
          ["Película", "film, movie", "La película fue divertida.", "The film was fun."]
        ], steps: [
          null,
          { title: "The past tense of common verbs", explanation: "The simple past (pretérito) presents a finished action: ayer fui, vi una película. Fui can be the past of ser or ir; the rest of the sentence makes the meaning clear. Ver has the irregular form vi.", pattern: "Ayer fui al cine. · Vi una película.\nEl sábado comí con amigos.", examples: [["El domingo fui al parque.", "On Sunday I went to the park."], ["Anoche vimos una serie.", "Last night we watched a series."]], tip: "In much of Spain «he visto» is also used for the recent past; «ayer vi» is always natural." },
          { title: "Choose the past", prompt: "How do you say you went to the cinema yesterday?", options: ["Ayer fui al cine.", "Ayer voy al cine.", "Ayer ir al cine."], answer: "Ayer fui al cine.", feedback: "Fui is the past of ir for yo." },
          { title: "Complete what you did", prompt: "Ayer ___ una película. (past of ver)", answer: "vi", hint: "The past of ver with yo has two letters: vi." },
          { title: "Talking about the weekend", scene: "A friend asks what you did yesterday.", turns: [["Diego", "¿Qué hiciste ayer?", "What did you do yesterday?", [["Fui al cine y vi una película.", "I went to the cinema and saw a film.", true], ["Voy al cine mañana ayer.", "Mixes future and past.", false]]]] },
          { title: "Talk about an activity", prompt: "Choose a sentence about something you did yesterday.", options: ["Ayer vi una película.", "Ayer veo una película.", "Ayer ver una película."], answer: "Ayer vi una película.", translation: "Yesterday I saw a film: ver is in the past for a finished activity." }
        ] }),
        createSpanishLesson({ id: "es-planes-2", title: "Plans and the near future", objective: "Express plans with ir a + infinitive.", vocabulary: [
          ["Fin de semana", "weekend", "Este fin de semana voy a descansar.", "This weekend I'm going to rest."],
          ["Voy a", "I'm going to (form of ir followed by an infinitive, for a plan)", "Voy a visitar el museo.", "I'm going to visit the museum."],
          ["Quedar", "to arrange to meet", "He quedado con Ana.", "I've arranged to meet Ana."],
          ["Después", "afterwards, later", "Después vamos a cenar.", "Afterwards we're going to have dinner."]
        ], steps: [
          null,
          { title: "Plans with ir a + infinitive", explanation: "The near future is formed with conjugated ir + a + infinitive: voy a estudiar, vamos a salir. The main verb stays in the infinitive. Quedar con alguien is used for an arranged meeting.", pattern: "Voy a descansar. · Ella va a estudiar.\nVamos a quedar con Ana.", examples: [["Mañana voy a visitar a mis abuelos.", "Tomorrow I'm going to visit my grandparents."], ["Después vamos a cenar fuera.", "Afterwards we're going to eat out."]], tip: "In «visitar a mis abuelos», the a appears because the object is specific people." },
          { title: "Choose the plan", prompt: "How do you say «I'm going to visit the museum»?", options: ["Voy a visitar el museo.", "Voy visito el museo.", "Voy de visitar el museo."], answer: "Voy a visitar el museo.", feedback: "The pattern is conjugated ir + a + infinitive." },
          { title: "Complete the future", prompt: "Mañana ___ a estudiar en casa. (yo, a plan)", answer: "voy", hint: "With yo, the present of ir is voy." },
          { title: "Making plans for Saturday", scene: "A friend asks about your weekend plans.", turns: [["Ana", "¿Qué vas a hacer el sábado?", "What are you going to do on Saturday?", [["Voy a visitar a mi hermana y después vamos a cenar.", "I'm going to visit my sister and afterwards we're going to have dinner.", true], ["Voy visitar ayer y cenamos mañana.", "The answer mixes infinitives and tenses in a way that makes no sense.", false]]]] },
          { title: "Say a plan", prompt: "Choose the sentence «Este fin de semana vamos a descansar».", options: ["Este fin de semana vamos a descansar.", "Este fin de semana vamos descansamos.", "Este fin de semana somos descansar."], answer: "Este fin de semana vamos a descansar.", translation: "This weekend we're going to rest: the near future uses vamos a + infinitive." }
        ] }),
        createSpanishLesson({ id: "es-planes-3", title: "Weather, health and needs", objective: "Describe the weather, a state and a simple obligation.", vocabulary: [
          ["Hace calor", "it's hot", "Hoy hace calor en Madrid.", "It's hot in Madrid today."],
          ["Hace frío", "it's cold", "Por la mañana hace frío.", "It's cold in the morning."],
          ["Cansado / cansada", "tired (man / woman)", "Estoy cansada después del trabajo.", "I'm tired after work."],
          ["Tener que", "to have to", "Tengo que descansar.", "I have to rest."]
        ], steps: [
          null,
          { title: "Weather, states and obligation", explanation: "For the weather we say hace calor or hace frío. Estar describes how a person feels: estoy cansado/a. Tener que + infinitive expresses an obligation or need: tengo que descansar.", pattern: "Hoy hace calor. · Está lloviendo.\nEstoy cansado/a. · Tengo que dormir.", examples: [["Tenemos que salir temprano.", "We have to leave early."], ["Hace frío y estoy cansada.", "It's cold and I'm tired."]], tip: "We say «hace calor», but «el calor»; calor is a masculine noun." },
          { title: "Choose the weather phrase", prompt: "How do you say the temperature is high?", options: ["Hace calor.", "Está calor.", "Es frío calor."], answer: "Hace calor.", feedback: "The usual expression for a high temperature is hace calor." },
          { title: "Complete the need", prompt: "Tengo ___ descansar un poco. (it is necessary)", answer: "que", hint: "The structure for obligation is tener + que + infinitive." },
          { title: "Talking about how you feel", scene: "A classmate notices you are tired as you leave work.", turns: [["Classmate", "¿Estás bien?", "Are you OK?", [["Sí, pero estoy cansado y tengo que descansar.", "Yes, but I'm tired and I have to rest.", true], ["Soy cansado porque hace muy calor.", "Uses ser for a state and an unnatural weather expression.", false]]]] },
          { title: "Express an obligation", prompt: "Choose «Tenemos que ir a casa».", options: ["Tenemos que ir a casa.", "Somos que ir a casa.", "Tenemos ir que a casa."], answer: "Tenemos que ir a casa.", translation: "We have to go home: tener que + infinitive expresses the need." }
        ] })
      ]
    }
  ]
};
