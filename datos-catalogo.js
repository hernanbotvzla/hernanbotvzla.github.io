// ============================================================================
// CONFIGURACIÓN Y CATÁLOGO DE HERNANBOT (@hernanbotvzla)
// Todas las tarifas en dólares ($) se cotizan directamente a TASA USDT (Binance).
// ============================================================================

window.HERNANBOT_DATA = {
  tienda: {
    nombre: "HERNANBOT",
    eslogan: "Juegos Digitales, Recargas, Liberación, PC y Sala Gamer",
    whatsapp: "584124262568",
    whatsappVisible: "+58 412-4262568",
    instagramUrl: "https://www.instagram.com/hernanbotvzla/",
    threadsUrl: "https://www.threads.net/@hernanbotvzla",
    reelUbicacionUrl: "https://www.instagram.com/hernanbotvzla/reel/C6Y3q8kuD6k/",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Plaza+Bolivar+de+Ejido+CC+Matriz+Plaza+Merida+Venezuela",
    ciudad: "Ejido, Mérida — Venezuela",
    direccion: "Plaza Bolívar de Ejido, C.C. Matriz Plaza, Piso 1, Local 27",
    horarioTexto: "Lunes a Domingo: 10:30 AM – 7:00 PM",
    aperturaMinutos: 10 * 60 + 30,
    cierreMinutos: 19 * 60,

    pagoMovil: {
      bancoNombre: "Banco de Venezuela",
      bancoCodigo: "0102",
      cedulaVisible: "V-29.958.255",
      cedulaCopiar: "29958255",
      telefonoVisible: "0412-4262568",
      telefonoCopiar: "04124262568"
    },

    tasaConfig: {
      usarTasaUsdtEnVivo: true,
      recargoSeguridadBs: 0,
      tasaRespaldoUsdtBs: 1090.00
    },

    // Tarifas oficiales por consola (Digital en Tienda y Formato Físico)
    tarifasPorConsola: {
      "PS2": { digitalLabel: "Digital USB (PS2)", digitalPrecio: "$2", fisicoLabel: "Físico en CD (PS2)", fisicoPrecio: "$2.50" },
      "PS3": { digitalLabel: "Digital (PS3 • 3x$12)", digitalPrecio: "$6", fisicoLabel: "Físico (PS3 • 2x$15)", fisicoPrecio: "$10" },
      "Xbox 360": { digitalLabel: "Digital (360 • 3x$12)", digitalPrecio: "$6", fisicoLabel: "Físico (360 • 2x$15)", fisicoPrecio: "$10" },
      "Wii": { digitalLabel: "Digital USB/SD (Wii)", digitalPrecio: "$3", fisicoLabel: "Físico en Disco (Wii)", fisicoPrecio: "$4" },
      "DS": { digitalLabel: "Combo 10 Juegos (DS)", digitalPrecio: "$5", fisicoLabel: "Físico (DS)", fisicoPrecio: "Consultar" },
      "3DS": { digitalLabel: "Digital en SD (3DS)", digitalPrecio: "$2", fisicoLabel: "Físico (3DS)", fisicoPrecio: "Consultar" },
      "PSP": { digitalLabel: "Digital Memory (PSP)", digitalPrecio: "$2", fisicoLabel: "Físico UMD (PSP)", fisicoPrecio: "Consultar" },
      "Switch": { digitalLabel: "Digital en Tienda (Switch)", digitalPrecio: "$5", fisicoLabel: "Físico (Switch)", fisicoPrecio: "Consultar" }
    },

    // PIN DE ACCESO PARA EL PANEL INTERNO DE EMPLEADOS (Editable)
    pinEmpleado: "2026",

    metodosPago: [
      "Pago Móvil — Banco de Venezuela (a Tasa USDT)",
      "Binance Pay (USDT directo)",
      "Efectivo Divisas en Tienda (Ejido)"
    ]
  },

  // ==========================================================================
  // 1. RECARGAS Y GIFT CARDS (COTIZADAS A TASA USDT)
  // ==========================================================================
  recargas: [
    {
      id: "rec-freefire",
      titulo: "Free Fire — Diamantes y Pases",
      imagen: "img/recargas/freefire.jpg",
      categoria: "Móvil • Entrega directa por ID",
      badge: "🔥 Top Ventas",
      descripcion: "Recarga rápida y segura solo con tu ID de jugador, sin pedir tu clave.",
      opciones: [
        { etiqueta: "Tarjeta Básica", precio: "$0.85" },
        { etiqueta: "110 Diamantes", precio: "$1.20" },
        { etiqueta: "341 Diamantes", precio: "$3.20" },
        { etiqueta: "572 Diamantes", precio: "$5.10" },
        { etiqueta: "1.166 Diamantes", precio: "$9.50" },
        { etiqueta: "Pase Booyah", precio: "$2.80" },
        { etiqueta: "Tarjeta Semanal", precio: "$2.20" },
        { etiqueta: "Tarjeta Mensual", precio: "$10.50" }
      ]
    },
    {
      id: "rec-fortnite",
      titulo: "Fortnite — Pavos y Club",
      imagen: "img/recargas/fortnite.jpg",
      categoria: "PS4 • PS5 • Xbox • PC • Switch",
      badge: "⚡ Al Instante",
      descripcion: "Pavos oficiales, lotes de temporada y suscripción al Club de Fortnite.",
      opciones: [
        { etiqueta: "1.000 Pavos", precio: "$11.90" },
        { etiqueta: "2.800 Pavos", precio: "$27.90" },
        { etiqueta: "5.000 Pavos", precio: "$43.50" },
        { etiqueta: "Club de Fortnite (1 Mes)", precio: "$15.50" }
      ]
    },
    {
      id: "rec-roblox",
      titulo: "Roblox — Robux y Códigos Globales",
      imagen: "img/recargas/roblox.jpg",
      categoria: "Móvil • PC • Consola (Cuenta USD)",
      badge: "🎮 Popular",
      descripcion: "Códigos canjeables de Robux 100% legales y garantizados.",
      opciones: [
        { etiqueta: "50 Robux (Global)", precio: "$0.90" },
        { etiqueta: "100 Robux (Global)", precio: "$1.60" },
        { etiqueta: "300 Robux (Global)", precio: "$4.50" },
        { etiqueta: "500 Robux (Global)", precio: "$6.90" },
        { etiqueta: "1.000 Robux", precio: "$12.90" },
        { etiqueta: "2.000 Robux (Global)", precio: "$25.90" }
      ]
    },
    {
      id: "rec-tiktok",
      titulo: "TikTok — Monedas (Códigos)",
      imagen: "img/recargas/tiktok.jpg",
      categoria: "Móvil • Códigos Digitales",
      badge: "🎵 Tendencia",
      descripcion: "Recarga monedas de TikTok al instante para regalos y transmisiones en vivo.",
      opciones: [
        { etiqueta: "80 Monedas TikTok", precio: "$1.60" },
        { etiqueta: "210 Monedas TikTok", precio: "$3.90" },
        { etiqueta: "400 Monedas TikTok", precio: "$7.50" },
        { etiqueta: "800 Monedas TikTok", precio: "$14.80" },
        { etiqueta: "2.040 Monedas TikTok", precio: "$35.90" }
      ]
    },
    {
      id: "rec-mobilelegends",
      titulo: "Mobile Legends — Diamantes",
      imagen: "img/recargas/mobilelegends.jpg",
      categoria: "Móvil • Entrega por ID + Zona",
      badge: "⚔️ MOBA Top",
      descripcion: "Diamantes y pases semanales/mensuales para Mobile Legends: Bang Bang.",
      opciones: [
        { etiqueta: "86 Diamantes (78 + 8 Bonus)", precio: "$1.85" },
        { etiqueta: "Weekly Diamond / Elite Pack", precio: "$2.30" },
        { etiqueta: "172 Diamantes (156 + 16 Bonus)", precio: "$3.60" },
        { etiqueta: "257 Diamantes (234 + 23 Bonus)", precio: "$5.20" },
        { etiqueta: "706 Diamantes (625 + 81 Bonus)", precio: "$13.50" }
      ]
    },
    {
      id: "rec-bloodstrike",
      titulo: "Blood Strike — Golds",
      imagen: "img/recargas/bloodstrike.jpg",
      categoria: "Móvil • Entrega directa por ID",
      badge: "🔫 Acción FPS",
      descripcion: "Recarga Golds para pases, armas y skins en Blood Strike solo con tu ID.",
      opciones: [
        { etiqueta: "105 Golds", precio: "$1.10" },
        { etiqueta: "320 Golds", precio: "$3.10" },
        { etiqueta: "540 Golds", precio: "$4.90" },
        { etiqueta: "1.100 Golds", precio: "$9.60" },
        { etiqueta: "2.260 Golds", precio: "$19.20" }
      ]
    },
    {
      id: "rec-pubg",
      titulo: "PUBG Mobile — UC",
      imagen: "img/recargas/pubg.jpg",
      categoria: "Móvil • Entrega directa por ID",
      badge: "🪖 Battle Royale",
      descripcion: "Unknown Cash (UC) oficiales para Royale Pass, cajas y skins.",
      opciones: [
        { etiqueta: "60 UC", precio: "$1.40" },
        { etiqueta: "325 UC (300 + 25)", precio: "$6.40" },
        { etiqueta: "660 UC (600 + 60)", precio: "$12.50" },
        { etiqueta: "1.800 UC (1500 + 300)", precio: "$29.90" }
      ]
    },
    {
      id: "rec-minecraft",
      titulo: "Minecraft — Minecoins & Juego PC",
      imagen: "img/recargas/minecraft.jpg",
      categoria: "PC • Bedrock • Marketplace Global",
      badge: "⛏️ Código Original",
      descripcion: "Minecoins globales para Bedrock Edition y licencia oficial Java + Bedrock PC.",
      opciones: [
        { etiqueta: "1.720 Minecoins (Global)", precio: "$9.90" },
        { etiqueta: "3.500 Minecoins (Global)", precio: "$19.50" },
        { etiqueta: "Minecraft Java + Bedrock (PC)", precio: "$33.50" }
      ]
    },
    {
      id: "rec-supersus",
      titulo: "Super Sus — Golden Star",
      imagen: "img/recargas/supersus.jpg",
      categoria: "Móvil • Entrega por ID",
      badge: "🛸 Social",
      descripcion: "Golden Stars y Super Pass para Super Sus al instante.",
      opciones: [
        { etiqueta: "100 Golden Star", precio: "$1.00" },
        { etiqueta: "310 Golden Star", precio: "$2.80" },
        { etiqueta: "520 Golden Star", precio: "$4.50" },
        { etiqueta: "SUPER PASS", precio: "$5.50" }
      ]
    },
    {
      id: "rec-arenabreakout",
      titulo: "Arena Breakout — Bonds & Pases",
      imagen: "img/recargas/arenabreakout.jpg",
      categoria: "Móvil • Entrega por ID",
      badge: "🎯 Táctico",
      descripcion: "Bonds y pases de batalla premium para Arena Breakout.",
      opciones: [
        { etiqueta: "60 + 6 Bonds", precio: "$1.25" },
        { etiqueta: "310 + 25 Bonds", precio: "$5.80" },
        { etiqueta: "Monthly Premium Battle Pass", precio: "$5.20" },
        { etiqueta: "630 + 45 Bonds", precio: "$11.40" }
      ]
    },
    {
      id: "rec-psn",
      titulo: "PlayStation Store — Gift Cards USA",
      imagen: "img/recargas/playstation.jpg",
      categoria: "PS4 • PS5 • PS Plus (Región USA)",
      badge: "🛡️ Código Original",
      descripcion: "Códigos digitales en segundos para tu billetera PSN o membresía PS Plus.",
      opciones: [
        { etiqueta: "Gift Card PSN $10", precio: "$12.50" },
        { etiqueta: "Gift Card PSN $20", precio: "$24.00" },
        { etiqueta: "Gift Card PSN $25", precio: "$29.50" },
        { etiqueta: "Gift Card PSN $50", precio: "$56.50" },
        { etiqueta: "PS Plus (1, 3 o 12 Meses)", precio: "Consultar" }
      ]
    },
    {
      id: "rec-steam",
      titulo: "Steam Wallet — Gift Cards PC",
      imagen: "img/recargas/steam.jpg",
      categoria: "PC • Steam Store Global / USA",
      badge: "💻 Código PC",
      descripcion: "Recarga saldo directo en tu cuenta de Steam para juegos, pases y mercado.",
      opciones: [
        { etiqueta: "Steam Wallet $5", precio: "$6.90" },
        { etiqueta: "Steam Wallet $10", precio: "$12.90" },
        { etiqueta: "Steam Wallet $20", precio: "$24.50" },
        { etiqueta: "Steam Wallet $50", precio: "$56.90" }
      ]
    },
    {
      id: "rec-fcpoints",
      titulo: "EA Sports FC Mobile & FC Points",
      imagen: "img/recargas/fc-mobile.jpg",
      categoria: "Móvil • PS4 • PS5 • Xbox",
      badge: "⚽ Ultimate Team",
      descripcion: "Sobres, Pase Estelar y FC Points para FC Mobile y consolas.",
      opciones: [
        { etiqueta: "FC Mobile — Paquetes / Pase", precio: "Consultar" },
        { etiqueta: "1.050 FC Points (Consola)", precio: "$12.90" },
        { etiqueta: "2.800 FC Points (Consola)", precio: "$29.90" },
        { etiqueta: "5.900 FC Points (Consola)", precio: "$57.90" }
      ]
    },
    {
      id: "rec-codmobile",
      titulo: "Call of Duty: Mobile — CP",
      imagen: "img/recargas/cod-mobile.jpg",
      categoria: "Móvil • Recarga Segura",
      badge: "🎖️ COD Points",
      descripcion: "Compra Pases de Batalla, ruletas míticas y lotes de CP al instante.",
      opciones: [
        { etiqueta: "80 CP", precio: "$1.80" },
        { etiqueta: "420 CP", precio: "$6.90" },
        { etiqueta: "880 CP", precio: "$12.90" },
        { etiqueta: "2.400 CP", precio: "$29.90" }
      ]
    },
    {
      id: "rec-valorant",
      titulo: "Valorant — Riot Points (VP)",
      imagen: "img/recargas/valorant.jpg",
      modoPortada: "landscape",
      categoria: "PC • Consolas (Región LATAM / USA)",
      badge: "🎯 Skins & Pase",
      descripcion: "Códigos instantáneos de Valorant Points para skins, cuchillos y pases.",
      opciones: [
        { etiqueta: "475 VP", precio: "$6.90" },
        { etiqueta: "1.000 VP", precio: "$12.90" },
        { etiqueta: "2.050 VP", precio: "$24.90" },
        { etiqueta: "3.650 VP", precio: "$42.50" }
      ]
    },
    {
      id: "rec-nintendo-xbox",
      titulo: "Nintendo eShop & Xbox Gift Cards",
      imagen: "img/recargas/nintendo.jpg",
      imagenSecundaria: "img/recargas/xbox-nintendo.jpg",
      categoria: "Switch • Xbox Series / One • Game Pass",
      badge: "🎁 Tarjetas Oficiales",
      descripcion: "Tarjetas prepagadas para Nintendo eShop, saldo Xbox y Game Pass Ultimate.",
      opciones: [
        { etiqueta: "Nintendo eShop $10", precio: "$12.90" },
        { etiqueta: "Nintendo eShop $20", precio: "$24.50" },
        { etiqueta: "Xbox Gift Card $10", precio: "$12.90" },
        { etiqueta: "Xbox Game Pass Ultimate (1 Mes)", precio: "$16.90" }
      ]
    }
  ],

  // ==========================================================================
  // 2. JUEGOS DIGITALES ONLINE (PS4, PS5, XBOX SERIES, SWITCH ONLINE, PC)
  // ==========================================================================
  juegos: [
    {
      id: "jg-gtavi",
      titulo: "Grand Theft Auto VI (GTA 6)",
      imagen: "img/juegos/gtavi.jpg",
      plataformas: ["PS5", "Xbox"],
      genero: "Acción • Exclusivo PS5 / Xbox Series (No PS4)",
      destacado: "🔥 Estreno Mundial",
      modalidades: [
        { tipo: "PS5 Primaria", precio: "$56" },
        { tipo: "PS5 Secundaria", precio: "$38" },
        { tipo: "PS5 Cuenta Completa", precio: "$92" },
        { tipo: "Xbox Series Digital", precio: "$89" }
      ]
    },
    {
      id: "jg-eafc",
      titulo: "EA Sports FC 25 / FC 27",
      imagen: "img/juegos/eafc27.jpg",
      plataformas: ["PS5", "PS4", "Xbox", "Switch", "PC"],
      genero: "Deportes • Solo traer consola PS4 para instalar",
      destacado: "🏆 Más Vendido",
      modalidades: [
        { tipo: "PS4 Instalación Digital", precio: "$32" },
        { tipo: "PS5 Primaria", precio: "$36" },
        { tipo: "PC (Según peso)", precio: "$12" },
        { tipo: "Xbox / Switch", precio: "Consultar" }
      ]
    },
    {
      id: "jg-gtav",
      titulo: "Grand Theft Auto V: Premium & Online (PS4 / PS5)",
      imagen: "img/juegos/gtav.jpg",
      plataformas: ["PS5", "PS4", "Xbox", "PC"],
      genero: "Acción • Solo traer consola PS4 para instalar",
      destacado: "🔥 Clásico Infaltable",
      modalidades: [
        { tipo: "PS4 Instalación Digital", precio: "$30" },
        { tipo: "PS5 Primaria", precio: "$30" },
        { tipo: "PC (+80 GB)", precio: "$12" },
        { tipo: "Xbox Digital", precio: "Consultar" }
      ]
    },
    {
      id: "jg-spiderman2",
      titulo: "Marvel's Spider-Man 2 / Miles Morales",
      imagen: "img/juegos/spiderman2.jpg",
      plataformas: ["PS5", "PS4", "PC"],
      genero: "Acción • Superhéroes",
      destacado: "🕷️ Top Ventas",
      modalidades: [
        { tipo: "PS4 Instalación (desde)", precio: "$25" },
        { tipo: "PS5 Primaria", precio: "$35" },
        { tipo: "PC (+80 GB)", precio: "$12" }
      ]
    },
    {
      id: "jg-gow",
      titulo: "God of War Ragnarök",
      imagen: "img/juegos/gow-ragnarok.jpg",
      plataformas: ["PS5", "PS4", "PC"],
      genero: "Acción • Aventura Épica",
      destacado: "⚔️ Imperdible",
      modalidades: [
        { tipo: "PS4 Instalación (desde)", precio: "$25" },
        { tipo: "PS5 Primaria", precio: "$32" },
        { tipo: "PC (+80 GB)", precio: "$12" }
      ]
    },
    {
      id: "jg-cod",
      titulo: "Call of Duty: Black Ops 6 / Warzone / MW",
      imagen: "img/juegos/bo6.jpg",
      plataformas: ["PS5", "PS4", "Xbox", "PC"],
      genero: "Shooter • Entre $35 y $50 según entrega",
      destacado: "🎖️ Online",
      modalidades: [
        { tipo: "PS4 Instalación (desde)", precio: "$35" },
        { tipo: "PS4 / PS5 Edición Top", precio: "$50" },
        { tipo: "PC (+80 GB)", precio: "$12" }
      ]
    },
    {
      id: "jg-mk1",
      titulo: "Mortal Kombat 11 / Mortal Kombat 1",
      imagen: "img/juegos/mk1.jpg",
      plataformas: ["PS5", "PS4", "Xbox", "Switch", "PC"],
      genero: "Peleas • Multijugador",
      destacado: "🐉 Top Peleas",
      modalidades: [
        { tipo: "PS4 (MK11 Instalación)", precio: "$28" },
        { tipo: "PS5 Primaria", precio: "$28" },
        { tipo: "PC (30–80 GB)", precio: "$10" }
      ]
    },
    {
      id: "jg-minecraft",
      titulo: "Minecraft: Java & Bedrock",
      imagen: "img/juegos/minecraft.jpg",
      plataformas: ["PC", "PS5", "PS4", "Switch", "Xbox"],
      genero: "Supervivencia • Creativo",
      destacado: "⛏️ Favorito",
      modalidades: [
        { tipo: "PS4 / PS5 Primaria", precio: "$18" },
        { tipo: "PC Oficial (Java + Bedrock)", precio: "$26" },
        { tipo: "Nintendo Switch / Xbox", precio: "$22" }
      ]
    },
    {
      id: "jg-smash",
      titulo: "Super Smash Bros. Ultimate",
      imagen: "img/juegos/smash-bros.jpg",
      plataformas: ["Switch"],
      genero: "Peleas • Nintendo Switch",
      destacado: "⚡ Rey de Switch",
      modalidades: [
        { tipo: "Cuenta Principal Switch", precio: "$36" },
        { tipo: "Cuenta Secundaria Switch", precio: "$22" }
      ]
    },
    {
      id: "jg-mariokart",
      titulo: "Mario Kart 8 Deluxe",
      imagen: "img/juegos/mario-kart-8.jpg",
      plataformas: ["Switch"],
      genero: "Carreras • Multijugador Familiar",
      destacado: "🍄 Exclusivo Switch",
      modalidades: [
        { tipo: "Cuenta Principal Switch", precio: "$36" },
        { tipo: "Cuenta Secundaria Switch", precio: "$22" }
      ]
    },
    {
      id: "jg-rdr2",
      titulo: "Red Dead Redemption 2",
      imagen: "img/juegos/rdr2.jpg",
      plataformas: ["PS5", "PS4", "Xbox", "PC"],
      genero: "Mundo Abierto • Acción",
      destacado: "🤠 Obra Maestra",
      modalidades: [
        { tipo: "PS4 / PS5 Primaria", precio: "$18" },
        { tipo: "PS4 / PS5 Secundaria", precio: "$11" },
        { tipo: "PC / Xbox Digital", precio: "$19" }
      ]
    },
    {
      id: "jg-elden",
      titulo: "Elden Ring",
      imagen: "img/juegos/elden-ring.jpg",
      plataformas: ["PS5", "PS4", "Xbox", "PC"],
      genero: "RPG de Acción • Mundo Abierto",
      destacado: "🌟 Juego del Año",
      modalidades: [
        { tipo: "PS4 / PS5 Primaria", precio: "$34" },
        { tipo: "Secundaria (PS4/PS5)", precio: "$19" },
        { tipo: "Edición + DLC Erdtree", precio: "$46" }
      ]
    },
    {
      id: "jg-tlou2",
      titulo: "The Last of Us Part II Remastered",
      imagen: "img/juegos/tlou2.jpg",
      plataformas: ["PS5", "PS4", "PC"],
      genero: "Acción • Supervivencia",
      destacado: "🎬 Historia Top",
      modalidades: [
        { tipo: "PS5 Remastered Primaria", precio: "$30" },
        { tipo: "PS4 Primaria", precio: "$20" },
        { tipo: "Secundaria (PS4/PS5)", precio: "$15" }
      ]
    }
  ],

  // ==========================================================================
  // 3. CATÁLOGO COMPLETO CONSOLAS EN TIENDA — ORDENADO DESDE LOS MÁS POPULARES
  // Consolas: Xbox 360, PS2, PS3, Wii, DS, 3DS, PSP, Switch
  // 100% disponibles en Digital directo en tienda + Físico seleccionados
  // ==========================================================================
  catalogoConsolasTienda: [
    {
      id: "cl-gtasa",
      titulo: "Grand Theft Auto: San Andreas",
      imagen: "img/clasicos/gta-sa.jpg",
      consolas: ["PS2", "Xbox 360", "PS3", "Switch"],
      genero: "Mundo Abierto • Acción",
      fisico: true
    },
    {
      id: "cl-pes",
      titulo: "PES / eFootball Parche Actualizado (Ligas al Día)",
      imagen: "img/clasicos/pes-futbol.png",
      consolas: ["PS3", "Xbox 360", "PS2", "PSP", "Wii"],
      genero: "Fútbol • Plantillas Actualizadas",
      fisico: true
    },
    {
      id: "cl-dbzbt3",
      titulo: "Dragon Ball Z: Budokai Tenkaichi 3 (Original y Latino)",
      imagen: "img/clasicos/dbz-bt3.png",
      consolas: ["PS2", "Wii", "PSP"],
      genero: "Peleas Anime • 160+ Personajes",
      fisico: true
    },
    {
      id: "cl-mk8-switch",
      titulo: "Mario Kart 8 Deluxe (+ Pase de Pistas)",
      imagen: "img/juegos/mario-kart-8.jpg",
      consolas: ["Switch"],
      genero: "Carreras • Multijugador",
      fisico: true
    },
    {
      id: "cl-gtav-old",
      titulo: "Grand Theft Auto V (Edición Clásica PS3 / Xbox 360)",
      imagen: "img/clasicos/gtav-ps3-360.jpg",
      consolas: ["Xbox 360", "PS3"],
      genero: "Acción • Edición Clásica PS3 / 360",
      fisico: true
    },
    {
      id: "cl-bo2",
      titulo: "Call of Duty: Black Ops II (+ Zombies)",
      imagen: "img/clasicos/bo2.jpg",
      consolas: ["Xbox 360", "PS3", "Wii"],
      genero: "Shooter • Pantalla Dividida & Zombies",
      fisico: true
    },
    {
      id: "cl-gow2",
      titulo: "God of War II (Español)",
      imagen: "img/clasicos/gow2.png",
      consolas: ["PS2", "PS3"],
      genero: "Acción • Mitología Griega",
      fisico: true
    },
    {
      id: "cl-zelda-botw",
      titulo: "Zelda: Breath of the Wild / Tears of the Kingdom",
      imagen: "img/clasicos/zelda-botw.jpg",
      consolas: ["Switch"],
      genero: "Aventura • Mundo Abierto",
      fisico: true
    },
    {
      id: "cl-re4",
      titulo: "Resident Evil 4",
      imagen: "img/clasicos/re4.jpg",
      consolas: ["PS2", "Wii", "Xbox 360", "PS3", "Switch"],
      genero: "Survival Horror • Acción",
      fisico: true
    },
    {
      id: "cl-smash-ult",
      titulo: "Super Smash Bros. (Ultimate / Brawl / 3DS)",
      imagen: "img/juegos/smash-bros.jpg",
      consolas: ["Switch", "Wii", "3DS"],
      genero: "Peleas • Multijugador hasta 8",
      fisico: true
    },
    {
      id: "cl-gow3",
      titulo: "God of War III / Saga Kratos",
      imagen: "img/clasicos/gow1.png",
      consolas: ["PS3", "PS2"],
      genero: "Acción Épica • Hack & Slash",
      fisico: true
    },
    {
      id: "cl-minecraft-cl",
      titulo: "Minecraft (Edición Consolas)",
      imagen: "img/juegos/minecraft.jpg",
      consolas: ["Switch", "Xbox 360", "PS3", "3DS"],
      genero: "Supervivencia • Pantalla Dividida",
      fisico: true
    },
    {
      id: "cl-mario-wonder",
      titulo: "Super Mario Bros. Wonder",
      imagen: "img/clasicos/mario-wonder.jpg",
      consolas: ["Switch"],
      genero: "Plataformas • Cooperativo",
      fisico: true
    },
    {
      id: "cl-nfsmw",
      titulo: "Need for Speed: Most Wanted",
      imagen: "img/clasicos/nfs-mw.jpg",
      consolas: ["PS2", "Xbox 360", "PS3", "PSP", "DS"],
      genero: "Carreras Callejeras • Persecuciones",
      fisico: true
    },
    {
      id: "cl-mk9",
      titulo: "Mortal Kombat (9): Komplete Edition",
      imagen: "img/clasicos/mk9-komplete.jpg",
      consolas: ["Xbox 360", "PS3"],
      genero: "Peleas • Mortal Kombat 9",
      fisico: true
    },
    {
      id: "cl-mk-shaolin",
      titulo: "Mortal Kombat: Shaolin Monks",
      imagen: "img/clasicos/mk-shaolin-monks.jpg",
      consolas: ["PS2"],
      genero: "Acción Cooperativa • Aventura MK",
      fisico: true
    },
    {
      id: "cl-mk-armageddon",
      titulo: "Mortal Kombat: Armageddon",
      imagen: "img/clasicos/mk-armageddon.jpg",
      consolas: ["PS2", "Wii"],
      genero: "Peleas • Todos los Luchadores",
      fisico: true
    },
    {
      id: "cl-mk-deception",
      titulo: "Mortal Kombat: Deception / Unchained",
      imagen: "img/clasicos/mk-deception.jpg",
      consolas: ["PS2", "PSP"],
      genero: "Peleas • Modo Konquest",
      fisico: true
    },
    {
      id: "cl-mk-deadly",
      titulo: "Mortal Kombat: Deadly Alliance",
      imagen: "img/clasicos/mk-deadly-alliance.png",
      consolas: ["PS2"],
      genero: "Peleas • Clásico PS2",
      fisico: false
    },
    {
      id: "cl-mk11-sw",
      titulo: "Mortal Kombat 11 Ultimate",
      imagen: "img/clasicos/mk11.jpg",
      consolas: ["Switch"],
      genero: "Peleas • Nintendo Switch",
      fisico: true
    },
    {
      id: "cl-wiisports",
      titulo: "Wii Sports + Wii Sports Resort",
      imagen: "img/clasicos/wii-sports.png",
      consolas: ["Wii"],
      genero: "Deportes Familiares • Movimiento",
      fisico: true
    },
    {
      id: "cl-mkwii",
      titulo: "Mario Kart Wii",
      imagen: "img/clasicos/mk-wii.png",
      consolas: ["Wii"],
      genero: "Carreras • Clásico Familiar",
      fisico: true
    },
    {
      id: "cl-gears3",
      titulo: "Gears of War 3 (y Trilogía 1-2-3)",
      imagen: "img/clasicos/gears3.jpg",
      consolas: ["Xbox 360"],
      genero: "Acción Táctica • Horda Cooperativa",
      fisico: true
    },
    {
      id: "cl-haloreach",
      titulo: "Halo: Reach / Halo 4",
      imagen: "img/clasicos/halo-reach.jpg",
      consolas: ["Xbox 360"],
      genero: "Shooter Sci-Fi • Multijugador Local",
      fisico: true
    },
    {
      id: "cl-tlou-ps3",
      titulo: "The Last of Us (Español Latino)",
      imagen: "img/clasicos/tlou1.jpg",
      consolas: ["PS3"],
      genero: "Acción • Supervivencia",
      fisico: true
    },
    {
      id: "cl-mario-odyssey",
      titulo: "Super Mario Odyssey",
      imagen: "img/clasicos/mario-odyssey.jpg",
      consolas: ["Switch"],
      genero: "Aventura 3D • Plataformas",
      fisico: true
    },
    {
      id: "cl-rdr1",
      titulo: "Red Dead Redemption (+ Undead Nightmare)",
      imagen: "img/clasicos/rdr1.jpg",
      consolas: ["Xbox 360", "PS3", "Switch"],
      genero: "Viejo Oeste • Mundo Abierto",
      fisico: true
    },
    {
      id: "cl-black",
      titulo: "BLACK",
      imagen: "img/clasicos/black-ps2.png",
      consolas: ["PS2", "Xbox 360"],
      genero: "Shooter de Culto • Acción Explosiva",
      fisico: true
    },
    {
      id: "cl-gow-psp",
      titulo: "God of War: Ghost of Sparta / Chains of Olympus",
      imagen: "img/clasicos/gow-psp.png",
      consolas: ["PSP", "PS3"],
      genero: "Acción • Imprescindible Portátil",
      fisico: false
    },
    {
      id: "cl-pokemon-3ds",
      titulo: "Pokémon Rubí Omega / Zafiro Alfa / Ultra Sol & Luna",
      imagen: "img/clasicos/pokemon-3ds.png",
      consolas: ["3DS"],
      genero: "RPG • Colección Pokémon",
      fisico: true
    },
    {
      id: "cl-pokemon-ds",
      titulo: "Pokémon Platino / HeartGold & SoulSilver / Blanco & Negro",
      imagen: "img/clasicos/pokemon-platino.png",
      consolas: ["DS", "3DS"],
      genero: "RPG • Clásico Nintendo DS",
      fisico: true
    },
    {
      id: "cl-pokemon-sw",
      titulo: "Pokémon Leyendas: Arceus / Escarlata & Púrpura",
      imagen: "img/clasicos/pokemon-switch.jpg",
      consolas: ["Switch"],
      genero: "RPG • Mundo Abierto Pokémon",
      fisico: true
    },
    {
      id: "cl-crash-twinsanity",
      titulo: "Crash Twinsanity",
      imagen: "img/clasicos/crash-twinsanity.png",
      consolas: ["PS2"],
      genero: "Plataformas • Clásico PS2",
      fisico: true
    },
    {
      id: "cl-crash-mutant",
      titulo: "Crash: Mind Over Mutant (Guerra al Coco-Maníaco)",
      imagen: "img/clasicos/crash-mind-over-mutant.png",
      consolas: ["PS2", "Xbox 360", "Wii", "PSP", "DS"],
      genero: "Aventura • Plataformas",
      fisico: true
    },
    {
      id: "cl-crash-titans",
      titulo: "Crash of the Titans (Lucha de Titanes)",
      imagen: "img/clasicos/crash-of-the-titans.png",
      consolas: ["PS2", "Xbox 360", "Wii", "PSP", "DS"],
      genero: "Aventura • Cooperativo",
      fisico: true
    },
    {
      id: "cl-crash-nsane",
      titulo: "Crash Bandicoot N. Sane Trilogy",
      imagen: "img/clasicos/crash-nsane.jpg",
      consolas: ["Switch"],
      genero: "Plataformas • Trilogía Remasterizada",
      fisico: true
    },
    {
      id: "cl-ctr-nf",
      titulo: "Crash Team Racing Nitro-Fueled",
      imagen: "img/clasicos/ctr-nitro-fueled.jpg",
      consolas: ["Switch"],
      genero: "Carreras Arcade • Multijugador",
      fisico: true
    },
    {
      id: "cl-ctr",
      titulo: "Crash Tag Team Racing",
      imagen: "img/clasicos/ctr.png",
      consolas: ["PS2", "PSP"],
      genero: "Carreras Arcade • Clásico",
      fisico: true
    },
    {
      id: "cl-mario-galaxy",
      titulo: "Super Mario Galaxy 1 & 2",
      imagen: "img/clasicos/mario-galaxy.png",
      consolas: ["Wii", "Switch"],
      genero: "Plataformas 3D • Obra Maestra",
      fisico: true
    },
    {
      id: "cl-nsmb",
      titulo: "New Super Mario Bros. (Wii / DS / 2 en 3DS / Deluxe)",
      imagen: "img/clasicos/nsmb-wii.png",
      consolas: ["Wii", "DS", "3DS", "Switch"],
      genero: "Plataformas Clásico • Familiar",
      fisico: true
    },
    {
      id: "cl-naruto",
      titulo: "Naruto Shippuden: Ultimate Ninja Storm (Saga) / Ninja 5",
      imagen: "img/clasicos/naruto-storm4.jpg",
      consolas: ["Xbox 360", "PS3", "PS2", "PSP", "Switch"],
      genero: "Peleas Anime • Modo Historia",
      fisico: true
    },
    {
      id: "cl-bully",
      titulo: "Bully (Canis Canem Edit / Scholarship Edition)",
      imagen: "img/clasicos/bully.jpg",
      consolas: ["PS2", "Xbox 360", "PS3", "Wii"],
      genero: "Mundo Abierto • Rockstar Games",
      fisico: false
    },
    {
      id: "cl-gtavcs",
      titulo: "GTA: Vice City Stories / Liberty City Stories",
      imagen: "img/clasicos/gta-vcs.jpg",
      consolas: ["PSP", "PS2"],
      genero: "Acción • Clásico Portátil",
      fisico: true
    },
    {
      id: "cl-mk7",
      titulo: "Mario Kart 7",
      imagen: "img/clasicos/mk7-3ds.png",
      consolas: ["3DS"],
      genero: "Carreras • Multijugador Portátil",
      fisico: true
    },
    {
      id: "cl-mkds",
      titulo: "Mario Kart DS",
      imagen: "img/clasicos/mk-ds.png",
      consolas: ["DS", "3DS"],
      genero: "Carreras • Clásico Nintendo DS",
      fisico: true
    },
    {
      id: "cl-uncharted",
      titulo: "Uncharted 2 & 3 (Trilogía PS3)",
      imagen: "img/clasicos/uncharted.jpg",
      consolas: ["PS3"],
      genero: "Acción • Aventura Cinematográfica",
      fisico: true
    },
    {
      id: "cl-forza",
      titulo: "Forza Horizon / Forza Motorsport 4",
      imagen: "img/clasicos/forza-360.jpg",
      consolas: ["Xbox 360"],
      genero: "Carreras • Mundo Abierto",
      fisico: true
    },
    {
      id: "cl-l4d2",
      titulo: "Left 4 Dead 2 (Pantalla Dividida)",
      imagen: "img/clasicos/l4d2.jpg",
      consolas: ["Xbox 360"],
      genero: "Zombies Cooperativo • Acción",
      fisico: true
    },
    {
      id: "cl-tekken6",
      titulo: "Tekken 6 / Tekken 5",
      imagen: "img/clasicos/tekken6.png",
      consolas: ["PSP", "PS3", "Xbox 360", "PS2", "3DS"],
      genero: "Peleas • Torneo Arcade",
      fisico: false
    },
    {
      id: "cl-luigismansion",
      titulo: "Luigi's Mansion 3 / Dark Moon (2)",
      imagen: "img/clasicos/luigis-mansion.png",
      consolas: ["Switch", "3DS"],
      genero: "Aventura • Cazafantasmas",
      fisico: true
    },
    {
      id: "cl-mhrise",
      titulo: "Monster Hunter (Freedom Unite / 4 Ultimate / Rise)",
      imagen: "img/clasicos/mh-rise.jpg",
      consolas: ["PSP", "3DS", "Switch"],
      genero: "Acción RPG • Cacería Épica",
      fisico: false
    },
    {
      id: "cl-metalslug",
      titulo: "Metal Slug Anthology / Collection",
      imagen: "img/clasicos/metal-slug.jpg",
      consolas: ["PS2", "Wii", "PSP", "DS", "Switch"],
      genero: "Arcade Run & Gun • 2 Jugadores",
      fisico: false
    },
    {
      id: "cl-animalcrossing",
      titulo: "Animal Crossing (New Horizons / New Leaf / Wild World)",
      imagen: "img/clasicos/animal-crossing.jpg",
      consolas: ["Switch", "3DS", "DS", "Wii"],
      genero: "Simulación • Mundo Relajante",
      fisico: true
    }
  ],

  // ==========================================================================
  // 4. LIBERACIÓN, PROGRAMACIÓN E INSTALACIÓN DE SISTEMAS POR CONSOLA
  // ==========================================================================
  serviciosLiberacion: [
    {
      consola: "PlayStation 2 — Configuración por Pendrive",
      badge: "💾 $10 • Incluye 2 Juegos",
      icono: "💿",
      imagen: "assets/consolas/ps2-slim.png",
      precio: "$10",
      incluye: "Configuración de Memory Card (FreeMcBoot/OPL) + instalación de 2 juegos en pendrive.",
      requisitos: "Traer consola, pendrive de 16GB mínimo y Memory Card (si no tienes Memory Card, la incluimos por $12 adicional).",
      extras: "Juegos extra: $2 por USB | $2.50 por CD.",
      mensajeWa: "Hola Hernanbot! Quiero agendar la configuración por Pendrive de mi PS2 ($10)."
    },
    {
      consola: "PlayStation 3 — Liberación HEN",
      badge: "⚡ $10 • Incluye 2 Juegos",
      icono: "🎮",
      imagen: "assets/consolas/ps3-slim.jpg",
      precio: "$10",
      incluye: "Instalación del sistema HEN + 2 juegos a escoger instalados en la consola.",
      requisitos: "Traer SOLO la consola (a excepción de modelos con entrada de poder de 8V, ya que no poseemos ese regulador).",
      extras: "Digitales: $6 c/u o 3 por $12 | Físicos: $10 c/u o 2 por $15.",
      mensajeWa: "Hola Hernanbot! Quiero liberar mi PS3 con HEN e instalarle juegos ($10)."
    },
    {
      consola: "PlayStation 4 & PS5 — Liberación",
      badge: "🔓 $25 • Incluye 2 Juegos",
      icono: "🎮",
      imagen: "assets/consolas/ps4-ps5.png",
      precio: "$25",
      incluye: "Implementación de liberación para PS4 o PS5 + 2 juegos a escoger instalados en la consola.",
      requisitos: "Traer la consola (se revisa versión de firmware compatible en tienda).",
      extras: "Juegos adicionales instalados o digitales disponibles en catálogo.",
      mensajeWa: "Hola Hernanbot! Quiero consultar la liberación para mi PS4 / PS5 ($25, incluye 2 juegos)."
    },
    {
      consola: "Xbox 360 — Instalación Chip RGH",
      badge: "🟢 $55 • Incluye 5 Juegos",
      icono: "❎",
      imagen: "assets/consolas/xbox360-slim.png",
      precio: "$55",
      incluye: "Instalación física de Chip RGH + sistema Aurora + 5 juegos de su preferencia en el disco duro.",
      requisitos: "Tiempo de entrega: 3 días hábiles para la instalación y carga completa.",
      extras: "Digitales: $6 c/u o 3 por $12 | Físicos: $10 c/u o 2 por $15.",
      mensajeWa: "Hola Hernanbot! Quiero consultar la instalación de Chip RGH en mi Xbox 360 ($55)."
    },
    {
      consola: "Nintendo Wii — Instalación por USB o SD",
      badge: "🎯 $15 • Incluye 3 Juegos",
      icono: "🕹️",
      imagen: "assets/consolas/wii.png",
      precio: "$15",
      incluye: "Liberación completa + 3 juegos instalados en pendrive o tarjeta SD.",
      requisitos: "Traer la consola, fuente de poder y pendrive o SD de al menos 16GB.",
      extras: "Juegos extra: $3 digitales | $4 en disco.",
      mensajeWa: "Hola Hernanbot! Quiero liberar mi Nintendo Wii por USB/SD ($15)."
    },
    {
      consola: "Nintendo DS — Liberación por SD",
      badge: "👾 $10 • Incluye 10 Juegos",
      icono: "📱",
      imagen: "assets/consolas/nds-lite.jpg",
      precio: "$10",
      incluye: "Liberación por tarjeta SD + 10 juegos instalados listos para jugar.",
      requisitos: "Traer consola cargada y tarjeta SD.",
      extras: "Combo extra: 10 juegos por $5.",
      mensajeWa: "Hola Hernanbot! Quiero liberar mi Nintendo DS con 10 juegos ($10)."
    },
    {
      consola: "Nintendo 3DS — Liberación por SD",
      badge: "✨ $10 • Incluye 2 Juegos",
      icono: "👾",
      imagen: "assets/consolas/n3ds.png",
      precio: "$10",
      incluye: "Liberación Luma3DS + 2 juegos instalados en la consola.",
      requisitos: "Traer consola cargada y tarjeta SD.",
      extras: "Juegos digitales adicionales: $2 c/u.",
      mensajeWa: "Hola Hernanbot! Quiero liberar mi Nintendo 3DS ($10)."
    },
    {
      consola: "PSP — Liberación por Memory Stick",
      badge: "🚀 $10 • Incluye 5 Juegos",
      icono: "🔋",
      imagen: "assets/consolas/psp-slim.png",
      precio: "$10",
      incluye: "Liberación permanente + 5 juegos instalados en tu Memory Stick.",
      requisitos: "Traer consola cargada y Memory Stick extensible (si no tienes Memory, tenemos en $18; combo completo liberación + Memory en $25).",
      extras: "Combo todo incluido (Liberación + Memory + 5 juegos): $25.",
      mensajeWa: "Hola Hernanbot! Quiero liberar mi PSP ($10 o combo $25 con Memory)."
    },
    {
      consola: "Nintendo Switch — Magia / Atmósfera",
      badge: "🍄 Consultar Tarifa",
      icono: "🔥",
      imagen: "assets/consolas/switch.png",
      precio: "Consultar",
      incluye: "Instalación de magia/Atmosphere, EmuNAND segura y carga de juegos en MicroSD.",
      requisitos: "Traer consola y MicroSD de buena capacidad (mínimo 64GB/128GB recomendados).",
      extras: "Juegos digitales en tienda: $5.",
      mensajeWa: "Hola Hernanbot! Quiero consultar precio de liberación/magia para mi Nintendo Switch."
    }
  ],

  serviciosSoporte: [
    {
      icono: "🧹",
      titulo: "Limpieza Interna y Cambio de Pasta Térmica — $30",
      badge: "❄️ $30 • Consola Clásica / Laptop",
      precio: "$30",
      detalle: "Aplica para: PlayStation 2, PlayStation 3, PlayStation 4, Xbox 360, Nintendo DS y Laptops / PC. Limpieza profunda de polvo y cambio de pasta térmica de alto rendimiento.",
      mensajeWa: "Hola Hernanbot! Quiero agendar limpieza y cambio de pasta térmica ($30 — PS2/PS3/PS4/Xbox 360/DS/Laptop)."
    },
    {
      icono: "❄️",
      titulo: "Limpieza Interna y Pasta Térmica / Metal Líquido — $40",
      badge: "⚡ $40 • Nueva Generación / Switch",
      precio: "$40",
      detalle: "Aplica para: PlayStation 5, Xbox One, Xbox Series X|S y Nintendo Switch. Mantenimiento especializado de enfriamiento para evitar recalentamiento y apagados.",
      mensajeWa: "Hola Hernanbot! Quiero agendar limpieza y mantenimiento térmico ($40 — PS5/Xbox One/Series/Switch)."
    },
    {
      icono: "💻",
      titulo: "PC: Mantenimiento Preventivo/Correctivo (Software) — $16",
      badge: "🖥️ $16 Sistema Completo",
      precio: "$16",
      detalle: "Instalación limpia de Windows con sus programas básicos incluidos (navegador web, reproductor multimedia y paquete Microsoft Word/Office listo para usar).",
      mensajeWa: "Hola Hernanbot! Quiero el mantenimiento de PC / instalación de Windows y Office ($16)."
    },
    {
      icono: "🕹️",
      titulo: "Instalación de Juegos para PC (Según Peso)",
      badge: "⚡ Desde $4",
      precio: "Desde $4",
      detalle: "• De 1 MB a 15 GB: $4  |  • De 15 GB a 30 GB: $6  |  • De 30 GB a 80 GB: $10  |  • De 80 GB en adelante: $12.",
      mensajeWa: "Hola Hernanbot! Quiero cotizar instalación de juegos de PC según el peso."
    },
    {
      icono: "🎮",
      titulo: "Reparación de Controles — $8 a $10",
      badge: "🔧 $8 Sencillo • $10 Palanca",
      precio: "$8 – $10",
      detalle: "• Mantenimiento sencillo (limpieza interna, gomitas y botones): $8  |  • Cambio de palanca / joystick analógico (drift): $10.",
      mensajeWa: "Hola Hernanbot! Quiero reparar un control ($8 mantenimiento / $10 cambio de palanca)."
    }
  ]
};
