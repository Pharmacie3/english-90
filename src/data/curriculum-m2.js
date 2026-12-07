/**
 * Mes 2 (Días 31–60): Pasado, Futuro e Historias Reales (A2 -> A2+/B1)
 * Semanas 5 a 8
 */
export const DAYS_M2 = [
  {
    day: 31, month: 2, week: 5, level: 'A2',
    title: 'El pasado de To Be: Was / Were',
    focus: 'Hablar de dónde estuviste y cómo fue tu día ayer',
    grammar: {
      topic: 'Was / Were y There was / There were',
      rule: 'El pasado de am/is es WAS (I/he/she/it) y el de are es WERE (you/we/they). Para "había" usa "There was / There were". Recuerda: nacer en inglés es pasado de To Be ("I was born").',
      pattern: 'Sujeto + was/were | Wasn’t/Weren’t | Was/Were + sujeto?',
      contrast: [
        { bad: 'I born in 1990.', good: 'I was born in 1990.', note: 'Siempre "was born" o "were born".' },
        { bad: 'Yesterday had a lot of traffic.', good: 'Yesterday there was a lot of traffic.', note: '"Había" es there was / there were.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase correcta sobre ayer:',
          options: ['Was there many people at the concert?', 'Were there many people at the concert?', 'Had many people at the concert?'],
          answer: 1,
          explain: '"Many people" es plural → "Were there...?".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "La película fue genial, pero estábamos muy cansados."',
          targetEn: 'The movie was great, but we were very tired.',
          distractors: ['were', 'was', 'had'],
          explain: 'The movie (it) → was; we → were.',
        },
      ],
    },
    vocab: [
      { id: 'd31_v1', en: 'I was born in...', es: 'Nací en...', phon: 'ai was born in', exEn: 'I was born in Madrid in May.', exEs: 'Nací en Madrid en mayo.' },
      { id: 'd31_v2', en: 'How was your weekend?', es: '¿Qué tal tu fin de semana?', phon: 'jau was ior wikend', exEn: 'Hey! How was your weekend?', exEs: '¡Hola! ¿Qué tal estuvo tu fin de semana?' },
      { id: 'd31_v3', en: 'It was worth it', es: 'Valió la pena', phon: 'it was werz it', exEn: 'The trip was long, but it was worth it.', exEs: 'El viaje fue largo, pero mereció la pena.' },
      { id: 'd31_v4', en: 'Crowded', es: 'Lleno de gente / abarrotado', phon: 'kraudid', exEn: 'The restaurant was really crowded last night.', exEs: 'El restaurante estaba llenísimo anoche.' },
      { id: 'd31_v5', en: 'Out of order', es: 'Fuera de servicio / averiado', phon: 'aut ov order', exEn: 'The lift was out of order all morning.', exEs: 'El ascensor estuvo averiado toda la mañana.' },
    ],
    video: {
      title: 'Contando qué tal fue el fin de semana',
      context: 'Dos compañeros hablan el lunes por la mañana sobre el concierto del sábado.',
      settingIcon: 'office',
      youtubeQuery: 'was were past simple conversation english video',
      lines: [
        { spk: 'Mia', en: 'Morning! How was your weekend? Was the concert good?', es: '¡Buenos días! ¿Qué tal el finde? ¿Estuvo bien el concierto?' },
        { spk: 'Leo', en: 'It was amazing! The sound was super clear.', es: '¡Fue increíble! El sonido era súper nítido.' },
        { spk: 'Mia', en: 'Were there a lot of people?', es: '¿Había mucha gente?' },
        { spk: 'Leo', en: 'Yes, the venue was packed, and we were tired yesterday, but it was worth it.', es: 'Sí, el local estaba a tope y ayer estábamos cansados, pero valió la pena.' },
      ],
      quiz: {
        questionEs: '¿Cómo describe Leo el concierto?',
        options: ['Aburrido y con poco público', 'Increíble, con buen sonido y lleno de gente', 'Se canceló por lluvia'],
        answer: 1,
        explain: 'Dice: "It was amazing! The sound was super clear" y "the venue was packed".'
      },
    },
    challenge: 'Cuenta en voz alta cómo estuvo tu fin de semana pasado usando was, wasn’t, were y there was/were.',
  },
  {
    day: 32, month: 2, week: 5, level: 'A2',
    title: 'Pasado regular (-ed) y sus 3 sonidos reales',
    focus: 'Pronunciar workED, playED y wantED sin añadir una sílaba extra donde no toca',
    grammar: {
      topic: 'Pronunciación de verbos regulares en -ed',
      rule: 'Solo añade sílaba extra (-id) si el verbo acaba en T o D (wanted, needed, decided). En el resto, la "e" NO suena: suena como /t/ tras sonidos sordos (worked = workt, liked = laikt) o /d/ suave (played, lived).',
      pattern: 'T/D → -id (waited) | P/K/S/SH/CH/F → -t (worked) | resto → -d (called)',
      contrast: [
        { bad: 'I work-ed (2 sílabas) yesterday.', good: 'I worked (/werkt/, 1 sílaba) yesterday.', note: 'La "e" es muda en worked, stopped, watched.' },
        { bad: 'I decide-d (2 sílabas).', good: 'I decided (/disaidid/, 3 sílabas).', note: 'Acaba en sonido D, así que sí suena "-id".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: '¿En cuál de estos verbos SÍ se pronuncia una sílaba extra "-id"?',
          options: ['watched', 'waited', 'cooked'],
          answer: 1,
          explain: '"Wait" acaba en T → "waited" suena /weitid/.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Llamé al médico y reservé una cita."',
          targetEn: 'I called the doctor and booked an appointment.',
          distractors: ['calling', 'book', 'to'],
          explain: 'Verbos regulares en pasado: called y booked.',
        },
      ],
    },
    vocab: [
      { id: 'd32_v1', en: 'Decided to...', es: 'Decidí...', phon: 'disaidid tu', exEn: 'We decided to stay home because of the rain.', exEs: 'Decidimos quedarnos en casa por la lluvia.' },
      { id: 'd32_v2', en: 'Arrived on time', es: 'Llegué a tiempo', phon: 'araivd on taim', exEn: 'Luckily, the train arrived on time.', exEs: 'Por suerte, el tren llegó puntual.' },
      { id: 'd32_v3', en: 'Booked a flight', es: 'Reservé un vuelo', phon: 'bukt a flait', exEn: 'I booked a flight to Edinburgh last night.', exEs: 'Anoche reservé un vuelo a Edimburgo.' },
      { id: 'd32_v4', en: 'Checked my messages', es: 'Revisé mis mensajes', phon: 'chekt mai mésiyis', exEn: 'I checked my messages right after lunch.', exEs: 'Miré mis mensajes justo después de comer.' },
      { id: 'd32_v5', en: 'Loved it', es: 'Me encantó', phon: 'lavd it', exEn: 'We watched that documentary and loved it.', exEs: 'Vimos ese documental y nos encantó.' },
    ],
    video: {
      title: 'Resumiendo una jornada muy productiva',
      context: 'Alguien cuenta paso a paso todo lo que resolvió ayer.',
      settingIcon: 'office',
      youtubeQuery: 'ed endings pronunciation english listening video',
      lines: [
        { spk: 'Clara', en: 'You got so much done yesterday! What happened?', es: '¡Hiciste muchísimo ayer! ¿Qué pasó?' },
        { spk: 'Dan', en: 'First, I checked all the emails and called our supplier.', es: 'Primero, revisé todos los correos y llamé a nuestro proveedor.' },
        { spk: 'Clara', en: 'Nice! And did you finish the presentation?', es: '¡Bien! ¿Y terminaste la presentación?' },
        { spk: 'Dan', en: 'Yes! I worked until six, saved everything, and walked home.', es: '¡Sí! Trabajé hasta las seis, guardé todo y volví andando a casa.' },
      ],
      quiz: {
        questionEs: '¿Cómo volvió Dan a casa después de trabajar hasta las seis?',
        options: ['En metro', 'En taxi', 'Andando'],
        answer: 2,
        explain: 'Dice: "saved everything, and walked home."'
      },
    },
    challenge: 'Lee en voz alta 5 verbos acabados en -ed cuidando no decir "work-ed": worked, walked, watched, helped, stopped.',
  },
  {
    day: 33, month: 2, week: 5, level: 'A2',
    title: 'Verbos irregulares Top (Parte 1: acción diaria)',
    focus: 'Automatizar went, had, did, got, made, took, saw, came en frases reales',
    grammar: {
      topic: 'Los 8 verbos irregulares que más se usan cada día',
      rule: 'Estos 8 verbos representan la mitad de cualquier historia en pasado: go→went, have→had, do→did, get→got, make→made, take→took, see→saw, come→came. Apréndelos en parejas de frase, no en listas mudas.',
      pattern: 'Sujeto + verbo irregular en pasado (igual para todas las personas)',
      contrast: [
        { bad: 'I goed to the pharmacy.', good: 'I went to the pharmacy.', note: 'Go cambia completamente a "went".' },
        { bad: 'She maked a mistake.', good: 'She made a mistake.', note: 'Make → made.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase correcta en pasado:',
          options: ['We taked the early bus and saw the sunrise.', 'We took the early bus and saw the sunrise.', 'We tooked the early bus and seed the sunrise.'],
          answer: 1,
          explain: 'Take → took, see → saw.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Ayer fui al centro y tomé un café rápido."',
          targetEn: 'Yesterday I went downtown and had a quick coffee.',
          distractors: ['goed', 'haved', 'have'],
          explain: 'Go → went; have → had.',
        },
      ],
    },
    vocab: [
      { id: 'd33_v1', en: 'Went out', es: 'Salí (de casa / a cenar)', phon: 'went aut', exEn: 'We went out for tapas on Friday.', exEs: 'Salimos de tapas el viernes.' },
      { id: 'd33_v2', en: 'Got home late', es: 'Llegué tarde a casa', phon: 'got joum leit', exEn: 'I got home late because of the traffic.', exEs: 'Llegué tarde a casa por el tráfico.' },
      { id: 'd33_v3', en: 'Made a decision', es: 'Tomé una decisión', phon: 'meid a disíshon', exEn: 'Finally, they made a decision.', exEs: 'Por fin tomaron una decisión.' },
      { id: 'd33_v4', en: 'Took a photo', es: 'Hice una foto', phon: 'tuk a foutou', exEn: 'She took a photo of the old bridge.', exEs: 'Hizo una foto del puente antiguo.' },
      { id: 'd33_v5', en: 'Saw an old friend', es: 'Vi a un viejo amigo', phon: 'so an old frend', exEn: 'Guess what? I saw an old friend at the airport.', exEs: '¿Adivina? Vi a un viejo amigo en el aeropuerto.' },
    ],
    video: {
      title: 'Contando un día imprevisto en la ciudad',
      context: 'Un amigo relata cómo acabó cenando con un conocido que se encontró por casualidad.',
      settingIcon: 'street',
      youtubeQuery: 'irregular verbs past simple story english video',
      lines: [
        { spk: 'Sam', en: 'Guess what happened yesterday? I went to the supermarket after work.', es: '¿Adivina qué pasó ayer? Fui al súper después del trabajo.' },
        { spk: 'Nora', en: 'Yeah? Did you buy dinner?', es: '¿Sí? ¿Compraste cena?' },
        { spk: 'Sam', en: 'Wait — I saw my college roommate! We got a coffee and talked for two hours.', es: 'Espera — ¡vi a mi compañero de universidad! Pillamos un café y hablamos dos horas.' },
        { spk: 'Nora', en: 'No way! No wonder you got home so late!', es: '¡No me digas! ¡Con razón llegaste tan tarde a casa!' },
      ],
      quiz: {
        questionEs: '¿A quién se encontró Sam en el supermercado?',
        options: ['A su jefe', 'A su compañero de universidad', 'A un primo'],
        answer: 1,
        explain: 'Sam dice: "I saw my college roommate!"'
      },
    },
    challenge: 'Cuenta 4 acciones reales de ayer usando went, had, got y saw.',
  },
  {
    day: 34, month: 2, week: 5, level: 'A2',
    title: 'Verbos irregulares Top (Parte 2: mente y comunicación)',
    focus: 'Dominar bought, paid, said, told, knew, thought, left, felt en diálogo',
    grammar: {
      topic: 'Irregulares clave de compras, comunicación y pensamiento',
      rule: 'Aprende el sonido real: bought (/bot/), thought (/zot/), said (/sed/ — ¡no /seid/!), told (/tould/), knew (/niu/), left (/left/), felt (/felt/), paid (/peid/).',
      pattern: 'buy→bought | think→thought | say→said | tell→told | leave→left',
      contrast: [
        { bad: 'He said (/seid/) goodbye.', good: 'He said (/sed/) goodbye.', note: '"Said" rima con "red" (/sed/).' },
        { bad: 'I payed with card.', good: 'I paid by card.', note: 'La ortografía correcta es "paid".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: '¿Cómo se escribe y pronuncia el pasado de "buy" (comprar)?',
          options: ['buyed', 'bought (/bot/)', 'brought'],
          answer: 1,
          explain: '"Bought" es comprar; "brought" (con R) es traer.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Pensé que dejé mis llaves en el coche."',
          targetEn: 'I thought I left my keys in the car.',
          distractors: ['thinked', 'leaved', 'forgot'],
          explain: 'Think → thought; leave → left (para objetos olvidados en un sitio se usa "leave", no "forget" cuando dices el lugar).',
        },
      ],
    },
    vocab: [
      { id: 'd34_v1', en: 'I thought so', es: 'Eso pensaba / me lo imaginaba', phon: 'ai zot sou', exEn: 'Is the meeting at four? — Yes, I thought so.', exEs: '¿La reunión es a las cuatro? — Sí, eso pensaba.' },
      { id: 'd34_v2', en: 'Left it at home', es: 'Lo dejé/olvidé en casa', phon: 'left it at joum', exEn: 'Oh no, I left my wallet at home!', exEs: '¡Oh no, me dejé la cartera en casa!' },
      { id: 'd34_v3', en: 'Told me the truth', es: 'Me dijo la verdad', phon: 'tould mi de truz', exEn: 'She told me the truth right away.', exEs: 'Ella me dijo la verdad enseguida.' },
      { id: 'd34_v4', en: 'Bought online', es: 'Comprado por internet', phon: 'bot onlain', exEn: 'I bought these headphones online yesterday.', exEs: 'Compré estos auriculares por internet ayer.' },
      { id: 'd34_v5', en: 'Felt much better', es: 'Me sentí mucho mejor', phon: 'felt mach beter', exEn: 'After resting a bit, I felt much better.', exEs: 'Tras descansar un poco, me sentí mucho mejor.' },
    ],
    video: {
      title: 'Olvido en el taxi y solución rápida',
      context: 'Una viajera cuenta cómo recuperó un paquete que dejó olvidado.',
      settingIcon: 'travel',
      youtubeQuery: 'english past tense irregular verbs listening video',
      lines: [
        { spk: 'Elena', en: 'I almost panicked this morning! I left my bag in the taxi.', es: '¡Casi entro en pánico esta mañana! Me dejé el bolso en el taxi.' },
        { spk: 'Paul', en: 'What?! How did you get it back?', es: '¿Qué?! ¿Cómo lo recuperaste?' },
        { spk: 'Elena', en: 'Luckily I paid by app, so I found the driver’s number and called him.', es: 'Por suerte pagué por la app, así que encontré el número del conductor y le llamé.' },
        { spk: 'Paul', en: 'That was smart! I bet you felt relieved when he brought it back.', es: '¡Qué lista! Seguro que sentiste un alivio cuando te lo trajo.' },
      ],
      quiz: {
        questionEs: '¿Cómo pudo Elena contactar con el taxista?',
        options: ['Recordó la matrícula', 'Pagó con la app y obtuvo su número', 'Fue a comisaría'],
        answer: 1,
        explain: 'Dice: "Luckily I paid by app, so I found the driver’s number".'
      },
    },
    challenge: 'Abre la sección Verbos Irregulares del Laboratorio y escucha 10 verbos seguidos repitiendo en voz alta.',
  },
  {
    day: 35, month: 2, week: 5, level: 'A2',
    title: 'Negar y preguntar en pasado: Did / Didn’t',
    focus: 'Hacer preguntas y negativas en pasado sin poner el verbo principal en pasado otra vez',
    grammar: {
      topic: 'El auxiliar DID / DIDN’T lo absorbe todo',
      rule: 'Igual que does absorbe la -s en presente, DID y DIDN’T absorben el pasado. Detrás de did o didn’t el verbo SIEMPRE vuelve a su forma base ("Did you go?", nunca "Did you went?").',
      pattern: 'Did + sujeto + verbo base? | Sujeto + didn’t + verbo base',
      contrast: [
        { bad: 'I didn’t went yesterday.', good: 'I didn’t go yesterday.', note: 'Didn’t + verbo base (go).' },
        { bad: 'Did you saw the message?', good: 'Did you see the message?', note: 'Did + verbo base (see).' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la pregunta correcta en pasado:',
          options: ['Where did you bought that coat?', 'Where did you buy that coat?', 'Where bought you that coat?'],
          answer: 1,
          explain: 'Did + you + buy (forma base).',
        },
        {
          type: 'build',
          promptEs: 'Construye: "No dormí bien anoche porque hacía calor."',
          targetEn: "I didn't sleep well last night because it was hot.",
          distractors: ['slept', 'don’t', 'were'],
          explain: 'Didn’t + sleep (base); it was hot (To Be no usa didn’t).',
        },
      ],
    },
    vocab: [
      { id: 'd35_v1', en: 'Didn’t mean to', es: 'No fue mi intención / sin querer', phon: 'dident miin tu', exEn: 'Sorry! I didn’t mean to wake you up.', exEs: '¡Perdón! No quería despertarte.' },
      { id: 'd35_v2', en: 'Did you hear that?', es: '¿Escuchaste eso?', phon: 'did iu jiar dat', exEn: 'Did you hear what she said?', exEs: '¿Escuchaste lo que dijo?' },
      { id: 'd35_v3', en: 'Last night', es: 'Anoche', phon: 'last nait', exEn: 'What time did you get back last night?', exEs: '¿A qué hora volviste anoche?' },
      { id: 'd35_v4', en: 'The day before yesterday', es: 'Anteayer', phon: 'de dei bifor iésterdei', exEn: 'We didn’t open the day before yesterday.', exEs: 'No abrimos anteayer.' },
      { id: 'd35_v5', en: 'A couple of days ago', es: 'Hace un par de días', phon: 'a kapol ov deis agou', exEn: 'I sent the package a couple of days ago.', exEs: 'Envié el paquete hace un par de días.' },
    ],
    video: {
      title: 'Aclarando un malentendido de pedido',
      context: 'Un cliente y un proveedor revisan qué ocurrió con un envío de ayer.',
      settingIcon: 'phone',
      youtubeQuery: 'did didnt past simple questions english video',
      lines: [
        { spk: 'Alex', en: 'Hi, did you receive our order yesterday afternoon?', es: 'Hola, ¿recibieron nuestro pedido ayer por la tarde?' },
        { spk: 'Rep', en: 'Wait, let me check. Hmm, we didn’t get an email from you.', es: 'Espere, déjeme comprobar. Mmm, no recibimos correo suyo.' },
        { spk: 'Alex', en: 'Really? I sent it at three! Did I type the wrong address?', es: '¿En serio? ¡Lo envié a las tres! ¿Escribí mal la dirección?' },
        { spk: 'Rep', en: 'Ah, here it is in spam! Sorry, I didn’t see it earlier. Sending it now!', es: '¡Ah, aquí está en spam! Perdón, no lo vi antes. ¡Lo envío ya!' },
      ],
      quiz: {
        questionEs: '¿Dónde estaba realmente el correo del pedido?',
        options: ['No se llegó a enviar', 'En la carpeta de spam', 'En otra empresa'],
        answer: 1,
        explain: 'El agente encuentra el correo: "Ah, here it is in spam!"'
      },
    },
    challenge: 'Pregúntate y respóndete en voz alta 3 cosas sobre ayer usando "Did I...? No, I didn’t...".',
  },
  {
    day: 36, month: 2, week: 5, level: 'A2',
    title: 'Contar historias reales (ago, then, finally)',
    focus: 'Ordenar anécdotas con marcadores temporales y Past Continuous (was -ing)',
    grammar: {
      topic: 'Narrar en pasado: Ago / While / Was -ing + Past Simple',
      rule: 'Para decir "hace X tiempo", AGO siempre va AL FINAL ("two years ago", nunca "ago two years"). Para contar qué estaba pasando cuando algo ocurrió de golpe: "I was walking when it started to rain".',
      pattern: 'Cantidad + ago | Was/Were + -ing + when + verbo pasado',
      contrast: [
        { bad: 'Ago three days I arrived.', good: 'I arrived three days ago.', note: '"Ago" siempre detrás de la cantidad de tiempo.' },
        { bad: 'When I cooked, the phone rang.', good: 'While I was cooking, the phone rang.', note: 'Acción larga de fondo en "was/were -ing".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: '¿Cómo dices "Empecé este curso hace un mes"?',
          options: ['I started this course ago one month.', 'I started this course one month ago.', 'I start this course since one month.'],
          answer: 1,
          explain: '"One month ago" al final de la frase.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Estaba leyendo cuando llamaste."',
          targetEn: 'I was reading when you called.',
          distractors: ['read', 'were', 'calling'],
          explain: 'Acción en curso (was reading) interrumpida por acción corta (called).',
        },
      ],
    },
    vocab: [
      { id: 'd36_v1', en: 'Two weeks ago', es: 'Hace dos semanas', phon: 'tu wiks agou', exEn: 'I started practicing two weeks ago.', exEs: 'Empecé a practicar hace dos semanas.' },
      { id: 'd36_v2', en: 'All of a sudden', es: 'De repente', phon: 'ol ov a saden', exEn: 'We were talking, and all of a sudden the lights went out.', exEs: 'Estábamos hablando y de repente se fue la luz.' },
      { id: 'd36_v3', en: 'Meanwhile', es: 'Mientras tanto', phon: 'miinwail', exEn: 'I cooked dinner; meanwhile, he set the table.', exEs: 'Yo hice la cena; mientras tanto él puso la mesa.' },
      { id: 'd36_v4', en: 'In the end', es: 'Al final (tras todo)', phon: 'in di end', exEn: 'It seemed complicated, but in the end everything worked out.', exEs: 'Parecía complicado, pero al final todo salió bien.' },
      { id: 'd36_v5', en: 'Turned out to be', es: 'Resultó ser', phon: 'ternd aut tu bi', exEn: 'The hotel turned out to be fantastic.', exEs: 'El hotel resultó ser fantástico.' },
    ],
    video: {
      title: 'Anécdota de viaje que salió mejor de lo esperado',
      context: 'Un amigo relata un imprevisto en el tren que acabó bien.',
      settingIcon: 'travel',
      youtubeQuery: 'past continuous vs past simple story english video',
      lines: [
        { spk: 'Hugo', en: 'So what happened on your trip to Lisbon last month?', es: 'Bueno, ¿qué pasó en tu viaje a Lisboa el mes pasado?' },
        { spk: 'Kate', en: 'Well, we were driving to the airport when the car made a weird noise.', es: 'Pues íbamos conduciendo al aeropuerto cuando el coche hizo un ruido raro.' },
        { spk: 'Hugo', en: 'Oh no! Did you miss your flight?', es: '¡Oh no! ¿Perdisteis el vuelo?' },
        { spk: 'Kate', en: 'No! All of a sudden we saw a taxi stand, jumped in, and made it in time!', es: '¡No! De repente vimos una parada de taxis, nos subimos y llegamos a tiempo.' },
      ],
      quiz: {
        questionEs: '¿Qué les pasó mientras iban al aeropuerto?',
        options: ['Se quedaron sin gasolina', 'El coche hizo un ruido raro', 'Se equivocaron de salida'],
        answer: 1,
        explain: 'Cuenta: "the car made a weird noise."'
      },
    },
    challenge: 'Cuenta una micro-anécdota de 30 segundos sobre algo que te pasó hace poco usando "ago" y "in the end".',
  },
  {
    day: 37, month: 2, week: 5, level: 'A2',
    title: 'Repaso y Test Semana 5 (Pasado completo)',
    focus: 'Dominar was/were, -ed, irregulares Top y preguntas con did sin titubear',
    grammar: {
      topic: 'Checkpoint Semana 5',
      rule: 'Ya puedes contar cualquier evento del pasado combinando was/were (estados y fondo), verbos regulares/irregulares (acciones) y did/didn’t (negativas y preguntas).',
      pattern: 'Was/Were | Verbo pasado | Did/Didn’t + verbo base | Was/Were -ing',
      contrast: [
        { bad: 'Did you went to the cinema?', good: 'Did you go to the cinema?', note: 'Con did el verbo va en base.' },
        { bad: 'Was very expensive.', good: 'It was very expensive.', note: 'Nunca sin sujeto.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase 100% correcta:',
          options: [
            'She didn’t told me nothing.',
            'She didn’t tell me anything about the delay.',
            'She not told me about the delay.',
          ],
          answer: 1,
          explain: 'Didn’t + tell (base) + anything (evitar doble negación).',
        },
        {
          type: 'build',
          promptEs: 'Construye: "¿Cuándo compraste ese iPad?"',
          targetEn: 'When did you buy that iPad?',
          distractors: ['bought', 'do', 'were'],
          explain: 'When + did + you + buy?',
        },
      ],
    },
    vocab: [
      { id: 'd37_v1', en: 'At first', es: 'Al principio', phon: 'at ferst', exEn: 'At first it felt strange, then it got easy.', exEs: 'Al principio se sintió raro, luego se hizo fácil.' },
      { id: 'd37_v2', en: 'Worked out well', es: 'Salió bien', phon: 'werkt aut wel', exEn: 'Everything worked out well in the end.', exEs: 'Todo salió bien al final.' },
      { id: 'd37_v3', en: 'Missed the bus', es: 'Perdí el autobús', phon: 'mist de bas', exEn: 'I woke up late and missed the bus.', exEs: 'Me desperté tarde y perdí el autobús.' },
      { id: 'd37_v4', en: 'Change my mind', es: 'Cambiar de opinión', phon: 'cheinch mai maind', exEn: 'I wanted to stay, but I changed my mind.', exEs: 'Quería quedarme, pero cambié de opinión.' },
      { id: 'd37_v5', en: 'Better than expected', es: 'Mejor de lo esperado', phon: 'beter dan ekspéktid', exEn: 'The presentation went better than expected.', exEs: 'La presentación fue mejor de lo esperado.' },
    ],
    video: {
      title: 'Resumiendo una semana movida',
      context: 'Dos amigos repasan cómo les fue un evento importante ayer.',
      settingIcon: 'cafe',
      youtubeQuery: 'past simple review conversation a2 english video',
      lines: [
        { spk: 'Ben', en: 'Hey! How did the meeting go two days ago?', es: '¡Oye! ¿Cómo fue la reunión de hace dos días?' },
        { spk: 'Eva', en: 'At first I was nervous because my laptop didn’t turn on!', es: '¡Al principio estaba nerviosa porque mi portátil no encendía!' },
        { spk: 'Ben', en: 'No! What did you do?', es: '¡No! ¿Qué hiciste?' },
        { spk: 'Eva', en: 'I used my iPad instead, and it worked out even better than expected!', es: '¡Usé mi iPad en su lugar, y salió incluso mejor de lo esperado!' },
      ],
      quiz: {
        questionEs: '¿Cómo resolvió Eva el problema de su portátil?',
        options: ['Canceló la reunión', 'Usó su iPad en su lugar', 'Pidió el ordenador de Ben'],
        answer: 1,
        explain: 'Dice: "I used my iPad instead".'
      },
    },
    challenge: 'Dedica hoy 10 minutos a repasar tarjetas del pasado en la pestaña Vocabulario (SRS).',
  },
  {
    day: 38, month: 2, week: 6, level: 'A2',
    title: 'Planes y futuro cercano: Going to',
    focus: 'Hablar de intenciones y planes ya decididos (y sonar natural diciendo "gonna")',
    grammar: {
      topic: 'Be + going to + verbo base',
      rule: 'Cuando ya tienes la intención o el plan pensado antes de hablar, usa "going to". En habla informal rápida suena "gonna" (en escritura formal escribe "going to"). Nunca olvides el verbo To Be delante!',
      pattern: 'Sujeto + am/is/are + going to + verbo base',
      contrast: [
        { bad: 'I going to travel next month.', good: 'I’m going to travel next month.', note: 'Siempre am/is/are delante de going to.' },
        { bad: 'I will go to visit my cousin (plan ya hecho).', good: 'I’m going to visit my cousin this weekend.', note: 'Planes previos → going to.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Si ya decidiste estudiar media hora esta noche, dices:',
          options: ['I going to study tonight.', 'I’m going to study for half an hour tonight.', 'I’m study going tonight.'],
          answer: 1,
          explain: 'Am + going to + verbo base.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "¿Qué vas a hacer este fin de semana?"',
          targetEn: 'What are you going to do this weekend?',
          distractors: ['will', 'do', 'doing'],
          explain: 'What + are + you + going to + do?',
        },
      ],
    },
    vocab: [
      { id: 'd38_v1', en: 'I’m going to...', es: 'Voy a...', phon: 'aim goin tu / aim gona', exEn: 'I’m going to book the hotel tonight.', exEs: 'Voy a reservar el hotel esta noche.' },
      { id: 'd38_v2', en: 'Next week / month', es: 'La próxima semana / el mes que viene', phon: 'nekst wik / manz', exEn: 'We’re going to launch a new service next month.', exEs: 'Vamos a lanzar un servicio nuevo el mes que viene.' },
      { id: 'd38_v3', en: 'Looking forward to...', es: 'Con muchas ganas de...', phon: 'lukin forwerd tu', exEn: 'I’m really looking forward to our holiday!', exEs: '¡Tengo muchísimas ganas de nuestras vacaciones!' },
      { id: 'd38_v4', en: 'Make time for...', es: 'Sacar tiempo para...', phon: 'meik taim for', exEn: 'I’m going to make time for daily listening.', exEs: 'Voy a sacar tiempo para la escucha diaria.' },
      { id: 'd38_v5', en: 'Sooner or later', es: 'Tarde o temprano', phon: 'suner or leiter', exEn: 'Sooner or later you’ll speak without thinking.', exEs: 'Tarde o temprano hablarás sin pensarlo.' },
    ],
    video: {
      title: 'Planeando las próximas vacaciones',
      context: 'Dos amigos comentan sus planes para el puente o verano.',
      settingIcon: 'travel',
      youtubeQuery: 'going to future plans conversation english video',
      lines: [
        { spk: 'Sara', en: 'So, what are you going to do for the long weekend?', es: 'Bueno, ¿qué vas a hacer en el puente?' },
        { spk: 'Tom', en: 'We’re going to rent a small house near the mountains.', es: 'Vamos a alquilar una casita cerca de la montaña.' },
        { spk: 'Sara', en: 'That sounds peaceful! Are you going to drive there?', es: '¡Suena muy tranquilo! ¿Vais a ir en coche?' },
        { spk: 'Tom', en: 'Yeah, we’re going to leave early on Friday. I’m really looking forward to it!', es: 'Sí, vamos a salir temprano el viernes. ¡Tengo muchas ganas!' },
      ],
      quiz: {
        questionEs: '¿Cómo van a viajar Tom y los suyos a la montaña?',
        options: ['En tren', 'En coche', 'En autobús'],
        answer: 1,
        explain: 'Sara pregunta "Are you going to drive there?" y Tom responde "Yeah".'
      },
    },
    challenge: 'Di en voz alta 3 planes reales que vas a hacer esta semana usando "I’m going to...".',
  },
  {
    day: 39, month: 2, week: 6, level: 'A2',
    title: 'Decisiones rápidas y promesas: Will / Won’t',
    focus: 'Saber cuándo usar Will (en el momento) frente a Going to (plan previo)',
    grammar: {
      topic: 'Will / ’ll / Won’t en conversaciones reales',
      rule: 'Usa WILL (casi siempre contraído: I’ll, we’ll, won’t) para: 1) decisiones tomadas AL INSTANTE ("The phone is ringing — I’ll get it!"), 2) promesas ("I won’t tell anyone"), 3) ofrecimientos ("I’ll help you"). Nunca digas "willn’t" -> es WON’T.',
      pattern: 'Sujeto + ’ll / won’t + verbo base | Will + sujeto + verbo?',
      contrast: [
        { bad: 'I’ll to call you later.', good: 'I’ll call you later.', note: 'Will no lleva "to" después.' },
        { bad: 'She willn’t come.', good: 'She won’t come.', note: 'Negativa de will = won’t.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Alguien dice "These bags are heavy!". Tú decides en el acto ayudar:',
          options: ['I’m going to help you.', 'I’ll help you carry one!', 'I help you!'],
          answer: 1,
          explain: 'Ofrecimiento o decisión espontánea al instante → "I’ll...".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "No te preocupes, no llegaré tarde."',
          targetEn: "Don't worry, I won't be late.",
          distractors: ['not', 'am', 'to'],
          explain: 'Promesa negativa con "won’t + verbo base".',
        },
      ],
    },
    vocab: [
      { id: 'd39_v1', en: 'I’ll take care of it', es: 'Yo me encargo de ello', phon: 'ail teik ker ov it', exEn: 'Leave the invoice here, I’ll take care of it.', exEs: 'Deja la factura aquí, yo me encargo.' },
      { id: 'd39_v2', en: 'I’ll let you know', es: 'Te aviso / te digo algo', phon: 'ail let iu nou', exEn: 'As soon as I hear back, I’ll let you know.', exEs: 'En cuanto sepa algo, te aviso.' },
      { id: 'd39_v3', en: 'It won’t take long', es: 'No tardará mucho', phon: 'it wount teik long', exEn: 'Wait here, it won’t take long at all.', exEs: 'Espera aquí, no tardará nada.' },
      { id: 'd39_v4', en: 'I promise', es: 'Te lo prometo', phon: 'ai prómis', exEn: 'I’ll send the summary tonight, I promise.', exEs: 'Enviaré el resumen esta noche, lo prometo.' },
      { id: 'd39_v5', en: 'Probably / Maybe', es: 'Probablemente / Quizás', phon: 'próbabli / meibi', exEn: 'I’ll probably finish around seven.', exEs: 'Probablemente terminaré sobre las siete.' },
    ],
    video: {
      title: 'Resolviendo un imprevisto en la oficina',
      context: 'Dos compañeros se reparten tareas urgentes por teléfono.',
      settingIcon: 'phone',
      youtubeQuery: 'will vs going to english conversation video',
      lines: [
        { spk: 'Paul', en: 'Hey, the client just asked for the updated PDF, and I’m on the train!', es: 'Oye, el cliente acaba de pedir el PDF actualizado y estoy en el tren.' },
        { spk: 'Ana', en: 'Don’t worry, I’m at my desk. I’ll send it to him right now.', es: 'No te preocupes, estoy en mi mesa. Se lo envío ahora mismo.' },
        { spk: 'Paul', en: 'Lifesaver! Thanks! Will you copy me on the email?', es: '¡Me salvas la vida! ¿Me pones en copia en el correo?' },
        { spk: 'Ana', en: 'Of course, I won’t forget. I’ll message you once it’s sent.', es: 'Por supuesto, no se me olvida. Te escribo en cuanto esté enviado.' },
      ],
      quiz: {
        questionEs: '¿Qué ofrece hacer Ana al momento?',
        options: ['Ir al tren', 'Enviar el PDF actualizado y poner en copia a Paul', 'Llamar mañana al cliente'],
        answer: 1,
        explain: 'Ana decide al instante: "I’ll send it to him right now" y "I won’t forget".'
      },
    },
    challenge: 'Practica en voz alta 3 promesas u ofrecimientos usando "I’ll..." y "I won’t...".',
  },
  {
    day: 40, month: 2, week: 6, level: 'A2',
    title: 'Citas confirmadas con Presente Continuo futuro',
    focus: 'Hablar de agenda cerrada (vuelos, médicos, cenas) como lo hacen los nativos',
    grammar: {
      topic: 'Present Continuous para citas con fecha/hora',
      rule: 'Cuando ya tienes billete, reserva o cita en el calendario, los nativos prefieren el Presente Continuo + marcador futuro ("I’m flying to London tomorrow", "We’re meeting at 6") en lugar de will.',
      pattern: 'Sujeto + am/is/are + verbo-ing + expresión futura (tomorrow, on Friday)',
      contrast: [
        { bad: 'Tomorrow I meet the dentist at 5.', good: 'Tomorrow I’m seeing the dentist at 5.', note: 'Cita confirmada en agenda → continuo.' },
        { bad: 'I’ll flying at 9 a.m.', good: 'I’m flying at 9 a.m.', note: 'Nunca mezcles will + -ing en citas simples.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Tienes ya comprados los billetes para el viernes. Dices:',
          options: ['We’re flying to Rome on Friday morning.', 'We fly to Rome on Friday morning (siempre).', 'We will flying to Rome.'],
          answer: 0,
          explain: 'Plan cerrado con billete → "We’re flying...".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Esta noche cenamos con mis padres."',
          targetEn: "We're having dinner with my parents tonight.",
          distractors: ['will', 'have', 'for'],
          explain: 'Cita fijada para esta noche → We’re having dinner.',
        },
      ],
    },
    vocab: [
      { id: 'd40_v1', en: 'What are you up to?', es: '¿Qué planes tienes? / ¿Qué andas haciendo?', phon: 'wat ar iu ap tu', exEn: 'What are you up to this Friday evening?', exEs: '¿Qué planes tienes este viernes por la tarde?' },
      { id: 'd40_v2', en: 'I’m seeing a client', es: 'Tengo cita con un cliente', phon: 'aim si-in a kláient', exEn: 'I’m seeing a client at eleven tomorrow.', exEs: 'Mañana veo a un cliente a las once.' },
      { id: 'd40_v3', en: 'Fit it in my schedule', es: 'Hacer hueco en mi agenda', phon: 'fit it in mai skédyul', exEn: 'Let me see if I can fit it in my schedule.', exEs: 'Déjame ver si puedo cuadrarlo en mi agenda.' },
      { id: 'd40_v4', en: 'Reschedule', es: 'Reprogramar / cambiar de fecha', phon: 'riskédyul', exEn: 'Could we reschedule our call for Thursday?', exEs: '¿Podríamos pasar nuestra llamada al jueves?' },
      { id: 'd40_v5', en: 'Look at the calendar', es: 'Mirar el calendario', phon: 'luk at de kálendar', exEn: 'Hold on, I’m checking my calendar on my phone.', exEs: 'Espera, estoy mirando el calendario en el móvil.' },
    ],
    video: {
      title: 'Cuadrando una cita en la agenda',
      context: 'Dos personas buscan hueco entre reuniones y un viaje.',
      settingIcon: 'office',
      youtubeQuery: 'making appointments arrangements english listening video',
      lines: [
        { spk: 'Leo', en: 'Hey, are you free to grab lunch on Wednesday?', es: 'Oye, ¿estás libre para comer el miércoles?' },
        { spk: 'Mia', en: 'Let me check... Oh, I’m meeting our accountant at one on Wednesday.', es: 'Déjame mirar... Ah, el miércoles quedo con nuestro contable a la una.' },
        { spk: 'Leo', en: 'No problem! What are you doing on Thursday?', es: '¡Sin problema! ¿Qué haces el jueves?' },
        { spk: 'Mia', en: 'Thursday works! Wait — I’m flying to Valencia at seven, so let’s meet at twelve thirty.', es: '¡El jueves va bien! Espera — vuelo a Valencia a las siete, así que quedemos a las doce y media.' },
      ],
      quiz: {
        questionEs: '¿Por qué prefiere Mia quedar a las 12:30 el jueves?',
        options: ['Porque tiene dentista', 'Porque vuela a Valencia a las siete', 'Porque tiene una reunión a las tres'],
        answer: 1,
        explain: 'Dice: "I’m flying to Valencia at seven, so let’s meet at twelve thirty."'
      },
    },
    challenge: 'Mira tu calendario real del iPhone/iPad y di en voz alta tus próximas 3 citas usando "I’m + -ing".',
  },
  {
    day: 41, month: 2, week: 6, level: 'A2',
    title: 'Aeropuerto, embarque y aduanas sin estrés',
    focus: 'Entender avisos de puerta de embarque, equipaje y preguntas de control',
    grammar: {
      topic: 'Inglés clave de aeropuerto (Check-in, Boarding, Customs)',
      rule: 'En aeropuertos escucha 4 palabras imán: "boarding pass" (tarjeta de embarque), "gate" (puerta), "delayed" (retrasado), "luggage / carry-on" (equipaje / de mano). Y recuerda: "How long are you staying?" se responde con duración ("For five days").',
      pattern: 'Check in | Drop off bags | Boarding gate | Connecting flight',
      contrast: [
        { bad: 'I stay for tourism 5 days.', good: 'I’m staying for five days on vacation.', note: 'Usa continuo + "for" + días.' },
        { bad: 'Where I pick up my maletas?', good: 'Where is baggage claim?', note: 'Recogida de equipajes = baggage claim.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Si ves en pantalla "Flight BA452 — Delayed", significa:',
          options: ['Embarcando ahora', 'Vuelo retrasado', 'Puerta cerrada'],
          answer: 1,
          explain: '"Delayed" = retrasado; "On time" = en hora; "Boarding" = embarcando.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "¿Qué puerta es para el vuelo a Londres?"',
          targetEn: 'Which gate is it for the flight to London?',
          distractors: ['door', 'who', 'travel'],
          explain: 'Puerta de embarque es siempre "gate", nunca "door".',
        },
      ],
    },
    vocab: [
      { id: 'd41_v1', en: 'Window or aisle seat?', es: '¿Asiento de ventanilla o pasillo?', phon: 'wíndou or ail siit', exEn: 'Would you prefer a window or an aisle seat?', exEs: '¿Prefiere asiento de ventanilla o pasillo?' },
      { id: 'd41_v2', en: 'Carry-on bag', es: 'Equipaje de mano', phon: 'kári-on bag', exEn: 'I only have a small carry-on bag today.', exEs: 'Hoy solo llevo un equipaje de mano pequeño.' },
      { id: 'd41_v3', en: 'Boarding time', es: 'Hora de embarque', phon: 'bordin taim', exEn: 'Boarding starts forty minutes before departure.', exEs: 'El embarque empieza cuarenta minutos antes de la salida.' },
      { id: 'd41_v4', en: 'Delayed by 30 minutes', es: 'Retrasado 30 minutos', phon: 'dileid bai zerti minits', exEn: 'Our flight is delayed by thirty minutes.', exEs: 'Nuestro vuelo lleva treinta minutos de retraso.' },
      { id: 'd41_v5', en: 'Baggage claim', es: 'Recogida de equipajes', phon: 'báguich kleim', exEn: 'Follow the signs to baggage claim.', exEs: 'Siga las señales hacia recogida de equipajes.' },
    ],
    video: {
      title: 'Facturación en el mostrador del aeropuerto',
      context: 'Un pasajero factura su maleta y recibe la puerta de embarque.',
      settingIcon: 'airport',
      youtubeQuery: 'at the airport check in english dialogue video',
      lines: [
        { spk: 'Agent', en: 'Good morning! Passport and booking confirmation, please.', es: '¡Buenos días! Pasaporte y confirmación de reserva, por favor.' },
        { spk: 'Traveler', en: 'Here you go. Just checking this one suitcase, and I have a carry-on.', es: 'Aquí tiene. Solo facturo esta maleta y llevo un equipaje de mano.' },
        { spk: 'Agent', en: 'Great. Would you like a window or an aisle seat?', es: 'Genial. ¿Le gustaría asiento de ventanilla o pasillo?' },
        { spk: 'Traveler', en: 'An aisle seat if possible. Is the flight on time?', es: 'Pasillo si es posible. ¿Sale puntual el vuelo?' },
      ],
      quiz: {
        questionEs: '¿Qué tipo de asiento pide el viajero y cuántas maletas factura?',
        options: ['Ventanilla · dos maletas', 'Pasillo · una maleta', 'Pasillo · ninguna'],
        answer: 1,
        explain: 'Dice: "Just checking this one suitcase" y pide "An aisle seat".'
      },
    },
    challenge: 'Escucha el vídeo de hoy en Pasada 1 sin subtítulos e intenta captar las 4 palabras clave del aeropuerto.',
  },
  {
    day: 42, month: 2, week: 6, level: 'A2',
    title: 'Hotel y solución de incidencias de viaje',
    focus: 'Reclamar o pedir cambios en un hotel con amabilidad pero firmeza',
    grammar: {
      topic: 'Pedir soluciones amablemente ("Could you possibly...?")',
      rule: 'Cuando algo falla en un viaje, no te enfades ni hables seco: la frase mágica "Excuse me, there seems to be a problem with..." abre todas las puertas.',
      pattern: 'There seems to be a problem with... | Would it be possible to...?',
      contrast: [
        { bad: 'The air conditioner no works, change me the room!', good: 'Excuse me, the AC isn’t working. Would it be possible to switch rooms?', note: 'Firmeza educada logra soluciones rápidas.' },
        { bad: 'I have cold in the room.', good: 'It’s freezing in my room.', note: 'Temperatura ambiental con "It’s...".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: '¿Cómo pides cambiar de habitación educadamente?',
          options: ['Change my room now.', 'Would it be possible to move to a quieter room?', 'I want other room please.'],
          answer: 1,
          explain: '"Would it be possible to...?" es elegante y efectiva.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Parece que hay un error en la factura."',
          targetEn: 'There seems to be a mistake on the bill.',
          distractors: ['have', 'is', 'in'],
          explain: '"There seems to be..." = parece haber...; "on the bill".',
        },
      ],
    },
    vocab: [
      { id: 'd42_v1', en: 'There seems to be...', es: 'Parece que hay...', phon: 'der siims tu bi', exEn: 'There seems to be a charge I don’t recognize.', exEs: 'Parece haber un cargo que no reconozco.' },
      { id: 'd42_v2', en: 'Air conditioning (AC)', es: 'Aire acondicionado', phon: 'er kondíshonin', exEn: 'The AC in room 205 isn’t cooling properly.', exEs: 'El aire acondicionado de la 205 no enfría bien.' },
      { id: 'd42_v3', en: 'Late check-out', es: 'Salida tardía', phon: 'leit chek aut', exEn: 'Could we ask for a late check-out until one?', exEs: '¿Podríamos pedir salida tardía hasta la una?' },
      { id: 'd42_v4', en: 'Extra towels', es: 'Toallas adicionales', phon: 'ekstra tauels', exEn: 'Could you send up two extra towels?', exEs: '¿Podrían subir dos toallas extra?' },
      { id: 'd42_v5', en: 'We’ll fix it right away', es: 'Lo arreglaremos enseguida', phon: 'wil fiks it rait awei', exEn: 'I’m sorry about that, we’ll fix it right away.', exEs: 'Disculpe las molestias, lo arreglamos enseguida.' },
    ],
    video: {
      title: 'Resolviendo un ruido en el hotel',
      context: 'Un huésped pide una habitación más tranquila en recepción.',
      settingIcon: 'travel',
      youtubeQuery: 'hotel problems complaints polite english video',
      lines: [
        { spk: 'Guest', en: 'Excuse me, there seems to be a lot of street noise in room 102.', es: 'Disculpe, parece que hay mucho ruido de calle en la habitación 102.' },
        { spk: 'Clerk', en: 'I’m so sorry to hear that! Is it keeping you awake?', es: '¡Cuánto lo siento! ¿No le deja dormir?' },
        { spk: 'Guest', en: 'A bit, yes. Would it be possible to move to a quieter room?', es: 'Un poco, sí. ¿Sería posible cambiarme a una habitación más tranquila?' },
        { spk: 'Clerk', en: 'Let me check... Yes! I have room 410 facing the courtyard. I’ll give you the new key now.', es: 'Déjeme ver... ¡Sí! Tengo la 410 que da al patio interior. Le doy la llave nueva ya.' },
      ],
      quiz: {
        questionEs: '¿Qué solución ofrece el recepcionista?',
        options: ['Tapones para los oídos', 'La habitación 410 que da al patio interior', 'Un descuento en el desayuno'],
        answer: 1,
        explain: 'Ofrece: "room 410 facing the courtyard."'
      },
    },
    challenge: 'Practica en voz alta una queja educada usando "There seems to be a problem with..." y "Would it be possible to...?".',
  },
  {
    day: 43, month: 2, week: 6, level: 'A2',
    title: 'Predecir, dudar y proponer: Might / May / Shall',
    focus: 'Expresar posibilidades ("Puede que...") y hacer propuestas ("¿Quedamos...?")',
    grammar: {
      topic: 'Posibilidad con Might / May y sugerencias',
      rule: 'Cuando no estás seguro al 100%, usa MIGHT ("It might rain later" = puede que llueva) en lugar de decir siempre "maybe + future". Para proponer un plan juntos usa "Shall we...?" o "How about + -ing?".',
      pattern: 'Sujeto + might (not) + verbo base | How about + -ing?',
      contrast: [
        { bad: 'Maybe it will raining.', good: 'It might rain later.', note: '"Might" es más corto y natural que "maybe it will".' },
        { bad: 'What do you think of go out?', good: 'How about going out for dinner?', note: 'Detrás de preposición (about) va -ing.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: '¿Cómo dices "Puede que lleguemos diez minutos tarde"?',
          options: ['We might to be ten minutes late.', 'We might be ten minutes late.', 'We might are ten minutes late.'],
          answer: 1,
          explain: 'Might + verbo base ("be"), sin "to".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "¿Qué tal si pedimos pizza esta noche?"',
          targetEn: 'How about ordering pizza tonight?',
          distractors: ['order', 'to', 'will'],
          explain: 'How about + verbo-ing ("ordering").',
        },
      ],
    },
    vocab: [
      { id: 'd43_v1', en: 'I might go...', es: 'Puede que vaya...', phon: 'ai mait gou', exEn: 'I might go to the gym after work.', exEs: 'Puede que vaya al gimnasio después de trabajar.' },
      { id: 'd43_v2', en: 'How about...?', es: '¿Qué tal si...?', phon: 'jau abaut', exEn: 'How about trying that new Thai place?', exEs: '¿Qué tal si probamos ese sitio tailandés nuevo?' },
      { id: 'd43_v3', en: 'It’s up to you', es: 'Como tú veas / tú decides', phon: 'its ap tu iu', exEn: 'Pizza or sushi? — It’s up to you!', exEs: '¿Pizza o sushi? — ¡Como tú quieras!' },
      { id: 'd43_v4', en: 'Just in case', es: 'Por si acaso', phon: 'yast in keis', exEn: 'Bring a light jacket just in case.', exEs: 'Trae una chaqueta ligera por si acaso.' },
      { id: 'd43_v5', en: 'Chances are...', es: 'Lo más probable es que...', phon: 'chansis ar', exEn: 'Chances are the flight will be busy.', exEs: 'Lo más probable es que el vuelo vaya lleno.' },
    ],
    video: {
      title: 'Decidiendo planes con tiempo incierto',
      context: 'Dos amigos improvisan el plan de la tarde según el clima.',
      settingIcon: 'street',
      youtubeQuery: 'might may possibility english listening conversation',
      lines: [
        { spk: 'Dan', en: 'Look at those clouds — it might rain this afternoon.', es: 'Mira esas nubes — puede que llueva esta tarde.' },
        { spk: 'Mia', en: 'True! Let’s bring umbrellas just in case. How about visiting the indoor market?', es: '¡Es verdad! Llevemos paraguas por si acaso. ¿Qué tal visitar el mercado cubierto?' },
        { spk: 'Dan', en: 'Nice idea! My cousin might join us around five.', es: '¡Buena idea! Puede que mi primo se una sobre las cinco.' },
        { spk: 'Mia', en: 'Awesome, we’ll text him once we get there.', es: 'Genial, le escribimos en cuanto lleguemos.' },
      ],
      quiz: {
        questionEs: '¿Qué plan alternativo propone Mia por si llueve?',
        options: ['Quedarse viendo series', 'Ir al mercado cubierto', 'Ir al cine'],
        answer: 1,
        explain: 'Propone: "How about visiting the indoor market?"'
      },
    },
    challenge: 'Formula 3 posibilidades reales para tu semana usando "I might..." y 1 propuesta usando "How about + -ing?".',
  },
  {
    day: 44, month: 2, week: 6, level: 'A2',
    title: 'Repaso y Test Semana 6 (Futuro y viajes)',
    focus: 'Elegir sin dudar entre going to, will, continuo futuro y might',
    grammar: {
      topic: 'Checkpoint Semana 6',
      rule: 'Resumen maestro del futuro: 1) Cita con fecha/ticket → Presente continuo ("I’m flying tomorrow"). 2) Plan pensado → Going to ("I’m going to study"). 3) Decisión en el acto/promesa → Will ("I’ll call you"). 4) Duda → Might.',
      pattern: 'I’m doing (cita) | I’m going to do (plan) | I’ll do (ahora mismo) | I might do (duda)',
      contrast: [
        { bad: 'I’ll meet my friend tomorrow at 5 (ya acordado).', good: 'I’m meeting my friend tomorrow at 5.', note: 'Cita cerrada = Presente continuo.' },
        { bad: 'Wait, I’m going to open the door (suena el timbre).', good: 'Wait, I’ll open the door!', note: 'Reacción espontánea = I’ll.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Suena el teléfono y dices que lo coges tú:',
          options: ['I’m going to answer it.', 'I’ll get it!', 'I might answer it.'],
          answer: 1,
          explain: 'Decisión inmediata → "I’ll get it!".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Puede que reservemos las entradas mañana."',
          targetEn: 'We might book the tickets tomorrow.',
          distractors: ['to', 'going', 'will'],
          explain: 'Might + verbo base sin "to".',
        },
      ],
    },
    vocab: [
      { id: 'd44_v1', en: 'I’ll get it', es: 'Ya lo cojo / atiendo yo', phon: 'ail get it', exEn: 'Someone’s at the door — I’ll get it!', exEs: 'Hay alguien en la puerta — ¡ya abro yo!' },
      { id: 'd44_v2', en: 'Keep in touch', es: 'Mantenerse en contacto', phon: 'kiip in tach', exEn: 'Have a safe flight and keep in touch!', exEs: '¡Buen vuelo y seguimos en contacto!' },
      { id: 'd44_v3', en: 'Make sure', es: 'Asegurarse de', phon: 'meik shur', exEn: 'Make sure you pack your charger.', exEs: 'Asegúrate de meter tu cargador.' },
      { id: 'd44_v4', en: 'Ahead of schedule', es: 'Antes de lo previsto', phon: 'ajed ov skédyul', exEn: 'We finished the project ahead of schedule.', exEs: 'Terminamos el proyecto antes de lo previsto.' },
      { id: 'd44_v5', en: 'Book in advance', es: 'Reservar con antelación', phon: 'buk in adváns', exEn: 'We’re going to book the train tickets in advance.', exEs: 'Vamos a reservar los billetes de tren con antelación.' },
    ],
    video: {
      title: 'Últimos preparativos antes de viajar',
      context: 'Una pareja repasa su lista de viaje la noche anterior.',
      settingIcon: 'airport',
      youtubeQuery: 'future forms going to will present continuous review video',
      lines: [
        { spk: 'Elena', en: 'Okay, we’re flying out at eight a.m. tomorrow. Did you pack the adapters?', es: 'Vale, volamos mañana a las ocho de la mañana. ¿Metiste los adaptadores?' },
        { spk: 'Mark', en: 'Oops, I forgot! I’ll put them in my carry-on right now.', es: '¡Ups, se me olvidó! Los meto en el equipaje de mano ahora mismo.' },
        { spk: 'Elena', en: 'Great. I’m going to order the taxi for five thirty just to be safe.', es: 'Genial. Voy a pedir el taxi para las cinco y media para ir seguros.' },
        { spk: 'Mark', en: 'Good call! Traffic might be slow near the tunnel.', es: '¡Buena idea! Puede que el tráfico vaya lento cerca del túnel.' },
      ],
      quiz: {
        questionEs: '¿A qué hora pide Elena el taxi y por qué?',
        options: ['A las 6:30 porque viven cerca', 'A las 5:30 por si hay tráfico lento cerca del túnel', 'A las 7:00 porque el vuelo se retrasó'],
        answer: 1,
        explain: 'Elena pide el taxi para las 5:30 y Mark añade que el tráfico podría ir lento.'
      },
    },
    challenge: 'Repasa en Vocabulario (SRS) todas las palabras de viajes, pasado y futuro acumuladas hasta hoy.',
  },
  {
    day: 45, month: 2, week: 7, level: 'A2',
    title: 'Comparativos: comparar opciones al instante',
    focus: 'Comparar precios, tamaños, velocidades y calidad con soltura (-er vs more)',
    grammar: {
      topic: 'Comparativos (-er than / more ... than / as ... as)',
      rule: 'Adjetivos cortos (1 sílaba o 2 acabados en -y): añade -ER (cheaper, faster, easier). Largos (2+ sílabas): MORE + adjetivo (more comfortable, more expensive). Irregulares clave: good→better, bad→worse, far→farther.',
      pattern: 'A + is + (-er / more ...) + than + B | A is as + adj + as B',
      contrast: [
        { bad: 'This phone is more good than that one.', good: 'This phone is better than that one.', note: 'Nunca "more good": siempre "better".' },
        { bad: 'She is taller that me.', good: 'She is taller than me.', note: 'En comparativos siempre es THAN, nunca "that".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la comparación correcta:',
          options: ['Taking the train is more fast than driving.', 'Taking the train is faster than driving.', 'Taking the train is fast than driving.'],
          answer: 1,
          explain: '"Fast" es corto (1 sílaba) → "faster than".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Hoy hace mucho más calor que ayer."',
          targetEn: 'Today is much hotter than yesterday.',
          distractors: ['more', 'that', 'hot'],
          explain: 'Para reforzar un comparativo usa "much" delante: "much hotter than".',
        },
      ],
    },
    vocab: [
      { id: 'd45_v1', en: 'Much better than...', es: 'Mucho mejor que...', phon: 'mach beter dan', exEn: 'The audio quality is much better than before.', exEs: 'La calidad de audio es mucho mejor que antes.' },
      { id: 'd45_v2', en: 'Not as expensive as...', es: 'No tan caro como...', phon: 'not as ikspénsiv as', exEn: 'This brand is not as expensive as the other one.', exEs: 'Esta marca no es tan cara como la otra.' },
      { id: 'd45_v3', en: 'A bit slower', es: 'Un poco más lento', phon: 'a bit slówer', exEn: 'Can we listen to it a bit slower?', exEs: '¿Podemos escucharlo un poco más despacio?' },
      { id: 'd45_v4', en: 'More convenient', es: 'Más práctico / cómodo', phon: 'mor konvínient', exEn: 'The iPad screen is more convenient for reading.', exEs: 'La pantalla del iPad es más cómoda para leer.' },
      { id: 'd45_v5', en: 'Getting easier', es: 'Volviéndose más fácil', phon: 'getin ísier', exEn: 'Listening without subtitles is getting easier.', exEs: 'Escuchar sin subtítulos se está haciendo más fácil.' },
    ],
    video: {
      title: 'Comparando dos modelos en una tienda',
      context: 'Un comprador compara dos dispositivos según batería, tamaño y precio.',
      settingIcon: 'shop',
      youtubeQuery: 'comparatives and superlatives english conversation video',
      lines: [
        { spk: 'Buyer', en: 'Excuse me, what’s the difference between these two tablets?', es: 'Disculpe, ¿cuál es la diferencia entre estas dos tabletas?' },
        { spk: 'Clerk', en: 'Well, the Pro model has a brighter screen and is much faster.', es: 'Bueno, el modelo Pro tiene pantalla más brillante y es mucho más rápido.' },
        { spk: 'Buyer', en: 'Right, and the standard one is lighter and not as expensive, right?', es: 'Claro, y el estándar es más ligero y no tan caro, ¿verdad?' },
        { spk: 'Clerk', en: 'Exactly. For everyday reading and videos, the lighter one is even more comfortable.', es: 'Exacto. Para lectura diaria y vídeos, el más ligero es incluso más cómodo.' },
      ],
      quiz: {
        questionEs: '¿Qué ventaja destaca el vendedor del modelo estándar para lectura y vídeos?',
        options: ['Tiene mejor cámara', 'Es más ligero, menos caro y más cómodo', 'Carga más rápido'],
        answer: 1,
        explain: 'Destaca que es más ligero, menos caro y más cómodo para uso diario.'
      },
    },
    challenge: 'Compara tu iPhone y tu iPad en voz alta con 3 frases usando better, lighter, bigger y more comfortable.',
  },
  {
    day: 46, month: 2, week: 7, level: 'A2',
    title: 'Superlativos: lo mejor, lo más rápido y lo peor',
    focus: 'Destacar la mejor opción de un grupo usando the -est / the most',
    grammar: {
      topic: 'Superlativos (the -est / the most / the best / the worst)',
      rule: 'No olvides "THE" delante del superlativo ("the best restaurant", no "best restaurant") y usa "IN" para lugares/grupos ("the best coffee in town", nunca "of town").',
      pattern: 'the + adjetivo-est | the most + adjetivo largo | the best / the worst',
      contrast: [
        { bad: 'It’s the most cheapest option of the city.', good: 'It’s the cheapest option in the city.', note: 'Nunca mezcles most + -est; lugar usa "in".' },
        { bad: 'This is the more important thing.', good: 'This is the most important thing.', note: 'Superlativo = "most", comparativo = "more".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase correcta:',
          options: ['She is the best colleague of the office.', 'She is the best colleague in the office.', 'She is best colleague in the office.'],
          answer: 1,
          explain: 'Superlativo lleva "the" y el ámbito lleva "in" ("in the office").',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Esta es la forma más rápida de aprender."',
          targetEn: 'This is the fastest way to learn.',
          distractors: ['most', 'more', 'in'],
          explain: '"Fast" es corto → "the fastest way to learn".',
        },
      ],
    },
    vocab: [
      { id: 'd46_v1', en: 'The best part is...', es: 'Lo mejor es que...', phon: 'de best part is', exEn: 'The best part is you can practice anywhere.', exEs: 'Lo mejor es que puedes practicar en cualquier sitio.' },
      { id: 'd46_v2', en: 'The worst thing about...', es: 'Lo peor de...', phon: 'de werst zing abaut', exEn: 'The worst thing about winter is getting up in the dark.', exEs: 'Lo peor del invierno es levantarse a oscuras.' },
      { id: 'd46_v3', en: 'The most useful', es: 'El/la más útil', phon: 'de moust iúsful', exEn: 'Listening daily is the most useful habit.', exEs: 'Escuchar a diario es el hábito más útil.' },
      { id: 'd46_v4', en: 'At least', es: 'Al menos / por lo menos', phon: 'at liist', exEn: 'Watch at least one short video a day.', exEs: 'Mira al menos un vídeo corto al día.' },
      { id: 'd46_v5', en: 'By far', es: 'Con diferencia', phon: 'bai far', exEn: 'That was by far the easiest lesson.', exEs: 'Esa fue con diferencia la lección más fácil.' },
    ],
    video: {
      title: 'Recomendando los mejores sitios de la ciudad',
      context: 'Una residente recomienda cafetería, parque y transporte a un visitante.',
      settingIcon: 'cafe',
      youtubeQuery: 'superlatives conversation english listening video',
      lines: [
        { spk: 'Guest', en: 'What’s the best place in town for a quick breakfast?', es: '¿Cuál es el mejor sitio de la ciudad para un desayuno rápido?' },
        { spk: 'Local', en: 'By far the best bakery is around the corner — they have the freshest croissants!', es: 'Con diferencia la mejor panadería está a la vuelta — ¡tienen los cruasanes más frescos!' },
        { spk: 'Guest', en: 'Awesome! And what’s the fastest way to reach the old castle?', es: '¡Genial! ¿Y cuál es la forma más rápida de llegar al castillo antiguo?' },
        { spk: 'Local', en: 'Take the tram! Driving there is the worst idea because parking is impossible.', es: '¡Coge el tranvía! Ir en coche es la peor idea porque aparcar es imposible.' },
      ],
      quiz: {
        questionEs: '¿Por qué desaconseja ir en coche al castillo?',
        options: ['Porque la calle está cortada', 'Porque aparcar es imposible', 'Porque el tranvía es gratis'],
        answer: 1,
        explain: 'Explica: "because parking is impossible."'
      },
    },
    challenge: 'Di 3 superlativos reales sobre tu ciudad usando "the best ... in", "the fastest ..." y "by far".',
  },
  {
    day: 47, month: 2, week: 7, level: 'A2',
    title: 'Salud, síntomas, médico y farmacia',
    focus: 'Explicar síntomas con precisión y entender instrucciones de medicamentos',
    grammar: {
      topic: 'Dolores y recomendaciones: Have a + síntoma / Should',
      rule: 'Para dolores usa "I have a headache / sore throat / fever" (con artículo "a") o "My back hurts". Para dar consejo usa SHOULD ("You should take this after meals"). Ojo: "constipated" = estreñido, NO constipado ("have a cold").',
      pattern: 'I have a + dolor/síntoma | You should / shouldn’t + verbo base',
      contrast: [
        { bad: 'I’m constipated. (cuando estás resfriado)', good: 'I have a cold and a blocked nose.', note: 'Falso amigo clásico: constipated = estreñido.' },
        { bad: 'You should to rest.', good: 'You should rest and drink plenty of water.', note: 'Should va sin "to".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Si alguien tiene dolor de garganta y tos, ¿qué frase es correcta?',
          options: ['I have throat pain and I’m constipated.', 'I have a sore throat and a cough.', 'I am hurt in throat.'],
          answer: 1,
          explain: '"Have a sore throat and a cough" es la expresión médica cotidiana.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Deberías tomar un comprimido cada ocho horas."',
          targetEn: 'You should take one tablet every eight hours.',
          distractors: ['to', 'musts', 'all'],
          explain: 'Should + take (base); frecuencia = "every eight hours".',
        },
      ],
    },
    vocab: [
      { id: 'd47_v1', en: 'I have a sore throat', es: 'Me duele la garganta', phon: 'ai jav a sor zrout', exEn: 'I’ve had a sore throat since yesterday.', exEs: 'Me duele la garganta desde ayer.' },
      { id: 'd47_v2', en: 'Over-the-counter', es: 'Sin receta médica', phon: 'ouver de kaunter', exEn: 'Is there something over-the-counter for allergies?', exEs: '¿Hay algo sin receta para la alergia?' },
      { id: 'd47_v3', en: 'Side effects', es: 'Efectos secundarios', phon: 'said ifékts', exEn: 'Does this medicine cause any side effects?', exEs: '¿Produce algún efecto secundario este medicamento?' },
      { id: 'd47_v4', en: 'Twice a day after meals', es: 'Dos veces al día tras las comidas', phon: 'twais a dei after miils', exEn: 'Take one capsule twice a day after meals.', exEs: 'Tome una cápsula dos veces al día tras las comidas.' },
      { id: 'd47_v5', en: 'Prescription', es: 'Receta médica', phon: 'priskrípshon', exEn: 'You’ll need a prescription for antibiotics.', exEs: 'Necesitará receta para antibióticos.' },
    ],
    video: {
      title: 'Consulta en una farmacia internacional',
      context: 'Un paciente describe síntomas leves y el farmacéutico explica la pauta.',
      settingIcon: 'health',
      youtubeQuery: 'at the pharmacy english conversation symptoms advice video',
      lines: [
        { spk: 'Patient', en: 'Hello, I have a terrible headache and a blocked nose. Do you have anything over-the-counter?', es: 'Hola, tengo un dolor de cabeza terrible y nariz taponada. ¿Tiene algo sin receta?' },
        { spk: 'Pharm', en: 'Yes, of course. Do you have any allergies or take other medication?', es: 'Sí, por supuesto. ¿Tiene alguna alergia o toma otra medicación?' },
        { spk: 'Patient', en: 'No allergies at all. Does it make you sleepy?', es: 'Ninguna alergia. ¿Da sueño?' },
        { spk: 'Pharm', en: 'This daytime formula won’t make you drowsy. Take one tablet every eight hours with water.', es: 'Esta fórmula de día no le dará somnolencia. Tome un comprimido cada ocho horas con agua.' },
      ],
      quiz: {
        questionEs: '¿Qué pauta de dosificación indica el farmacéutico?',
        options: ['Dos pastillas antes de dormir', 'Un comprimido cada 8 horas con agua', 'Solo cuando duela mucho'],
        answer: 1,
        explain: 'Indica: "Take one tablet every eight hours with water."'
      },
    },
    challenge: 'Practica explicar la pauta de un fármaco en inglés en voz alta ("Take one tablet every... with food/water").',
  },
  {
    day: 48, month: 2, week: 7, level: 'A2',
    title: 'Opinar, acordar y discrepar con tacto',
    focus: 'Expresar tu punto de vista sin sonar tajante ("I think...", "I see your point, but...")',
    grammar: {
      topic: 'Opinión y desacuerdo educado',
      rule: 'En inglés raramente se dice "No, you are wrong". Usa colchones de cortesía: "I think / I believe", "In my opinion", "I agree with you" (ojo: "agree" ES UN VERBO, nunca digas "I am agree" ❌).',
      pattern: 'I agree / I don’t agree | In my opinion, ... | That’s a good point, however...',
      contrast: [
        { bad: 'I am agree with you.', good: 'I agree with you.', note: 'NEVER "am agree": agree es verbo como like.' },
        { bad: 'For me, this plan is good.', good: 'In my opinion, this plan works well.', note: 'Evita empezar todas las opiniones con "For me".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase gramaticalmente correcta:',
          options: ['I’m totally agree with Sara.', 'I totally agree with Sara.', 'I agree to Sara.'],
          answer: 1,
          explain: 'Agree es verbo normal ("I agree") + preposición "with" para personas.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Tienes razón, pero deberíamos comprobar el coste."',
          targetEn: 'You have a point, but we should check the cost.',
          distractors: ['are', 'to', 'agree'],
          explain: '"You have a point" = tienes razón / buen punto.',
        },
      ],
    },
    vocab: [
      { id: 'd48_v1', en: 'I completely agree', es: 'Estoy totalmente de acuerdo', phon: 'ai komplítli agrii', exEn: 'I completely agree with your suggestion.', exEs: 'Estoy totalmente de acuerdo con tu sugerencia.' },
      { id: 'd48_v2', en: 'I see your point, but...', es: 'Entiendo tu punto, pero...', phon: 'ai sii ior point bat', exEn: 'I see your point, but we need more data.', exEs: 'Entiendo tu postura, pero necesitamos más datos.' },
      { id: 'd48_v3', en: 'It seems to me that...', es: 'Me parece que...', phon: 'it siims tu mi dat', exEn: 'It seems to me that morning sessions work best.', exEs: 'Me parece que las sesiones de mañana funcionan mejor.' },
      { id: 'd48_v4', en: 'On the other hand', es: 'Por otro lado', phon: 'on di oder jand', exEn: 'It’s fast; on the other hand, it costs a bit more.', exEs: 'Es rápido; por otro lado, cuesta un poco más.' },
      { id: 'd48_v5', en: 'Fair enough', es: 'Me parece justo / vale, tiene sentido', phon: 'fer ináf', exEn: 'If you’re tired, let’s stop here. — Fair enough.', exEs: 'Si estás cansado, lo dejamos aquí. — Vale, me parece bien.' },
    ],
    video: {
      title: 'Debatiendo dos ideas para mejorar el trabajo',
      context: 'Dos socios evalúan cambiar el horario de apertura.',
      settingIcon: 'office',
      youtubeQuery: 'expressing opinions agreeing disagreeing english video',
      lines: [
        { spk: 'Leo', en: 'I think we should open thirty minutes earlier on weekdays.', es: 'Creo que deberíamos abrir treinta minutos antes entre semana.' },
        { spk: 'Ana', en: 'I see your point, but do we actually get customers at eight a.m.?', es: 'Entiendo tu punto, pero ¿realmente vienen clientes a las ocho?' },
        { spk: 'Leo', en: 'Yes, commuters pass by on their way to the train. On the other hand, staying open past eight p.m. is quiet.', es: 'Sí, la gente que va a trabajar pasa camino del tren. Por otro lado, abrir pasadas las ocho es tranquilo.' },
        { spk: 'Ana', en: 'Fair enough! I agree it’s worth testing for one month.', es: '¡Tiene sentido! Estoy de acuerdo en que vale la pena probarlo un mes.' },
      ],
      quiz: {
        questionEs: '¿Por qué cree Leo que funcionaría abrir antes?',
        options: ['Porque el alquiler baja', 'Porque pasan viajeros camino del tren', 'Porque lo pide el ayuntamiento'],
        answer: 1,
        explain: 'Dice: "commuters pass by on their way to the train."'
      },
    },
    challenge: 'Di tu opinión sobre trabajar desde casa vs oficina usando "In my opinion", "On the other hand" y "I agree".',
  },
  {
    day: 49, month: 2, week: 7, level: 'A2',
    title: 'Intensidad: Too, Enough, So y Such',
    focus: 'Decir "demasiado", "suficiente" y "tan/tanto" sin confundir el orden de las palabras',
    grammar: {
      topic: 'Too vs Enough y So vs Such',
      rule: 'TOO va DELANTE del adjetivo ("too hot" = demasiado caliente, negativo). ENOUGH va DETRÁS del adjetivo ("good enough"), pero DELANTE del sustantivo ("enough time"). SO + adjetivo ("so good") vs SUCH + (a) + adjetivo + sustantivo ("such a good day").',
      pattern: 'too + adj | adj + enough | enough + sustantivo | such + (a) + sustantivo',
      contrast: [
        { bad: 'This tea is enough hot.', good: 'This tea is hot enough.', note: 'Enough va DETRÁS del adjetivo.' },
        { bad: 'He is a so nice person.', good: 'He is such a nice person.', note: 'Si hay sustantivo ("person"), usa SUCH.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase correcta:',
          options: ['We don’t have time enough.', 'We don’t have enough time.', 'It is too much expensive.'],
          answer: 1,
          explain: 'Con sustantivo ("time") va DELANTE: "enough time". Y con adjetivo se dice "too expensive" (no "too much").',
        },
        {
          type: 'build',
          promptEs: 'Construye: "El volumen está demasiado alto; no te oigo."',
          targetEn: "The volume is too loud; I can't hear you.",
          distractors: ['enough', 'such', 'much'],
          explain: 'Too + adjetivo ("too loud").',
        },
      ],
    },
    vocab: [
      { id: 'd49_v1', en: 'Good enough', es: 'Suficientemente bueno', phon: 'gud ináf', exEn: 'Don’t wait for perfection — good enough is great!', exEs: 'No esperes la perfección — suficientemente bueno ya es genial.' },
      { id: 'd49_v2', en: 'Too fast / Too small', es: 'Demasiado rápido / pequeño', phon: 'tu fast / tu smol', exEn: 'That speaker talks a bit too fast for me.', exEs: 'Ese hablante habla un poco demasiado rápido para mí.' },
      { id: 'd49_v3', en: 'Such a relief', es: 'Qué alivio tan grande', phon: 'sach a rilif', exEn: 'Finding my passport was such a relief!', exEs: '¡Encontrar mi pasaporte fue un alivio tan grande!' },
      { id: 'd49_v4', en: 'I’ve had enough', es: 'Ya he tenido suficiente / estoy harto', phon: 'aiv jad ináf', exEn: 'No more coffee for me, I’ve had enough!', exEs: 'No más café para mí, ¡ya he tomado bastante!' },
      { id: 'd49_v5', en: 'So far, so good', es: 'Por ahora, todo bien', phon: 'sou far, sou gud', exEn: 'How’s week seven going? — So far, so good!', exEs: '¿Cómo va la semana siete? — ¡Por ahora, todo bien!' },
    ],
    video: {
      title: 'Probando un apartamento nuevo',
      context: 'Dos personas visitan un piso y valoran luz, espacio y precio.',
      settingIcon: 'home',
      youtubeQuery: 'too enough so such english grammar conversation video',
      lines: [
        { spk: 'Eva', en: 'What do you think of the living room? It’s so bright!', es: '¿Qué te parece el salón? ¡Es tan luminoso!' },
        { spk: 'Ben', en: 'Yeah, it’s such a nice space, and big enough for a large desk.', es: 'Sí, es un espacio tan agradable, y bastante grande para un escritorio amplio.' },
        { spk: 'Eva', en: 'What about the kitchen? Is it too small for us?', es: '¿Y la cocina? ¿Es demasiado pequeña para nosotros?' },
        { spk: 'Ben', en: 'Not at all, there’s enough storage, and the neighborhood is so quiet.', es: 'Para nada, hay suficiente almacenaje y el barrio es muy tranquilo.' },
      ],
      quiz: {
        questionEs: '¿Qué opina Ben de la cocina?',
        options: ['Es demasiado pequeña', 'Tiene suficiente almacenaje y no es demasiado pequeña', 'Necesita reforma urgente'],
        answer: 1,
        explain: 'Responde: "Not at all, there’s enough storage".'
      },
    },
    challenge: 'Describe algo a tu alrededor con "too...", "...enough", "so..." y "such a...".',
  },
  {
    day: 50, month: 2, week: 7, level: 'A2',
    title: 'Pedir favores y explicar problemas con calma',
    focus: 'Usar "Would you mind + -ing?" y explicar fallos técnicos o cotidianos',
    grammar: {
      topic: 'Cortesía avanzada: Would you mind + -ing?',
      rule: '"Would you mind + verbo-ing?" significa "¿Te importaría...?". Ojo: si aceptas el favor, respondes "Not at all / No, go ahead" (porque preguntas si le importa: No me importa = sí lo hago!).',
      pattern: 'Would you mind + verbo-ing? | Do you mind if I + presente?',
      contrast: [
        { bad: 'Would you mind to open the window?', good: 'Would you mind opening the window?', note: 'Detrás de "mind" siempre verbo en -ing.' },
        { bad: 'Yes, sure! (tras Would you mind?)', good: 'Not at all! / No problem, go ahead.', note: '"Not at all" = no me importa en absoluto (sí puedes).' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Alguien pregunta "Would you mind closing the door?" y tú estás encantado de hacerlo:',
          options: ['Yes, I mind.', 'Not at all, I’ll close it now.', 'Would you mind to close?'],
          answer: 1,
          explain: '"Not at all" significa que no te importa hacerlo.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "¿Te importaría enviar esto por correo electrónico?"',
          targetEn: 'Would you mind sending this by email?',
          distractors: ['to', 'send', 'sent'],
          explain: 'Would you mind + verbo-ing ("sending").',
        },
      ],
    },
    vocab: [
      { id: 'd50_v1', en: 'Would you mind...?', es: '¿Te importaría...?', phon: 'wud iu maind', exEn: 'Would you mind turning the volume down a bit?', exEs: '¿Te importaría bajar un poco el volumen?' },
      { id: 'd50_v2', en: 'Not at all', es: 'En absoluto / para nada', phon: 'not at ol', exEn: 'May I sit here? — Not at all, go ahead!', exEs: '¿Puedo sentarme aquí? — ¡Para nada, adelante!' },
      { id: 'd50_v3', en: 'It froze / crashed', es: 'Se quedó colgado / se cerró (app)', phon: 'it frous / krasht', exEn: 'The screen froze when I opened the file.', exEs: 'La pantalla se congeló al abrir el archivo.' },
      { id: 'd50_v4', en: 'Restart it', es: 'Reiniciarlo', phon: 'ristárt it', exEn: 'Try turning it off to restart it.', exEs: 'Prueba a apagarlo para reiniciarlo.' },
      { id: 'd50_v5', en: 'Appreciate it', es: 'Te lo agradezco mucho', phon: 'apríshieit it', exEn: 'Thanks for your help, I really appreciate it.', exEs: 'Gracias por tu ayuda, te lo agradezco mucho.' },
    ],
    video: {
      title: 'Pidiendo un favor en un vuelo o tren',
      context: 'Dos pasajeros intercambian ayuda cortés con el equipaje y la ventanilla.',
      settingIcon: 'airport',
      youtubeQuery: 'would you mind polite requests english conversation video',
      lines: [
        { spk: 'Mia', en: 'Excuse me, would you mind helping me lift this bag into the overhead bin?', es: 'Disculpe, ¿le importaría ayudarme a subir esta maleta al compartimento superior?' },
        { spk: 'Sam', en: 'Not at all! There you go — careful, it’s quite heavy.', es: '¡En absoluto! Ahí va — cuidado, pesa bastante.' },
        { spk: 'Mia', en: 'Thanks so much, I really appreciate it! Do you mind if I lower the shade slightly?', es: 'Muchas gracias, ¡se lo agradezco mucho! ¿Le importa si bajo un poco la persiana?' },
        { spk: 'Sam', en: 'No, go ahead! The sun is bright on this side.', es: '¡No, adelante! El sol da fuerte por este lado.' },
      ],
      quiz: {
        questionEs: '¿Qué dos favores pide Mia en la escena?',
        options: ['Cambiar de asiento y pedir agua', 'Subir la maleta y bajar un poco la persiana', 'Prestarle un cargador'],
        answer: 1,
        explain: 'Pide ayuda con el equipaje y permiso para bajar la persiana ("lower the shade").'
      },
    },
    challenge: 'Formula 2 favores reales con "Would you mind + -ing?" pensando en situaciones de trabajo o viaje.',
  },
  {
    day: 51, month: 2, week: 7, level: 'A2',
    title: 'Repaso y Test Semana 7',
    focus: 'Consolidar comparativos, superlativos, salud, opinión y too/enough',
    grammar: {
      topic: 'Checkpoint Semana 7',
      rule: 'Esta semana has ganado precisión para comparar, opinar, negociar y pedir ayuda médica. Repasa: THAN en comparativos, IN con superlativos de lugar, I AGREE (sin am), adj + ENOUGH, y MIND + -ING.',
      pattern: '-er/more than | the -est/most in | I agree with | adj + enough | mind + -ing',
      contrast: [
        { bad: 'I’m agree that this is more cheap.', good: 'I agree that this is cheaper.', note: 'Sin "am" delante de agree y "cheaper".' },
        { bad: 'Is enough fast for me.', good: 'It’s fast enough for me.', note: 'Sujeto "It’s" + adjetivo + enough.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase impecable:',
          options: [
            'Would you mind to repeat that? I am agree it’s important.',
            'Would you mind repeating that? I agree it’s the most important step.',
            'Do you mind repeat that? Is very important.',
          ],
          answer: 1,
          explain: 'Mind + -ing ("repeating"), "I agree" sin am, y "the most important".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Esta app es mucho más rápida que la anterior."',
          targetEn: 'This app is much faster than the old one.',
          distractors: ['more', 'that', 'best'],
          explain: 'Much + comparativo (-er) + than + the old one.',
        },
      ],
    },
    vocab: [
      { id: 'd51_v1', en: 'As far as I know', es: 'Que yo sepa / hasta donde sé', phon: 'as far as ai nou', exEn: 'As far as I know, the pharmacy is open until nine.', exEs: 'Que yo sepa, la farmacia abre hasta las nueve.' },
      { id: 'd51_v2', en: 'Take it easy', es: 'Tómatelo con calma / descansa', phon: 'teik it isi', exEn: 'If you have a fever, take it easy today.', exEs: 'Si tienes fiebre, tómatelo con calma hoy.' },
      { id: 'd51_v3', en: 'Worth the effort', es: 'Merece el esfuerzo', phon: 'werz di éfert', exEn: 'Fifty-one days! Definitely worth the effort.', exEs: '¡Cincuenta y un días! Sin duda merece el esfuerzo.' },
      { id: 'd51_v4', en: 'No doubt', es: 'Sin duda', phon: 'nou daut', exEn: 'No doubt your vocabulary has doubled.', exEs: 'Sin duda tu vocabulario se ha duplicado.' },
      { id: 'd51_v5', en: 'In the long run', es: 'A largo plazo', phon: 'in de long ran', exEn: 'Daily habits pay off in the long run.', exEs: 'Los hábitos diarios dan frutos a largo plazo.' },
    ],
    video: {
      title: 'Consultando opiniones sobre dos métodos de estudio',
      context: 'Dos estudiantes comparan aprender con tarjetas sueltas frente a vídeos con contexto.',
      settingIcon: 'cafe',
      youtubeQuery: 'english listening practice comparing ideas opinions video',
      lines: [
        { spk: 'Nora', en: 'Which method works better for you — word lists or short videos?', es: '¿Qué método te funciona mejor — listas de palabras o vídeos cortos?' },
        { spk: 'Leo', en: 'Videos, by far! Listening in context is much easier to remember.', es: '¡Vídeos, con diferencia! Escuchar en contexto es mucho más fácil de recordar.' },
        { spk: 'Nora', en: 'I completely agree. Would you mind sharing your favorite channel?', es: 'Totalmente de acuerdo. ¿Te importaría compartir tu canal favorito?' },
        { spk: 'Leo', en: 'Not at all! VOA Learning English is clear enough for A2, and BBC is great too.', es: '¡En absoluto! VOA Learning English es bastante claro para A2, y la BBC también es genial.' },
      ],
      quiz: {
        questionEs: '¿Por qué prefiere Leo los vídeos cortos frente a las listas?',
        options: ['Son más cortos', 'Escuchar en contexto es mucho más fácil de recordar', 'No tienen gramática'],
        answer: 1,
        explain: 'Afirma: "Listening in context is much easier to remember."'
      },
    },
    challenge: 'Abre un vídeo real de BBC Learning English o VOA en la pestaña Vídeos y míralo hoy con el método de 3 pasadas.',
  },
  {
    day: 52, month: 2, week: 8, level: 'B1',
    title: 'Experiencias de vida: Present Perfect (Have you ever...?)',
    focus: 'Preguntar y contar experiencias hasta hoy sin decir cuándo ocurrieron',
    grammar: {
      topic: 'Present Perfect (Have / Has + Participio)',
      rule: 'No traduzcas literal "He ido" pensando siempre en español: en inglés Present Perfect conecta el pasado con el presente. Para preguntar "¿Alguna vez has...?" usa "Have you ever + participio?" (been, seen, tried, visited).',
      pattern: 'Sujeto + have/has (’ve/’s) + participio | Have you ever + participio?',
      contrast: [
        { bad: 'Did you ever went to New York?', good: 'Have you ever been to New York?', note: 'Experiencias de vida sin fecha → Have you ever been to...' },
        { bad: 'I have never saw that film.', good: 'I’ve never seen that film.', note: 'Usa el participio (seen), no el pasado simple (saw).' },
      ],
      exercises: [
        {
          type: 'choice',
          question: '¿Cómo preguntas "¿Has trabajado alguna vez en el extranjero?"?',
          options: ['Have you ever worked abroad?', 'Did you ever worked abroad?', 'Are you ever work abroad?'],
          answer: 0,
          explain: 'Have + you + ever + participio ("worked").',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Nunca he probado el sushi."',
          targetEn: 'I have never tried sushi.',
          distractors: ['didn’t', 'ever', 'try'],
          explain: 'Con "never" el verbo va afirmativo: "I have never tried".',
        },
      ],
    },
    vocab: [
      { id: 'd52_v1', en: 'Have you ever...?', es: '¿Alguna vez has...?', phon: 'jav iu ever', exEn: 'Have you ever traveled alone?', exEs: '¿Has viajado alguna vez solo/a?' },
      { id: 'd52_v2', en: 'I’ve never been to...', es: 'Nunca he estado en...', phon: 'aiv never bin tu', exEn: 'I’ve never been to Scotland, I’d love to go!', exEs: 'Nunca he estado en Escocia, ¡me encantaría ir!' },
      { id: 'd52_v3', en: 'Abroad', es: 'En el extranjero', phon: 'abród', exEn: 'She has lived abroad for three years.', exEs: 'Ella ha vivido en el extranjero tres años.' },
      { id: 'd52_v4', en: 'So many times', es: 'Tantas veces', phon: 'sou meni taims', exEn: 'I’ve watched that movie so many times!', exEs: '¡He visto esa película tantas veces!' },
      { id: 'd52_v5', en: 'Once / Twice', es: 'Una vez / Dos veces', phon: 'wans / twais', exEn: 'Yes, I’ve tried surfing once or twice.', exEs: 'Sí, he probado el surf una o dos veces.' },
    ],
    video: {
      title: 'Charlando sobre viajes y experiencias curiosas',
      context: 'Dos amigos descubren sitios donde nunca han estado.',
      settingIcon: 'cafe',
      youtubeQuery: 'present perfect have you ever english conversation video',
      lines: [
        { spk: 'Sam', en: 'Have you ever been to Ireland, Clara?', es: '¿Has estado alguna vez en Irlanda, Clara?' },
        { spk: 'Clara', en: 'Yes, I’ve been to Dublin twice! Have you ever visited?', es: '¡Sí, he estado en Dublín dos veces! ¿Has ido tú alguna vez?' },
        { spk: 'Sam', en: 'No, I’ve never been there, though I’ve read so much about it.', es: 'No, nunca he estado allí, aunque he leído muchísimo sobre el país.' },
        { spk: 'Clara', en: 'You should definitely go — it’s one of the friendliest places I’ve ever seen.', es: 'Deberías ir sin duda — es de los sitios más amables que he visto nunca.' },
      ],
      quiz: {
        questionEs: '¿Cuántas veces ha estado Clara en Dublín?',
        options: ['Una vez', 'Dos veces', 'Nunca'],
        answer: 1,
        explain: 'Responde: "I’ve been to Dublin twice!"'
      },
    },
    challenge: 'Responde en voz alta a 3 preguntas: Have you ever flown to London? Have you ever spoken English on the phone? Have you ever cooked paella?',
  },
  {
    day: 53, month: 2, week: 8, level: 'B1',
    title: 'Just, Already y Yet: novedades del momento',
    focus: 'Decir "acabo de...", "ya lo hice" y "todavía no" en el día a día y oficina',
    grammar: {
      topic: 'Just / Already / Yet con Present Perfect',
      rule: 'JUST = acabar de hacer algo ("I’ve just arrived"). ALREADY = ya (afirmativas: "I’ve already sent it"). YET = todavía no / ¿ya? (siempre AL FINAL de negativas y preguntas: "Have you finished yet? No, not yet").',
      pattern: 'have + just/already + participio | haven’t + participio + yet',
      contrast: [
        { bad: 'I just now finish.', good: 'I’ve just finished.', note: 'Acabar de = have/has + just + participio.' },
        { bad: 'I haven’t already eaten.', good: 'I haven’t eaten yet.', note: 'En negativas se usa "yet" al final, no "already".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Tu jefe pregunta si enviaste el pedido y ya lo hiciste hace 2 minutos:',
          options: ['Yes, I’ve just sent it!', 'Yes, I’ve sent it yet!', 'Yes, I already sent yet!'],
          answer: 0,
          explain: '"Just" expresa que acaba de ocurrir hace un momento.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "¿Ya has visto ese vídeo?"',
          targetEn: 'Have you watched that video yet?',
          distractors: ['already', 'did', 'just'],
          explain: 'En preguntas de "ya" usamos "yet" al final.',
        },
      ],
    },
    vocab: [
      { id: 'd53_v1', en: 'I’ve just arrived', es: 'Acabo de llegar', phon: 'aiv yast araivd', exEn: 'Give me a second, I’ve just arrived home.', exEs: 'Dame un segundo, acabo de llegar a casa.' },
      { id: 'd53_v2', en: 'Not yet', es: 'Todavía no', phon: 'not iet', exEn: 'Are we ready to leave? — Not yet, five minutes!', exEs: '¿Listos para salir? — ¡Todavía no, cinco minutos!' },
      { id: 'd53_v3', en: 'I’ve already done it', es: 'Ya lo he hecho', phon: 'aiv olredi dan it', exEn: 'Don’t worry about the report, I’ve already done it.', exEs: 'No te preocupes por el informe, ya lo he hecho.' },
      { id: 'd53_v4', en: 'Just in time', es: 'Justo a tiempo', phon: 'yast in taim', exEn: 'You’ve called just in time!', exEs: '¡Has llamado justo a tiempo!' },
      { id: 'd53_v5', en: 'Any news yet?', es: '¿Alguna novedad ya?', phon: 'eni nius iet', exEn: 'Have you heard any news yet?', exEs: '¿Has tenido alguna noticia ya?' },
    ],
    video: {
      title: 'Preparando una entrega urgente',
      context: 'Dos compañeros confirman qué tareas están hechas ya y cuáles faltan.',
      settingIcon: 'office',
      youtubeQuery: 'just already yet present perfect english video',
      lines: [
        { spk: 'Ana', en: 'Hey Paul, have you checked the morning deliveries yet?', es: 'Hola Paul, ¿has revisado ya las entregas de la mañana?' },
        { spk: 'Paul', en: 'Yes, the courier has just left! I’ve already updated the spreadsheet.', es: 'Sí, ¡el repartidor acaba de salir! Ya he actualizado la hoja.' },
        { spk: 'Ana', en: 'Oh, super fast! Have you emailed the supplier about tomorrow’s order?', es: '¡Oh, súper rápido! ¿Has escrito ya al proveedor por el pedido de mañana?' },
        { spk: 'Paul', en: 'Not yet — I’m writing that email right now.', es: 'Todavía no — estoy escribiendo ese correo ahora mismo.' },
      ],
      quiz: {
        questionEs: '¿Qué tarea aún NO ha completado Paul?',
        options: ['Actualizar la hoja', 'Recibir al repartidor', 'Escribir el correo al proveedor'],
        answer: 2,
        explain: 'Responde: "Not yet — I’m writing that email right now."'
      },
    },
    challenge: 'Di 3 cosas hoy sobre tu jornada usando "I’ve just...", "I’ve already..." y "I haven’t ... yet".',
  },
  {
    day: 54, month: 2, week: 8, level: 'B1',
    title: 'For vs Since y Present Perfect vs Past Simple',
    focus: 'Dejar de traducir "Llevo 2 años viviendo aquí" mal como presente simple',
    grammar: {
      topic: 'Cuánto tiempo llevas haciendo algo (For / Since) vs Cuándo empezó (Ago)',
      rule: 'En español decimos "Vivo aquí desde hace 5 años" en presente, pero en inglés si empezó en el pasado y SIGUE ahora, usa Present Perfect: "I’ve lived here FOR five years" (duración) o "SINCE 2021" (fecha de inicio). Si la acción ya terminó con fecha cerrada ("yesterday, in 2020"), usa Past Simple.',
      pattern: 'I’ve lived/worked... + FOR (duración) / SINCE (momento exacto)',
      contrast: [
        { bad: 'I live in Valencia since 2018.', good: 'I’ve lived in Valencia since 2018.', note: 'Si sigue ocurriendo hoy, usa Present Perfect, no presente simple.' },
        { bad: 'I’ve seen him yesterday.', good: 'I saw him yesterday.', note: '"Yesterday" es tiempo cerrado → Past Simple.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: '¿Cómo dices "Llevo estudiando inglés casi dos meses"?',
          options: ['I study English since two months.', 'I’ve studied English for almost two months.', 'I’ve studied English since almost two months.'],
          answer: 1,
          explain: 'Duración ("two months") → "for" + Present Perfect.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Trabajamos juntos desde 2022."',
          targetEn: 'We have worked together since 2022.',
          distractors: ['for', 'work', 'ago'],
          explain: 'Punto de inicio exacto (2022) → "since 2022".',
        },
      ],
    },
    vocab: [
      { id: 'd54_v1', en: 'For a long time', es: 'Durante mucho tiempo', phon: 'for a long taim', exEn: 'We haven’t seen each other for a long time!', exEs: '¡Hace muchísimo tiempo que no nos vemos!' },
      { id: 'd54_v2', en: 'Since last month', es: 'Desde el mes pasado', phon: 'sins last manz', exEn: 'I’ve practiced every morning since last month.', exEs: 'He practicado cada mañana desde el mes pasado.' },
      { id: 'd54_v3', en: 'How long have you...?', es: '¿Cuánto tiempo llevas...?', phon: 'jau long jav iu', exEn: 'How long have you lived in this neighborhood?', exEs: '¿Cuánto tiempo llevas viviendo en este barrio?' },
      { id: 'd54_v4', en: 'Ever since', es: 'Desde entonces', phon: 'ever sins', exEn: 'I moved here in 2020 and I’ve loved it ever since.', exEs: 'Me mudé en 2020 y me ha encantado desde entonces.' },
      { id: 'd54_v5', en: 'Recently / Lately', es: 'Últimamente / recientemente', phon: 'rísentli / leitli', exEn: 'Have you watched any good series lately?', exEs: '¿Has visto alguna buena serie últimamente?' },
    ],
    video: {
      title: 'Reencuentro y preguntas de trayectoria',
      context: 'Dos conocidos hablan de cuánto tiempo llevan en su trabajo y ciudad.',
      settingIcon: 'cafe',
      youtubeQuery: 'for and since present perfect vs past simple english video',
      lines: [
        { spk: 'Tom', en: 'How long have you worked at the clinic, Elena?', es: '¿Cuánto tiempo llevas trabajando en la clínica, Elena?' },
        { spk: 'Elena', en: 'I’ve been there for almost six years! I started right after I moved here in 2020.', es: '¡Llevo casi seis años! Empecé justo después de mudarme aquí en 2020.' },
        { spk: 'Tom', en: 'Wow, time flies! Have you lived in the same neighborhood since then?', es: 'Guau, ¡el tiempo vuela! ¿Has vivido en el mismo barrio desde entonces?' },
        { spk: 'Elena', en: 'Actually, we bought a flat near the park two years ago, and we’ve loved it ever since.', es: 'De hecho, compramos un piso cerca del parque hace dos años y nos encanta desde entonces.' },
      ],
      quiz: {
        questionEs: '¿Cuándo compró Elena su piso cerca del parque?',
        options: ['En 2020', 'Hace seis años', 'Hace dos años'],
        answer: 2,
        explain: 'Usa Past Simple + ago para el momento concreto: "two years ago".'
      },
    },
    challenge: 'Di en voz alta cuánto tiempo llevas viviendo en tu ciudad (for/since) y cuándo empezaste tu trabajo/estudios (Past Simple + ago/in).',
  },
  {
    day: 55, month: 2, week: 8, level: 'B1',
    title: 'Phrasal Verbs imprescindibles (Parte 1: el día a día)',
    focus: 'Entender y usar wake up, get up, look for, find out, pick up y put on',
    grammar: {
      topic: 'Cómo funcionan los Phrasal Verbs sin volverse loco',
      rule: 'Un phrasal verb = verbo + partícula que cambia el significado ("pick up" = recoger / aprender de oído). Regla de oro con pronombres (it/them): el pronombre SIEMPRE va EN MEDIO ("pick it up", nunca "pick up it" ❌).',
      pattern: 'Verbo + objeto + partícula | Verbo + pronombre (it/them) + partícula',
      contrast: [
        { bad: 'Pick up it from the floor.', good: 'Pick it up from the floor.', note: 'Los pronombres "it / them / him" van en medio.' },
        { bad: 'I’m looking my keys.', good: 'I’m looking for my keys.', note: 'Buscar = look FOR (no olvides "for").' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase correcta sobre recoger un paquete:',
          options: ['I’ll pick up it at five.', 'I’ll pick it up at five.', 'I’ll pick up to it at five.'],
          answer: 1,
          explain: 'Pronombre "it" siempre en medio: "pick it up".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Acabo de enterarme de la buena noticia."',
          targetEn: 'I just found out the good news.',
          distractors: ['looked', 'picked', 'for'],
          explain: '"Find out" = descubrir / enterarse de algo.',
        },
      ],
    },
    vocab: [
      { id: 'd55_v1', en: 'Find out', es: 'Averiguar / enterarse', phon: 'faind aut', exEn: 'Let me call and find out what time they open.', exEs: 'Déjame llamar y averiguar a qué hora abren.' },
      { id: 'd55_v2', en: 'Pick up', es: 'Recoger / contestar / coger (idioma)', phon: 'pik ap', exEn: 'Can you pick me up at the station at six?', exEs: '¿Puedes recogerme en la estación a las seis?' },
      { id: 'd55_v3', en: 'Look after', es: 'Cuidar de (alguien / algo)', phon: 'luk áfter', exEn: 'My neighbor is looking after our plants.', exEs: 'Mi vecina está cuidando nuestras plantas.' },
      { id: 'd55_v4', en: 'Get along with', es: 'Llevarse bien con', phon: 'get along wid', exEn: 'I really get along with my new team.', exEs: 'Me llevo muy bien con mi nuevo equipo.' },
      { id: 'd55_v5', en: 'Figure out', es: 'Descifrar / resolver / entender cómo', phon: 'fíguer aut', exEn: 'Don’t worry, we’ll figure it out together.', exEs: 'No te preocupes, lo resolveremos juntos.' },
    ],
    video: {
      title: 'Coordinando recados y logística familiar',
      context: 'Una pareja organiza recoger un paquete y cuidar al perro.',
      settingIcon: 'phone',
      youtubeQuery: 'most common phrasal verbs daily conversation english video',
      lines: [
        { spk: 'Leo', en: 'Hey, did you find out where our parcel is?', es: 'Oye, ¿has averiguado dónde está nuestro paquete?' },
        { spk: 'Mia', en: 'Yeah! It’s at the local shop. Could you pick it up on your way home?', es: '¡Sí! Está en la tienda del barrio. ¿Podrías recogerlo de camino a casa?' },
        { spk: 'Leo', en: 'Sure, I’ll pick it up after work. Oh, and who’s looking after Max tomorrow?', es: 'Claro, lo recojo después del trabajo. Ah, ¿y quién cuida de Max mañana?' },
        { spk: 'Mia', en: 'My sister offered! He really gets along with her, so we’ll figure everything out.', es: '¡Se ofreció mi hermana! Se lleva genial con ella, así que lo organizamos todo.' },
      ],
      quiz: {
        questionEs: '¿Dónde está el paquete que debe recoger Leo?',
        options: ['En la oficina de correos', 'En la tienda del barrio', 'En casa de la hermana de Mia'],
        answer: 1,
        explain: 'Mia explica: "It’s at the local shop."'
      },
    },
    challenge: 'Crea 3 frases habladas usando find out, pick it up y figure it out.',
  },
  {
    day: 56, month: 2, week: 8, level: 'B1',
    title: 'Phrasal Verbs imprescindibles (Parte 2: tecnología y hábitos)',
    focus: 'Usar turn on/off, run out of, put off, give up y carry on con soltura',
    grammar: {
      topic: 'Phrasal Verbs de hábitos, aparatos y ritmo',
      rule: 'No digas "close the light" o "open the TV" ❌: para cualquier aparato eléctrico se usa TURN ON (encender) y TURN OFF (apagar). Y "run out of" = quedarse sin existencias ("We ran out of coffee").',
      pattern: 'turn on/off | put off (posponer) | give up (rendirse) | run out of (quedarse sin)',
      contrast: [
        { bad: 'Close the TV and open the computer.', good: 'Turn off the TV and turn on the computer.', note: 'Aparatos = turn on / turn off (nunca open/close).' },
        { bad: 'We finished the milk.', good: 'We ran out of milk.', note: 'Quedarse sin algo = run out of.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Se te ha acabado el papel de la impresora. Dices:',
          options: ['We ran out of printer paper.', 'We finished printer paper.', 'We lost of paper.'],
          answer: 0,
          explain: '"Run out of + sustantivo" = quedarse sin algo.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "No pospongas tu práctica; sigue así."',
          targetEn: "Don't put off your practice; carry on.",
          distractors: ['give', 'turn', 'out'],
          explain: 'Put off = posponer; carry on = continuar.',
        },
      ],
    },
    vocab: [
      { id: 'd56_v1', en: 'Run out of', es: 'Quedarse sin (stock / batería / tiempo)', phon: 'ran aut ov', exEn: 'My iPhone is about to run out of battery!', exEs: '¡Mi iPhone está a punto de quedarse sin batería!' },
      { id: 'd56_v2', en: 'Put off', es: 'Posponer / dejar para luego', phon: 'put of', exEn: 'Stop putting off that phone call.', exEs: 'Deja de posponer esa llamada.' },
      { id: 'd56_v3', en: 'Give up', es: 'Rendirse / dejar un hábito', phon: 'guiv ap', exEn: 'Even on busy days, don’t give up!', exEs: 'Incluso en días liados, ¡no te rindas!' },
      { id: 'd56_v4', en: 'Turn on / Turn off', es: 'Encender / Apagar', phon: 'tern on / tern of', exEn: 'Turn off notifications while you study.', exEs: 'Desactiva las notificaciones mientras estudias.' },
      { id: 'd56_v5', en: 'Set up', es: 'Configurar / montar', phon: 'set ap', exEn: 'It only takes two minutes to set up the app.', exEs: 'Solo lleva dos minutos configurar la app.' },
    ],
    video: {
      title: 'Configurando el estudio sin distracciones',
      context: 'Dos amigos hablan de mantener la constancia con el inglés en el móvil.',
      settingIcon: 'home',
      youtubeQuery: 'phrasal verbs technology habits english video',
      lines: [
        { spk: 'Dan', en: 'I almost put off today’s session because my iPad ran out of battery.', es: 'Casi pospongo la sesión de hoy porque mi iPad se quedó sin batería.' },
        { spk: 'Sara', en: 'Good thing you didn’t give up! Did you plug it in?', es: '¡Menos mal que no te rendiste! ¿Lo enchufaste?' },
        { spk: 'Dan', en: 'Yes, and I turned off all social media alerts so I could focus.', es: 'Sí, y apagué todas las alertas de redes sociales para concentrarme.' },
        { spk: 'Sara', en: 'Smart move! Setting up a quiet routine really pays off.', es: '¡Buena jugada! Montar una rutina tranquila de verdad da resultados.' },
      ],
      quiz: {
        questionEs: '¿Qué hizo Dan para poder concentrarse en su sesión?',
        options: ['Salió a una biblioteca', 'Enchufó el iPad y desactivó las alertas de redes', 'Cambió la hora de estudio'],
        answer: 1,
        explain: 'Dice: "I turned off all social media alerts so I could focus."'
      },
    },
    challenge: 'Di en voz alta 3 frases reales de tu casa/trabajo usando turn off, run out of y set up.',
  },
  {
    day: 57, month: 2, week: 8, level: 'B1',
    title: 'Conectar pasado y presente en conversación fluida',
    focus: 'Saltar con naturalidad entre Present Perfect (noticia) y Past Simple (detalles)',
    grammar: {
      topic: 'El dúo Present Perfect (titular) → Past Simple (detalles)',
      rule: 'Así hablan los nativos al contar novedades: 1) Lanzan la noticia con Present Perfect ("I’ve booked our flights!"), 2) Cuentan cuándo y cómo fue con Past Simple ("I bought them last night on the airline app").',
      pattern: 'Titular: Have/Has + participio → Detalle: Past Simple (when/where/how)',
      contrast: [
        { bad: 'I’ve booked the hotel yesterday.', good: 'I’ve booked the hotel! I reserved it yesterday.', note: 'Titular sin fecha en Perfect; detalle con fecha en Past Simple.' },
        { bad: 'Did you ever tried it? Yes, I’ve tried it last week.', good: 'Have you ever tried it? Yes, I tried it last week.', note: 'Pregunta general (Perfect) → respuesta con fecha (Past).' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige el diálogo natural:',
          options: [
            'I’ve lost my keys! — Really? Where did you lose them?',
            'I lost my keys! — Really? Where have you lost them?',
            'I’ve lost my keys yesterday! — Where you lost them?',
          ],
          answer: 0,
          explain: 'Noticia actual ("I’ve lost my keys!") + pregunta por el detalle pasado ("Where did you lose them?").',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Ya he hablado con ella; me llamó hace una hora."',
          targetEn: "I've already spoken to her; she called an hour ago.",
          distractors: ['spoke', 'has', 'since'],
          explain: 'Already → Present Perfect; an hour ago → Past Simple.',
        },
      ],
    },
    vocab: [
      { id: 'd57_v1', en: 'Guess what!', es: '¡Adivina qué!', phon: 'gues wat', exEn: 'Guess what! I’ve finally booked my trip.', exEs: '¡Adivina qué! Por fin he reservado mi viaje.' },
      { id: 'd57_v2', en: 'How did it go?', es: '¿Cómo fue? / ¿Qué tal salió?', phon: 'jau did it gou', exEn: 'You had your interview yesterday — how did it go?', exEs: 'Tuviste la entrevista ayer — ¿cómo fue?' },
      { id: 'd57_v3', en: 'No kidding!', es: '¡No me digas! / ¿En serio?', phon: 'nou kidin', exEn: 'We sold out in two hours! — No kidding!', exEs: '¡Agotamos existencias en dos horas! — ¡No me digas!' },
      { id: 'd57_v4', en: 'Wait until you hear...', es: 'Espera a oír...', phon: 'weit antil iu jiar', exEn: 'Wait until you hear what happened next.', exEs: 'Espera a oír lo que pasó después.' },
      { id: 'd57_v5', en: 'Long story short', es: 'En resumen / para no alargarme', phon: 'long stori short', exEn: 'Long story short, we made it before closing.', exEs: 'En resumen, llegamos antes de cerrar.' },
    ],
    video: {
      title: 'Contando una buena noticia de trabajo',
      context: 'Una amiga anuncia una novedad y explica cómo sucedió todo.',
      settingIcon: 'phone',
      youtubeQuery: 'present perfect and past simple together conversation video',
      lines: [
        { spk: 'Elena', en: 'Guess what! I’ve just finished my first call completely in English!', es: '¡Adivina qué! ¡Acabo de terminar mi primera llamada entera en inglés!' },
        { spk: 'Mark', en: 'No kidding! How did it go? Were you nervous?', es: '¡No me digas! ¿Cómo fue? ¿Estabas nerviosa?' },
        { spk: 'Elena', en: 'At first, yes! A supplier from Amsterdam called twenty minutes ago.', es: 'Al principio sí. Llamó un proveedor de Ámsterdam hace veinte minutos.' },
        { spk: 'Mark', en: 'And you understood everything? — Long story short, I asked him to speak slowly and we sorted it out!', es: '¿Y lo entendiste todo? — En resumen, le pedí que hablara despacio y lo resolvimos.' },
      ],
      quiz: {
        questionEs: '¿Qué truco usó Elena cuando llamó el proveedor de Ámsterdam?',
        options: ['Pasó la llamada a un compañero', 'Le pidió que hablara despacio', 'Colgó y escribió un correo'],
        answer: 1,
        explain: 'Cuenta: "I asked him to speak slowly and we sorted it out!"'
      },
    },
    challenge: 'Cuenta una novedad reciente de tu semana empezando por "Guess what! I’ve..." y dando el detalle con Past Simple.',
  },
  {
    day: 58, month: 2, week: 8, level: 'B1',
    title: 'Listening rápido: reducciones reales (gonna, wanna, gotta)',
    focus: 'Entrenar el oído para entender cómo enlazan palabras los nativos en vídeos y series',
    grammar: {
      topic: 'Connected Speech (Por qué parece que hablan tan rápido)',
      rule: 'Los nativos no pronuncian palabra por palabra como un robot: funden sonidos. "Going to" → "gonna", "want to" → "wanna", "have got to" → "gotta", "did you" → "didja", "kind of" → "kinda". No necesitas hablar así, pero SÍ reconocerlo al escuchar vídeos!',
      pattern: 'going to = gonna | want to = wanna | kind of = kinda | got to = gotta',
      contrast: [
        { bad: 'Escribir "gonna/wanna" en un email formal.', good: 'Reconocerlo al oírlo, escribir "going to / want to".', note: 'Uso oral informal vs escritura estándar.' },
        { bad: 'Intentar oír cada palabra separada.', good: 'Escuchar bloques completos ("Whaddaya wanna do?").', note: 'El oído capta el bloque de sentido.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Si en una serie oyes "Whaddaya wanna watch tonight?", te están preguntando:',
          options: ['¿Dónde trabajas hoy?', '¿Qué quieres ver esta noche?', '¿Cuándo vas a venir?'],
          answer: 1,
          explain: 'Whaddaya = What do you; wanna = want to.',
        },
        {
          type: 'build',
          promptEs: 'Construye la forma estándar de "I gotta go now":',
          targetEn: 'I have got to go now.',
          distractors: ['gonna', 'want', 'going'],
          explain: '"Gotta" = "(have) got to" (tener que).',
        },
      ],
    },
    vocab: [
      { id: 'd58_v1', en: 'Kind of (kinda)', es: 'Más o menos / un poco', phon: 'kainda', exEn: 'I’m kinda tired after work today.', exEs: 'Estoy un poco cansado hoy después del trabajo.' },
      { id: 'd58_v2', en: 'Sort of (sorta)', es: 'Algo así / por el estilo', phon: 'sorta', exEn: 'It’s sort of like an audio diary.', exEs: 'Es algo así como un diario de audio.' },
      { id: 'd58_v3', en: 'Let me (lemme)', es: 'Déjame...', phon: 'lemi', exEn: 'Let me check that for you right now.', exEs: 'Déjame comprobar eso por ti ahora mismo.' },
      { id: 'd58_v4', en: 'Give me (gimme)', es: 'Dame... (informal entre amigos)', phon: 'guimi', exEn: 'Give me five minutes and I’ll be ready.', exEs: 'Dame cinco minutos y estaré listo.' },
      { id: 'd58_v5', en: 'Got it!', es: '¡Entendido! / ¡Pillado!', phon: 'got it', exEn: 'Press the green button. — Got it, thanks!', exEs: 'Pulsa el botón verde. — ¡Entendido, gracias!' },
    ],
    video: {
      title: 'Escuchando ritmo natural entre amigos',
      context: 'Dos amigos hablan rápido eligiendo qué hacer tras salir del trabajo.',
      settingIcon: 'street',
      youtubeQuery: 'connected speech gonna wanna gotta english listening video',
      lines: [
        { spk: 'Sam', en: 'Hey! What are you going to do after we finish here?', es: '¡Oye! ¿Qué vas a hacer cuando terminemos aquí?' },
        { spk: 'Lia', en: 'I kind of want to grab some sushi, then I’ve got to head home early.', es: 'Me apetece un poco pillar sushi, y luego tengo que volver pronto a casa.' },
        { spk: 'Sam', en: 'Let me check if that place near the square is still open.', es: 'Déjame mirar si el sitio cerca de la plaza sigue abierto.' },
        { spk: 'Lia', en: 'Got it! Give me two minutes to pack my iPad and let’s go.', es: '¡Genial! Dame dos minutos para guardar el iPad y vamos.' },
      ],
      quiz: {
        questionEs: '¿A qué velocidad te conviene practicar hoy el vídeo?',
        options: ['Solo a 0.5x', 'Pasada 1 a 1.0x o 1.15x sin subtítulos para entrenar oído real', 'Solo leyendo el español'],
        answer: 1,
        explain: 'En nivel B1 inicial, subir la velocidad a 1.0x–1.15x entrena el oído para conversaciones nativas.'
      },
    },
    challenge: 'Ve a la pestaña Vídeos y reproduce una escena a velocidad 1.15x sin subtítulos para desafiar a tu oído.',
  },
  {
    day: 59, month: 2, week: 8, level: 'B1',
    title: 'Simulación integral Mes 2 (Pasado + Futuro + Opinión)',
    focus: 'Mantener un diálogo largo mezclando tiempos verbales sin pausas bloqueantes',
    grammar: {
      topic: 'Transición natural entre tiempos en una conversación',
      rule: 'Una conversación real nunca está en un solo tiempo verbal: preguntas por el pasado (Did / Have you ever), comentas el presente (I think / It’s better than) y acuerdas el futuro (Let’s / I’m going to / I’ll).',
      pattern: 'Pasado/Experiencia → Opinión actual → Decisión futura',
      contrast: [
        { bad: 'Yesterday I go to doctor and tomorrow I went again.', good: 'Yesterday I went to the doctor and tomorrow I’m going again.', note: 'Alinea cada marcador temporal con su verbo.' },
        { bad: 'I work here since 2 years.', good: 'I’ve worked here for two years.', note: 'For + duración; since + fecha.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la secuencia temporal correcta:',
          options: [
            'I’ve arrived two days ago, and I stay until Sunday.',
            'I arrived two days ago, and I’m staying until Sunday.',
            'I arrived since two days, and I’m stay until Sunday.',
          ],
          answer: 1,
          explain: '"Two days ago" = Past Simple ("arrived"); estancia temporal actual = Continuo ("I’m staying").',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Ya hemos comido, así que tomaremos solo un café."',
          targetEn: "We've already had lunch, so we'll just have coffee.",
          distractors: ['yet', 'ate', 'going'],
          explain: 'Already + Present Perfect ("We’ve already had") → decisión futura ("we’ll just have").',
        },
      ],
    },
    vocab: [
      { id: 'd59_v1', en: 'To sum up', es: 'En resumen', phon: 'tu sam ap', exEn: 'To sum up, the second option saves more time.', exEs: 'En resumen, la segunda opción ahorra más tiempo.' },
      { id: 'd59_v2', en: 'As planned', es: 'Según lo previsto / planeado', phon: 'as pland', exEn: 'Everything went smoothly, right as planned.', exEs: 'Todo fue sobre ruedas, justo según lo planeado.' },
      { id: 'd59_v3', en: 'Make progress', es: 'Progresar / avanzar', phon: 'meik prógres', exEn: 'Notice how much progress you’ve made!', exEs: '¡Fíjate en cuánto has progresado!' },
      { id: 'd59_v4', en: 'Keep track of', es: 'Llevar el control / seguimiento de', phon: 'kiip trak ov', exEn: 'This app helps me keep track of new words.', exEs: 'Esta app me ayuda a llevar el control de palabras nuevas.' },
      { id: 'd59_v5', en: 'Stay consistent', es: 'Mantener la constancia', phon: 'stei konsístent', exEn: 'The secret is simple: stay consistent.', exEs: 'El secreto es simple: mantener la constancia.' },
    ],
    video: {
      title: 'Balance en el café tras dos meses de práctica',
      context: 'Dos amigos hablan de un viaje hecho, una opinión actual y su próximo plan.',
      settingIcon: 'cafe',
      youtubeQuery: 'b1 english listening mixed tenses conversation video',
      lines: [
        { spk: 'Nora', en: 'Hey! Have you watched that BBC series I told you about last week?', es: '¡Oye! ¿Has visto ya esa serie de la BBC que te dije la semana pasada?' },
        { spk: 'Hugo', en: 'Yes! I started it three days ago and I’ve already finished two episodes.', es: '¡Sí! La empecé hace tres días y ya he terminado dos episodios.' },
        { spk: 'Nora', en: 'Awesome! Was it easier to follow than American shows?', es: '¡Genial! ¿Te resultó más fácil de seguir que las series americanas?' },
        { spk: 'Hugo', en: 'Actually, yes — the pace is clear enough to catch almost everything. I’ll watch episode three tonight!', es: 'De hecho sí — el ritmo es bastante claro para pillar casi todo. ¡Veré el episodio tres esta noche!' },
      ],
      quiz: {
        questionEs: '¿Cuántos episodios ha visto ya Hugo y qué piensa del ritmo?',
        options: ['Uno · le parece muy rápido', 'Dos · le parece suficientemente claro', 'Tres · necesita subtítulos en español'],
        answer: 1,
        explain: 'Dice: "I’ve already finished two episodes" y "the pace is clear enough".'
      },
    },
    challenge: 'Grábate 60 segundos hablando libremente: qué hiciste ayer, cómo te va hoy y qué harás este fin de semana.',
  },
  {
    day: 60, month: 2, week: 8, level: 'B1',
    title: 'Evaluación Final Mes 2 · Rumbo al Nivel B1',
    focus: 'Comprobar el dominio de pasado, futuro, comparación, Present Perfect y escucha natural',
    grammar: {
      topic: 'Gran Repaso Mes 2 (Días 31–60)',
      rule: '¡Dos meses completados! Ya manejas más de 300 expresiones en contexto, pasado regular/irregular, los 4 tipos de futuro, comparativos/superlativos, salud/viajes y Present Perfect. En el Mes 3 pulimos fluidez profesional, condicionales e inmersión B1.',
      pattern: 'Past Simple | Going to / Will / Continuous | Comparatives | Present Perfect | Phrasal Verbs',
      contrast: [
        { bad: 'I’m living here since five years and I didn’t went back.', good: 'I’ve lived here for five years and I haven’t gone back.', note: 'Duración = Present Perfect + for; didn’t nunca lleva pasado.' },
        { bad: 'Pick up it, please, we don’t have time enough.', good: 'Pick it up, please, we don’t have enough time.', note: 'Pronombre dentro del phrasal verb + enough delante de time.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la respuesta 100% natural y correcta:',
          options: [
            'I’ve just finished day 60, and it was better than I expected!',
            'I just finish day 60, and it was more good that I expected!',
            'I’ve finished day 60 ago five minutes.',
          ],
          answer: 0,
          explain: '"I’ve just finished" + "better than I expected".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "¿Has hablado alguna vez en inglés en una llamada real?"',
          targetEn: 'Have you ever spoken English on a real call?',
          distractors: ['did', 'spoke', 'in'],
          explain: 'Have you ever + participio ("spoken") + "on a call".',
        },
      ],
    },
    vocab: [
      { id: 'd60_v1', en: 'Two-thirds done', es: 'Dos tercios completados', phon: 'tu zerds dan', exEn: 'Two-thirds done — only thirty days to go!', exEs: 'Dos tercios completados — ¡solo quedan treinta días!' },
      { id: 'd60_v2', en: 'Build confidence', es: 'Ganar confianza', phon: 'bild kónfidens', exEn: 'Daily speaking helps you build real confidence.', exEs: 'Hablar a diario te ayuda a ganar confianza real.' },
      { id: 'd60_v3', en: 'Catch the main idea', es: 'Captar la idea principal', phon: 'kach de mein aidía', exEn: 'Don’t translate every word — catch the main idea.', exEs: 'No traduzcas cada palabra — capta la idea principal.' },
      { id: 'd60_v4', en: 'Get used to', es: 'Acostumbrarse a', phon: 'get iusd tu', exEn: 'You’ve gotten used to hearing English every day.', exEs: 'Te has acostumbrado a oír inglés cada día.' },
      { id: 'd60_v5', en: 'Ready for the next level', es: 'Listo/a para el siguiente nivel', phon: 'redi for de nekst lével', exEn: 'You’re officially ready for the next level!', exEs: '¡Estás oficialmente listo para el siguiente nivel!' },
    ],
    video: {
      title: 'Hito Día 60: el salto hacia la fluidez real',
      context: 'Dos amigos celebran su avance antes de arrancar el tercer mes.',
      settingIcon: 'office',
      youtubeQuery: 'b1 intermediate english conversation milestone video',
      lines: [
        { spk: 'Alex', en: 'Two months down! How do you feel compared to day one?', es: '¡Dos meses listos! ¿Cómo te sientes comparado con el día uno?' },
        { spk: 'Eva', en: 'Honestly, much more confident! I’ve gotten used to thinking directly in English.', es: 'Sinceramente, ¡con mucha más confianza! Me he acostumbrado a pensar directo en inglés.' },
        { spk: 'Alex', en: 'And when you watch a video, do you still need Spanish subtitles?', es: '¿Y cuando ves un vídeo, sigues necesitando subtítulos en español?' },
        { spk: 'Eva', en: 'Hardly ever! I mostly use English subtitles now, or none at all.', es: '¡Casi nunca! Ahora uso casi siempre subtítulos en inglés, o ninguno.' },
      ],
      quiz: {
        questionEs: '¿Cómo ve los vídeos Eva al cumplir el día 60?',
        options: ['Siempre con subtítulos en español', 'Casi siempre con subtítulos en inglés o sin ninguno', 'A velocidad 0.5x'],
        answer: 1,
        explain: 'Dice: "I mostly use English subtitles now, or none at all."'
      },
    },
    challenge: 'Hito Mes 2: Mira un vídeo corto de 3–5 minutos de BBC Learning English o una charla que te interese SIN subtítulos en español.',
  },
];

