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

    // Tarifas base para juegos instalados directamente en tienda (editables)
    tarifasTiendaClasicos: {
      retroDigital: "$2",      // PS2, Wii, PSP, DS
      hdDigital: "$3",         // Xbox 360, PS3, 3DS
      switchDigital: "$5",     // Nintendo Switch en tienda
      fisicoPrecio: "Consultar" // Stock de discos / cartuchos físicos en tienda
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
        { etiqueta: "100 + 10 Diamantes", precio: "$1.90" },
        { etiqueta: "310 + 31 Diamantes", precio: "$4.60" },
        { etiqueta: "520 + 52 Diamantes", precio: "$7.50" },
        { etiqueta: "1060 + 106 Diamantes", precio: "$14.20" },
        { etiqueta: "Pase Booyah", precio: "$4.50" }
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
      titulo: "Roblox — Robux y Gift Cards",
      imagen: "img/recargas/roblox.jpg",
      categoria: "Móvil • PC • Consola",
      badge: "🎮 Popular",
      descripcion: "Tarjetas digitales y recargas de Robux 100% legales y garantizadas.",
      opciones: [
        { etiqueta: "400 Robux", precio: "$7.20" },
        { etiqueta: "800–1.000 Robux (Tarjeta $10)", precio: "$13.20" },
        { etiqueta: "2.000+ Robux (Tarjeta $25)", precio: "$29.90" }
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
      id: "jg-eafc",
      titulo: "EA Sports FC 27",
      imagen: "img/juegos/eafc27.jpg",
      plataformas: ["PS5", "PS4", "Xbox", "Switch", "PC"],
      genero: "Deportes • Temporada Actual",
      destacado: "🏆 Más Vendido",
      modalidades: [
        { tipo: "PS5 Primaria", precio: "$36" },
        { tipo: "PS4 Primaria", precio: "$32" },
        { tipo: "Secundaria (PS4/PS5)", precio: "$19" },
        { tipo: "PC / Xbox / Switch", precio: "$39" }
      ]
    },
    {
      id: "jg-gtav",
      titulo: "Grand Theft Auto V: Premium & Online (PS4 / PS5)",
      imagen: "img/juegos/gtav.jpg",
      plataformas: ["PS5", "PS4", "Xbox", "PC"],
      genero: "Acción • Edición Nueva Generación",
      destacado: "🔥 Clásico Infaltable",
      modalidades: [
        { tipo: "PS4 Primaria", precio: "$16" },
        { tipo: "PS5 Primaria", precio: "$20" },
        { tipo: "Secundaria (PS4/PS5)", precio: "$11" },
        { tipo: "PC / Xbox Código", precio: "$22" }
      ]
    },
    {
      id: "jg-spiderman2",
      titulo: "Marvel's Spider-Man 2",
      imagen: "img/juegos/spiderman2.jpg",
      plataformas: ["PS5", "PC"],
      genero: "Acción • Superhéroes",
      destacado: "🕷️ Top Ventas",
      modalidades: [
        { tipo: "PS5 Primaria", precio: "$35" },
        { tipo: "PS5 Secundaria", precio: "$20" },
        { tipo: "PC Digital", precio: "$44" }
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
        { tipo: "PS4 Primaria", precio: "$25" },
        { tipo: "PS5 Primaria", precio: "$32" },
        { tipo: "Secundaria (PS4/PS5)", precio: "$17" }
      ]
    },
    {
      id: "jg-cod",
      titulo: "Call of Duty: Black Ops 6 / Warzone",
      imagen: "img/juegos/bo6.jpg",
      plataformas: ["PS5", "PS4", "Xbox", "PC"],
      genero: "Shooter • Multijugador & Zombies",
      destacado: "🎖️ Online",
      modalidades: [
        { tipo: "PS4 / PS5 Primaria", precio: "$32" },
        { tipo: "PS4 / PS5 Secundaria", precio: "$19" },
        { tipo: "PC / Xbox Digital", precio: "$32" }
      ]
    },
    {
      id: "jg-mk1",
      titulo: "Mortal Kombat 1",
      imagen: "img/juegos/mk1.jpg",
      plataformas: ["PS5", "Xbox", "Switch", "PC"],
      genero: "Peleas • Multijugador",
      destacado: "🐉 Súper Promo",
      modalidades: [
        { tipo: "PS5 Primaria", precio: "$20" },
        { tipo: "PS5 Secundaria", precio: "$12" },
        { tipo: "PC / Xbox / Switch", precio: "$18" }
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
      consola: "Nintendo Switch (V1, V2, Lite y OLED)",
      badge: "🔓 Magia / Atmósfera",
      icono: "🍄",
      programas: "Instalación de Chip Picofly / Magia, sistema Atmosphere actualizado, EmuNAND segura (protege tu consola original), Tinfoil / DBI y carga de juegos en MicroSD.",
      mensajeWa: "Hola Hernanbot! Quiero consultar precio para liberar / instalar magia y juegos en mi Nintendo Switch."
    },
    {
      consola: "PlayStation 3 (Fat, Slim y Super Slim)",
      badge: "⚡ HEN / CFW + Tiendas",
      icono: "🎮",
      programas: "Liberación HFW + HEN o CFW, instalación de Tiendas Directas (descarga juegos gratis desde la consola), multiMAN, webMAN (control de ventilador anti-recalentamiento) y emuladores.",
      mensajeWa: "Hola Hernanbot! Quiero liberar mi PS3 e instalarle HEN, tiendas y juegos."
    },
    {
      consola: "Xbox 360 (Slim, E y Fat)",
      badge: "🟢 RGH + Aurora",
      icono: "❎",
      programas: "Programación RGH, instalación y configuración de interfaz Aurora / Freestyle en español con carátulas, DashLaunch, emuladores retro y llenado de disco duro o USB.",
      mensajeWa: "Hola Hernanbot! Quiero consultar liberación RGH / instalación de Aurora y juegos para mi Xbox 360."
    },
    {
      consola: "PlayStation 2 (Slim y Fat — Sin usar el láser)",
      badge: "💾 FreeMcBoot + OPL",
      icono: "💿",
      programas: "Programación de Memory Card con FreeMcBoot, Open PS2 Loader (OPL actualizado) y emuladores (SNES/SEGA/PS1) para jugar todo por Pendrive o Disco Duro aunque el lector esté dañado.",
      mensajeWa: "Hola Hernanbot! Quiero configurar mi PS2 con FreeMcBoot / OPL y cargarle juegos por pendrive."
    },
    {
      consola: "Nintendo Wii (Todos los modelos)",
      badge: "🎯 Homebrew + USB Loader",
      icono: "🕹️",
      programas: "Liberación completa con Homebrew Channel, cIOS actualizados, USB Loader GX (juegos de Wii por USB/SD), Nintendont (juegos de GameCube) y consolas virtuales.",
      mensajeWa: "Hola Hernanbot! Quiero liberar mi Nintendo Wii con USB Loader y cargarle juegos."
    },
    {
      consola: "Nintendo 3DS / 2DS y Nintendo DS / DSi",
      badge: "📱 Luma3DS • FBI • R4",
      icono: "👾",
      programas: "Programación Luma3DS permanente, FBI, hShop (tienda directa en 3DS), TWiLight Menu++ (juegos de DS sin cartucho) o configuración de tarjetas R4 con cientos de juegos incluidos.",
      mensajeWa: "Hola Hernanbot! Quiero liberar / configurar e instalar juegos en mi Nintendo 3DS / 2DS / DS."
    },
    {
      consola: "PSP (1000, 2000, 3000 y PSP Go)",
      badge: "🚀 ARK-4 / PRO-C Infinity",
      icono: "🔋",
      programas: "Liberación permanente (no se borra al apagar), configuración de adaptador MicroSD Pro Duo, carga de juegos ISO/CSO de PSP, clásicos de PS1 y emuladores de Game Boy Advance.",
      mensajeWa: "Hola Hernanbot! Quiero liberar mi PSP y cargarle juegos en la memoria."
    }
  ],

  serviciosSoporte: [
    {
      icono: "🧹",
      titulo: "Mantenimiento Profundo de Consolas",
      detalle: "PS2, PS3, PS4, PS5, Xbox 360/One/Series y Nintendo Switch. Limpieza interna completa y pasta térmica de alto rendimiento (adiós al sobrecalentamiento y ruido de turbina).",
      mensajeWa: "Hola Hernanbot! Quiero cotizar un mantenimiento profundo para mi consola."
    },
    {
      icono: "💻",
      titulo: "Optimización, Armado y Reparación de PC / Laptops",
      detalle: "Instalación de SSD NVMe, ampliación de memoria RAM, formateo con Windows y programas, armado de PCs Gamer/Oficina y revisión de fallas de encendido o temperatura.",
      mensajeWa: "Hola Hernanbot! Quiero cotizar revisión / mejora para mi PC o Laptop."
    },
    {
      icono: "🎮",
      titulo: "Reparación de Controles (Drift, Gomitas y Botones)",
      detalle: "Cambio de joysticks analógicos/magnéticos, membranas y puertos de carga para controles de PS3, PS4, PS5, Xbox 360/Series y Joy-Con de Switch.",
      mensajeWa: "Hola Hernanbot! Quiero reparar un control que presenta falla o drift."
    }
  ]
};
