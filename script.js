const canvas = document.querySelector("#hearts");
const ctx = canvas.getContext("2d");
const surpriseButton = document.querySelector("#surpriseButton");
const surpriseMessage = document.querySelector("#surpriseMessage");
const messageButtons = document.querySelectorAll(".message-button");
const messageLabel = document.querySelector("#messageLabel");
const randomMessage = document.querySelector("#randomMessage");

const messages = [
  "Mi parte favorita de estos 3 meses eres tu.",
  "Gracias por hacer que lo simple tambien se sienta especial.",
  "Te quiero hoy, y me emociona todo lo que viene."
];

const messageLibrary = {
  miss: {
    label: "Cuando me extranes",
    starts: [
      "Aunque no este ahi contigo, quiero que recuerdes que me importas mas de lo que a veces puedo explicar",
      "Si hoy me extranas, piensa que yo tambien guardo ganas de verte y abrazarte",
      "Cuando la distancia se sienta pesada, acuerdate de que lo nuestro sigue aqui",
      "Si quisieras tenerme cerca, cierra los ojos un momento y piensa en una de nuestras llamadas",
      "No importa si estamos lejos por un rato, sigues siendo una de mis partes favoritas del dia",
      "Cuando sientas que me haces falta, recuerda que tu tambien me haces falta a mi",
      "Si hoy te dan ganas de buscarme, hazlo, porque a mi siempre me alegra saber de ti",
      "Aunque no pueda aparecer en un segundo, mi carino por ti si esta presente",
      "Si me extranas de repente, toma este mensaje como un abrazo guardado",
      "Cuando te haga falta mi voz, recuerda que yo tambien encuentro calma escuchando la tuya"
    ],
    endings: [
      "y estoy esperando el momento de volver a estar contigo.",
      "porque quererte se volvio una costumbre muy bonita.",
      "aunque el dia este ocupado, raro o dificil.",
      "y nada cambia lo especial que eres para mi.",
      "con la misma ilusion con la que empezo todo esto."
    ]
  },
  sad: {
    label: "Cuando estes triste",
    starts: [
      "Si hoy estas triste, no tienes que cargar con todo sola",
      "No puedo prometer arreglar cada cosa, pero si puedo prometer quedarme cerca",
      "Cuando el dia pese mas de la cuenta, quiero que recuerdes que tu valor no cambia",
      "Si sientes que todo esta raro, respira despacio y piensa que aqui tienes a alguien que te quiere",
      "No tienes que estar feliz todo el tiempo para merecer amor",
      "Si hoy no tienes fuerzas, no pasa nada, tambien puedes descansar",
      "Cuando la tristeza llegue sin avisar, deja que este mensaje te acompane un poquito",
      "Si algo te duele, me gustaria escucharte sin juzgarte",
      "En tus dias dificiles tambien me importas, no solo cuando todo esta bien",
      "Si hoy el mundo se siente pesado, quiero ser aunque sea una parte tranquila del dia"
    ],
    endings: [
      "porque para mi sigues siendo increible.",
      "y no tienes que fingir conmigo.",
      "hasta que vuelva a salir una sonrisa real.",
      "porque me importa como estas, no solo lo que dices.",
      "y quiero cuidarte con paciencia."
    ]
  },
  doubt: {
    label: "Cuando dudes",
    starts: [
      "Si algun dia dudas de lo mucho que te quiero, vuelve a esta pagina",
      "Cuando tu mente empiece a inventar miedos, recuerda que yo te elegi con el corazon tranquilo",
      "Si dudas de ti, yo quiero recordarte todo lo bonito que veo en ti",
      "Cuando no sepas si eres suficiente, para mi lo eres mas de lo que imaginas",
      "Si dudas de lo nuestro, recuerda que sigo aqui con ganas de construir contigo",
      "Cuando pienses demasiado, vuelve a lo simple: me haces bien",
      "Si un mal momento te hace pensar cosas feas, no olvides todo lo bueno que tambien existe",
      "Cuando sientas inseguridad, quiero que recuerdes que no tienes que ser perfecta",
      "Si dudas de tu belleza, tu forma de ser o tu importancia, yo podria recordartelo mil veces",
      "Cuando tengas miedo de no ser querida como mereces, quiero demostrarte lo contrario"
    ],
    endings: [
      "porque mi carino por ti no depende de un dia perfecto.",
      "y quiero que te sientas segura conmigo.",
      "con hechos pequenos y palabras sinceras.",
      "porque para mi eres alguien demasiado especial.",
      "y cada dia encuentro otra razon para quedarme."
    ]
  },
  smile: {
    label: "Cuando quieras sonreir",
    starts: [
      "Piensa en nuestras llamadas y en esas risas que salen sin planearlas",
      "Recuerda una broma nuestra y deja que te robe una sonrisa",
      "Si necesitas sonreir, imagina mi cara cuando me mandas una foto tuya",
      "Acuerdate de ese momento tonto que solo nosotros entendemos",
      "Si este mensaje pudiera hacer magia, te dejaria una sonrisa suave en la cara",
      "Piensa que hay alguien que se alegra solo con ver tu nombre aparecer",
      "Recuerda que tu risa es una de esas cosas que mejoran cualquier dia",
      "Si quieres sonreir, piensa en todo lo bonito que ya hemos vivido en tan poco tiempo",
      "A veces me basta imaginarte feliz para que mi dia mejore",
      "Este mensaje existe solo para decirte que me encantas"
    ],
    endings: [
      "y ojala eso te haga sentir tantito mas feliz.",
      "porque lo nuestro tambien esta hecho de alegria.",
      "aunque sea por un ratito pequeno.",
      "como cuando todo se siente facil contigo.",
      "y porque verte feliz es algo que me encanta."
    ]
  },
  future: {
    label: "Cuando pensemos en el futuro",
    starts: [
      "Cuando pienso en lo que viene, me gusta imaginar que seguimos eligiendonos",
      "No se todo lo que pasara, pero si se que quiero vivir muchas cosas contigo",
      "Si el futuro nos asusta un poco, podemos caminarlo despacio",
      "Me emociona pensar en mas salidas, mas llamadas y mas recuerdos contigo",
      "Quiero que lo nuestro crezca sin prisa, con paciencia y amor",
      "Cuando imagine nuestros proximos meses, me veo cuidando esto contigo",
      "Ojala sigamos encontrando formas de entendernos incluso cuando sea dificil",
      "El futuro no tiene que ser perfecto para ser bonito si estamos dispuestos a cuidarlo",
      "Me gusta pensar que estos 3 meses son apenas el inicio de algo mas grande",
      "Si algun dia miramos atras, quiero que podamos decir que valio la pena"
    ],
    endings: [
      "porque contigo me dan ganas de quedarme.",
      "y seguir construyendo una historia que se sienta nuestra.",
      "con risas, paciencia y mucho carino.",
      "aunque aprendamos paso a paso.",
      "porque me emociona todo lo que todavia podemos vivir."
    ]
  }
};

