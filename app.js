(function () {
  const data = window.HERNANBOT_DATA;
  const cart = [];
  let activeCurrency = "USD"; // "USD" o "VES"
  let currentRateBs = data.tienda.tasaConfig.tasaRespaldoUsdtBs || 1090;

  // Estado independiente para cada pestaña de marca
  const brandState = {
    playstation: { console: "TODOS", search: "", limit: 24 },
    xbox: { console: "TODOS", search: "", limit: 24 },
    nintendo: { console: "TODOS", search: "", limit: 24 }
  };

  function normTitle(t) {
    return String(t || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]/g, "");
  }

  // Catálogo unificado de las 8 consolas (Top local + 726 Vandal sin duplicados)
  const allConsolesCatalog = (function buildUnifiedCatalog() {
    const baseList = (data.catalogoConsolasTienda || []).map((item) => ({
      ...item,
      consolas: [...item.consolas]
    }));
    const vandalList = window.HERNANBOT_VANDAL_GAMES || [];
    const seenMap = new Map();

    baseList.forEach((item) => {
      seenMap.set(normTitle(item.titulo), item);
    });

    vandalList.forEach((vItem) => {
      const k = normTitle(vItem.titulo);
      if (seenMap.has(k)) {
        const existing = seenMap.get(k);
        vItem.consolas.forEach((c) => {
          if (!existing.consolas.includes(c)) existing.consolas.push(c);
        });
      } else {
        const copy = { ...vItem, consolas: [...vItem.consolas] };
        seenMap.set(k, copy);
        baseList.push(copy);
      }
    });

    return baseList;
  })();

  // Configuración de secciones por marca
  const BRAND_SECTIONS = {
    playstation: [
      { key: "PS5", label: "PlayStation 5 (PS5)", badge: "🎮 PS5 Digital", source: "online", platform: "PS5" },
      { key: "PS4", label: "PlayStation 4 (PS4)", badge: "🎮 PS4 Digital", source: "online", platform: "PS4" },
      { key: "PS3", label: "PlayStation 3 (PS3)", badge: "⚡ Sony PS3", source: "store", console: "PS3" },
      { key: "PS2", label: "PlayStation 2 (PS2)", badge: "💿 Sony PS2", source: "store", console: "PS2" },
      { key: "PSP", label: "PlayStation Portable (PSP)", badge: "🚀 Portátil PSP", source: "store", console: "PSP" }
    ],
    xbox: [
      { key: "Xbox 360", label: "Xbox 360", badge: "🟢 Xbox 360", source: "store", console: "Xbox 360" },
      { key: "Xbox Online", label: "Xbox One / Series (Digital)", badge: "❎ Xbox Digital", source: "online", platform: "Xbox" }
    ],
    nintendo: [
      { key: "Wii", label: "Nintendo Wii", badge: "🎯 Nintendo Wii", source: "store", console: "Wii" },
      { key: "DS", label: "Nintendo DS", badge: "📱 Nintendo DS", source: "store", console: "DS" },
      { key: "3DS", label: "Nintendo 3DS", badge: "✨ Nintendo 3DS", source: "store", console: "3DS" },
      { key: "Switch", label: "Nintendo Switch", badge: "🍄 Nintendo Switch", source: "store", console: "Switch" }
    ]
  };

  function buildWaLink(message) {
    return `https://wa.me/${data.tienda.whatsapp}?text=${encodeURIComponent(message)}`;
  }

  function parseUsdAmount(priceStr) {
    if (!priceStr || typeof priceStr !== "string") return null;
    const match = priceStr.replace(",", ".").match(/\$\s*([0-9]+(?:\.[0-9]+)?)/);
    return match ? parseFloat(match[1]) : null;
  }

  function formatUsd(amountUsd) {
    return Number.isInteger(amountUsd) ? `$${amountUsd}` : `$${amountUsd.toFixed(2)}`;
  }

  function formatBs(amountBs) {
    return (
      "Bs. " +
      amountBs.toLocaleString("es-VE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  }

  function formatDisplayPrice(rawPriceStr) {
    const usd = parseUsdAmount(rawPriceStr);
    if (usd === null) return rawPriceStr;
    if (activeCurrency === "VES") {
      return formatBs(usd * currentRateBs);
    }
    return `${formatUsd(usd)}`;
  }

  function formatSecondaryPrice(rawPriceStr) {
    const usd = parseUsdAmount(rawPriceStr);
    if (usd === null) return "";
    if (activeCurrency === "VES") {
      return `(${formatUsd(usd)} USDT)`;
    }
    return formatBs(usd * currentRateBs);
  }

  function buildClassicModalidades(item, targetConsole) {
    const mapa = data.tienda.tarifasPorConsola || {};
    const cons = targetConsole ? [targetConsole] : item.consolas;

    const opciones = [];
    cons.forEach((c) => {
      const cfg = mapa[c];
      if (cfg) {
        opciones.push({
          tipo: cfg.digitalLabel,
          precio: cfg.digitalPrecio
        });
        if (item.fisico && cfg.fisicoPrecio) {
          opciones.push({
            tipo: cfg.fisicoLabel,
            precio: cfg.fisicoPrecio
          });
        }
      }
    });

    if (opciones.length === 0) {
      opciones.push({ tipo: "Digital en Tienda", precio: "Consultar" });
    }

    return opciones;
  }

  function getSectionItems(sec, query) {
    const q = (query || "").trim().toLowerCase();
    if (sec.source === "online") {
      return (data.juegos || []).filter((j) => {
        const matchPlat = j.plataformas.includes(sec.platform);
        const matchQ =
          !q ||
          j.titulo.toLowerCase().includes(q) ||
          j.genero.toLowerCase().includes(q);
        return matchPlat && matchQ;
      });
    }
    return allConsolesCatalog.filter((item) => {
      const matchCon = item.consolas.includes(sec.console);
      const matchQ =
        !q ||
        item.titulo.toLowerCase().includes(q) ||
        item.genero.toLowerCase().includes(q);
      return matchCon && matchQ;
    });
  }

  // Horario Venezuela (UTC-4): 10:30 AM a 7:00 PM -> Verde dentro de horario, Rojo fuera de horario
  function updateStoreStatus() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const vzlaDate = new Date(utcMs - 4 * 3600000);
    const currentMinutes = vzlaDate.getHours() * 60 + vzlaDate.getMinutes();

    const pill = document.getElementById("store-status-pill");
    const text = document.getElementById("store-status-text");
    const isOpen =
      currentMinutes >= data.tienda.aperturaMinutos &&
      currentMinutes < data.tienda.cierreMinutos;

    text.textContent = "Horario de atención 10:30am a 7:00 pm";
    if (isOpen) {
      pill.classList.remove("status-closed");
      pill.classList.add("status-open");
    } else {
      pill.classList.remove("status-open");
      pill.classList.add("status-closed");
    }
  }

  async function initExchangeRate() {
    const indicator = document.getElementById("rate-indicator");
    const cfg = data.tienda.tasaConfig;
    const extraBs = Number(cfg.recargoSeguridadBs) || 0;

    if (!cfg.usarTasaUsdtEnVivo) {
      currentRateBs = cfg.tasaRespaldoUsdtBs + extraBs;
      indicator.textContent = `⚡ Tasa USDT: ${formatBs(currentRateBs)}`;
      renderAllBrands();
      renderRecargas();
      updateCartUI();
      return;
    }

    let fetchedRate = null;

    try {
      const resCy = await fetch("https://criptoya.com/api/binancep2p/USDT/VES/1");
      if (resCy.ok) {
        const jsonCy = await resCy.json();
        const p2pBid = Number(jsonCy.totalBid || jsonCy.bid || jsonCy.ask);
        if (p2pBid > 0) fetchedRate = p2pBid;
      }
    } catch (_) {}

    if (!fetchedRate) {
      try {
        const resDa = await fetch("https://ve.dolarapi.com/v1/dolares");
        if (resDa.ok) {
          const list = await resDa.json();
          const par = list.find((item) => item.fuente === "paralelo");
          if (par && Number(par.promedio) > 0) fetchedRate = Number(par.promedio);
        }
      } catch (_) {}
    }

    currentRateBs = fetchedRate && fetchedRate > 0 ? fetchedRate + extraBs : cfg.tasaRespaldoUsdtBs + extraBs;

    indicator.textContent = `⚡ Tasa USDT: ${formatBs(currentRateBs)}`;
    renderAllBrands();
    renderRecargas();
    updateCartUI();
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 2200);
  }

  async function copyText(val, label) {
    try {
      await navigator.clipboard.writeText(val);
      showToast(`✓ Copiado: ${label || val}`);
    } catch (_) {
      const temp = document.createElement("textarea");
      temp.value = val;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
      showToast(`✓ Copiado: ${label || val}`);
    }
  }

  function switchTab(tabId) {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-tab") === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${tabId}`);
    });
  }

  function initStaticLinks() {
    document.getElementById("btn-wa-direct").href = buildWaLink(
      "Hola Hernanbot! Vengo desde tu catálogo y quiero hacer una consulta 🎮"
    );
    document.getElementById("btn-send-capture-wa").href = buildWaLink(
      "Hola Hernanbot! Ya realicé el Pago Móvil a tasa USDT, aquí te envío mi comprobante / referencia:"
    );
    document.getElementById("btn-ubicacion").href = data.tienda.reelUbicacionUrl;
    document.getElementById("btn-reel-loc-2").href = data.tienda.reelUbicacionUrl;
    document.getElementById("btn-ig").href = data.tienda.instagramUrl;
    document.getElementById("btn-maps").href = data.tienda.mapsUrl;
    document.getElementById("footer-wa").textContent = data.tienda.whatsappVisible;

    const paySelect = document.getElementById("payment-method");
    paySelect.innerHTML = data.tienda.metodosPago
      .map((m) => `<option value="${m}">${m}</option>`)
      .join("");

    document.querySelectorAll("[data-custom-wa]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const msg = btn.getAttribute("data-custom-wa");
        window.open(buildWaLink(msg), "_blank", "noopener");
      });
    });

    document.querySelectorAll(".js-jump-liberacion").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab("soporte");
        window.scrollTo({ top: 200, behavior: "smooth" });
      });
    });
  }

  function renderOnlineGameCard(juego, platformKey) {
    const plats = juego.plataformas
      .map(
        (p) =>
          `<span class="plat-tag ${p === platformKey ? "plat-tag-active" : ""}">${p}</span>`
      )
      .join("");

    const mods = juego.modalidades
      .map((m, idx) => {
        const mainP = formatDisplayPrice(m.precio);
        const subP = formatSecondaryPrice(m.precio);
        return `
        <div class="option-row">
          <span class="opt-label">${m.tipo}</span>
          <div class="opt-right">
            <div class="price-stack">
              <span class="opt-price">${mainP}</span>
              ${subP ? `<span class="opt-price-sub">${subP}</span>` : ""}
            </div>
            <button type="button" class="btn-add" data-add-type="juego" data-id="${juego.id}" data-idx="${idx}">
              + Pedir
            </button>
          </div>
        </div>
      `;
      })
      .join("");

    return `
      <article class="product-card game-card">
        <div>
          <div class="game-cover-wrap" style="--cover-bg: url('${juego.imagen}')">
            <img
              src="${juego.imagen}"
              alt="Portada de ${juego.titulo}"
              class="game-cover-img"
              loading="lazy"
              onload="if(this.naturalWidth > this.naturalHeight * 1.15) this.parentElement.classList.add('cover-landscape');"
              onerror="this.parentElement.classList.add('cover-fallback'); this.remove();"
            />
            <span class="card-badge floating-badge">${juego.destacado}</span>
            <div class="floating-platforms">${plats}</div>
          </div>
          <div class="game-card-body">
            <h3>${juego.titulo}</h3>
            <p class="card-sub">${juego.genero}</p>
          </div>
        </div>
        <div class="options-list game-options">${mods}</div>
      </article>
    `;
  }

  function renderStoreGameCard(item, idx, sectionConsoleKey) {
    const rankNum = idx + 1;
    const rankBadge =
      rankNum === 1
        ? `👑 #1 en ${sectionConsoleKey}`
        : rankNum <= 5
        ? `🔥 Top #${rankNum}`
        : `⭐ #${rankNum}`;

    const plats = item.consolas
      .map(
        (c) =>
          `<span class="plat-tag ${c === sectionConsoleKey ? "plat-tag-active" : ""}">${c}</span>`
      )
      .join("");

    const formatTag = item.fisico
      ? "✓ 100% Digital en Tienda • Físico (Según stock)"
      : "✓ 100% Digital Directo en Tienda";

    const modalidades = buildClassicModalidades(item, sectionConsoleKey);
    const modsHtml = modalidades
      .map((m, mIdx) => {
        const mainP = formatDisplayPrice(m.precio);
        const subP = formatSecondaryPrice(m.precio);
        return `
        <div class="option-row">
          <span class="opt-label">${m.tipo}</span>
          <div class="opt-right">
            <div class="price-stack">
              <span class="opt-price">${mainP}</span>
              ${subP ? `<span class="opt-price-sub">${subP}</span>` : ""}
            </div>
            <button type="button" class="btn-add" data-add-type="clasico" data-id="${item.id}" data-idx="${mIdx}" data-console="${sectionConsoleKey}">
              + Pedir
            </button>
          </div>
        </div>
      `;
      })
      .join("");

    const thumbAttr = item.imagenThumb ? `data-thumb="${item.imagenThumb}"` : "";

    return `
      <article class="product-card game-card">
        <div>
          <div class="game-cover-wrap" style="--cover-bg: url('${item.imagen}')">
            <img
              src="${item.imagen}"
              ${thumbAttr}
              alt="Portada de ${item.titulo}"
              class="game-cover-img"
              loading="lazy"
              referrerpolicy="no-referrer"
              onload="if(this.naturalWidth > this.naturalHeight * 1.05 || this.naturalWidth < this.naturalHeight * 0.62) this.parentElement.classList.add('cover-landscape');"
              onerror="if(this.dataset.thumb && !this.dataset.triedThumb){ this.dataset.triedThumb='1'; this.src=this.dataset.thumb; this.parentElement.style.setProperty('--cover-bg', 'url(' + this.dataset.thumb + ')'); } else { this.parentElement.classList.add('cover-fallback'); this.remove(); }"
            />
            <span class="card-badge floating-badge">${rankBadge}</span>
            <div class="floating-platforms">${plats}</div>
          </div>
          <div class="game-card-body">
            <h3>${item.titulo}</h3>
            <p class="card-sub">${item.genero}</p>
            <span class="format-pill">${formatTag}</span>
          </div>
        </div>
        <div class="options-list game-options">${modsHtml}</div>
      </article>
    `;
  }

  function renderBrand(brandKey) {
    const state = brandState[brandKey];
    const sections = BRAND_SECTIONS[brandKey];
    const container = document.getElementById(`grid-${brandKey}`);
    const countLabel = document.getElementById(`count-${brandKey}`);
    const loadMoreWrap = document.getElementById(`loadmore-wrap-${brandKey}`);
    const loadMoreBtn = document.getElementById(`loadmore-btn-${brandKey}`);

    const selectedSec =
      state.console === "TODOS"
        ? null
        : sections.find((s) => s.key === state.console);

    // MODO 1: Una sola consola seleccionada
    if (selectedSec) {
      const items = getSectionItems(selectedSec, state.search);
      const visibleItems = items.slice(0, state.limit);
      countLabel.textContent = `Mostrando ${visibleItems.length} de ${items.length} título(s) de ${selectedSec.label}`;

      if (items.length > state.limit) {
        loadMoreWrap.classList.remove("hidden");
        loadMoreBtn.textContent = `⬇️ Cargar más títulos de ${selectedSec.key} (${items.length - visibleItems.length} restantes)`;
      } else {
        loadMoreWrap.classList.add("hidden");
      }

      if (items.length === 0) {
        container.innerHTML = `
          <div class="cards-grid">
            <article class="product-card" style="grid-column: 1 / -1; text-align: center;">
              <h3>¿Buscas "${state.search}" para ${selectedSec.label}?</h3>
              <p class="card-sub">¡En tienda tenemos miles de títulos disponibles! Consúltanos directo por WhatsApp.</p>
              <div>
                <button type="button" class="btn-primary-inline js-ask-brand-missing" data-q="${state.search}" data-con="${selectedSec.key}">
                  Consultar "${state.search}" por WhatsApp
                </button>
              </div>
            </article>
          </div>
        `;
        return;
      }

      const cardsHtml = visibleItems
        .map((it, idx) =>
          selectedSec.source === "online"
            ? renderOnlineGameCard(it, selectedSec.platform)
            : renderStoreGameCard(it, idx, selectedSec.console)
        )
        .join("");

      container.innerHTML = `
        <div class="console-section-block">
          <div class="console-section-header">
            <div class="console-section-title">
              <span class="console-sec-badge">${selectedSec.badge}</span>
              <h3>${selectedSec.label}</h3>
            </div>
            <button type="button" class="btn-sec-back" data-brand="${brandKey}" data-select-console="TODOS">← Ver todas las consolas</button>
          </div>
          <div class="cards-grid">${cardsHtml}</div>
        </div>
      `;
      return;
    }

    // MODO 2: Todas las secciones de la marca
    loadMoreWrap.classList.add("hidden");
    const q = state.search.trim();
    const previewCount = q ? 12 : 6;
    let totalCount = 0;
    const htmlBlocks = [];

    sections.forEach((sec) => {
      const items = getSectionItems(sec, state.search);
      if (items.length === 0) return;
      totalCount += items.length;
      const previewItems = items.slice(0, previewCount);

      const cardsHtml = previewItems
        .map((it, idx) =>
          sec.source === "online"
            ? renderOnlineGameCard(it, sec.platform)
            : renderStoreGameCard(it, idx, sec.console)
        )
        .join("");

      htmlBlocks.push(`
        <section class="console-section-block">
          <div class="console-section-header">
            <div class="console-section-title">
              <span class="console-sec-badge">${sec.badge}</span>
              <h3>${sec.label}</h3>
              <span class="console-sec-count">${items.length} juegos</span>
            </div>
            ${
              items.length > previewItems.length
                ? `<button type="button" class="btn-sec-see-all" data-brand="${brandKey}" data-select-console="${sec.key}">Ver los ${items.length} →</button>`
                : ""
            }
          </div>
          <div class="cards-grid">${cardsHtml}</div>
        </section>
      `);
    });

    if (htmlBlocks.length === 0) {
      countLabel.textContent = "0 coincidencias";
      container.innerHTML = `
        <div class="cards-grid">
          <article class="product-card" style="grid-column: 1 / -1; text-align: center;">
            <h3>¿Buscas "${state.search}"?</h3>
            <p class="card-sub">Escríbenos por WhatsApp y te cotizamos cualquier título al instante.</p>
            <div>
              <button type="button" class="btn-primary-inline js-ask-brand-missing" data-q="${state.search}" data-con="${brandKey}">
                Consultar "${state.search}" por WhatsApp
              </button>
            </div>
          </article>
        </div>
      `;
      return;
    }

    countLabel.textContent = q
      ? `${totalCount} coincidencia(s) agrupadas por consola`
      : `${sections.length} secciones (${totalCount} títulos disponibles)`;
    container.innerHTML = htmlBlocks.join("");
  }

  function renderAllBrands() {
    renderBrand("playstation");
    renderBrand("xbox");
    renderBrand("nintendo");
  }

  function renderRecargas() {
    const grid = document.getElementById("recargas-grid");
    grid.innerHTML = data.recargas
      .map((item) => {
        const optionsHtml = item.opciones
          .map((opt, idx) => {
            const mainP = formatDisplayPrice(opt.precio);
            const subP = formatSecondaryPrice(opt.precio);
            return `
            <div class="option-row">
              <span class="opt-label">${opt.etiqueta}</span>
              <div class="opt-right">
                <div class="price-stack">
                  <span class="opt-price">${mainP}</span>
                  ${subP ? `<span class="opt-price-sub">${subP}</span>` : ""}
                </div>
                <button type="button" class="btn-add" data-add-type="recarga" data-id="${item.id}" data-idx="${idx}">
                  + Pedir
                </button>
              </div>
            </div>
          `;
          })
          .join("");

        let coverHtml = "";
        if (item.imagen && item.imagenSecundaria) {
          coverHtml = `
            <div class="game-cover-wrap recarga-cover-wrap dual-cover-wrap">
              <div class="dual-cover-grid">
                <img src="${item.imagen}" alt="${item.titulo} 1" class="dual-img" loading="lazy" />
                <img src="${item.imagenSecundaria}" alt="${item.titulo} 2" class="dual-img" loading="lazy" />
              </div>
              <span class="card-badge floating-badge">${item.badge}</span>
              <div class="floating-platforms"><span class="plat-tag">${item.categoria}</span></div>
            </div>
          `;
        } else if (item.imagen) {
          const extraClass = item.modoPortada === "landscape" ? "cover-landscape" : "";
          coverHtml = `
            <div class="game-cover-wrap recarga-cover-wrap ${extraClass}" style="--cover-bg: url('${item.imagen}')">
              <img
                src="${item.imagen}"
                alt="Portada de ${item.titulo}"
                class="game-cover-img recarga-cover-img"
                loading="lazy"
                onerror="this.parentElement.classList.add('cover-fallback'); this.remove();"
              />
              <span class="card-badge floating-badge">${item.badge}</span>
              <div class="floating-platforms"><span class="plat-tag">${item.categoria}</span></div>
            </div>
          `;
        } else {
          coverHtml = `
            <div class="game-cover-wrap recarga-cover-wrap cover-fallback">
              <span class="card-badge floating-badge">${item.badge}</span>
              <div class="floating-platforms"><span class="plat-tag">${item.categoria}</span></div>
            </div>
          `;
        }

        return `
          <article class="product-card game-card">
            <div>
              ${coverHtml}
              <div class="game-card-body">
                <h3>${item.titulo}</h3>
                <p class="card-sub">${item.descripcion}</p>
              </div>
            </div>
            <div class="options-list game-options">${optionsHtml}</div>
          </article>
        `;
      })
      .join("");
  }

  function renderLiberacionYSoporte() {
    const libGrid = document.getElementById("liberacion-grid");
    if (libGrid && data.serviciosLiberacion) {
      libGrid.innerHTML = data.serviciosLiberacion
        .map(
          (lib, idx) => `
          <article class="liberacion-card">
            <div class="liberacion-main">
              <div class="card-top-meta">
                <span class="card-badge">${lib.badge}</span>
                <span class="card-icon">${lib.icono}</span>
              </div>
              <h3>${lib.consola}</h3>
              <p class="card-sub" style="margin-top: 6px;"><strong>✓ Incluye:</strong> ${lib.incluye}</p>
              <p class="card-sub" style="margin-top: 5px; color: #ffd7b5;"><strong>📌 Requisito:</strong> ${lib.requisitos}</p>
              ${lib.extras ? `<p class="card-sub" style="margin-top: 5px; color: #86efac;"><strong>➕ Adicionales:</strong> ${lib.extras}</p>` : ""}
              <div class="liberacion-actions">
                <button type="button" class="btn-primary-inline" data-lib-idx="${idx}" style="width: 100%;">
                  🔓 Agendar / Consultar (${lib.precio})
                </button>
              </div>
            </div>
            ${
              lib.imagen
                ? `<div class="liberacion-media">
                     <img src="${lib.imagen}" alt="${lib.consola}" loading="lazy" />
                   </div>`
                : ""
            }
          </article>
        `
        )
        .join("");

      libGrid.querySelectorAll("[data-lib-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = data.serviciosLiberacion[Number(btn.getAttribute("data-lib-idx"))];
          window.open(buildWaLink(item.mensajeWa), "_blank", "noopener");
        });
      });
    }

    const list = document.getElementById("soporte-list");
    list.innerHTML = data.serviciosSoporte
      .map(
        (srv, idx) => `
        <article class="service-item">
          <div class="service-header" style="justify-content: space-between; width: 100%; flex-wrap: wrap;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <span class="service-icon">${srv.icono}</span>
              <h3>${srv.titulo}</h3>
            </div>
            ${srv.badge ? `<span class="card-badge">${srv.badge}</span>` : ""}
          </div>
          <p>${srv.detalle}</p>
          <div>
            <button type="button" class="btn-secondary" data-srv-idx="${idx}">
              💬 Solicitar por WhatsApp
            </button>
          </div>
        </article>
      `
      )
      .join("");

    list.querySelectorAll("[data-srv-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const srv = data.serviciosSoporte[Number(btn.getAttribute("data-srv-idx"))];
        window.open(buildWaLink(srv.mensajeWa), "_blank", "noopener");
      });
    });
  }

  function computeCartTotals() {
    let usdTotal = 0;
    let hasConsultar = false;
    cart.forEach((it) => {
      const val = parseUsdAmount(it.precio);
      if (val !== null) {
        usdTotal += val;
      } else {
        hasConsultar = true;
      }
    });
    return {
      usdTotal,
      bsTotal: usdTotal * currentRateBs,
      hasConsultar
    };
  }

  function updatePaymentBoxVisibility() {
    const selected = document.getElementById("payment-method").value;
    const pmCard = document.getElementById("checkout-pm-card");
    const binanceCard = document.getElementById("checkout-binance-card");

    if (selected.toLowerCase().includes("pago móvil")) {
      pmCard.classList.remove("hidden");
      binanceCard.classList.add("hidden");
    } else if (selected.toLowerCase().includes("binance")) {
      pmCard.classList.add("hidden");
      binanceCard.classList.remove("hidden");
    } else {
      pmCard.classList.add("hidden");
      binanceCard.classList.add("hidden");
    }
  }

  function addToCart(nombreProducto, detalle, precio) {
    cart.push({ nombreProducto, detalle, precio });
    updateCartUI();
    showToast(`✓ Agregado: ${nombreProducto}`);
  }

  function updateCartUI() {
    const bar = document.getElementById("cart-bar");
    const countEl = document.getElementById("cart-count");
    const listEl = document.getElementById("cart-items-list");
    const subEl = document.getElementById("cart-summary-sub");
    const totalsBox = document.getElementById("cart-totals-box");

    if (cart.length === 0) {
      bar.classList.add("hidden");
      document.getElementById("cart-modal").classList.add("hidden");
      return;
    }

    const { usdTotal, bsTotal, hasConsultar } = computeCartTotals();
    bar.classList.remove("hidden");
    countEl.textContent = String(cart.length);

    if (usdTotal > 0) {
      subEl.textContent = `Total: $${usdTotal.toFixed(2)} USDT (${formatBs(bsTotal)})${hasConsultar ? " + cotizar" : ""}`;
      totalsBox.innerHTML = `
        <div class="totals-line">
          <span>Total en $ (Tasa USDT):</span>
          <strong>$${usdTotal.toFixed(2)}${hasConsultar ? " + ítem por consultar" : ""}</strong>
        </div>
        <div class="totals-line">
          <span>Cotización USDT hoy:</span>
          <span>${formatBs(currentRateBs)}</span>
        </div>
        <div class="totals-line totals-bs">
          <span>Total en Pago Móvil:</span>
          <strong>${formatBs(bsTotal)}</strong>
        </div>
      `;
    } else {
      subEl.textContent = `${cart.length} artículo(s) para cotizar en WhatsApp`;
      totalsBox.innerHTML = `
        <div class="totals-line">
          <span>Total:</span>
          <strong>Se confirmará disponibilidad y precio a tasa USDT por WhatsApp</strong>
        </div>
      `;
    }

    listEl.innerHTML = cart
      .map((item, index) => {
        const usdVal = parseUsdAmount(item.precio);
        const bsText = usdVal !== null ? ` USDT • ${formatBs(usdVal * currentRateBs)}` : "";
        return `
        <div class="cart-row">
          <div>
            <div class="cart-row-title">${item.nombreProducto}</div>
            <div class="cart-row-sub">${item.detalle} • ${item.precio}${bsText}</div>
          </div>
          <button type="button" class="btn-remove-item" data-remove="${index}">Quitar</button>
        </div>
      `;
      })
      .join("");

    listEl.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-remove"));
        cart.splice(idx, 1);
        updateCartUI();
      });
    });

    updatePaymentBoxVisibility();
  }

  function setupEvents() {
    // Currency toggle
    document.querySelectorAll(".curr-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".curr-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCurrency = btn.getAttribute("data-currency");
        renderAllBrands();
        renderRecargas();
      });
    });

    // Main Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.getAttribute("data-tab"));
      });
    });

    // Botones de navegación desde la pantalla de Inicio general
    document.querySelectorAll(".js-go-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetTab = btn.getAttribute("data-target-tab");
        if (targetTab) {
          switchTab(targetTab);
          window.scrollTo({ top: 180, behavior: "smooth" });
        }
      });
    });

    // Brand search inputs
    document.querySelectorAll(".brand-search-input").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        const b = inp.getAttribute("data-brand");
        brandState[b].search = e.target.value;
        brandState[b].limit = 24;
        renderBrand(b);
      });
    });

    // Brand console filter pills
    document.querySelectorAll("[data-brand-filters]").forEach((bar) => {
      bar.addEventListener("click", (e) => {
        const pill = e.target.closest(".pill-btn");
        if (!pill) return;
        const b = pill.getAttribute("data-brand");
        const con = pill.getAttribute("data-console");
        bar.querySelectorAll(".pill-btn").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        brandState[b].console = con;
        brandState[b].limit = 24;
        renderBrand(b);
      });
    });

    // Load more buttons
    document.querySelectorAll("[data-loadmore-brand]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = btn.getAttribute("data-loadmore-brand");
        brandState[b].limit += 24;
        renderBrand(b);
      });
    });

    // Payment method change
    document.getElementById("payment-method").addEventListener("change", updatePaymentBoxVisibility);

    // Delegated clicks
    document.body.addEventListener("click", (e) => {
      const secBtn = e.target.closest("[data-select-console]");
      if (secBtn) {
        const b = secBtn.getAttribute("data-brand");
        const target = secBtn.getAttribute("data-select-console");
        brandState[b].console = target;
        brandState[b].limit = 24;
        const filterBar = document.getElementById(`filters-${b}`);
        if (filterBar) {
          filterBar.querySelectorAll(".pill-btn").forEach((p) => {
            p.classList.toggle("active", p.getAttribute("data-console") === target);
          });
          filterBar.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        renderBrand(b);
        return;
      }

      const askBtn = e.target.closest(".js-ask-brand-missing");
      if (askBtn) {
        const q = askBtn.getAttribute("data-q");
        const con = askBtn.getAttribute("data-con");
        window.open(
          buildWaLink(`Hola Hernanbot! Estoy buscando el juego "${q}" (${con}). ¿Lo tienen disponible?`),
          "_blank",
          "noopener"
        );
        return;
      }

      const addBtn = e.target.closest(".btn-add");
      if (addBtn) {
        const type = addBtn.getAttribute("data-add-type");
        const id = addBtn.getAttribute("data-id");
        const idx = Number(addBtn.getAttribute("data-idx"));

        if (type === "clasico") {
          const item = allConsolesCatalog.find((c) => c.id === id);
          const secCon = addBtn.getAttribute("data-console");
          const mods = buildClassicModalidades(item, secCon);
          const mod = mods[idx];
          if (mod) addToCart(item.titulo, mod.tipo, mod.precio);
        } else if (type === "recarga") {
          const item = data.recargas.find((r) => r.id === id);
          const opt = item.opciones[idx];
          addToCart(item.titulo, opt.etiqueta, opt.precio);
        } else if (type === "juego") {
          const juego = data.juegos.find((j) => j.id === id);
          const mod = juego.modalidades[idx];
          addToCart(juego.titulo, mod.tipo, mod.precio);
        }
        return;
      }

      const copyBtn = e.target.closest("[data-copy-val]");
      if (copyBtn) {
        const val = copyBtn.getAttribute("data-copy-val");
        copyText(val, val);
      }
    });

    // Copy All Pago Móvil
    const pm = data.tienda.pagoMovil;
    const pegadoRapido = `${pm.bancoCodigo} ${pm.telefonoCopiar} ${pm.cedulaCopiar}`;

    document.getElementById("btn-copy-pm-checkout").addEventListener("click", () => {
      const { bsTotal } = computeCartTotals();
      const textToCopy = bsTotal > 0 ? `${pegadoRapido} ${bsTotal.toFixed(2)}` : pegadoRapido;
      copyText(textToCopy, "Datos de Pago Móvil");
    });

    document.getElementById("btn-copy-pm-modal").addEventListener("click", () => {
      copyText(pegadoRapido, "0102 04124262568 29958255");
    });

    // Modals
    document.getElementById("btn-open-pagomovil").addEventListener("click", () => {
      document.getElementById("pm-modal").classList.remove("hidden");
    });

    document.getElementById("btn-close-pm-modal").addEventListener("click", () => {
      document.getElementById("pm-modal").classList.add("hidden");
    });

    // Panel Exclusivo de Empleados (con PIN y acceso por #empleado)
    const empModal = document.getElementById("employee-modal");
    const empLock = document.getElementById("emp-lock-screen");
    const empDash = document.getElementById("emp-dashboard");
    const empPinInput = document.getElementById("emp-pin-input");
    const empPinErr = document.getElementById("emp-pin-error");

    function openEmployeePanel() {
      empModal.classList.remove("hidden");
      if (sessionStorage.getItem("hb_emp_unlocked") === "1") {
        empLock.classList.add("hidden");
        empDash.classList.remove("hidden");
      } else {
        empLock.classList.remove("hidden");
        empDash.classList.add("hidden");
        empPinErr.classList.add("hidden");
        empPinInput.value = "";
        setTimeout(() => empPinInput.focus(), 50);
      }
    }

    function tryUnlockEmployee() {
      const expectedPin = String(data.tienda.pinEmpleado || "2026");
      if (empPinInput.value.trim() === expectedPin) {
        sessionStorage.setItem("hb_emp_unlocked", "1");
        empPinErr.classList.add("hidden");
        empLock.classList.add("hidden");
        empDash.classList.remove("hidden");
      } else {
        empPinErr.classList.remove("hidden");
      }
    }

    document.getElementById("btn-open-employee-panel").addEventListener("click", openEmployeePanel);
    document.getElementById("btn-close-emp-modal").addEventListener("click", () => {
      empModal.classList.add("hidden");
    });
    document.getElementById("btn-emp-unlock").addEventListener("click", tryUnlockEmployee);
    empPinInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") tryUnlockEmployee();
    });

    if (window.location.hash === "#empleado") {
      openEmployeePanel();
    }

    // Calculadora rápida de empleado
    const empCalcInput = document.getElementById("emp-calc-usd");
    const empCalcBs = document.getElementById("emp-calc-bs");
    empCalcInput.addEventListener("input", () => {
      const val = parseFloat(empCalcInput.value);
      empCalcBs.textContent = !isNaN(val) && val > 0 ? formatBs(val * currentRateBs) : "Bs. 0,00";
    });

    // Plantillas rápidas de entrega para WhatsApp
    const empTemplates = {
      codigo:
        "✅ ¡Pago verificado! Aquí tienes tu código digital de *HERNANBOT*:\n\n🔑 Código: [PEGAR_CODIGO_AQUI]\n\n¡Gracias por tu compra! Recuerda que somos tienda física en Ejido (C.C. Matriz Plaza, Piso 1, Local 27) 🎮",
      recarga:
        "✅ ¡Recarga completada con éxito en *HERNANBOT*!\n\n🆔 ID recargado: [ID_JUGADOR]\n💎 Paquete: [PAQUETE]\n\nRevisa dentro del juego, ya debe reflejarse al instante. ¡Gracias por confiar en nosotros! 🚀",
      ps:
        "✅ ¡Tu juego digital de PlayStation está listo en *HERNANBOT*! 🎮\n\n📧 Correo: [CORREO]\n🔑 Clave: [CLAVE]\n\n⚠️ Importante: Inicia sesión agregando un nuevo usuario en tu consola, activa según tu modalidad (Primaria/Secundaria) y no cambies los datos de la cuenta para mantener la garantía de tienda física."
    };

    document.querySelectorAll(".js-emp-copy-tpl").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-tpl");
        if (empTemplates[key]) {
          copyText(empTemplates[key], "Plantilla de entrega");
        }
      });
    });

    const recargaIdInput = document.getElementById("recarga-player-id");
    const checkoutIdInput = document.getElementById("checkout-player-id");
    if (recargaIdInput && checkoutIdInput) {
      recargaIdInput.addEventListener("input", () => {
        checkoutIdInput.value = recargaIdInput.value;
      });
      checkoutIdInput.addEventListener("input", () => {
        recargaIdInput.value = checkoutIdInput.value;
      });
    }

    document.getElementById("btn-open-cart").addEventListener("click", () => {
      if (recargaIdInput && checkoutIdInput && recargaIdInput.value.trim()) {
        checkoutIdInput.value = recargaIdInput.value.trim();
      }
      updatePaymentBoxVisibility();
      document.getElementById("cart-modal").classList.remove("hidden");
    });

    document.getElementById("btn-close-cart").addEventListener("click", () => {
      document.getElementById("cart-modal").classList.add("hidden");
    });

    document.getElementById("btn-clear-cart").addEventListener("click", () => {
      cart.length = 0;
      updateCartUI();
    });

    document.getElementById("btn-send-wa").addEventListener("click", () => {
      if (cart.length === 0) return;
      const metodo = document.getElementById("payment-method").value;
      const playerId = (checkoutIdInput ? checkoutIdInput.value : "").trim() || (recargaIdInput ? recargaIdInput.value : "").trim();
      const nota = document.getElementById("customer-name").value.trim();
      const { usdTotal, bsTotal, hasConsultar } = computeCartTotals();

      const lines = [
        "Hola *HERNANBOT*! 🎮 Quiero realizar este pedido desde tu Catálogo Web:",
        ""
      ];
      cart.forEach((it, i) => {
        const pSuffix = parseUsdAmount(it.precio) !== null ? `${it.precio} USDT` : it.precio;
        lines.push(`${i + 1}. *${it.nombreProducto}* — ${it.detalle} (${pSuffix})`);
      });
      lines.push("");
      if (usdTotal > 0) {
        lines.push(`💵 *Total ($ a Tasa USDT):* $${usdTotal.toFixed(2)}${hasConsultar ? " (+ ítem por cotizar)" : ""}`);
        if (metodo.toLowerCase().includes("pago móvil")) {
          lines.push(`📊 *Tasa USDT aplicada:* ${formatBs(currentRateBs)}`);
          lines.push(`🇻🇪 *Total Pago Móvil:* ${formatBs(bsTotal)}`);
        }
      }
      lines.push(`💳 *Método de pago:* ${metodo}`);
      if (playerId) {
        lines.push(`🎮 *ID de Jugador (Recarga):* ${playerId}`);
      }
      if (nota) {
        lines.push(`👤 *Datos / Consola / Ref:* ${nota}`);
      }
      lines.push("");
      lines.push("Quedo atento para concretar el pedido 🚀");

      window.open(buildWaLink(lines.join("\n")), "_blank", "noopener");
    });
  }

  updateStoreStatus();
  initStaticLinks();
  renderAllBrands();
  renderRecargas();
  renderLiberacionYSoporte();
  setupEvents();
  initExchangeRate();
})();
