/**
 * Mes 3 (Días 61–90): Fluidez Conversacional, Trabajo e Inmersión (B1)
 * Semanas 9 a 12 + Recta Final
 */
export const DAYS_M3 = [
  {
    day: 61, month: 3, week: 9, level: 'B1',
    title: 'Condicional real: If + presente, ... will (Tipo 0 y 1)',
    focus: 'Expresar condiciones reales, planes de respaldo y reglas causa-efecto sin meter "will" después de "if"',
    grammar: {
      topic: 'Primer Condicional (If + presente, will / can / imperativo)',
      rule: 'Regla de oro: después de IF (en condicionales) NUNCA pongas "will" ❌. La condición va en presente simple ("If it rains..."), y la consecuencia en futuro/modal ("...we’ll stay inside"). También sirve "unless" (= si no).',
      pattern: 'If + presente simple, sujeto + will / can + verbo base',
      contrast: [
        { bad: 'If I will have time, I call you.', good: 'If I have time, I’ll call you.', note: 'Presente tras "If", futuro en la segunda parte.' },
        { bad: 'If you don’t hurry up, you miss the train.', good: 'Unless you hurry up, you’ll miss the train.', note: '"Unless" = if not (a menos que).' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase correcta:',
          options: ['If the supplier will call, tell me.', 'If the supplier calls, let me know right away.', 'If the supplier called, I will tell you.'],
          answer: 1,
          explain: 'Tras "If" va presente ("calls"); en la principal vale imperativo o "will".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Si practicamos todos los días, hablaremos con soltura."',
          targetEn: 'If we practice every day, we will speak fluently.',
          distractors: ['will', 'practiced', 'can'],
          explain: 'If + presente (practice) + we will + verbo.',
        },
      ],
    },
    vocab: [
      { id: 'd61_v1', en: 'As soon as', es: 'En cuanto / tan pronto como', phon: 'as sun as', exEn: 'I’ll text you as soon as the plane lands.', exEs: 'Te escribo en cuanto aterrice el avión.' },
      { id: 'd61_v2', en: 'Unless', es: 'A menos que / si no', phon: 'anlés', exEn: 'We’ll eat outside unless it starts raining.', exEs: 'Comeremos fuera a menos que empiece a llover.' },
      { id: 'd61_v3', en: 'In case', es: 'Por si acaso (preventivo)', phon: 'in keis', exEn: 'Take a spare battery in case the power goes out.', exEs: 'Llévate batería extra por si se va la luz.' },
      { id: 'd61_v4', en: 'As long as', es: 'Siempre y cuando / con tal de que', phon: 'as long as', exEn: 'You’ll improve fast as long as you stay consistent.', exEs: 'Mejorarás rápido siempre y cuando seas constante.' },
      { id: 'd61_v5', en: 'Make a backup plan', es: 'Hacer un plan B', phon: 'meik a bákap plan', exEn: 'Let’s make a backup plan just in case.', exEs: 'Hagamos un plan B por si acaso.' },
    ],
    video: {
      title: 'Planificando un evento al aire libre con Plan B',
      context: 'Dos organizadores acuerdan qué hacer si cambia el tiempo.',
      settingIcon: 'office',
      youtubeQuery: 'first conditional english listening conversation video',
      lines: [
        { spk: 'Elena', en: 'So, if the weather stays sunny on Saturday, we’ll set up the tables in the garden.', es: 'Bueno, si el tiempo sigue soleado el sábado, montaremos las mesas en el jardín.' },
        { spk: 'Paul', en: 'Sounds great! And what will we do if it rains?', es: '¡Suena genial! ¿Y qué haremos si llueve?' },
        { spk: 'Elena', en: 'Unless the forecast clears up by Friday noon, we’ll move everything inside.', es: 'A menos que la previsión mejore el viernes a mediodía, lo pasamos todo dentro.' },
        { spk: 'Paul', en: 'Smart! As soon as I get the final headcount, I’ll confirm the catering.', es: '¡Bien pensado! En cuanto tenga el recuento final, confirmo el catering.' },
      ],
      quiz: {
        questionEs: '¿Cuándo decidirán si mueven el evento al interior?',
        options: ['El mismo sábado por la mañana', 'El viernes a mediodía si no mejora la previsión', 'El jueves por la noche'],
        answer: 1,
        explain: 'Dice: "Unless the forecast clears up by Friday noon, we’ll move everything inside."'
      },
    },
    challenge: 'Di en voz alta 3 frases reales con "If...", "As soon as..." y "Unless..." sobre tu semana.',
  },
  {
    day: 62, month: 3, week: 9, level: 'B1',
    title: 'Hipótesis y deseos: Segundo Condicional (If I were...)',
    focus: 'Imaginar situaciones hipotéticas y dar consejos con "If I were you, I’d..."',
    grammar: {
      topic: 'Segundo Condicional (If + pasado, ... would / could)',
      rule: 'Para imaginar algo irreal o poco probable ahora ("Si tuviera más tiempo, viajaría más"), usa PAST SIMPLE tras "if" y WOULD (’d) en el resultado. Para dar consejos usa la joya: "If I were you, I’d..." (En tu lugar, yo...).',
      pattern: 'If + sujeto + pasado (were), sujeto + would (’d) + verbo base',
      contrast: [
        { bad: 'If I would have money, I would buy it.', good: 'If I had more money, I’d buy it.', note: 'Nunca pongas "would" justo detrás de "if".' },
        { bad: 'If I was you, I don’t do that.', good: 'If I were you, I wouldn’t do that.', note: 'Expresión fija estándar: "If I were you...".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase correcta para aconsejar a un amigo:',
          options: ['If I were you, I’d ask for a second opinion.', 'If I would be you, I ask for a second opinion.', 'If I am you, I would ask.'],
          answer: 0,
          explain: '"If I were you, I’d + verbo base" es la fórmula natural.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Si hablara inglés fluido, trabajaría en Londres."',
          targetEn: 'If I spoke fluent English, I would work in London.',
          distractors: ['speak', 'would', 'working'],
          explain: 'If + pasado (spoke) → resultado con would + verbo base.',
        },
      ],
    },
    vocab: [
      { id: 'd62_v1', en: 'If I were you...', es: 'Yo en tu lugar...', phon: 'if ai wer iu', exEn: 'If I were you, I’d book the morning flight.', exEs: 'Yo en tu lugar reservaría el vuelo de la mañana.' },
      { id: 'd62_v2', en: 'I’d love to, if...', es: 'Me encantaría, si...', phon: 'aid lav tu if', exEn: 'I’d love to join you if I didn’t have to work.', exEs: 'Me encantaría acompañaros si no tuviera que trabajar.' },
      { id: 'd62_v3', en: 'Imagine if...', es: 'Imagina si...', phon: 'imáyin if', exEn: 'Imagine if we lived closer to the beach!', exEs: '¡Imagina si viviéramos más cerca de la playa!' },
      { id: 'd62_v4', en: 'Ideally', es: 'Idealmente / lo ideal sería', phon: 'aidíali', exEn: 'Ideally, I’d practice twenty minutes every morning.', exEs: 'Idealmente, practicaría veinte minutos cada mañana.' },
      { id: 'd62_v5', en: 'Take a chance', es: 'Arriesgarse / aprovechar la oportunidad', phon: 'teik a chans', exEn: 'If I got that offer, I’d take a chance.', exEs: 'Si me llegara esa oferta, me lanzaría.' },
    ],
    video: {
      title: 'Pidiendo consejo sobre una oferta laboral',
      context: 'Un amigo duda entre quedarse en su puesto o aceptar un proyecto internacional.',
      settingIcon: 'cafe',
      youtubeQuery: 'second conditional english conversation if i were you video',
      lines: [
        { spk: 'Leo', en: 'Imagine if you got offered a six-month project in Dublin — would you go?', es: 'Imagina que te ofrecieran un proyecto de seis meses en Dublín — ¿irías?' },
        { spk: 'Mia', en: 'Honestly, if I didn’t have my family commitments here, I’d say yes in a heartbeat!', es: 'Sinceramente, si no tuviera mis compromisos familiares aquí, ¡diría que sí sin dudarlo!' },
        { spk: 'Leo', en: 'What if you could work remotely half the month?', es: '¿Y si pudieras trabajar en remoto la mitad del mes?' },
        { spk: 'Mia', en: 'Ooh, if that were possible, I’d definitely take the chance! If I were you, I’d negotiate that.', es: 'Oh, ¡si eso fuera posible, sin duda aprovecharía la oportunidad! Yo en tu lugar negociaría eso.' },
      ],
      quiz: {
        questionEs: '¿Bajo qué condición aceptaría Mia el proyecto en Dublín?',
        options: ['Si le doblan el sueldo', 'Si pudiera trabajar en remoto la mitad del mes', 'Si fuera solo un mes'],
        answer: 1,
        explain: 'Responde: "if that were possible [working remotely half the month], I’d definitely take the chance!"'
      },
    },
    challenge: 'Responde en voz alta: "What would you do if you had one free month anywhere in the world?"',
  },
  {
    day: 63, month: 3, week: 9, level: 'B1',
    title: 'Deducciones lógicas: Must be, Can’t be, Might be',
    focus: 'Hacer suposiciones inteligentes sobre lo que ves u oyes en el momento',
    grammar: {
      topic: 'Modales de deducción en presente',
      rule: 'Cuando deduces algo por pistas: 95% seguro de que SÍ = "MUST be" ("You’ve worked 12 hours — you must be exhausted!"). 95% seguro de que NO = "CAN’T be" (¡ojo, nunca "mustn’t be" para deducir! ❌). Duda = "MIGHT / COULD be".',
      pattern: 'Sujeto + must / can’t / might + be / verbo-ing / verbo',
      contrast: [
        { bad: 'He mustn’t be at home, the lights are off.', good: 'He can’t be at home, all the lights are off.', note: 'Deducción negativa imposible = "can’t be".' },
        { bad: 'Must to be broken.', good: 'It must be broken.', note: 'Sujeto "It" + must + be (sin "to").' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Ves a alguien temblando en camiseta con nieve. Dices:',
          options: ['You can be freezing!', 'You must be freezing!', 'You mustn’t be warm!'],
          answer: 1,
          explain: 'Deducción lógica obvia (casi seguro) → "must be".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Ese precio no puede ser correcto; falta un cero."',
          targetEn: "That price can't be right; a zero is missing.",
          distractors: ['mustn’t', 'isn’t', 'to'],
          explain: 'Imposibilidad lógica → "can’t be".',
        },
      ],
    },
    vocab: [
      { id: 'd63_v1', en: 'You must be exhausted', es: 'Debes de estar agotado/a', phon: 'iu mast bi igzóstid', exEn: 'A twelve-hour flight? You must be exhausted!', exEs: '¿Un vuelo de doce horas? ¡Debes de estar agotado!' },
      { id: 'd63_v2', en: 'That can’t be true', es: 'Eso no puede ser verdad', phon: 'dat kant bi tru', exEn: 'Wait — that can’t be true, check the date!', exEs: 'Espera — eso no puede ser cierto, mira la fecha.' },
      { id: 'd63_v3', en: 'It might be delayed', es: 'Puede que venga con retraso', phon: 'it mait bi dileid', exEn: 'No parcel yet — it might be delayed by traffic.', exEs: 'Aún sin paquete — puede que venga retrasado por el tráfico.' },
      { id: 'd63_v4', en: 'Makes total sense', es: 'Tiene todo el sentido', phon: 'meiks toutol sens', exEn: 'Now that you explain it, it makes total sense.', exEs: 'Ahora que lo explicas, tiene todo el sentido.' },
      { id: 'd63_v5', en: 'Double-check', es: 'Comprobar dos veces / revisar', phon: 'dabol chek', exEn: 'Let’s double-check the figures before sending.', exEs: 'Revisemos las cifras dos veces antes de enviar.' },
    ],
    video: {
      title: 'Resolviendo un misterio en un pedido',
      context: 'Dos compañeros deducen por qué no coincide el importe de una factura.',
      settingIcon: 'office',
      youtubeQuery: 'modals of deduction must cant might english video',
      lines: [
        { spk: 'Ana', en: 'Hey, look at this invoice total — only forty euros for ten boxes?!', es: 'Oye, mira el total de esta factura — ¿solo cuarenta euros por diez cajas?!' },
        { spk: 'Hugo', en: 'Whoa, that can’t be right! One box alone costs thirty euros.', es: '¡Guau, eso no puede estar bien! Solo una caja cuesta treinta euros.' },
        { spk: 'Ana', en: 'Right? The supplier must have typed "1" instead of "10", or there might be a discount missing.', es: '¿Verdad? El proveedor debe de haber tecleado "1" en vez de "10", o puede faltar un descuento.' },
        { spk: 'Hugo', en: 'Let’s call them to double-check before paying. You must be glad you spotted that!', es: 'Llamémosles para confirmarlo antes de pagar. ¡Menos mal que te diste cuenta!' },
      ],
      quiz: {
        questionEs: '¿Por qué sabe Hugo que 40 euros por diez cajas es imposible?',
        options: ['Porque el envío era gratis', 'Porque una sola caja cuesta 30 euros', 'Porque pagaron en efectivo'],
        answer: 1,
        explain: 'Dice: "One box alone costs thirty euros."'
      },
    },
    challenge: 'Mira 3 situaciones cotidianas hoy y haz una deducción en voz alta con "must be", "can’t be" y "might be".',
  },
  {
    day: 64, month: 3, week: 9, level: 'B1',
    title: 'Voz pasiva práctica: qué se hace y qué pasó',
    focus: 'Entender y usar estructuras como "It’s made in...", "It was sent..." y "Has been updated"',
    grammar: {
      topic: 'Voz pasiva natural en noticias, productos y procesos',
      rule: 'Usamos la pasiva cuando importa QUÉ ocurrió más que quién lo hizo ("My flight was canceled", "This medicine is sold without a prescription"). Fórmula simple: To Be (en el tiempo que toque) + participio.',
      pattern: 'Sujeto receptor + is/are / was/were / has been + participio (+ by...)',
      contrast: [
        { bad: 'This product makes in France.', good: 'This product is made in France.', note: 'El producto no fabrica: ES fabricado → "is made".' },
        { bad: 'The package delivered yesterday.', good: 'The package was delivered yesterday.', note: 'El paquete FUE entregado → "was delivered".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: '¿Cómo dices "La cita ha sido cambiada para el martes"?',
          options: ['The appointment has changed to Tuesday.', 'The appointment has been moved to Tuesday.', 'The appointment is move to Tuesday.'],
          answer: 1,
          explain: 'Has + been + participio ("moved / rescheduled").',
        },
        {
          type: 'build',
          promptEs: 'Construye: "El inglés se habla en todo el mundo."',
          targetEn: 'English is spoken all over the world.',
          distractors: ['speaks', 'was', 'speaking'],
          explain: 'Is + participio de speak ("spoken").',
        },
      ],
    },
    vocab: [
      { id: 'd64_v1', en: 'It was canceled', es: 'Fue cancelado', phon: 'it was kánsold', exEn: 'Unfortunately, the morning train was canceled.', exEs: 'Por desgracia, el tren de la mañana fue cancelado.' },
      { id: 'd64_v2', en: 'Has been updated', es: 'Ha sido actualizado', phon: 'jas bin apdéitid', exEn: 'The price list has been updated today.', exEs: 'La lista de precios ha sido actualizada hoy.' },
      { id: 'd64_v3', en: 'Made in / Designed in', es: 'Fabricado en / Diseñado en', phon: 'meid in / disáind in', exEn: 'These glasses are designed in Italy.', exEs: 'Estas gafas están diseñadas en Italia.' },
      { id: 'd64_v4', en: 'Is required', es: 'Se requiere / es obligatorio', phon: 'is rikwáierd', exEn: 'An ID card is required at pickup.', exEs: 'Se requiere documento de identidad al recoger.' },
      { id: 'd64_v5', en: 'Will be sent', es: 'Será enviado', phon: 'wil bi sent', exEn: 'Your tracking link will be sent by SMS.', exEs: 'Su enlace de seguimiento será enviado por SMS.' },
    ],
    video: {
      title: 'Aviso de servicio y confirmación de pedido',
      context: 'Atención al cliente informa sobre cambios en una entrega y normativa.',
      settingIcon: 'shop',
      youtubeQuery: 'passive voice real english conversation listening video',
      lines: [
        { spk: 'Agent', en: 'Good morning! How can I help you today?', es: '¡Buenos días! ¿En qué puedo ayudarle hoy?' },
        { spk: 'Client', en: 'Hi, I’m checking on order 512. Was it shipped yesterday?', es: 'Hola, consulto sobre el pedido 512. ¿Se envió ayer?' },
        { spk: 'Agent', en: 'Let me see... Yes, it was picked up at four p.m., and a tracking link has just been sent to your email.', es: 'Déjeme ver... Sí, fue recogido a las cuatro de la tarde, y se acaba de enviar un enlace de seguimiento a su correo.' },
        { spk: 'Client', en: 'Great! Is a signature required upon delivery?', es: '¡Genial! ¿Se requiere firma en la entrega?' },
      ],
      quiz: {
        questionEs: '¿A qué hora fue recogido el pedido 512?',
        options: ['A las 2 de la tarde', 'A las 4 de la tarde', 'Esta mañana'],
        answer: 1,
        explain: 'El agente confirma: "it was picked up at four p.m."'
      },
    },
    challenge: 'Mira 3 etiquetas a tu alrededor (ropa, móvil, envases) y di en voz alta "This was made/designed in...".',
  },
  {
    day: 65, month: 3, week: 9, level: 'B1',
    title: 'Contar lo que dijo otro: Reported Speech práctico',
    focus: 'Resumir conversaciones y mensajes sin enredarte ("He told me that...", "She asked if...")',
    grammar: {
      topic: 'Estilo indirecto cotidiano (Say / Tell / Ask)',
      rule: 'Cuando reportas lo que alguien dijo antes, das un paso atrás en el verbo: "I am busy" → "He told me he WAS busy". "Will you come?" → "She asked IF I WOULD come". Usa TELL + persona y SAY + frase.',
      pattern: 'He said (that) + pasado | She told me + pasado | He asked if + sujeto + verbo',
      contrast: [
        { bad: 'He asked me where did I live.', good: 'He asked me where I lived.', note: 'En preguntas reportadas NO hay inversión ni "did": orden normal.' },
        { bad: 'She said me she was late.', good: 'She told me she was late.', note: 'Delante de "me", usa "told".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase correcta al contar lo que preguntó el recepcionista:',
          options: ['He asked me what was my name.', 'He asked me what my name was.', 'He asked me what did my name be.'],
          answer: 1,
          explain: 'Pregunta indirecta lleva orden normal de afirmación: "what my name was".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Me dijo que volvería en diez minutos."',
          targetEn: 'He told me he would be back in ten minutes.',
          distractors: ['said', 'will', 'to'],
          explain: 'Told + me + he would ("will" pasa a "would").',
        },
      ],
    },
    vocab: [
      { id: 'd65_v1', en: 'She told me that...', es: 'Ella me dijo que...', phon: 'shi tould mi dat', exEn: 'She told me that the clinic closed at eight.', exEs: 'Me dijo que la clínica cerraba a las ocho.' },
      { id: 'd65_v2', en: 'He asked if...', es: 'Preguntó si...', phon: 'ji askt if', exEn: 'He asked if we could start five minutes earlier.', exEs: 'Preguntó si podíamos empezar cinco minutos antes.' },
      { id: 'd65_v3', en: 'Mentioned that', es: 'Mencionó que', phon: 'ménshond dat', exEn: 'Did she mention when the delivery arrives?', exEs: '¿Mencionó cuándo llega el reparto?' },
      { id: 'd65_v4', en: 'Promised to...', es: 'Prometió...', phon: 'prómist tu', exEn: 'They promised to call back before noon.', exEs: 'Prometieron devolver la llamada antes del mediodía.' },
      { id: 'd65_v5', en: 'According to...', es: 'Según...', phon: 'akordin tu', exEn: 'According to the manager, stock arrives tomorrow.', exEs: 'Según el gerente, el stock llega mañana.' },
    ],
    video: {
      title: 'Trasladando un mensaje importante',
      context: 'Una compañera resume a otra la llamada que acaba de tener con un proveedor.',
      settingIcon: 'office',
      youtubeQuery: 'reported speech english grammar conversation video',
      lines: [
        { spk: 'Nora', en: 'Did Marc call back about the Friday meeting?', es: '¿Devolvió la llamada Marc sobre la reunión del viernes?' },
        { spk: 'Dan', en: 'Yes! He told me he was stuck in traffic earlier, and asked if we could move the call to four p.m.', es: '¡Sí! Me dijo que antes estaba atascado en el tráfico y preguntó si podíamos pasar la llamada a las cuatro.' },
        { spk: 'Nora', en: 'Four p.m. works for me. Did he say whether the contract was ready?', es: 'Las cuatro me viene bien. ¿Dijo si el contrato estaba listo?' },
        { spk: 'Dan', en: 'He promised to send the final version tonight so we can review it tomorrow.', es: 'Prometió enviar la versión final esta noche para que podamos revisarla mañana.' },
      ],
      quiz: {
        questionEs: '¿Por qué no pudo llamar Marc antes y qué hora propuso?',
        options: ['Estaba viajando · propuso las 3 p.m.', 'Estaba en un atasco · propuso las 4 p.m.', 'Tenía otra llamada · propuso el lunes'],
        answer: 1,
        explain: 'Dan explica: "he was stuck in traffic earlier, and asked if we could move the call to four p.m."'
      },
    },
    challenge: 'Cuenta en voz alta algo que te haya dicho hoy alguien por WhatsApp o en persona usando "He/She told me..." y "He/She asked if...".',
  },
  {
    day: 66, month: 3, week: 9, level: 'B1',
    title: 'Preguntas indirectas de máxima educación',
    focus: 'Sonar especialmente amable y profesional con "Could you tell me where...?"',
    grammar: {
      topic: 'Embedded / Indirect Questions',
      rule: 'Cuando pones "Could you tell me...", "Do you know..." o "I was wondering..." delante de una pregunta, la segunda parte deja de ser pregunta: NO uses do/does/did y deja el verbo detrás del sujeto!',
      pattern: 'Could you tell me + where/what/if + sujeto + verbo?',
      contrast: [
        { bad: 'Do you know where is the station?', good: 'Do you know where the station is?', note: 'Verbo "is" al final, como frase normal.' },
        { bad: 'Could you tell me what time does it open?', good: 'Could you tell me what time it opens?', note: 'Sin "does" y con -s en "opens".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la pregunta indirecta correcta:',
          options: ['Do you know when does the pharmacy close?', 'Do you know when the pharmacy closes?', 'Could you tell me where is my gate?'],
          answer: 1,
          explain: 'Orden directo sin auxiliar "does": "when the pharmacy closes".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Me preguntaba si podrías ayudarme con esto."',
          targetEn: 'I was wondering if you could help me with this.',
          distractors: ['can', 'did', 'that'],
          explain: '"I was wondering if..." = fórmula de oro para pedir favores importantes.',
        },
      ],
    },
    vocab: [
      { id: 'd66_v1', en: 'I was wondering if...', es: 'Me preguntaba si...', phon: 'ai was wánderin if', exEn: 'I was wondering if you have five minutes to chat.', exEs: 'Me preguntaba si tienes cinco minutos para charlar.' },
      { id: 'd66_v2', en: 'Could you tell me...?', es: '¿Podría decirme...?', phon: 'kud iu tel mi', exEn: 'Could you tell me how much the shipping costs?', exEs: '¿Podría decirme cuánto cuesta el envío?' },
      { id: 'd66_v3', en: 'Do you happen to know...?', es: '¿Por casualidad sabes...?', phon: 'du iu jápen tu nou', exEn: 'Do you happen to know if Alex is in today?', exEs: '¿Por casualidad sabes si hoy está Alex?' },
      { id: 'd66_v4', en: 'Have any idea', es: 'Tener idea', phon: 'jav eni aidía', exEn: 'Do you have any idea when the update goes live?', exEs: '¿Tienes idea de cuándo sale la actualización?' },
      { id: 'd66_v5', en: 'Let me check', es: 'Déjeme comprobarlo', phon: 'let mi chek', exEn: 'Good question — let me check that for you.', exEs: 'Buena pregunta — déjeme comprobarlo por usted.' },
    ],
    video: {
      title: 'Consultas en una oficina de información o banco',
      context: 'Un cliente hace preguntas indirectas muy corteses sobre trámites.',
      settingIcon: 'office',
      youtubeQuery: 'indirect questions polite english speaking video',
      lines: [
        { spk: 'Client', en: 'Excuse me, I was wondering if you could help me open an account.', es: 'Disculpe, me preguntaba si podría ayudarme a abrir una cuenta.' },
        { spk: 'Clerk', en: 'Of course! Have a seat. Do you happen to have your passport with you?', es: '¡Por supuesto! Siéntese. ¿Por casualidad lleva su pasaporte encima?' },
        { spk: 'Client', en: 'Yes, right here. Could you tell me how long the process usually takes?', es: 'Sí, aquí mismo. ¿Podría decirme cuánto suele tardar el trámite?' },
        { spk: 'Clerk', en: 'Only about fifteen minutes, and your card arrives within five business days.', es: 'Solo unos quince minutos, y su tarjeta llega en cinco días laborables.' },
      ],
      quiz: {
        questionEs: '¿Cuánto tarda el trámite en la oficina y cuándo llega la tarjeta?',
        options: ['30 minutos · al día siguiente', '15 minutos · en 5 días laborables', '10 minutos · una semana después'],
        answer: 1,
        explain: 'Indica: "about fifteen minutes" y "within five business days".'
      },
    },
    challenge: 'Convierte 3 preguntas directas ("Where is...?", "What time does...?") en preguntas indirectas con "Could you tell me...".',
  },
  {
    day: 67, month: 3, week: 9, level: 'B1',
    title: 'Repaso y Test Semana 9 (Nivel B1 en marcha)',
    focus: 'Unificar condicionales, deducciones, voz pasiva y preguntas indirectas',
    grammar: {
      topic: 'Checkpoint Semana 9',
      rule: 'Has dado un salto enorme hacia el B1: ya dominas hipótesis (If + presente/pasado), deducciones (must/can’t/might), pasiva práctica (was shipped / is required) e indirectas elegantes (Could you tell me where X is?).',
      pattern: 'If + pres, will | If + past, would | must/can’t be | was + participio | Do you know where X is?',
      contrast: [
        { bad: 'Do you know where is the exit? If I would know, I tell you.', good: 'Do you know where the exit is? If I knew, I’d tell you.', note: 'Indirecta sin inversión + condicional 2.' },
        { bad: 'Mustn’t be open yet.', good: 'It can’t be open yet.', note: 'Deducción imposible = can’t be.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la única frase sin ningún error:',
          options: [
            'If I were you, I’d check if the flight has been delayed.',
            'If I was you, I check if has been delayed the flight.',
            'Could you tell me if was delayed the flight?',
          ],
          answer: 0,
          explain: '"If I were you, I’d..." + indirecta en pasiva correcta.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "¿Sabes a qué hora sale el último tren?"',
          targetEn: 'Do you know what time the last train leaves?',
          distractors: ['does', 'is', 'leaving'],
          explain: 'Pregunta indirecta → orden afirmativo ("the last train leaves").',
        },
      ],
    },
    vocab: [
      { id: 'd67_v1', en: 'Either way', es: 'De cualquier modo / en ambos casos', phon: 'íder wei', exEn: 'Either way, we’ll solve it before five.', exEs: 'De cualquier modo, lo resolveremos antes de las cinco.' },
      { id: 'd67_v2', en: 'From my perspective', es: 'Desde mi punto de vista', phon: 'from mai perspéktiv', exEn: 'From my perspective, this schedule is ideal.', exEs: 'Desde mi punto de vista, este horario es ideal.' },
      { id: 'd67_v3', en: 'It turns out', es: 'Resulta que', phon: 'it terns aut', exEn: 'It turns out the meeting was moved to room B.', exEs: 'Resulta que la reunión se pasó a la sala B.' },
      { id: 'd67_v4', en: 'Keep in mind', es: 'Tener en cuenta', phon: 'kiip in maind', exEn: 'Keep in mind that banks close early on Fridays.', exEs: 'Ten en cuenta que los bancos cierran pronto los viernes.' },
      { id: 'd67_v5', en: 'Sort it out', es: 'Solucionarlo / arreglarlo', phon: 'sort it aut', exEn: 'Give me ten minutes and I’ll sort it out.', exEs: 'Dame diez minutos y lo arreglo.' },
    ],
    video: {
      title: 'Resolviendo un cambio de última hora',
      context: 'Dos compañeros ajustan un envío y un horario usando lenguaje B1 fluido.',
      settingIcon: 'office',
      youtubeQuery: 'intermediate b1 english conversation conditionals passive video',
      lines: [
        { spk: 'Sam', en: 'Do you happen to know if our afternoon delivery has been confirmed?', es: '¿Sabes por casualidad si se ha confirmado nuestro reparto de la tarde?' },
        { spk: 'Mia', en: 'It turns out it was delayed at customs, so it won’t arrive until tomorrow.', es: 'Resulta que se retrasó en aduanas, así que no llegará hasta mañana.' },
        { spk: 'Sam', en: 'Ah, the client must be waiting for an update! If I were you, I’d call them now.', es: '¡Ah, el cliente debe de estar esperando noticias! Yo en tu lugar les llamaría ya.' },
        { spk: 'Mia', en: 'Good point! If I explain it clearly now, they’ll understand — I’ll sort it out right away.', es: '¡Buen punto! Si se lo explico claro ahora, lo entenderán — lo arreglo enseguida.' },
      ],
      quiz: {
        questionEs: '¿Dónde se quedó retenido el envío y qué decide hacer Mia?',
        options: ['En el almacén · esperar a mañana', 'En aduanas · llamar ahora para explicarlo', 'En la oficina · enviar un cupón'],
        answer: 1,
        explain: 'Mia explica que se retrasó en aduanas y decide llamar enseguida para aclararlo.'
      },
    },
    challenge: 'Haz hoy una revisión profunda en Vocabulario (SRS) y repasa las tarjetas más difíciles.',
  },
  {
    day: 68, month: 3, week: 10, level: 'B1',
    title: 'Llamadas telefónicas profesionales con seguridad',
    focus: 'Responder, transferir, tomar nota y pedir aclaración cuando no se oye bien',
    grammar: {
      topic: 'Etiqueta telefónica en inglés',
      rule: 'Al teléfono NO digas "I am Rafael" ❌: di "This is Rafael speaking" o "Hi, it’s Rafael". Si preguntas quién llama: "May I ask who’s calling?". Si no oyes bien, nunca te calles: "Sorry, you’re breaking up — could you repeat that?".',
      pattern: 'This is [nombre] speaking | Hold on a second | I’ll put you through | Could you spell that?',
      contrast: [
        { bad: 'I am Rafael, I want to talk with John.', good: 'Hi, this is Rafael speaking. Could I speak to John, please?', note: 'Al teléfono siempre "This is..." y "speak to".' },
        { bad: 'Wait a moment, I pass you.', good: 'Hold on just a moment, I’ll put you through.', note: 'Pasar una llamada = "put someone through".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Al descolgar o presentarte en una llamada en inglés, dices:',
          options: ['Hello, I am Maria.', 'Hello, this is Maria speaking.', 'Hello, here Maria.'],
          answer: 1,
          explain: '"This is [nombre] speaking" es la fórmula universal al teléfono.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Perdone, se está entrecortando; ¿podría repetir eso?"',
          targetEn: "Sorry, you're breaking up; could you repeat that?",
          distractors: ['cutting', 'said', 'say'],
          explain: '"Breaking up" = cortarse la señal de audio/llamada.',
        },
      ],
    },
    vocab: [
      { id: 'd68_v1', en: 'This is ... speaking', es: 'Soy ... (al teléfono)', phon: 'dis is ... spíkin', exEn: 'Good morning, this is Dr. Martin speaking.', exEs: 'Buenos días, habla el Dr. Martín.' },
      { id: 'd68_v2', en: 'Put you through', es: 'Pasarte (con alguien al teléfono)', phon: 'put iu zru', exEn: 'Please hold on, I’ll put you through to sales.', exEs: 'Espere un segundo, le paso con ventas.' },
      { id: 'd68_v3', en: 'You’re breaking up', es: 'Se está cortando la llamada', phon: 'ior breikin ap', exEn: 'Sorry, you’re breaking up — let me call you back.', exEs: 'Perdone, se entrecorta — déjeme devolverle la llamada.' },
      { id: 'd68_v4', en: 'Take a message', es: 'Tomar un recado', phon: 'teik a mésich', exEn: 'She’s in a meeting; can I take a message?', exEs: 'Está en una reunión; ¿puedo tomar nota del recado?' },
      { id: 'd68_v5', en: 'Catch that / Get that', es: 'Captar / oír bien (algo)', phon: 'kach dat', exEn: 'Sorry, I didn’t quite catch your last name.', exEs: 'Perdone, no capté bien su apellido.' },
    ],
    video: {
      title: 'Llamada internacional con mala cobertura',
      context: 'Dos profesionales resuelven una consulta telefónica pidiendo deletrear un dato.',
      settingIcon: 'phone',
      youtubeQuery: 'business phone call phrases english listening video',
      lines: [
        { spk: 'Elena', en: 'Good afternoon, Green Care Pharmacy, Elena speaking. How may I help?', es: 'Buenas tardes, Farmacia Green Care, habla Elena. ¿En qué puedo ayudarle?' },
        { spk: 'Caller', en: 'Hi Elena, this is David calling from Amsterdam. Is Mr. Ruiz available?', es: 'Hola Elena, habla David desde Ámsterdam. ¿Está disponible el Sr. Ruiz?' },
        { spk: 'Elena', en: 'Sorry, he’s with a customer right now. Can I take a message, or have him call you back?', es: 'Perdone, ahora mismo está con un cliente. ¿Le tomo nota o hago que le llame?' },
        { spk: 'Caller', en: 'Have him call me back, please. My reference code is B-409 — sorry, did you catch that?', es: 'Que me llame por favor. Mi código de referencia es B-409 — perdone, ¿lo anotó bien?' },
      ],
      quiz: {
        questionEs: '¿Por qué no puede ponerse el Sr. Ruiz al teléfono?',
        options: ['No trabaja hoy', 'Está con un cliente', 'Está en otra llamada'],
        answer: 1,
        explain: 'Elena informa: "he’s with a customer right now."'
      },
    },
    challenge: 'Simula atender una llamada real de 4 frases en voz alta usando "speaking", "didn’t catch that" y "take a message".',
  },
  {
    day: 69, month: 3, week: 10, level: 'B1',
    title: 'Emails y mensajes profesionales claros',
    focus: 'Escribir correos breves sin sonar robótico ni demasiado informal',
    grammar: {
      topic: 'Estructura de email / WhatsApp profesional',
      rule: 'Un buen email en inglés tiene 3 piezas: 1) Apertura amable ("I hope you’re having a good week"), 2) Propósito directo ("I’m writing to confirm / ask about..."), 3) Cierre claro ("Please let me know... / Best regards"). Cuidado: "adjunto" es "Please find attached" o "I’m attaching", nunca "I attach you" ❌.',
      pattern: 'I’m writing to + verbo | Please find attached... | Looking forward to hearing from you',
      contrast: [
        { bad: 'I attach you the invoice.', good: 'Please find the invoice attached. / I’ve attached the invoice.', note: 'Nunca "attach you".' },
        { bad: 'Expecting your fast answer.', good: 'Looking forward to hearing from you soon.', note: 'Cierre natural y educado.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: '¿Cómo dices correctamente que adjuntas un archivo en un correo?',
          options: ['I attach you the file.', 'I’ve attached the file to this email.', 'I send you attach the file.'],
          answer: 1,
          explain: '"I’ve attached..." o "Please find attached..." son los estándares.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Le escribo para confirmar nuestra llamada del lunes."',
          targetEn: "I'm writing to confirm our call on Monday.",
          distractors: ['for', 'write', 'in'],
          explain: 'Para expresar propósito usa "to + verbo" (never "for confirm").',
        },
      ],
    },
    vocab: [
      { id: 'd69_v1', en: 'I’m writing to...', es: 'Le escribo para...', phon: 'aim raitin tu', exEn: 'I’m writing to follow up on yesterday’s order.', exEs: 'Le escribo para hacer seguimiento del pedido de ayer.' },
      { id: 'd69_v2', en: 'Please find attached...', es: 'Adjunto encontrará...', phon: 'pliis faind atácht', exEn: 'Please find attached the signed document.', exEs: 'Adjunto encontrará el documento firmado.' },
      { id: 'd69_v3', en: 'Follow up on', es: 'Hacer seguimiento de', phon: 'fólou ap on', exEn: 'Just following up on my previous message.', exEs: 'Solo haciendo seguimiento de mi mensaje anterior.' },
      { id: 'd69_v4', en: 'At your earliest convenience', es: 'Cuando le resulte posible', phon: 'at ior érliest konvíniens', exEn: 'Please reply at your earliest convenience.', exEs: 'Por favor responda cuando le sea posible.' },
      { id: 'd69_v5', en: 'Best regards', es: 'Un cordial saludo', phon: 'best rigárds', exEn: 'Thanks in advance and best regards, Alex.', exEs: 'Gracias de antemano y un cordial saludo, Alex.' },
    ],
    video: {
      title: 'Redactando y revisando una respuesta por correo',
      context: 'Dos compañeros repasan cómo responder a un cliente internacional con tacto.',
      settingIcon: 'office',
      youtubeQuery: 'writing professional emails phrases english video',
      lines: [
        { spk: 'Paul', en: 'Hey, could you glance at this email before I hit send?', es: 'Oye, ¿puedes echar un ojo a este correo antes de darle a enviar?' },
        { spk: 'Ana', en: 'Sure! Look — instead of "Give me the form", try "Could you please send the form at your earliest convenience?"', es: '¡Claro! Mira — en vez de "Dame el formulario", pon "¿Podría enviarnos el formulario cuando le sea posible?"' },
        { spk: 'Paul', en: 'Much better! And I wrote "I’ve attached the updated catalog."', es: '¡Mucho mejor! Y puse "He adjuntado el catálogo actualizado."' },
        { spk: 'Ana', en: 'Perfect! Just add "Best regards" at the bottom and you’re good to go.', es: '¡Perfecto! Añade solo "Un cordial saludo" abajo y listo para enviar.' },
      ],
      quiz: {
        questionEs: '¿Qué frase cambia Ana para que el correo suene más profesional?',
        options: ['El saludo inicial', 'Cambia "Give me the form" por una petición cortés', 'El asunto del correo'],
        answer: 1,
        explain: 'Sugiere suavizar "Give me the form" usando "Could you please send... at your earliest convenience?"'
      },
    },
    challenge: 'Redacta en notas de tu iPhone un mini-email real de 4 líneas en inglés usando I’m writing to, I’ve attached y Best regards.',
  },
  {
    day: 70, month: 3, week: 10, level: 'B1',
    title: 'Reuniones, turnos de palabra y propuestas',
    focus: 'Participar activamente en reuniones: aportar ideas, resumir y pedir turno',
    grammar: {
      topic: 'Frases de mando en reuniones (Sin traducir del español)',
      rule: 'En inglés de reuniones las transiciones son oro: "Let’s get started" (empecemos), "What if we...?" (¿y si...?), "Can I jump in for a second?" (¿puedo intervenir un segundo?), "To clarify..." (para aclarar).',
      pattern: 'What if we + verbo? | Let’s focus on... | From a practical standpoint...',
      contrast: [
        { bad: 'I want to do a question.', good: 'Can I ask a quick question?', note: 'Las preguntas se HACEN con "ask", nunca "do" o "make".' },
        { bad: 'Let’s speak about the budget.', good: 'Let’s discuss the budget. / Let’s talk about the budget.', note: '"Discuss" va sin "about" ("discuss the budget").' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase correcta para hablar de un tema en una reunión:',
          options: ['We need to discuss about the new schedule.', 'We need to discuss the new schedule.', 'We need to make a question about it.'],
          answer: 1,
          explain: '"Discuss" no lleva "about"; las preguntas usan "ask a question".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "¿Y si probamos primero esta solución?"',
          targetEn: 'What if we try this solution first?',
          distractors: ['do', 'trying', 'to'],
          explain: '"What if we + presente?" = ¿Y si hacemos...? (propuesta práctica).',
        },
      ],
    },
    vocab: [
      { id: 'd70_v1', en: 'Let’s get started', es: 'Empecemos (la reunión)', phon: 'lets get stártid', exEn: 'Everyone’s here, so let’s get started.', exEs: 'Estamos todos, así que empecemos.' },
      { id: 'd70_v2', en: 'Can I jump in?', es: '¿Puedo intervenir un momento?', phon: 'kan ai yamp in', exEn: 'Sorry, can I jump in with one quick point?', exEs: 'Perdón, ¿puedo aportar un punto rápido?' },
      { id: 'd70_v3', en: 'On the same page', es: 'En la misma sintonía / de acuerdo', phon: 'on de seim peich', exEn: 'Let’s review the plan so we’re all on the same page.', exEs: 'Repasemos el plan para estar todos en la misma línea.' },
      { id: 'd70_v4', en: 'Bottom line', es: 'Lo fundamental / conclusión clave', phon: 'bótom lain', exEn: 'The bottom line is we save two hours a day.', exEs: 'Lo fundamental es que ahorramos dos horas al día.' },
      { id: 'd70_v5', en: 'Action items / Next steps', es: 'Tareas pendientes / Siguientes pasos', phon: 'ákshon áitems', exEn: 'Before we wrap up, let’s list our next steps.', exEs: 'Antes de cerrar, listemos los siguientes pasos.' },
    ],
    video: {
      title: 'Mini-reunión semanal de 3 minutos',
      context: 'Un equipo revisa prioridades y acuerda los siguientes pasos.',
      settingIcon: 'office',
      youtubeQuery: 'english business meeting phrases listening conversation video',
      lines: [
        { spk: 'Lead', en: 'Alright everyone, let’s get started. Today we need to discuss the Q2 launch.', es: 'Muy bien todos, empecemos. Hoy tenemos que tratar el lanzamiento del Q2.' },
        { spk: 'Sam', en: 'Can I jump in for a second? What if we launch the iPad guide a week earlier?', es: '¿Puedo intervenir un segundo? ¿Y si lanzamos la guía de iPad una semana antes?' },
        { spk: 'Lead', en: 'Interesting idea! The bottom line is we need testing finished by Wednesday.', es: '¡Idea interesante! Lo fundamental es tener las pruebas listas para el miércoles.' },
        { spk: 'Sam', en: 'Got it. Let’s wrap up with clear next steps so everyone is on the same page.', es: 'Entendido. Cerremos con pasos claros para estar todos alineados.' },
      ],
      quiz: {
        questionEs: '¿Qué propone Sam durante la reunión?',
        options: ['Posponer el lanzamiento', 'Lanzar la guía de iPad una semana antes', 'Cancelar las pruebas del miércoles'],
        answer: 1,
        explain: 'Propone: "What if we launch the iPad guide a week earlier?"'
      },
    },
    challenge: 'Escucha el diálogo y haz shadowing asumiendo el papel del líder de la reunión con tono firme y tranquilo.',
  },
  {
    day: 71, month: 3, week: 10, level: 'B1',
    title: 'Negociar plazos, precios y acuerdos ganar-ganar',
    focus: 'Pedir descuentos, ajustar fechas de entrega y proponer alternativas',
    grammar: {
      topic: 'Lenguaje de negociación y concesiones',
      rule: 'Para negociar sin fricción usa condicionales suaves: "If you order 50 units, we can offer a 10% discount" o "Would you be open to...?". Recuerda: "a 10% discount ON the price" o "discount OFF the total".',
      pattern: 'Would you be open to + -ing? | What if we meet halfway? | As long as...',
      contrast: [
        { bad: 'Give me a 10% discount or I don’t buy.', good: 'Is there any flexibility on the price if we commit today?', note: 'Pregunta por "flexibility" para abrir diálogo.' },
        { bad: 'We arrive to an agreement.', good: 'We reached an agreement.', note: 'Acuerdo se "alcanza" con "reach" (reach an agreement).' },
      ],
      exercises: [
        {
          type: 'choice',
          question: '¿Cómo sondeas amablemente un mejor precio?',
          options: ['Make me cheaper price.', 'Is there any room for a discount on larger orders?', 'We need discount, yes or no?'],
          answer: 1,
          explain: '"Is there any room for a discount...?" suena profesional y directo.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "¿Estaríais abiertos a dividir el pago en dos?"',
          targetEn: 'Would you be open to splitting the payment in two?',
          distractors: ['split', 'opened', 'for'],
          explain: '"Open to" aquí es preposición → lleva verbo en -ing ("splitting").',
        },
      ],
    },
    vocab: [
      { id: 'd71_v1', en: 'Room for negotiation', es: 'Margen para negociar', phon: 'rum for nigoshéishon', exEn: 'Is there any room for negotiation on the fee?', exEs: '¿Hay algún margen de negociación en la tarifa?' },
      { id: 'd71_v2', en: 'Meet halfway', es: 'Llegar a un punto intermedio', phon: 'miit jafwei', exEn: 'Let’s meet halfway on the delivery date.', exEs: 'Lleguemos a un punto medio en la fecha de entrega.' },
      { id: 'd71_v3', en: 'Deal! / Sounds fair', es: '¡Trato hecho! / Suena justo', phon: 'diil / saunds fer', exEn: 'Five percent off plus free shipping? Deal!', exEs: '¿Cinco por ciento y envío gratis? ¡Trato hecho!' },
      { id: 'd71_v4', en: 'Deadline', es: 'Fecha límite / plazo', phon: 'dédlain', exEn: 'Can we push the deadline back to Friday?', exEs: '¿Podemos retrasar el plazo al viernes?' },
      { id: 'd71_v5', en: 'Reach an agreement', es: 'Alcanzar un acuerdo', phon: 'riich an agríment', exEn: 'After a short call, we reached an agreement.', exEs: 'Tras una llamada breve, llegamos a un acuerdo.' },
    ],
    video: {
      title: 'Negociando condiciones con un proveedor',
      context: 'Dos empresas ajustan descuento por volumen y plazo de entrega.',
      settingIcon: 'phone',
      youtubeQuery: 'negotiation phrases english listening conversation video',
      lines: [
        { spk: 'Buyer', en: 'Thanks for sending the quote! We love the quality, though it’s slightly over our budget.', es: '¡Gracias por enviar el presupuesto! Nos encanta la calidad, aunque se pasa un poco de presupuesto.' },
        { spk: 'Seller', en: 'I understand. If you increase the order to fifty units, we can offer an eight percent discount.', es: 'Entiendo. Si amplían el pedido a cincuenta unidades, podemos ofrecer un ocho por ciento de descuento.' },
        { spk: 'Buyer', en: 'Would you be open to doing six percent on thirty units, with delivery by Thursday?', es: '¿Estarían abiertos a hacer un seis por ciento en treinta unidades, con entrega el jueves?' },
        { spk: 'Seller', en: 'Let’s meet halfway: thirty units, five percent off, and guaranteed Thursday morning delivery. — Deal!', es: 'Punto medio: treinta unidades, cinco por ciento de descuento y entrega garantizada el jueves por la mañana. — ¡Trato hecho!' },
      ],
      quiz: {
        questionEs: '¿Cuál es el acuerdo final al que llegan?',
        options: ['50 unidades con 8% de descuento', '30 unidades con 5% de descuento y entrega el jueves por la mañana', '30 unidades sin descuento'],
        answer: 1,
        explain: 'Acuerdan: "thirty units, five percent off, and guaranteed Thursday morning delivery."'
      },
    },
    challenge: 'Simula negociar un plazo o presupuesto en voz alta usando "Is there any room...", "Would you be open to..." y "meet halfway".',
  },
  {
    day: 72, month: 3, week: 10, level: 'B1',
    title: 'Atención al cliente y gestión empática de quejas',
    focus: 'Calmar una situación tensa, disculparte bien y ofrecer compensación o solución',
    grammar: {
      topic: 'Empatía + Solución inmediata',
      rule: 'La estructura de oro ante un cliente molesto es E-A-S: 1) Empatizar ("I completely understand why you’re frustrated"), 2) Asumir / Disculparse ("I apologize for the inconvenience"), 3) Solucionar ("Here is what I can do right now...").',
      pattern: 'I completely understand... | I apologize for... | What I can do right now is...',
      contrast: [
        { bad: 'It’s not my fault, system error.', good: 'I completely understand your frustration; let’s fix this right away.', note: 'Evita culpar al cliente o escudarte en excusas.' },
        { bad: 'I’m sorry for the molestation.', good: 'I apologize for the inconvenience.', note: 'Falso amigo grave: "molest" en inglés es acoso/abuso; usa "inconvenience" o "trouble"!' },
      ],
      exercises: [
        {
          type: 'choice',
          question: '¡Ojo al falso amigo! ¿Cómo pides disculpas por las molestias?',
          options: ['Sorry for the molestation.', 'I apologize for the inconvenience.', 'Excuse the botheration.'],
          answer: 1,
          explain: 'SIEMPRE "inconvenience" o "trouble" — jamás "molestation".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Lo que puedo hacer ahora mismo es enviar un reemplazo gratis."',
          targetEn: 'What I can do right now is send a free replacement.',
          distractors: ['that', 'to', 'for'],
          explain: '"What I can do... is + verbo base" enfoca directamente la solución.',
        },
      ],
    },
    vocab: [
      { id: 'd72_v1', en: 'I apologize for the inconvenience', es: 'Disculpe las molestias', phon: 'ai apóloiyais for di inkonvíniens', exEn: 'I sincerely apologize for the inconvenience caused.', exEs: 'Le pido sinceras disculpas por las molestias causadas.' },
      { id: 'd72_v2', en: 'I completely understand', es: 'Lo entiendo perfectamente', phon: 'ai komplítli anderstánd', exEn: 'I completely understand why you’re upset.', exEs: 'Entiendo perfectamente por qué está molesto.' },
      { id: 'd72_v3', en: 'Full refund', es: 'Reembolso completo', phon: 'ful rífand', exEn: 'Would you prefer a replacement or a full refund?', exEs: '¿Preferiría un reemplazo o el reembolso completo?' },
      { id: 'd72_v4', en: 'Look into it', es: 'Investigar / revisar el asunto', phon: 'luk intu it', exEn: 'Give me your order number and I’ll look into it.', exEs: 'Deme su número de pedido y lo reviso.' },
      { id: 'd72_v5', en: 'Make it right', es: 'Compensarlo / arreglarlo bien', phon: 'meik it rait', exEn: 'We value you as a customer and want to make it right.', exEs: 'Valoramos su confianza y queremos solucionarlo bien.' },
    ],
    video: {
      title: 'Resolviendo un producto dañado en el mostrador',
      context: 'Una clienta trae un producto dañado y recibe atención impecable.',
      settingIcon: 'shop',
      youtubeQuery: 'customer service handling complaints polite english video',
      lines: [
        { spk: 'Client', en: 'Hi, I bought this device yesterday, and the charger doesn’t work at all.', es: 'Hola, compré este dispositivo ayer y el cargador no funciona nada.' },
        { spk: 'Staff', en: 'Oh no, I completely understand how annoying that is! I apologize for the inconvenience.', es: 'Oh no, ¡entiendo perfectamente lo molesto que es! Disculpe las molestias.' },
        { spk: 'Client', en: 'Thanks — I really need it for a trip tomorrow morning.', es: 'Gracias — de verdad lo necesito para un viaje mañana por la mañana.' },
        { spk: 'Staff', en: 'What I can do right now is test a brand-new box here with you, or issue a full refund if you prefer.', es: 'Lo que puedo hacer ahora mismo es probar una caja nueva aquí con usted, o hacerle un reembolso completo si prefiere.' },
      ],
      quiz: {
        questionEs: '¿Qué dos opciones ofrece el trabajador a la clienta?',
        options: ['Esperar una semana o llamar al fabricante', 'Probar una caja nueva allí mismo o reembolso completo', 'Darle un vale para el mes siguiente'],
        answer: 1,
        explain: 'Ofrece: "test a brand-new box here with you, or issue a full refund".'
      },
    },
    challenge: 'Memoriza "I apologize for the inconvenience" y recuerda por qué NUNCA usar el falso amigo español.',
  },
  {
    day: 73, month: 3, week: 10, level: 'B1',
    title: 'Conectores B1 de contraste (However, Although, Despite)',
    focus: 'Unir argumentos opuestos con elegancia al hablar o escribir',
    grammar: {
      topic: 'Although vs Despite vs However',
      rule: 'Los tres expresan contraste ("aunque / a pesar de / sin embargo"), pero cambian de estructura: ALTHOUGH + sujeto + verbo ("Although it was late, we stayed"). DESPITE + sustantivo o -ing ("Despite the rain / Despite being tired" — ¡sin "of"!). HOWEVER va entre frases seguido de coma.',
      pattern: 'Although + frase | Despite + sustantivo/-ing | Frase 1. However, frase 2.',
      contrast: [
        { bad: 'Despite of the rain, we went out.', good: 'Despite the rain, we went out.', note: 'NUNCA "despite of": es "Despite X" o "In spite of X".' },
        { bad: 'Although tired, I went.', good: 'Although I was tired, I went. / Despite being tired, I went.', note: 'Although pide sujeto + verbo; Despite pide -ing o nombre.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase gramaticalmente correcta:',
          options: [
            'Despite of being busy, she called me.',
            'Despite being busy, she called me.',
            'Although the busy day, she called me.',
          ],
          answer: 1,
          explain: '"Despite" + verbo-ing ("being busy") sin "of".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Aunque era caro, mereció la pena."',
          targetEn: 'Although it was expensive, it was worth it.',
          distractors: ['despite', 'however', 'of'],
          explain: 'Although + sujeto + verbo ("it was expensive").',
        },
      ],
    },
    vocab: [
      { id: 'd73_v1', en: 'Even though', es: 'Aunque (con más énfasis)', phon: 'iven dou', exEn: 'Even though he speaks fast, I understood him.', exEs: 'Aunque habla rápido, lo entendí.' },
      { id: 'd73_v2', en: 'Despite that', es: 'A pesar de eso', phon: 'dispáit dat', exEn: 'We started late; despite that, we finished on time.', exEs: 'Empezamos tarde; a pesar de eso, terminamos a tiempo.' },
      { id: 'd73_v3', en: 'However', es: 'Sin embargo', phon: 'jauéver', exEn: 'The plan is good. However, we need more budget.', exEs: 'El plan es bueno. Sin embargo, necesitamos más presupuesto.' },
      { id: 'd73_v4', en: 'Whereas', es: 'Mientras que (contraste)', phon: 'werás', exEn: 'I prefer mornings, whereas she studies at night.', exEs: 'Yo prefiero las mañanas, mientras que ella estudia de noche.' },
      { id: 'd73_v5', en: 'Nevertheless', es: 'No obstante', phon: 'néverdeles', exEn: 'It was challenging; nevertheless, we succeeded.', exEs: 'Fue un reto; no obstante, lo logramos.' },
    ],
    video: {
      title: 'Evaluando pros y contras de un cambio de horario',
      context: 'Dos socios sopesan una decisión usando conectores de contraste.',
      settingIcon: 'office',
      youtubeQuery: 'although despite however english grammar conversation video',
      lines: [
        { spk: 'Leo', en: 'Although the new software took two days to learn, it’s already saving us time.', es: 'Aunque el software nuevo tardó dos días en aprenderse, ya nos está ahorrando tiempo.' },
        { spk: 'Nora', en: 'Totally! Despite some small glitches on Monday, the team adapted quickly.', es: '¡Totalmente! A pesar de unos fallitos el lunes, el equipo se adaptó rápido.' },
        { spk: 'Leo', en: 'True. However, we still need a short PDF guide for new hires.', es: 'Cierto. Sin embargo, aún necesitamos una guía breve en PDF para nuevas incorporaciones.' },
        { spk: 'Nora', en: 'Good call! I prefer video walkthroughs, whereas Paul loves written checklists — let’s include both.', es: '¡Buena idea! Yo prefiero vídeo-guías, mientras que a Paul le encantan las listas escritas — incluyamos ambas.' },
      ],
      quiz: {
        questionEs: '¿Qué prefieren Nora y Paul respectivamente para la guía?',
        options: ['Ambos prefieren texto', 'Nora prefiere vídeos y Paul listas escritas', 'Nora prefiere audios y Paul reuniones'],
        answer: 1,
        explain: 'Dice: "I prefer video walkthroughs, whereas Paul loves written checklists".'
      },
    },
    challenge: 'Di 2 frases comparando dos ideas reales usando "Although...", "Despite..." y "However".',
  },
  {
    day: 74, month: 3, week: 10, level: 'B1',
    title: 'Repaso y Test Semana 10 (Inglés profesional)',
    focus: 'Afianzar teléfono, emails, reuniones, negociación y conectores de contraste',
    grammar: {
      topic: 'Checkpoint Semana 10',
      rule: 'Esta semana has adquirido todo el kit de inglés laboral y de servicio: presentaciones telefónicas ("This is X speaking"), adjuntos ("I’ve attached"), reuniones ("discuss X" sin about), disculpas seguras ("inconvenience") y conectores (Although / Despite).',
      pattern: 'This is X speaking | I’m writing to... | What if we...? | Despite + -ing',
      contrast: [
        { bad: 'I attach you the file and sorry for the molestation.', good: 'I’ve attached the file and apologize for the inconvenience.', note: 'Dos fallos graves corregidos.' },
        { bad: 'Despite of the delay, let’s discuss about it.', good: 'Despite the delay, let’s discuss it.', note: 'Sin "of" tras despite, sin "about" tras discuss.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase profesional 100% correcta:',
          options: [
            'I am Rafael speaking; I attach you the report.',
            'This is Rafael speaking; I’m writing to follow up on the report.',
            'Although of the delay, we reached an agreement.',
          ],
          answer: 1,
          explain: '"This is [nombre] speaking" + "I’m writing to follow up on...".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "A pesar de estar ocupados, llegamos a un acuerdo."',
          targetEn: 'Despite being busy, we reached an agreement.',
          distractors: ['of', 'although', 'arrived'],
          explain: 'Despite + -ing ("being busy") + "reached an agreement".',
        },
      ],
    },
    vocab: [
      { id: 'd74_v1', en: 'Wrap up', es: 'Cerrar / dar por terminado', phon: 'rap ap', exEn: 'Let’s wrap up today’s call.', exEs: 'Cerremos la llamada de hoy.' },
      { id: 'd74_v2', en: 'Touch base', es: 'Ponerse en contacto breve / chequear', phon: 'tach beis', exEn: 'I’ll touch base with you next Tuesday.', exEs: 'Vuelvo a contactar contigo el martes que viene.' },
      { id: 'd74_v3', en: 'Keep someone posted', es: 'Mantener informado a alguien', phon: 'kiip samwan póustid', exEn: 'Thanks, please keep me posted on any updates.', exEs: 'Gracias, por favor mantenme al tanto de cualquier novedad.' },
      { id: 'd74_v4', en: 'Smoothly', es: 'Sin contratiempos / fluido', phon: 'smúdzli', exEn: 'The event went very smoothly.', exEs: 'El evento salió muy fluido y sin fallos.' },
      { id: 'd74_v5', en: 'Pay off', es: 'Merecer la pena / dar frutos', phon: 'pei of', exEn: 'All your practice is starting to pay off.', exEs: 'Toda tu práctica está empezando a dar frutos.' },
    ],
    video: {
      title: 'Cierre semanal con proveedor internacional',
      context: 'Llamada breve para confirmar acuerdo, adjuntos y seguimiento.',
      settingIcon: 'phone',
      youtubeQuery: 'business english phone call wrap up conversation video',
      lines: [
        { spk: 'Elena', en: 'Hi David, this is Elena calling to touch base before the weekend.', es: 'Hola David, soy Elena llamando para hacer un breve seguimiento antes del finde.' },
        { spk: 'David', en: 'Great timing! Despite the courier delay on Tuesday, everything went smoothly today.', es: '¡Justo a tiempo! A pesar del retraso del mensajero el martes, hoy todo fue sobre ruedas.' },
        { spk: 'Elena', en: 'Glad to hear it! I’ve attached the updated schedule to our email thread.', es: '¡Me alegro! He adjuntado el calendario actualizado en nuestro hilo de correo.' },
        { spk: 'David', en: 'Got it! Thanks for keeping me posted — let’s wrap up and talk next week.', es: '¡Recibido! Gracias por mantenerme al tanto — lo dejamos aquí y hablamos la semana que viene.' },
      ],
      quiz: {
        questionEs: '¿Dónde envió Elena el calendario actualizado?',
        options: ['Por mensaje SMS', 'Adjunto en el hilo de correo electrónico', 'Por fax'],
        answer: 1,
        explain: 'Dice: "I’ve attached the updated schedule to our email thread."'
      },
    },
    challenge: 'Ve a Vídeos y reproduce un clip de BBC Learning English relacionado con trabajo o comunicación sin subtítulos en español.',
  },
  {
    day: 75, month: 3, week: 11, level: 'B1',
    title: 'Small talk natural y romper el hielo',
    focus: 'Mantener charlas informales fluidas en cafés, viajes, eventos o salas de espera',
    grammar: {
      topic: 'Arte del Small Talk en inglés',
      rule: 'En cultura anglosajona, ir directo al grano sin 20 segundos de charla amable puede parecer seco. Fórmulas seguras: comentar el entorno ("Lovely venue, isn’t it?"), hacer preguntas abiertas ("What brings you here?") y reaccionar con interés ("Oh really? How did you get into that?").',
      pattern: 'Question tags: ..., isn’t it? / ..., don’t you? | What brings you here?',
      contrast: [
        { bad: 'Is nice today, no?', good: 'It’s lovely today, isn’t it?', note: 'En inglés la coletilla final repite el verbo auxiliar al revés (isn’t it?).' },
        { bad: 'Silence / solo "Yes" o "No".', good: 'Yes, I do — actually, I started last year!', note: 'Añade un dato corto para mantener el balón en juego.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la coletilla correcta: "You live near the park, ___?"',
          options: ['no?', 'don’t you?', 'aren’t you?'],
          answer: 1,
          explain: 'Presente simple ("live") → auxiliar negativo "don’t you?".',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Esta comida está deliciosa, ¿verdad?"',
          targetEn: "This food is delicious, isn't it?",
          distractors: ['no', 'doesn’t', 'is'],
          explain: '"is" positivo en la frase → coletilla negativa "isn’t it?".',
        },
      ],
    },
    vocab: [
      { id: 'd75_v1', en: 'What brings you here?', es: '¿Qué te trae por aquí?', phon: 'wat brings iu jiar', exEn: 'Are you visiting for work? What brings you to London?', exEs: '¿Vienes por trabajo? ¿Qué te trae por Londres?' },
      { id: 'd75_v2', en: 'Small world!', es: '¡Qué pequeño es el mundo!', phon: 'smol werld', exEn: 'You know Ana too? What a small world!', exEs: '¿Tú también conoces a Ana? ¡Qué pequeño es el mundo!' },
      { id: 'd75_v3', en: 'How did you get into...?', es: '¿Cómo empezaste en / te metiste en...?', phon: 'jau did iu get intu', exEn: 'How did you get into photography?', exEs: '¿Cómo te metiste en la fotografía?' },
      { id: 'd75_v4', en: 'Have a great rest of your day', es: 'Que pases buen resto del día', phon: 'jav a greit rest ov ior dei', exEn: 'Nice chatting with you — have a great rest of your day!', exEs: 'Un placer charlar contigo — ¡que tengas buen resto del día!' },
      { id: 'd75_v5', en: 'Nice chatting with you', es: 'Un placer charlar contigo', phon: 'nais chátin wid iu', exEn: 'It was really nice chatting with you!', exEs: 'Ha sido un placer charlar contigo.' },
    ],
    video: {
      title: 'Rompiendo el hielo en la pausa de una conferencia',
      context: 'Dos asistentes entablan conversación natural mientras toman un café.',
      settingIcon: 'cafe',
      youtubeQuery: 'english small talk phrases real conversation video',
      lines: [
        { spk: 'Tom', en: 'Great coffee, isn’t it? Are you enjoying the conference so far?', es: 'Buen café, ¿verdad? ¿Estás disfrutando la conferencia hasta ahora?' },
        { spk: 'Lia', en: 'Yes, very much! Actually, the morning talk was fascinating. What brings you here?', es: '¡Sí, muchísimo! De hecho, la charla de la mañana fue fascinante. ¿Qué te trae por aquí?' },
        { spk: 'Tom', en: 'I run a small pharmacy in Spain, and we’re exploring digital tools. How did you get into tech?', es: 'Llevo una farmacia pequeña en España y estamos explorando herramientas digitales. ¿Cómo te metiste en tecnología?' },
        { spk: 'Lia', en: 'Oh, my brother lives in Madrid! Small world! Let’s stay in touch after the break.', es: '¡Oh, mi hermano vive en Madrid! ¡Qué pequeño es el mundo! Sigamos en contacto tras la pausa.' },
      ],
      quiz: {
        questionEs: '¿Por qué dice Lia "¡Qué pequeño es el mundo!"?',
        options: ['Porque trabajan en el mismo edificio', 'Porque su hermano vive en Madrid y Tom viene de España', 'Porque ya se habían visto antes'],
        answer: 1,
        explain: 'Descubre que Tom es de España y menciona que su hermano vive en Madrid.'
      },
    },
    challenge: 'Practica 3 frases con question tags (isn’t it?, don’t you?, was it?) escuchando el tono ascendente/descendente.',
  },
  {
    day: 76, month: 3, week: 11, level: 'B1',
    title: 'Modismos cotidianos que oirás en cada serie',
    focus: 'Entender expresiones idiomáticas frecuentes sin traducir palabra por palabra',
    grammar: {
      topic: 'Idioms de alta frecuencia (Comprensión + Uso seguro)',
      rule: 'No memorices modismos raros: domina los 10 que aparecen constantemente en vídeos y charlas: "piece of cake" (facilísimo), "call it a day" (dejarlo por hoy), "under the weather" (pachucho), "on the fence" (indeciso), "hang in there" (aguanta/ánimo).',
      pattern: 'Frase hecha intacta (no cambies artículos ni palabras del idiom)',
      contrast: [
        { bad: 'It’s a piece of the cake.', good: 'It’s a piece of cake!', note: 'Sin "the" en medio.' },
        { bad: 'I’m under weather.', good: 'I’m feeling a bit under the weather.', note: 'Lleva siempre "the": under the weather.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Si alguien dice tras 8 horas de trabajo "Let’s call it a day", propone:',
          options: ['Llamar a alguien hoy', 'Dar la jornada por terminada', 'Empezar un proyecto nuevo'],
          answer: 1,
          explain: '"Call it a day" significa dejar de trabajar/estudiar por hoy.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Hoy me encuentro un poco pachucho."',
          targetEn: "I'm feeling a bit under the weather today.",
          distractors: ['on', 'over', 'the'],
          explain: '"Under the weather" = encontrarse un poco mal / destemplado.',
        },
      ],
    },
    vocab: [
      { id: 'd76_v1', en: 'A piece of cake', es: 'Pan comido / facilísimo', phon: 'a piis ov keik', exEn: 'After two months, basic dialogues feel like a piece of cake!', exEs: '¡Tras dos meses, los diálogos básicos parecen pan comido!' },
      { id: 'd76_v2', en: 'Call it a day', es: 'Dar por terminado el día', phon: 'kol it a dei', exEn: 'We’ve covered everything — let’s call it a day.', exEs: 'Ya lo hemos cubierto todo — lo dejamos por hoy.' },
      { id: 'd76_v3', en: 'Under the weather', es: 'Un poco pachucho / resfriado', phon: 'ánder de weder', exEn: 'She’s staying home today; she’s feeling under the weather.', exEs: 'Hoy se queda en casa; está algo pachucha.' },
      { id: 'd76_v4', en: 'Fingers crossed!', es: '¡Crucemos los dedos!', phon: 'fínguers krost', exEn: 'My interview is at noon — fingers crossed!', exEs: 'Mi entrevista es a mediodía — ¡dedos cruzados!' },
      { id: 'd76_v5', en: 'Once in a blue moon', es: 'Muy de uvas a peras / raramente', phon: 'wans in a blu mun', exEn: 'I only eat fast food once in a blue moon.', exEs: 'Solo como comida rápida muy de vez en cuando.' },
    ],
    video: {
      title: 'Conversación entre amigos llena de expresiones naturales',
      context: 'Dos compañeros terminan tarde y hablan de planes del finde.',
      settingIcon: 'office',
      youtubeQuery: 'common english idioms in conversation video',
      lines: [
        { spk: 'Ben', en: 'Phew, we finally fixed that spreadsheet error! Shall we call it a day?', es: 'Uf, ¡por fin arreglamos ese error de la hoja! ¿Lo dejamos por hoy?' },
        { spk: 'Sara', en: 'Yes, please! At first it looked impossible, and now it seems like a piece of cake.', es: '¡Sí, por favor! Al principio parecía imposible y ahora parece pan comido.' },
        { spk: 'Ben', en: 'Are you coming to the team dinner tonight?', es: '¿Vienes a la cena del equipo esta noche?' },
        { spk: 'Sara', en: 'I might skip it — I’m feeling a bit under the weather. Enjoy, and fingers crossed for Friday’s launch!', es: 'Puede que me la salte — estoy un poco pachucha. ¡Disfrutad, y dedos cruzados para el lanzamiento del viernes!' },
      ],
      quiz: {
        questionEs: '¿Por qué decide Sara no ir a la cena de equipo?',
        options: ['Tiene otro compromiso', 'Se encuentra un poco pachucha', 'Tiene que terminar la hoja de cálculo'],
        answer: 1,
        explain: 'Dice: "I’m feeling a bit under the weather."'
      },
    },
    challenge: 'Escucha el vídeo e intenta detectar los 4 modismos sin mirar el texto español.',
  },
  {
    day: 77, month: 3, week: 11, level: 'B1',
    title: 'Used to vs Be used to (hábitos pasados vs costumbre actual)',
    focus: 'Dominar dos estructuras casi iguales que significan cosas totalmente distintas',
    grammar: {
      topic: 'Used to + infinitivo vs Be/Get used to + -ing',
      rule: '1) "I USED TO live there" = antes vivía allí (ya no) → va con verbo base. 2) "I’m USED TO waking up early" = estoy acostumbrado a madrugar → "to" aquí es preposición, por eso lleva -ING o sustantivo!',
      pattern: 'used to + verbo base (antes) | am/get used to + -ing/sustantivo (estar acostumbrado)',
      contrast: [
        { bad: 'I’m used to wake up at 6.', good: 'I’m used to waking up at 6.', note: 'Tras "be/get used to", el verbo lleva -ING.' },
        { bad: 'Usually I used to go on Sundays. (para hábito actual)', good: 'I usually go on Sundays.', note: '"Used to" es SOLO para el pasado; presente habitual = "usually".' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase correcta sobre estar acostumbrado al ruido:',
          options: ['She’s used to work in a busy shop.', 'She’s used to working in a busy shop.', 'She used to working in a busy shop.'],
          answer: 1,
          explain: '"Be used to" + verbo-ing ("working") = estar acostumbrada ahora.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Antes no bebía café, pero ahora me encanta."',
          targetEn: "I didn't use to drink coffee, but now I love it.",
          distractors: ['used', 'drinking', 'usually'],
          explain: 'Con "didn’t", pierde la -d: "didn’t use to drink".',
        },
      ],
    },
    vocab: [
      { id: 'd77_v1', en: 'I used to...', es: 'Antes solía...', phon: 'ai iust tu', exEn: 'I used to translate everything in my head.', exEs: 'Antes solía traducirlo todo en mi cabeza.' },
      { id: 'd77_v2', en: 'I’m used to + -ing', es: 'Estoy acostumbrado/a a...', phon: 'aim iust tu', exEn: 'I’m used to listening to podcasts on my commute.', exEs: 'Estoy acostumbrado a escuchar podcasts en el trayecto.' },
      { id: 'd77_v3', en: 'Get used to + -ing', es: 'Acostumbrarse a...', phon: 'get iust tu', exEn: 'It takes two weeks to get used to fast English.', exEs: 'Lleva dos semanas acostumbrarse al inglés rápido.' },
      { id: 'd77_v4', en: 'Not anymore', es: 'Ya no', phon: 'not enímor', exEn: 'I used to fear phone calls, but not anymore!', exEs: 'Antes temía las llamadas, ¡pero ya no!' },
      { id: 'd77_v5', en: 'Back in the day', es: 'En aquellos tiempos / antaño', phon: 'bak in de dei', exEn: 'Back in the day we didn’t have apps like this.', exEs: 'En aquellos tiempos no teníamos apps así.' },
    ],
    video: {
      title: 'Hablando de cómo han cambiado nuestras rutinas',
      context: 'Dos amigos comparan su vida hace cinco años con la actual.',
      settingIcon: 'cafe',
      youtubeQuery: 'used to vs be used to english grammar video',
      lines: [
        { spk: 'Mia', en: 'Did you use to live near the center when you started university?', es: '¿Solías vivir cerca del centro cuando empezaste la universidad?' },
        { spk: 'Leo', en: 'Yes, I used to walk everywhere! Now I live in the suburbs and drive forty minutes.', es: '¡Sí, solía ir andando a todas partes! Ahora vivo a las afueras y conduzco cuarenta minutos.' },
        { spk: 'Mia', en: 'Oof, do you hate the commute?', es: 'Uf, ¿odias el trayecto?' },
        { spk: 'Leo', en: 'At first I did, but now I’m used to listening to English videos in the car — I actually enjoy it!', es: 'Al principio sí, pero ahora estoy acostumbrado a escuchar vídeos en inglés en el coche — ¡la verdad es que lo disfruto!' },
      ],
      quiz: {
        questionEs: '¿Qué hace Leo ahora durante su trayecto de 40 minutos en coche?',
        options: ['Llama por trabajo', 'Escucha vídeos en inglés', 'Escucha música clásica'],
        answer: 1,
        explain: 'Dice: "I’m used to listening to English videos in the car".'
      },
    },
    challenge: 'Di 2 frases con "I used to..." (algo de hace 5 años) y 2 con "I’m used to + -ing" (algo a lo que ya te acostumbraste).',
  },
  {
    day: 78, month: 3, week: 11, level: 'B1',
    title: 'Storytelling en 60 segundos: inicio, giro y cierre',
    focus: 'Contar una historia completa y atrapante en inglés con conectores narrativos',
    grammar: {
      topic: 'Estructura narrativa en 4 bloques',
      rule: 'No cuentes historias como una lista plana ("And then... and then..."). Usa 4 bisagras: 1) Marco ("Last summer, I was..."), 2) Giro ("Suddenly / Out of nowhere..."), 3) Reacción ("Luckily / Believe it or not..."), 4) Cierre ("Looking back, it taught me...").',
      pattern: 'Contexto (was -ing) → Giro (Past Simple) → Clímax → Moraleja',
      contrast: [
        { bad: 'And then I went... and then he said... and then we left.', good: 'First, we checked in. Suddenly, the alarm went off! Luckily, nobody panicked.', note: 'Cambia "and then" por Suddenly, Meanwhile, Luckily, In the end.' },
        { bad: 'One day I am walking and I see...', good: 'One day I was walking when I saw...', note: 'Usa pasado consistente salvo en bromas muy coloquiales.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: '¿Qué conector introduce mejor un giro inesperado en una historia?',
          options: ['Out of nowhere,', 'First of all,', 'For example,'],
          answer: 0,
          explain: '"Out of nowhere" (= salido de la nada / de repente) crea suspense natural.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Por suerte, nos dimos cuenta a tiempo y nadie perdió el tren."',
          targetEn: 'Luckily, we realized in time and nobody missed the train.',
          distractors: ['lost', 'notice', 'lucky'],
          explain: '"Realize" = darse cuenta; "miss the train" = perder el tren (no "lose").',
        },
      ],
    },
    vocab: [
      { id: 'd78_v1', en: 'Out of nowhere', es: 'De la nada / sin previo aviso', phon: 'aut ov nóuwer', exEn: 'Out of nowhere, it started pouring with rain.', exEs: 'De la nada, empezó a llover a cántaros.' },
      { id: 'd78_v2', en: 'Believe it or not', es: 'Lo creas o no', phon: 'bilív it or not', exEn: 'Believe it or not, we ran into each other in Rome.', exEs: 'Lo creas o no, nos topamos en Roma.' },
      { id: 'd78_v3', en: 'I couldn’t believe my eyes', es: 'No daba crédito a mis ojos', phon: 'ai kúdent bilív mai ais', exEn: 'When the upgrade appeared, I couldn’t believe my eyes.', exEs: 'Cuando salió la mejora de asiento, no daba crédito.' },
      { id: 'd78_v4', en: 'Looking back', es: 'Mirando atrás / viéndolo ahora', phon: 'lukin bak', exEn: 'Looking back, that mistake taught me a lot.', exEs: 'Mirando atrás, aquel error me enseñó mucho.' },
      { id: 'd78_v5', en: 'At the end of the day', es: 'Al fin y al cabo / al final', phon: 'at di end ov de dei', exEn: 'At the end of the day, everyone laughed about it.', exEs: 'Al fin y al cabo, todos nos reímos de ello.' },
    ],
    video: {
      title: 'Anécdota increíble de viaje contada en 1 minuto',
      context: 'Un viajero relata una coincidencia curiosa en el extranjero.',
      settingIcon: 'travel',
      youtubeQuery: 'english storytelling narrative tenses conversation video',
      lines: [
        { spk: 'Dan', en: 'Have I ever told you about the craziest coincidence on my trip to Edinburgh?', es: '¿Te he contado alguna vez la coincidencia más loca de mi viaje a Edimburgo?' },
        { spk: 'Elena', en: 'No! What happened?', es: '¡No! ¿Qué pasó?' },
        { spk: 'Dan', en: 'Well, I was waiting in line for coffee when, out of nowhere, someone called my full name!', es: 'Pues estaba haciendo cola para un café cuando, de la nada, ¡alguien gritó mi nombre completo!' },
        { spk: 'Elena', en: 'No way! Who was it? — Believe it or not, it was my childhood neighbor whom I hadn’t seen in fifteen years!', es: '¡Imposible! ¿Quién era? — ¡Lo creas o no, era mi vecino de la infancia al que no veía hacía quince años!' },
      ],
      quiz: {
        questionEs: '¿Dónde ocurrió el reencuentro inesperado de Dan?',
        options: ['En un museo de Londres', 'En la cola de una cafetería en Edimburgo', 'En el avión de vuelta'],
        answer: 1,
        explain: 'Cuenta: "I was waiting in line for coffee" en su viaje a Edimburgo.'
      },
    },
    challenge: 'Graba tu propia anécdota de 45–60 segundos usando: setting (was -ing), out of nowhere, luckily y looking back.',
  },
  {
    day: 79, month: 3, week: 11, level: 'B1',
    title: 'Acentos del mundo: US vs UK en oído y vocabulario',
    focus: 'Cambiar entre inglés americano y británico sin confundir palabras clave ni pronunciación',
    grammar: {
      topic: 'Diferencias clave US vs UK para entender cualquier vídeo',
      rule: 'En pronunciación: en US la T entre vocales suena suave como /r/ española ("water" = wáder, "better" = béder) y la R final suena fuerte; en UK la R final casi desaparece ("car" = caa) y la T suena nítida ("wa-ter"). En vocabulario cotidiano cambia el término, pero todos se entienden.',
      pattern: 'US → UK: elevator/lift · pharmacy/chemist · subway/underground · bill/check · apartment/flat',
      contrast: [
        { bad: 'Confundir "chips" en UK y US.', good: 'US: fries (patatas fritas) / chips (de bolsa). UK: chips (fritas) / crisps (de bolsa).', note: 'Muy útil en restaurantes!' },
        { bad: 'Quedarse bloqueado si cambia el acento.', good: 'Entrenar con voces US y GB en Ajustes de la app.', note: 'Alterna entre voz US y UK en tu Perfil.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Si estás en Londres y buscas una farmacia o el metro, preguntas por:',
          options: ['drugstore and subway', 'chemist / pharmacy and underground (tube)', 'elevator and sidewalk'],
          answer: 1,
          explain: 'En Reino Unido usan "chemist" (o pharmacy) y "underground / the Tube".',
        },
        {
          type: 'build',
          promptEs: 'Construye (estilo internacional claro): "El apartamento tiene ascensor en la planta baja."',
          targetEn: 'The flat has a lift on the ground floor.',
          distractors: ['first', 'elevator', 'have'],
          explain: 'En UK: "ground floor" = planta baja (en US llaman "first floor" a la planta baja!).',
        },
      ],
    },
    vocab: [
      { id: 'd79_v1', en: 'Pharmacy / Chemist / Drugstore', es: 'Farmacia (Internacional / UK / US)', phon: 'fármasi / kémist', exEn: 'Is there a chemist near the Tube station?', exEs: '¿Hay una farmacia cerca de la estación de metro?' },
      { id: 'd79_v2', en: 'Lift / Elevator', es: 'Ascensor (UK / US)', phon: 'lift / éliveitor', exEn: 'Take the lift up to the third floor.', exEs: 'Sube en el ascensor hasta la tercera planta.' },
      { id: 'd79_v3', en: 'Check / Bill', es: 'La cuenta (US / UK)', phon: 'chek / bil', exEn: 'Excuse me, could we get the check?', exEs: 'Disculpe, ¿nos trae la cuenta?' },
      { id: 'd79_v4', en: 'Queue / Line', es: 'Fila / cola (UK / US)', phon: 'kiu / lain', exEn: 'There wasn’t much of a queue at security.', exEs: 'No había mucha cola en el control de seguridad.' },
      { id: 'd79_v5', en: 'Holiday / Vacation', es: 'Vacaciones (UK / US)', phon: 'jólidei / veikéishon', exEn: 'We’re going on holiday next August.', exEs: 'Nos vamos de vacaciones el próximo agosto.' },
    ],
    video: {
      title: 'Un estadounidense y una británica comparando palabras',
      context: 'Dos amigos bromean sobre las diferencias entre Nueva York y Londres.',
      settingIcon: 'street',
      youtubeQuery: 'british vs american english vocabulary listening video',
      lines: [
        { spk: 'Sam', en: 'Wait, when you said "ground floor" in London, I went to the wrong office!', es: 'Espera, cuando dijiste "ground floor" en Londres, ¡fui a la oficina equivocada!' },
        { spk: 'Emma', en: 'Haha, right! In the US you call the entrance level the "first floor", whereas in the UK it’s ground floor.', es: 'Jaja, ¡verdad! En EE. UU. llamáis "first floor" a la entrada, mientras en Reino Unido es planta baja.' },
        { spk: 'Sam', en: 'And don’t get me started on "chips" versus "crisps" in a pub!', es: '¡Y no me hagas hablar de "chips" frente a "crisps" en un pub!' },
        { spk: 'Emma', en: 'Once you know five or six pairs, switching between accents becomes effortless.', es: 'En cuanto sabes cinco o seis parejas, cambiar entre acentos sale sin esfuerzo.' },
      ],
      quiz: {
        questionEs: '¿Qué confusión tuvo Sam en el edificio de Londres?',
        options: ['No encontró el ascensor', 'Confundió "ground floor" (planta baja) con "first floor"', 'Se perdió en el metro'],
        answer: 1,
        explain: 'En EE. UU. la planta de calle es "first floor", mientras que en Reino Unido es "ground floor".'
      },
    },
    challenge: 'Ve a Programa → Ajustes de voz, cambia el acento de US a GB (o viceversa) y reproduce 2 diálogos para comparar el ritmo.',
  },
  {
    day: 80, month: 3, week: 11, level: 'B1',
    title: 'Argumentar con claridad: estructura P-R-E',
    focus: 'Responder preguntas abiertas sin divagar usando Punto + Razón + Ejemplo',
    grammar: {
      topic: 'Método P-R-E (Point · Reason · Example)',
      rule: 'Cuando alguien te pregunta "¿What do you think about X?", nunca des un monosílabo ni divagues. Aplica P-R-E en 20 segundos: 1) Punto ("I strongly believe..."), 2) Razón ("The main reason is that..."), 3) Ejemplo ("For instance, in my case...").',
      pattern: 'I believe... + The main reason is... + For instance, ...',
      contrast: [
        { bad: 'Yes, is good because I like.', good: 'I think short daily sessions work better. The main reason is consistency; for instance, 30 minutes a day builds a strong habit.', note: 'P-R-E te hace sonar estructurado y nivel B1/B2 al instante.' },
        { bad: 'People thinks that...', good: 'People think that... / Everybody thinks that...', note: '"People" es PLURAL (think), "Everybody" es SINGULAR (thinks).' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase correcta sobre "people" y "everybody":',
          options: ['Many people agrees with this.', 'Most people agree, and everybody wants faster progress.', 'Everybody want to speak fluently.'],
          answer: 1,
          explain: '"People" concuerda en plural (agree); "everybody" en singular (wants).',
        },
        {
          type: 'build',
          promptEs: 'Construye: "La razón principal es que practicar en voz alta consolida la memoria."',
          targetEn: 'The main reason is that practicing aloud builds memory.',
          distractors: ['why', 'for', 'build'],
          explain: '"The main reason is that..." (no "the reason is why").',
        },
      ],
    },
    vocab: [
      { id: 'd80_v1', en: 'The main reason is...', es: 'La razón principal es...', phon: 'de mein ríson is', exEn: 'The main reason is that video gives real context.', exEs: 'La razón principal es que el vídeo aporta contexto real.' },
      { id: 'd80_v2', en: 'For instance', es: 'Por ejemplo', phon: 'for ínstans', exEn: 'For instance, watching a three-minute clip during breakfast.', exEs: 'Por ejemplo, ver un clip de tres minutos durante el desayuno.' },
      { id: 'd80_v3', en: 'Tend to', es: 'Tender a / soler', phon: 'tend tu', exEn: 'Adults tend to overthink grammar before speaking.', exEs: 'Los adultos tendemos a pensar demasiado la gramática antes de hablar.' },
      { id: 'd80_v4', en: 'As a result', es: 'Como resultado / por consiguiente', phon: 'as a risált', exEn: 'You hear real rhythm; as a result, you speak smoother.', exEs: 'Oyes el ritmo real; como resultado, hablas más fluido.' },
      { id: 'd80_v5', en: 'That makes a huge difference', es: 'Eso marca una diferencia enorme', phon: 'dat meiks a jiuch díferens', exEn: 'Repeating aloud makes a huge difference.', exEs: 'Repetir en voz alta marca una diferencia enorme.' },
    ],
    video: {
      title: 'Debate breve sobre IA y aprendizaje diario',
      context: 'Dos personas argumentan su punto de vista aplicando P-R-E.',
      settingIcon: 'office',
      youtubeQuery: 'giving reasons examples opinion b1 english video',
      lines: [
        { spk: 'Nora', en: 'Do you think learning English on a phone actually works in three months?', es: '¿Crees que aprender inglés en el móvil funciona de verdad en tres meses?' },
        { spk: 'Hugo', en: 'Yes, definitely! The main reason is that you always carry your phone with you.', es: '¡Sí, sin duda! La razón principal es que siempre llevas el móvil encima.' },
        { spk: 'Nora', en: 'True! And what helps most — grammar drills or listening?', es: '¡Cierto! ¿Y qué ayuda más — ejercicios de gramática o escucha?' },
        { spk: 'Hugo', en: 'Combining all three! For instance, ten minutes of grammar, vocab cards, and short videos every day — as a result, it sticks naturally.', es: '¡Combinar los tres! Por ejemplo, diez minutos de gramática, tarjetas de vocabulario y vídeos cortos cada día — como resultado, se fija de forma natural.' },
      ],
      quiz: {
        questionEs: 'Según Hugo, ¿cuál es la clave principal para que funcione aprender desde el móvil?',
        options: ['Estudiar 4 horas el domingo', 'Combinar los 3 pilares cada día gracias a llevarlo siempre contigo', 'Hacer solo listas de verbos'],
        answer: 1,
        explain: 'Combina la portabilidad diaria con los 3 pilares: gramática, vocabulario y vídeos cortos.'
      },
    },
    challenge: 'Responde en voz alta con el método P-R-E (3 frases) a: "Should cities create more pedestrian streets?"',
  },
  {
    day: 81, month: 3, week: 11, level: 'B1',
    title: 'Repaso y Test Semana 11 (Fluidez natural)',
    focus: 'Consolidar modismos, used to/be used to, storytelling, US/UK y argumentación P-R-E',
    grammar: {
      topic: 'Checkpoint Semana 11',
      rule: 'Esta semana has pulido el toque que diferencia un inglés traducido de un inglés vivo: coletillas (isn’t it?), used to vs be used to + -ing, conectores narrativos, vocabulario US/UK y respuestas estructuradas con P-R-E.',
      pattern: 'Question tags | be used to + -ing | Storytelling hinges | P-R-E',
      contrast: [
        { bad: 'I’m used to live in Spain; everybody know it.', good: 'I’m used to living in Spain; everybody knows it.', note: 'Be used to + -ing + everybody en singular (knows).' },
        { bad: 'Is very easy, no?', good: 'It’s a piece of cake, isn’t it?', note: 'Sujeto "It’s" + question tag.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase completamente correcta:',
          options: [
            'I didn’t used to watch videos, but now I’m used to do it daily.',
            'I didn’t use to watch videos, but now I’m used to doing it daily.',
            'Before I used to watching videos every day.',
          ],
          answer: 1,
          explain: '"Didn’t use to + base" (sin -d) y "am used to + -ing" ("doing").',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Al fin y al cabo, todos quieren sentirse seguros al hablar."',
          targetEn: 'At the end of the day, everybody wants to feel confident speaking.',
          distractors: ['want', 'people', 'for'],
          explain: '"Everybody" concuerda en singular ("wants").',
        },
      ],
    },
    vocab: [
      { id: 'd81_v1', en: 'Get the hang of it', es: 'Cogerle el truco a algo', phon: 'get de jang ov it', exEn: 'At first it felt tricky, now I’m getting the hang of it!', exEs: 'Al principio parecía difícil, ¡ahora le estoy cogiendo el truco!' },
      { id: 'd81_v2', en: 'Without a hitch', es: 'Sin el menor contratiempo', phon: 'widaut a jich', exEn: 'The check-in went without a hitch.', exEs: 'La facturación fue sin el menor problema.' },
      { id: 'd81_v3', en: 'Take it from me', es: 'Hazme caso / créeme a mí', phon: 'teik it from mi', exEn: 'Take it from me, fifteen minutes beats zero.', exEs: 'Créeme, quince minutos superan a cero.' },
      { id: 'd81_v4', en: 'Put it into practice', es: 'Ponerlo en práctica', phon: 'put it intu práktis', exEn: 'Let’s put everything we’ve learned into practice!', exEs: '¡Pongamos en práctica todo lo aprendido!' },
      { id: 'd81_v5', en: 'Second nature', es: 'Algo automático / segunda naturaleza', phon: 'sékond néicher', exEn: 'Common greetings feel like second nature now.', exEs: 'Los saludos habituales ya salen solos.' },
    ],
    video: {
      title: 'Charla fluida rumbo a la semana final',
      context: 'Dos estudiantes comentan cómo el inglés ya les sale casi automático.',
      settingIcon: 'cafe',
      youtubeQuery: 'fluent b1 english conversation natural idioms video',
      lines: [
        { spk: 'Alex', en: 'Looking back at week one, I used to freeze whenever someone asked me a sudden question.', es: 'Mirando atrás a la semana uno, antes me bloqueaba cada vez que alguien me hacía una pregunta de golpe.' },
        { spk: 'Clara', en: 'Same! Now I’m used to reacting with fillers like "Let me think" and answering in full sentences.', es: '¡Igual! Ahora estoy acostumbrada a reaccionar con apoyos como "Déjame pensar" y responder con frases completas.' },
        { spk: 'Alex', en: 'Next week is the final sprint! Ready for full simulations?', es: '¡La semana que viene es la recta final! ¿Listos para simulaciones completas?' },
        { spk: 'Clara', en: 'Totally — let’s put everything into practice without a hitch!', es: 'Totalmente — ¡pongámoslo todo en práctica sin ningún fallo!' },
      ],
      quiz: {
        questionEs: '¿Qué estrategia usa ahora Clara en lugar de bloquearse ante preguntas rápidas?',
        options: ['Contesta solo "Yes" o "No"', 'Usa apoyos naturales como "Let me think" y responde en frases completas', 'Pide que le escriban la pregunta'],
        answer: 1,
        explain: 'Explica: "I’m used to reacting with fillers like Let me think and answering in full sentences."'
      },
    },
    challenge: 'Entra en la pestaña Vídeos y ponte un vídeo de British Council | English o BBC a velocidad normal sin subtítulos en español.',
  },
  {
    day: 82, month: 3, week: 12, level: 'B1',
    title: 'Simulación 1 · Viaje internacional de principio a fin',
    focus: 'Resolver aduana, cambio de puerta, hotel y cena en un solo flujo natural',
    grammar: {
      topic: 'Supervivencia viajera avanzada (B1)',
      rule: 'En viajes internacionales combina cortesía indirecta ("Could you tell me where...?"), resolución de imprevistos ("There seems to be...") y pasado/presente ("My connecting flight was delayed, so I missed...").',
      pattern: 'Check-in → Customs → Hotel incident → Local recommendation',
      contrast: [
        { bad: 'My luggage lost and I need other room.', good: 'My luggage didn’t arrive on the belt, and I’d like to file a report.', note: 'Usa pasiva o "didn’t arrive" con claridad.' },
        { bad: 'Can you recommend me a restaurant?', good: 'Could you recommend a good local restaurant nearby?', note: '"Recommend" no lleva "me" pegado detrás ("recommend a place" o "recommend to me").' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase correcta al pedir consejo en recepción:',
          options: ['Can you recommend me a café?', 'Could you recommend a quiet café nearby?', 'Tell me where is a good café.'],
          answer: 1,
          explain: '"Recommend + sustantivo" sin pronombre directo delante.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Mi vuelo de conexión se retrasó y necesito cambiar la reserva."',
          targetEn: 'My connecting flight was delayed and I need to rebook.',
          distractors: ['delay', 'missed', 'rebooking'],
          explain: 'Pasiva ("was delayed") + need to + verbo base ("rebook").',
        },
      ],
    },
    vocab: [
      { id: 'd82_v1', en: 'Connecting flight', es: 'Vuelo de conexión / escala', phon: 'konéktin flait', exEn: 'I have a tight connecting flight in Frankfurt.', exEs: 'Tengo una escala muy justa en Fráncfort.' },
      { id: 'd82_v2', en: 'Rebook / Reschedule', es: 'Reubicar reserva / reprogramar', phon: 'ribúk / riskédyul', exEn: 'Can you rebook me on the next available flight?', exEs: '¿Puede reubicarme en el próximo vuelo disponible?' },
      { id: 'd82_v3', en: 'Customs declaration', es: 'Declaración de aduanas', phon: 'kástoms dekleréishon', exEn: 'Nothing to declare at customs.', exEs: 'Nada que declarar en aduanas.' },
      { id: 'd82_v4', en: 'Could you recommend...?', es: '¿Podría recomendar...?', phon: 'kud iu rekoménd', exEn: 'Could you recommend a place with local food?', exEs: '¿Podría recomendar un sitio con comida local?' },
      { id: 'd82_v5', en: 'Receipt / Expense report', es: 'Factura / hoja de gastos', phon: 'risiit / ikspéns riport', exEn: 'Could I get an itemized receipt for my expense report?', exEs: '¿Me da una factura desglosada para gastos?' },
    ],
    video: {
      title: 'Escena integral de viaje: escala perdida y solución',
      context: 'Una viajera resuelve un enlace perdido en el mostrador de la aerolínea.',
      settingIcon: 'airport',
      youtubeQuery: 'airport missed flight travel english dialogue b1 video',
      lines: [
        { spk: 'Traveler', en: 'Hi, my first flight was delayed by an hour, so I missed my connection to Dublin.', es: 'Hola, mi primer vuelo se retrasó una hora, así que perdí mi conexión a Dublín.' },
        { spk: 'Agent', en: 'I’m sorry about that! Let me check your booking... Yes, I can rebook you on the 6:15 flight at no extra charge.', es: '¡Lo siento mucho! Déjeme revisar su reserva... Sí, puedo reubicarla en el vuelo de las 6:15 sin coste extra.' },
        { spk: 'Traveler', en: 'Thank you so much! Could you tell me if my checked bag will transfer automatically?', es: '¡Muchas gracias! ¿Podría decirme si mi maleta facturada se transferirá automáticamente?' },
        { spk: 'Agent', en: 'Yes, it’s already tagged for Dublin! Here’s your new boarding pass — gate B12.', es: '¡Sí, ya está etiquetada hacia Dublín! Aquí tiene su nueva tarjeta de embarque — puerta B12.' },
      ],
      quiz: {
        questionEs: '¿Qué ocurre con la maleta facturada de la viajera?',
        options: ['Tiene que recogerla y volver a facturar', 'Se transfiere automáticamente a Dublín', 'Se queda en tierra hasta mañana'],
        answer: 1,
        explain: 'Confirma el agente: "it’s already tagged for Dublin!"'
      },
    },
    challenge: 'Haz un roleplay en voz alta donde explicas un retraso y pides reubicación y comprobación de equipaje.',
  },
  {
    day: 83, month: 3, week: 12, level: 'B1',
    title: 'Simulación 2 · Entorno laboral y resolución por teléfono',
    focus: 'Manejar una llamada profesional completa: saludo, problema, propuesta y cierre',
    grammar: {
      topic: 'Flujo completo de llamada de negocio / coordinación',
      rule: 'Une 4 piezas clave en cualquier llamada profesional: 1) Identificación ("This is... calling from..."), 2) Motivo directo ("I’m calling regarding..."), 3) Propuesta condicional ("If we send it today, will it arrive by Friday?"), 4) Confirmación escrita ("I’ll follow up with a quick email").',
      pattern: 'I’m calling regarding... | Would you be able to...? | Let me confirm that in writing',
      contrast: [
        { bad: 'I call for the order 204.', good: 'I’m calling regarding order number 204.', note: 'Motivo actual → "I’m calling regarding / about...".' },
        { bad: 'Send me confirmation for email.', good: 'Could you send me a confirmation by email?', note: 'Medios de comunicación van con "by" (by email, by phone).' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la apertura telefónica más natural y profesional:',
          options: [
            'Hello, I am Rafael and I call for a problem.',
            'Good morning, this is Rafael calling regarding tomorrow’s delivery.',
            'Hi, here is Rafael about the delivery.',
          ],
          answer: 1,
          explain: '"This is [nombre] calling regarding..." es impecable.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Le enviaré un correo de confirmación en cuanto colguemos."',
          targetEn: "I'll send a confirmation email as soon as we hang up.",
          distractors: ['for', 'will', 'by'],
          explain: 'As soon as + presente ("we hang up") → futuro en la principal.',
        },
      ],
    },
    vocab: [
      { id: 'd83_v1', en: 'Calling regarding...', es: 'Llamo en relación con...', phon: 'kólin rigárdin', exEn: 'I’m calling regarding invoice number 884.', exEs: 'Llamo en relación con la factura número 884.' },
      { id: 'd83_v2', en: 'Expedite / Rush order', es: 'Agilizar / pedido urgente', phon: 'ékspedait / rash order', exEn: 'Is there any way to expedite this shipment?', exEs: '¿Hay alguna manera de agilizar este envío?' },
      { id: 'd83_v3', en: 'Confirm in writing', es: 'Confirmar por escrito', phon: 'konferm in raitin', exEn: 'Thanks! Let’s confirm that in writing.', exEs: '¡Gracias! Confirmémoslo por escrito.' },
      { id: 'd83_v4', en: 'Hang up', es: 'Colgar (el teléfono)', phon: 'jang ap', exEn: 'Before we hang up, could you verify your email?', exEs: 'Antes de colgar, ¿podría verificar su correo?' },
      { id: 'd83_v5', en: 'Thank you for your time', es: 'Gracias por su tiempo', phon: 'zank iu for ior taim', exEn: 'Everything is clear now — thank you for your time!', exEs: 'Todo queda claro ya — ¡gracias por su tiempo!' },
    ],
    video: {
      title: 'Llamada B2B para adelantar una entrega urgente',
      context: 'Un responsable negocia por teléfono adelantar un pedido y confirmar por email.',
      settingIcon: 'phone',
      youtubeQuery: 'professional business phone call roleplay english b1 video',
      lines: [
        { spk: 'Rafael', en: 'Good morning, this is Rafael calling from Valencia regarding order 884.', es: 'Buenos días, habla Rafael desde Valencia en relación con el pedido 884.' },
        { spk: 'Agent', en: 'Morning, Rafael! Let me pull up your account. How can I assist?', es: '¡Buenos días, Rafael! Déjeme abrir su ficha. ¿En qué le ayudo?' },
        { spk: 'Rafael', en: 'We’re running low on stock; would it be possible to expedite the shipment to Wednesday instead of Friday?', es: 'Nos estamos quedando bajos de stock; ¿sería posible adelantar el envío al miércoles en vez del viernes?' },
        { spk: 'Agent', en: 'If you approve express courier before noon, we can dispatch it today! I’ll send the confirmation by email as soon as we hang up.', es: 'Si aprueba mensajería exprés antes de mediodía, ¡podemos despacharlo hoy! Le envío confirmación por correo en cuanto colguemos.' },
      ],
      quiz: {
        questionEs: '¿Qué condición pone el agente para enviar el pedido hoy mismo?',
        options: ['Pagar por transferencia inmediata', 'Aprobar mensajería exprés antes de mediodía', 'Duplicar el pedido'],
        answer: 1,
        explain: 'Dice: "If you approve express courier before noon, we can dispatch it today!"'
      },
    },
    challenge: 'Haz shadowing completo del diálogo de hoy asumiendo la voz que llama, cuidando entonación y ritmo.',
  },
  {
    day: 84, month: 3, week: 12, level: 'B1',
    title: 'Simulación 3 · Farmacia, salud y atención personal B1',
    focus: 'Aconsejar posología, contraindicaciones y resolver dudas de salud con claridad',
    grammar: {
      topic: 'Instrucciones claras, advertencias y empatía clínica',
      rule: 'Al dar pautas de salud o bienestar combina precisión y calma: imperativos amables ("Take one tablet after breakfast"), advertencias claras ("Avoid driving if you feel drowsy" / "Don’t exceed..."), y preguntas de seguridad ("Are you currently taking any other medication?").',
      pattern: 'Make sure you + verbo | Avoid + -ing | If symptoms persist after..., consult...',
      contrast: [
        { bad: 'Avoid to drink alcohol with this.', good: 'Avoid drinking alcohol while taking this.', note: '"Avoid" SIEMPRE va seguido de -ING.' },
        { bad: 'Are you sensible to penicillin?', good: 'Are you allergic / sensitive to penicillin?', note: 'Falso amigo: "sensible" = sensato; "sensitive" = sensible.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la advertencia gramaticalmente correcta:',
          options: ['Avoid to take it on an empty stomach.', 'Avoid taking it on an empty stomach.', 'No take with empty stomach.'],
          answer: 1,
          explain: '"Avoid + verbo-ing" ("taking").',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Si los síntomas persisten después de tres días, consulte a un médico."',
          targetEn: 'If symptoms persist after three days, consult a doctor.',
          distractors: ['will', 'to', 'sensible'],
          explain: 'Primer condicional de indicación médica/farmacéutica.',
        },
      ],
    },
    vocab: [
      { id: 'd84_v1', en: 'On an empty stomach', es: 'Con el estómago vacío / en ayunas', phon: 'on an empti stámak', exEn: 'Don’t take anti-inflammatories on an empty stomach.', exEs: 'No tome antiinflamatorios con el estómago vacío.' },
      { id: 'd84_v2', en: 'Avoid + -ing', es: 'Evitar hacer algo', phon: 'avóid', exEn: 'Avoid exposing your skin to direct sun.', exEs: 'Evite exponer la piel al sol directo.' },
      { id: 'd84_v3', en: 'Active ingredient', es: 'Principio activo', phon: 'áktiv ingrídient', exEn: 'This generic has the exact same active ingredient.', exEs: 'Este genérico tiene exactamente el mismo principio activo.' },
      { id: 'd84_v4', en: 'Dosage / Directions', es: 'Dosis / Modo de empleo', phon: 'dóusich / dirékshons', exEn: 'Let me write the dosage clearly on the box.', exEs: 'Déjeme anotarle la dosis claramente en la caja.' },
      { id: 'd84_v5', en: 'Feel drowsy', es: 'Sentir somnolencia', phon: 'fiil dráusi', exEn: 'This antihistamine doesn’t make you feel drowsy.', exEs: 'Este antihistamínico no produce somnolencia.' },
    ],
    video: {
      title: 'Asesorando a un turista en la farmacia',
      context: 'Un cliente extranjero pregunta por un producto equivalente y pauta segura.',
      settingIcon: 'health',
      youtubeQuery: 'pharmacist patient consultation english dialogue video',
      lines: [
        { spk: 'Tourist', en: 'Excuse me, I have seasonal allergies and forgot my medication at home. Can you suggest something similar?', es: 'Disculpe, tengo alergia estacional y olvidé mi medicación en casa. ¿Puede recomendarme algo parecido?' },
        { spk: 'Pharm', en: 'Of course! Do you happen to remember the active ingredient, and are you sensitive to anything?', es: '¡Por supuesto! ¿Recuerda por casualidad el principio activo, y es sensible a algo?' },
        { spk: 'Tourist', en: 'No allergies to medicines! I usually take cetirizine once a day.', es: '¡Sin alergias a medicamentos! Suelo tomar cetirizina una vez al día.' },
        { spk: 'Pharm', en: 'We have that exact generic over-the-counter! Take one tablet every twenty-four hours, and avoid driving if you feel drowsy.', es: '¡Tenemos ese mismo genérico sin receta! Tome un comprimido cada 24 horas y evite conducir si nota somnolencia.' },
      ],
      quiz: {
        questionEs: '¿Qué pauta y precaución indica el farmacéutico para la cetirizina?',
        options: ['Dos pastillas al día con comida', 'Un comprimido cada 24 horas y evitar conducir si da somnolencia', 'Solo por la noche con receta'],
        answer: 1,
        explain: 'Indica: "Take one tablet every twenty-four hours, and avoid driving if you feel drowsy."'
      },
    },
    challenge: 'Explica en voz alta durante 45 segundos cómo tomar un medicamento seguro en inglés (dosis, comidas, precauciones).',
  },
  {
    day: 85, month: 3, week: 12, level: 'B1',
    title: 'Auditoría: los 12 fallos del español al inglés',
    focus: 'Erradicar de raíz los calcos del español que delatan a un hispanohablante',
    grammar: {
      topic: 'Lista negra de errores típicos (y su versión nativa)',
      rule: 'Repasa mentalmente estos 6 pares críticos: 1) Edad/hambre con BE ("I’m 35", "I’m hungry"), 2) Sujeto siempre ("It’s raining"), 3) Agree sin am ("I agree"), 4) People en plural ("People think"), 5) Make vs Do ("make a mistake", "do homework"), 6) Depend ON (no of: "It depends on you").',
      pattern: 'I agree | It depends on | People are | Make a decision | Do me a favor',
      contrast: [
        { bad: 'Depends of the weather, people is staying.', good: 'It depends on the weather; people are staying.', note: 'Depend ON + People ARE + It delante.' },
        { bad: 'I did a mistake and lost the bus.', good: 'I made a mistake and missed the bus.', note: 'Make a mistake; miss a bus/flight.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la ÚNICA frase libre de errores de traducción literal:',
          options: [
            'Depends of the price; I’m agree with you.',
            'It depends on the price; I completely agree with you.',
            'People thinks it depends of time.',
          ],
          answer: 1,
          explain: '"It depends on" + "I agree" (sin am).',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Perdí el autobús porque cometí un error con la hora."',
          targetEn: 'I missed the bus because I made a mistake with the time.',
          distractors: ['lost', 'did', 'errors'],
          explain: 'Miss the bus + make a mistake.',
        },
      ],
    },
    vocab: [
      { id: 'd85_v1', en: 'Depend on', es: 'Depender de (siempre "on")', phon: 'dipénd on', exEn: 'Success depends on daily consistency.', exEs: 'El éxito depende de la constancia diaria.' },
      { id: 'd85_v2', en: 'Make a mistake', es: 'Cometer un error', phon: 'meik a mistéik', exEn: 'Don’t be afraid to make mistakes when speaking!', exEs: '¡No tengas miedo de cometer errores al hablar!' },
      { id: 'd85_v3', en: 'Do me a favor', es: 'Hacerme un favor', phon: 'du mi a féivor', exEn: 'Could you do me a quick favor?', exEs: '¿Podrías hacerme un favor rápido?' },
      { id: 'd85_v4', en: 'Miss a train / class', es: 'Perder un tren / faltar a clase', phon: 'mis a trein', exEn: 'If we don’t leave now, we’ll miss the train.', exEs: 'Si no salimos ya, perderemos el tren.' },
      { id: 'd85_v5', en: 'Listen to', es: 'Escuchar (siempre "to" ante objeto)', phon: 'lísen tu', exEn: 'I listen to English radio every morning.', exEs: 'Escucho radio en inglés cada mañana.' },
    ],
    video: {
      title: 'Corrigiendo errores reales con humor',
      context: 'Dos amigos repasan los fallos más graciosos que cometían en el Día 1.',
      settingIcon: 'cafe',
      youtubeQuery: 'common spanish speaker mistakes in english video',
      lines: [
        { spk: 'Leo', en: 'Remember when I used to say "I’m agree" and "depends of"?', es: '¿Te acuerdas cuando solía decir "I’m agree" y "depends of"?' },
        { spk: 'Mia', en: 'Haha, yes! And I once told a waiter I was "embarrassed" when I meant "pregnant" — wait no, the opposite: I meant shy!', es: 'Jaja, ¡sí! Y yo una vez le dije a alguien que estaba "constipated" cuando solo tenía un resfriado.' },
        { spk: 'Leo', en: 'Classic false friends! Listen to how natural "It depends on the situation" sounds now.', es: '¡Falsos amigos clásicos! Escucha qué natural suena ahora "Depende de la situación".' },
        { spk: 'Mia', en: 'Making mistakes is how we remember the right version for life!', es: 'Cometer errores es como recordamos la versión correcta para toda la vida.' },
      ],
      quiz: {
        questionEs: '¿Cuál de estas frases corregidas es la correcta?',
        options: ['It depends of you', 'I’m agree with that', 'It depends on the situation'],
        answer: 2,
        explain: 'Siempre "depend on", nunca "depend of" ni "am agree".'
      },
    },
    challenge: 'Abre la pestaña Gramática → Falsos Amigos y repasa los 10 pares en voz alta para no caer jamás en ellos.',
  },
  {
    day: 86, month: 3, week: 12, level: 'B1',
    title: 'Maestría en Phrasal Verbs y Preposiciones clave',
    focus: 'Combinar verbos y preposiciones con instinto (look forward to, depend on, care about)',
    grammar: {
      topic: 'Preposiciones fijas que no cambian',
      rule: 'No traduzcas preposiciones una a una desde el español: memoriza la pareja completa. Por ejemplo: "listen TO music", "wait FOR someone", "pay FOR dinner", "think ABOUT it", "arrive IN (ciudad/país) / AT (edificio/estación)", "married TO".',
      pattern: 'wait for | pay for | listen to | look forward to + -ing | arrive in/at',
      contrast: [
        { bad: 'I’m waiting the bus and thinking in holidays.', good: 'I’m waiting for the bus and thinking about holidays.', note: 'Wait FOR + think ABOUT.' },
        { bad: 'Looking forward to see you!', good: 'Looking forward to seeing you!', note: 'En "look forward to", "to" es preposición → lleva -ING!' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige el cierre correcto para un correo o despedida:',
          options: ['Looking forward to meet you!', 'Looking forward to meeting you!', 'Looking forward for meet you!'],
          answer: 1,
          explain: '"Look forward to" + verbo-ing ("meeting").',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Estamos esperando al taxi y pensando en las vacaciones."',
          targetEn: "We're waiting for the taxi and thinking about the trip.",
          distractors: ['to', 'in', 'waiting'],
          explain: 'Wait for + think about.',
        },
      ],
    },
    vocab: [
      { id: 'd86_v1', en: 'Looking forward to + -ing', es: 'Con ganas de / deseando...', phon: 'lukin fórwerd tu', exEn: 'I’m looking forward to seeing you next week.', exEs: 'Tengo muchas ganas de verte la semana que viene.' },
      { id: 'd86_v2', en: 'Arrive at / Arrive in', es: 'Llegar a (lugar concreto / ciudad)', phon: 'aráiv at / in', exEn: 'We arrived in London and arrived at the hotel at eight.', exEs: 'Llegamos a Londres y llegamos al hotel a las ocho.' },
      { id: 'd86_v3', en: 'Pay for', es: 'Pagar (algo)', phon: 'pei for', exEn: 'Don’t worry, I’ll pay for the coffee.', exEs: 'No te preocupes, yo pago el café.' },
      { id: 'd86_v4', en: 'Remind someone of/to', es: 'Recordar algo a alguien', phon: 'rimáind', exEn: 'Remind me to send that file before five.', exEs: 'Recuérdame enviar ese archivo antes de las cinco.' },
      { id: 'd86_v5', en: 'Come up with', es: 'Ocurrírsele (una idea / solución)', phon: 'kam ap wid', exEn: 'We came up with a clever solution.', exEs: 'Se nos ocurrió una solución ingeniosa.' },
    ],
    video: {
      title: 'Organizando la llegada a una conferencia',
      context: 'Dos compañeros coordinan llegada al aeropuerto, hotel y cena.',
      settingIcon: 'travel',
      youtubeQuery: 'english dependent prepositions phrasal verbs conversation',
      lines: [
        { spk: 'Paul', en: 'Hey! What time do you arrive in Dublin tomorrow?', es: '¡Hola! ¿A qué hora llegas mañana a Dublín?' },
        { spk: 'Ana', en: 'Our plane lands at ten, so we should arrive at the hotel around eleven thirty.', es: 'Nuestro avión aterriza a las diez, así que llegaremos al hotel sobre las once y media.' },
        { spk: 'Paul', en: 'Perfect! I’ll wait for you in the lobby and pay for our shuttle pass.', es: '¡Perfecto! Te espero en el vestíbulo y pago nuestro pase de lanzadera.' },
        { spk: 'Ana', en: 'Awesome, remind me to bring the printed tickets! Looking forward to seeing you!', es: '¡Genial, recuérdame traer las entradas impresas! ¡Deseando verte!' },
      ],
      quiz: {
        questionEs: '¿Dónde esperará Paul a Ana?',
        options: ['En la puerta de embarque', 'En el vestíbulo del hotel', 'En la cafetería del aeropuerto'],
        answer: 1,
        explain: 'Dice: "I’ll wait for you in the lobby" tras indicar la llegada al hotel.'
      },
    },
    challenge: 'Escribe o di 4 frases usando: wait for, arrive in/at, think about y looking forward to + -ing.',
  },
  {
    day: 87, month: 3, week: 12, level: 'B1',
    title: 'Reto de Escucha Pura en Vídeo (Velocidad nativa)',
    focus: 'Entender ideas principales y detalles en un vídeo rápido sin subtítulos en la Pasada 1',
    grammar: {
      topic: 'Estrategia de oído B1 (No traduzcas mientras escuchas)',
      rule: 'Cuando alguien habla rápido, no intentes traducir palabra 1 mientras dicen la palabra 5: apóyate en sustantivos, verbos clave y entonación. El cerebro rellena el 30% restante solo si no te bloqueas por una palabra desconocida.',
      pattern: 'Escuchar sin subtítulos → Captar quién / qué / cuándo / por qué → Verificar con EN',
      contrast: [
        { bad: 'Pararse en una palabra desconocida y perder las 3 frases siguientes.', good: 'Dejar pasar una palabra rara y seguir el hilo por contexto.', note: 'Tolerancia a la ambigüedad = clave del B1/B2.' },
        { bad: 'Escuchar siempre con subtítulos en español.', good: 'Usar solo subtítulos en inglés (y quitarlos tras 1 pasada).', note: 'Subtítulos en español entrenan lectura en español, no oído inglés.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Si viendo un vídeo en inglés no entiendes una palabra en mitad de la frase, ¿qué debes hacer?',
          options: [
            'Poner enseguida subtítulos en español',
            'Seguir escuchando la frase completa para deducir la idea por contexto',
            'Volver al nivel A1',
          ],
          answer: 1,
          explain: 'Seguir el hilo global entrena la comprensión en tiempo real.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "No entendí cada palabra, pero pillé la idea principal."',
          targetEn: "I didn't catch every word, but I got the main idea.",
          distractors: ['caught', 'taken', 'all'],
          explain: '"Catch every word" + "get the main idea".',
        },
      ],
    },
    vocab: [
      { id: 'd87_v1', en: 'Get the gist', es: 'Pillar la idea general / esencia', phon: 'get de yist', exEn: 'Even at full speed, I got the gist of the talk.', exEs: 'Incluso a velocidad normal, pillé la esencia de la charla.' },
      { id: 'd87_v2', en: 'Pick up on clues', es: 'Captar pistas del contexto', phon: 'pik ap on klus', exEn: 'Watch body language to pick up on clues.', exEs: 'Observa el lenguaje corporal para captar pistas.' },
      { id: 'd87_v3', en: 'Native pace', es: 'Ritmo nativo', phon: 'néitiv peis', exEn: 'Now I can follow videos at a native pace.', exEs: 'Ahora ya sigo vídeos a ritmo nativo.' },
      { id: 'd87_v4', en: 'Tune your ear', es: 'Afinar / acostumbrar el oído', phon: 'tiun ior iar', exEn: 'Ten minutes of podcasts daily tunes your ear.', exEs: 'Diez minutos de podcast al día afinan tu oído.' },
      { id: 'd87_v5', en: 'Break it down', es: 'Desglosarlo / dividirlo en partes', phon: 'breik it daun', exEn: 'If a clip is hard, break it down line by line.', exEs: 'Si un clip es difícil, desglósalo línea a línea.' },
    ],
    video: {
      title: 'Diálogo a velocidad real (1.15x recomendado hoy)',
      context: 'Dos amigos comentan un podcast y cómo entrenan su comprensión auditiva.',
      settingIcon: 'phone',
      youtubeQuery: 'bbc 6 minute english podcast video b1 listening',
      lines: [
        { spk: 'Sam', en: 'Did you listen to that BBC podcast episode about sleep habits?', es: '¿Escuchaste ese episodio de podcast de la BBC sobre hábitos de sueño?' },
        { spk: 'Lia', en: 'Yeah! At first the host talked pretty fast, and I missed a couple of science terms.', es: '¡Sí! Al principio el presentador hablaba bastante rápido y se me escaparon un par de términos científicos.' },
        { spk: 'Sam', en: 'Did you switch on captions right away?', es: '¿Activaste los subtítulos enseguida?' },
        { spk: 'Lia', en: 'Nope! I listened all the way through to get the gist, then replayed it with English subtitles — tuned my ear right away!', es: '¡Qué va! Lo escuché entero para pillar la idea general y luego lo repetí con subtítulos en inglés — ¡me afinó el oído al instante!' },
      ],
      quiz: {
        questionEs: '¿Qué hizo Lia tras escuchar el podcast la primera vez sin subtítulos?',
        options: ['Lo tradujo entero al español', 'Lo volvió a escuchar con subtítulos en inglés', 'Lo dejó a medias'],
        answer: 1,
        explain: 'Aplicó el método: 1ª pasada entera para pillar el sentido, 2ª con subtítulos en inglés.'
      },
    },
    challenge: 'Ve a Vídeos, pon velocidad 1.15x y oculta los subtítulos: escucha el clip completo antes de mirar una sola palabra.',
  },
  {
    day: 88, month: 3, week: 12, level: 'B1',
    title: 'Reto de Fluidez Oral: monólogo y shadowing fluido',
    focus: 'Hablar durante 90 segundos seguidos sin traducir ni bloquearte por perfección',
    grammar: {
      topic: 'Fluidez > Perfección (La regla del 80%)',
      rule: 'Un error gramatical menor jamás corta la comunicación ("Yesterday I go..." se entiende), pero quedarte callado 10 segundos por buscar el tiempo perfecto SÍ corta la charla. Prioriza el ritmo y autocorregirte suave ("I mean...").',
      pattern: 'Conectores de puente: What I mean is... | On top of that... | To give an example...',
      contrast: [
        { bad: 'Quedarte mudo buscando una palabra exacta.', good: 'Parafrasear: "It’s the thing you use to charge your iPad!"', note: 'Rodear una palabra olvidada demuestra verdadera fluidez B1/B2.' },
        { bad: 'Pedir perdón cada dos frases por tu inglés.', good: 'Hablar tranquilo: la gente valora claridad, no acento nativo.', note: 'Confianza > acento perfecto.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Olvidas cómo se dice "destornillador" o "receta". ¿Qué hace un hablante fluido?',
          options: [
            'Se calla y cambia al español',
            'Lo describe con palabras sencillas ("the paper the doctor gives you for medicine")',
            'Se disculpa durante 20 segundos',
          ],
          answer: 1,
          explain: 'Parafrasear ("circumlocution") es la habilidad número 1 de la fluidez.',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Lo que quiero decir es que la práctica supera a la perfección."',
          targetEn: 'What I mean is that practice beats perfection.',
          distractors: ['means', 'winning', 'for'],
          explain: '"What I mean is that..." = lo que quiero decir es que...',
        },
      ],
    },
    vocab: [
      { id: 'd88_v1', en: 'What I mean is...', es: 'Lo que quiero decir es...', phon: 'wat ai miin is', exEn: 'What I mean is that speaking daily removes fear.', exEs: 'Lo que quiero decir es que hablar a diario quita el miedo.' },
      { id: 'd88_v2', en: 'On top of that', es: 'Además de eso / encima', phon: 'on top ov dat', exEn: 'It’s fast, and on top of that, completely offline.', exEs: 'Es rápido y, además de eso, funciona sin internet.' },
      { id: 'd88_v3', en: 'How do you say...?', es: '¿Cómo se dice...?', phon: 'jau du iu sei', exEn: 'It’s the small machine for coffee — how do you say it in English?', exEs: 'Es la maquinita para el café — ¿cómo se dice en inglés?' },
      { id: 'd88_v4', en: 'Speak your mind', es: 'Decir lo que piensas con claridad', phon: 'spiik ior maind', exEn: 'Don’t hesitate to speak your mind in meetings.', exEs: 'No dudes en expresar tu opinión en reuniones.' },
      { id: 'd88_v5', en: 'Keep the flow going', es: 'Mantener el ritmo sin pararse', phon: 'kiip de flou gouin', exEn: 'If you forget a word, paraphrase to keep the flow going.', exEs: 'Si olvidas una palabra, parafrasea para seguir el ritmo.' },
    ],
    video: {
      title: 'Demostración de parafraseo fluido en conversación',
      context: 'Un hablante olvida una palabra concreta y la resuelve sin parar la charla.',
      settingIcon: 'cafe',
      youtubeQuery: 'how to think in english speak fluently tips video',
      lines: [
        { spk: 'Elena', en: 'I bought a great kitchen gadget yesterday — wait, what’s it called? The thing you use to peel potatoes!', es: 'Ayer compré un aparato genial de cocina — espera, ¿cómo se llama? ¡Eso que usas para pelar patatas!' },
        { spk: 'Tom', en: 'Oh, a vegetable peeler! See how easily you kept the flow going?', es: 'Ah, ¡un pelador de verduras! ¿Ves qué fácil mantuviste el ritmo?' },
        { spk: 'Elena', en: 'Haha, yeah! A month ago I would have frozen. What I mean is I don’t panic anymore.', es: 'Jaja, ¡sí! Hace un mes me habría bloqueado. Lo que quiero decir es que ya no entro en pánico.' },
        { spk: 'Tom', en: 'On top of that, your rhythm and pronunciation sound super natural!', es: '¡Además de eso, tu ritmo y pronunciación suenan súper naturales!' },
      ],
      quiz: {
        questionEs: '¿Cómo resuelve Elena olvidar la palabra "peeler"?',
        options: ['La busca en el traductor', 'Describe para qué sirve ("the thing you use to peel potatoes")', 'Cambia de tema'],
        answer: 1,
        explain: 'Usa una descripción natural para que su interlocutor le dé la palabra.'
      },
    },
    challenge: 'Grábate 60–90 segundos en el Laboratorio describiendo tu trabajo o un viaje reciente SIN detenerte aunque busques palabras.',
  },
  {
    day: 89, month: 3, week: 12, level: 'B1',
    title: 'Consolidación Integral de los 3 Meses',
    focus: 'Conectar todo tu vocabulario SRS y repasar la hoja de ruta completa A1 → B1',
    grammar: {
      topic: 'Mapa maestro de los 12 tiempos y estructuras clave',
      rule: 'Mira todo lo que ya dominas: Presente simple y continuo, Past simple y continuo, Going to / Will / Continuo futuro, Modales (can, could, would, should, have to, must/can’t), Present Perfect (ever/just/already/yet/for/since), Condicionales 1 y 2, Pasiva básica e Indirectas.',
      pattern: 'Presente → Pasado → Futuro → Experiencias → Hipótesis → Conversación B1',
      contrast: [
        { bad: 'Pensar que tienes que saberlo todo antes de hablar.', good: 'Usar con soltura este núcleo del 20% que resuelve el 90% de la vida real.', note: 'Ya tienes el motor completo; ahora es rodar kilómetros!' },
        { bad: 'Dejar de escuchar inglés al acabar el día 90.', good: 'Mantener 15 min/día de vídeos reales + repaso semanal SRS.', note: 'La fluidez es como el deporte: mantenerla cuesta poco.' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Elige la frase que combina correctamente tiempos de los 3 meses:',
          options: [
            'I’ve studied for 89 days, and if I keep watching videos, I’ll stay fluent.',
            'I study since 89 days, and if I will watch videos, I stay fluent.',
            'I studied since 89 days ago, and I’m agree it works.',
          ],
          answer: 0,
          explain: 'Present Perfect ("for 89 days") + primer condicional ("if + keep watching, I’ll stay").',
        },
        {
          type: 'build',
          promptEs: 'Construye: "Antes me costaba entender, pero ya me he acostumbrado a escuchar a diario."',
          targetEn: "I used to struggle to understand, but now I'm used to listening daily.",
          distractors: ['listen', 'struggling', 'use'],
          explain: 'Used to + base ("struggle"); be used to + -ing ("listening").',
        },
      ],
    },
    vocab: [
      { id: 'd89_v1', en: 'Come a long way', es: 'Haber recorrido un gran camino / avanzado mucho', phon: 'kam a long wei', exEn: 'You’ve come a long way since day one!', exEs: '¡Has avanzado muchísimo desde el día uno!' },
      { id: 'd89_v2', en: 'Stick with it', es: 'Seguir firme con ello / no dejarlo', phon: 'stik wid it', exEn: 'Stick with ten minutes a day after day ninety.', exEs: 'Sigue con diez minutos al día después del día noventa.' },
      { id: 'd89_v3', en: 'Refresh my memory', es: 'Refrescar la memoria', phon: 'rifrésh mai mémori', exEn: 'Let’s review the SRS deck to refresh my memory.', exEs: 'Repasemos el mazo SRS para refrescar la memoria.' },
      { id: 'd89_v4', en: 'From now on', es: 'De ahora en adelante', phon: 'from nau on', exEn: 'From now on, I’ll watch series in original audio.', exEs: 'De ahora en adelante veré las series en versión original.' },
      { id: 'd89_v5', en: 'Lifelong skill', es: 'Habilidad para toda la vida', phon: 'láiflong skil', exEn: 'English is a lifelong skill that opens doors.', exEs: 'El inglés es una habilidad para toda la vida que abre puertas.' },
    ],
    video: {
      title: 'Repaso general en vísperas de la meta',
      context: 'Dos amigos repasan todo lo aprendido en 89 días y preparan su plan futuro.',
      settingIcon: 'office',
      youtubeQuery: 'intermediate english review conversation 3 months progress',
      lines: [
        { spk: 'Dan', en: 'Day eighty-nine! Honestly, we’ve come a long way since asking "Where is the station?".', es: '¡Día ochenta y nueve! Sinceramente, hemos recorrido un gran camino desde preguntar "¿Dónde está la estación?".' },
        { spk: 'Nora', en: 'Right? Yesterday I watched a ten-minute BBC video without pausing once!', es: '¿Verdad? ¡Ayer vi un vídeo de diez minutos de la BBC sin pausarlo ni una vez!' },
        { spk: 'Dan', en: 'That’s huge! How are you going to stick with it after tomorrow?', es: '¡Eso es enorme! ¿Cómo vas a mantenerlo después de mañana?' },
        { spk: 'Nora', en: 'From now on, I’ll keep my iPhone in English, watch two short videos a week, and review my flashcards.', es: 'De ahora en adelante dejaré mi iPhone en inglés, veré dos vídeos cortos por semana y repasaré mis tarjetas.' },
      ],
      quiz: {
        questionEs: '¿Qué logro de escucha cuenta Nora que consiguió ayer?',
        options: ['Escuchó un audio a 0.5x', 'Vio un vídeo de la BBC de 10 minutos sin pausar ni una vez', 'Memorizó 100 verbos'],
        answer: 1,
        explain: 'Cuenta: "I watched a ten-minute BBC video without pausing once!"'
      },
    },
    challenge: 'Deja hoy a cero tus tarjetas pendientes en la pestaña Vocabulario (SRS) antes de la gran graduación de mañana.',
  },
  {
    day: 90, month: 3, week: 12, level: 'B1',
    title: 'Día 90 · Examen Final y Plan de Mantenimiento',
    focus: 'Celebrar tus 3 meses completados, validar tu nivel B1 práctico y fijar tu hábito futuro',
    grammar: {
      topic: 'Graduación del Programa de 3 Meses (A1 → B1)',
      rule: '¡ENHORABUENA! Has completado los 90 días y dominas las 450 expresiones esenciales del inglés cotidiano y profesional. Para no oxidarte nunca: 1) Mantén tu iPhone/iPad o tus series en inglés con subtítulos EN, 2) Habla contigo mismo 2 min al día o usa shadowing semanal, 3) Repasa tarjetas SRS 5 min cada dos días.',
      pattern: 'Gramática sólida + Vocabulario activo + Oído entrenado con Vídeos = Fluidez real',
      contrast: [
        { bad: 'Dejar el inglés aparcado tras los 90 días.', good: 'Integrar 15 min/día en cosas que ya disfrutas (vídeos, podcasts, viajes).', note: 'El inglés pasa de "asignatura" a herramienta diaria.' },
        { bad: 'Creer que B1 es el final.', good: 'Usar este B1 sólido para disfrutar contenidos reales rumbo a B2 sin esfuerzo.', note: 'Ya tienes la base: el resto llega disfrutando!' },
      ],
      exercises: [
        {
          type: 'choice',
          question: 'Test Final: Elige la respuesta que refleja dominio completo del programa (Mes 1 + 2 + 3):',
          options: [
            'Although it wasn’t always easy, I’ve stayed consistent for 90 days and now I’m used to understanding English videos!',
            'Despite of wasn’t easy, I stay consistent since 90 days and I’m agree I improved.',
            'If I will study tomorrow, I going to improve more better.',
          ],
          answer: 0,
          explain: 'Although + pasado, Present Perfect ("for 90 days"), y "I’m used to + -ing". ¡Impecable!',
        },
        {
          type: 'build',
          promptEs: 'Construye tu frase de cierre: "¡Lo conseguí! Completé el programa de noventa días."',
          targetEn: 'I made it! I completed the ninety-day program.',
          distractors: ['did', 'done', 'for'],
          explain: '"I made it!" = ¡Lo logré! ¡Lo conseguí!',
        },
      ],
    },
    vocab: [
      { id: 'd90_v1', en: 'I made it!', es: '¡Lo conseguí!', phon: 'ai meid it', exEn: 'Ninety days in a row — I made it!', exEs: 'Noventa días — ¡lo conseguí!' },
      { id: 'd90_v2', en: 'Well worth it', es: 'Muy bien aprovechado / valió totalmente la pena', phon: 'wel werz it', exEn: 'Every thirty-minute session was well worth it.', exEs: 'Cada sesión de treinta minutos valió totalmente la pena.' },
      { id: 'd90_v3', en: 'Keep up the momentum', es: 'Mantener el impulso', phon: 'kiip ap de moméntum', exEn: 'Watch real videos every week to keep up the momentum.', exEs: 'Ve vídeos reales cada semana para mantener el impulso.' },
      { id: 'd90_v4', en: 'Think in English', es: 'Pensar en inglés', phon: 'zink in ínglish', exEn: 'You’ve trained your brain to think directly in English.', exEs: 'Has entrenado tu cerebro para pensar directo en inglés.' },
      { id: 'd90_v5', en: 'See you at the top!', es: '¡Nos vemos en la cima!', phon: 'sii iu at de top', exEn: 'Congratulations on finishing day 90 — see you at the top!', exEs: '¡Felicidades por terminar el día 90 — nos vemos en la cima!' },
    ],
    video: {
      title: 'Escena Final · Conversación fluida y despedida de los 90 días',
      context: 'Celebración del Día 90 repasando logros y próximos pasos en el mundo real.',
      settingIcon: 'cafe',
      youtubeQuery: 'b1 b2 real english conversation fluent tips celebration video',
      lines: [
        { spk: 'Elena', en: 'We made it to day ninety! Can you believe how much has changed in just three months?', es: '¡Llegamos al día noventa! ¿Te puedes creer cuánto ha cambiado en solo tres meses?' },
        { spk: 'Rafael', en: 'It was well worth it! Now I understand grammar without translating, my vocabulary sticks, and videos actually make sense.', es: '¡Valió totalmente la pena! Ahora entiendo la gramática sin traducir, mi vocabulario se fija y los vídeos cobran sentido.' },
        { spk: 'Elena', en: 'If you keep watching one short English video a day, your listening will keep getting sharper automatically.', es: 'Si sigues viendo un vídeo corto en inglés al día, tu oído seguirá afinándose automáticamente.' },
        { spk: 'Rafael', en: 'Deal! I’m keeping the momentum going — thank you and see you in real conversations!', es: '¡Trato hecho! Mantendré el impulso — ¡gracias y nos vemos en conversaciones reales!' },
      ],
      quiz: {
        questionEs: '¿Cuál es el consejo final para mantener el impulso después del Día 90?',
        options: ['Volver a empezar desde el día 1 sin vídeos', 'Seguir viendo un vídeo corto en inglés al día y repasando', 'Estudiar solo listas escritas'],
        answer: 1,
        explain: 'Elena recomienda mantener un vídeo corto diario para que el oído siga afinándose.'
      },
    },
    challenge: '¡Enhorabuena! Exporta tu copia de seguridad en Perfil, celebra tu logro y elige un vídeo real de BBC/VOA o tu serie favorita en inglés hoy.',
  },
];