const messageBanks = Object.fromEntries(
  Object.entries(messageLibrary).map(([kind, group]) => [
    kind,
    group.starts.flatMap((start) => group.endings.map((ending) => `${start}, ${ending}`))
  ])
);

const lastMessages = {};

let hearts = [];
let pixelRatio = window.devicePixelRatio || 1;

function resizeCanvas() {
  pixelRatio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * pixelRatio);
  canvas.height = Math.floor(window.innerHeight * pixelRatio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function createHeart() {
  return {
    x: Math.random() * window.innerWidth,
    y: window.innerHeight + 30,
    size: 8 + Math.random() * 18,
    speed: 0.35 + Math.random() * 0.8,
    sway: Math.random() * 1.8,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.12 + Math.random() * 0.28
  };
}

function drawHeart(x, y, size, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 18, size / 18);
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.bezierCurveTo(-18, -7, -8, -20, 0, -10);
  ctx.bezierCurveTo(8, -20, 18, -7, 0, 6);
  ctx.fillStyle = `rgba(217, 76, 115, ${alpha})`;
  ctx.fill();
  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  hearts.forEach((heart) => {
    heart.y -= heart.speed;
    heart.x += Math.sin(heart.phase + heart.y * 0.012) * heart.sway;
    drawHeart(heart.x, heart.y, heart.size, heart.alpha);
  });

  hearts = hearts.filter((heart) => heart.y > -40);

  if (hearts.length < 34 && Math.random() > 0.78) {
    hearts.push(createHeart());
  }

  requestAnimationFrame(animate);
}

surpriseButton.addEventListener("click", () => {
  const nextMessage = messages[Math.floor(Math.random() * messages.length)];
  surpriseMessage.textContent = nextMessage;
});

messageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const kind = button.dataset.messageKind;
    const bank = messageBanks[kind];
    let nextMessage = bank[Math.floor(Math.random() * bank.length)];

    if (bank.length > 1) {
      while (nextMessage === lastMessages[kind]) {
        nextMessage = bank[Math.floor(Math.random() * bank.length)];
      }
    }

    lastMessages[kind] = nextMessage;
    messageLabel.textContent = messageLibrary[kind].label;
    randomMessage.textContent = nextMessage;
    messageButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
  });
});

resizeCanvas();
hearts = Array.from({ length: 22 }, createHeart);
animate();

window.addEventListener("resize", resizeCanvas);
