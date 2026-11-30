(function () {
  const data = window.HERNANBOT_DATA;
  const cart = [];
  let selectedPlatform = "TODOS";
  let searchQuery = "";
  let selectedClassicConsole = "TODOS";
  let classicSearchQuery = "";
  let classicVisibleLimit = 24;
  let activeCurrency = "USD"; // "USD" o "VES"
  let currentRateBs = data.tienda.tasaConfig.tasaRespaldoUsdtBs || 1090;

  // Fusiona el Top curado local + los 726 títulos de Vandal sin duplicados
  const allConsolesCatalog = (function buildUnifiedCatalog() {
    const baseList = (data.catalogoConsolasTienda || []).map((item) => ({ ...item, consolas: [...item.consolas] }));
    const vandalList = window.HERNANBOT_VANDAL_GAMES || [];
    const seenMap = new Map();

    const norm = (t) =>
      String(t || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, "");

    baseList.forEach((item) => {
      seenMap.set(norm(item.titulo), item);
    });

    vandalList.forEach((vItem) => {
      const k = norm(vItem.titulo);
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

  // Orden exacto de secciones de consolas solicitado
  const CONSOLE_SECTIONS = [
    { key: "PS2", label: "PlayStation 2 (PS2)", badge: "💿 Sony PS2", icon: "🎮" },
    { key: "PS3", label: "PlayStation 3 (PS3)", badge: "⚡ Sony PS3", icon: "🎮" },
    { key: "PSP", label: "PlayStation Portable (PSP)", badge: "🚀 Portátil PSP", icon: "🔋" },
    { key: "Xbox 360", label: "Xbox 360", badge: "🟢 Microsoft 360", icon: "❎" },
    { key: "Wii", label: "Nintendo Wii", badge: "🎯 Nintendo Wii", icon: "🕹️" },
    { key: "DS", label: "Nintendo DS", badge: "📱 Nintendo DS", icon: "👾" },
    { key: "3DS", label: "Nintendo 3DS", badge: "✨ Nintendo 3DS", icon: "👾" },
    { key: "Switch", label: "Nintendo Switch", badge: "🍄 Nintendo Switch", icon: "🔥" }
  ];

  // Construye las opciones de compra para cada juego clásico/Switch según la consola de su sección
  function buildClassicModalidades(item, targetConsole) {
    const tarifas = data.tienda.tarifasTiendaClasicos;
    const focusConsole =
      targetConsole ||
      (selectedClassicConsole !== "TODOS" && item.consolas.includes(selectedClassicConsole)
        ? selectedClassicConsole
        : null);

    const cons = focusConsole ? [focusConsole] : item.consolas;

    const opciones = [];
    const retroSet = ["PS2", "Wii", "PSP", "DS"];
    const hdSet = ["Xbox 360", "PS3", "3DS"];

    const retroMatches = cons.filter((c) => retroSet.includes(c));
    const hdMatches = cons.filter((c) => hdSet.includes(c));
    const hasSwitch = cons.includes("Switch");

    if (retroMatches.length > 0) {
      opciones.push({
        tipo: `Digital en Tienda (${retroMatches.join(" / ")})`,
        precio: tarifas.retroDigital
      });
    }
    if (hdMatches.length > 0) {
      opciones.push({
        tipo: `Digital en Tienda (${hdMatches.join(" / ")})`,
        precio: tarifas.hdDigital
      });
    }
    if (hasSwitch) {
      opciones.push({
        tipo: "Digital en Tienda (Switch)",
        precio: tarifas.switchDigital
      });
    }
    if (item.fisico) {
      const targetLabel = focusConsole ? ` (${focusConsole})` : "";
      opciones.push({
        tipo: `Formato Físico${targetLabel}`,
        precio: tarifas.fisicoPrecio
      });
    }

    return opciones;
  }

  // Consulta directa de Tasa USDT en Binance P2P (vía CriptoYa con respaldo DolarApi)
  async function initExchangeRate() {
    const indicator = document.getElementById("rate-indicator");
    const cfg = data.tienda.tasaConfig;
    const extraBs = Number(cfg.recargoSeguridadBs) || 0;

    if (!cfg.usarTasaUsdtEnVivo) {
      currentRateBs = cfg.tasaRespaldoUsdtBs + extraBs;
      indicator.textContent = `⚡ Tasa USDT: ${formatBs(currentRateBs)}`;
      renderClasicos();
      renderRecargas();
      renderJuegos();
      updateCartUI();
      return;
    }

    let fetchedRate = null;

    try {
      const resCy = await fetch("https://criptoya.com/api/binancep2p/USDT/VES/1");
      if (resCy.ok) {
        const jsonCy = await resCy.json();
        const p2pBid = Number(jsonCy.totalBid || jsonCy.bid || jsonCy.ask);
        if (p2pBid > 0) {
          fetchedRate = p2pBid;
        }
      }
    } catch (_) {}

    if (!fetchedRate) {
      try {
        const resDa = await fetch("https://ve.dolarapi.com/v1/dolares");
        if (resDa.ok) {
          const list = await resDa.json();
          const par = list.find((item) => item.fuente === "paralelo");
          if (par && Number(par.promedio) > 0) {
            fetchedRate = Number(par.promedio);
          }
        }
      } catch (_) {}
    }

    if (fetchedRate && fetchedRate > 0) {
      currentRateBs = fetchedRate + extraBs;
    } else {
      currentRateBs = cfg.tasaRespaldoUsdtBs + extraBs;
    }

    indicator.textContent = `⚡ Tasa USDT: ${formatBs(currentRateBs)}`;
    renderClasicos();
    renderRecargas();
    renderJuegos();
    updateCartUI();
  }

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

    if (isOpen) {
      pill.classList.remove("status-closed");
      text.textContent = "Local Abierto en Ejido • Pedidos Online Activos";
    } else {
      pill.classList.add("status-closed");
      text.textContent = "Local cierra 7:00 PM • Recargas y WhatsApp Activos";
    }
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
      "Hola Hernanbot! Vengo desde tu catálogo en Instagram y quiero hacer una consulta 🎮"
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

    const jumpLib = document.getElementById("btn-jump-liberacion");
    if (jumpLib) {
      jumpLib.addEventListener("click", () => {
        switchTab("soporte");
        window.scrollTo({ top: 220, behavior: "smooth" });
      });
    }
  }

  function renderClassicCard(item, idx, sectionConsoleKey) {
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

  function renderClasicos() {
    const container = document.getElementById("clasicos-grid");
    const countLabel = document.getElementById("classic-results-count");
    const loadMoreWrap = document.getElementById("classic-load-more-wrap");
    const loadMoreBtn = document.getElementById("btn-load-more-classics");
    const q = classicSearchQuery.trim().toLowerCase();

    const sectionsToRender =
      selectedClassicConsole === "TODOS"
        ? CONSOLE_SECTIONS
        : CONSOLE_SECTIONS.filter((s) => s.key === selectedClassicConsole);

    // MODO 1: Una sola consola seleccionada (muestra todos sus juegos con paginación de 24)
    if (selectedClassicConsole !== "TODOS") {
      const sec = sectionsToRender[0];
      const filtered = allConsolesCatalog.filter((item) => {
        const matchesConsole = item.consolas.includes(sec.key);
        const matchesSearch =
          !q ||
          item.titulo.toLowerCase().includes(q) ||
          item.genero.toLowerCase().includes(q);
        return matchesConsole && matchesSearch;
      });

      const visibleItems = filtered.slice(0, classicVisibleLimit);
      countLabel.textContent = `Mostrando ${visibleItems.length} de ${filtered.length} título(s) de ${sec.label}`;

      if (filtered.length > classicVisibleLimit) {
        loadMoreWrap.classList.remove("hidden");
        loadMoreBtn.textContent = `⬇️ Cargar más títulos de ${sec.key} (${filtered.length - visibleItems.length} restantes)`;
      } else {
        loadMoreWrap.classList.add("hidden");
      }

      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="cards-grid">
            <article class="product-card" style="grid-column: 1 / -1; text-align: center;">
              <h3>¿Buscas "${classicSearchQuery}" para ${sec.label}?</h3>
              <p class="card-sub">¡En tienda manejamos miles de títulos digitales listos para instalar y pedidos en físico!</p>
              <div>
                <button type="button" class="btn-primary-inline" id="btn-ask-classic-missing">
                  Consultar "${classicSearchQuery}" por WhatsApp
                </button>
              </div>
            </article>
          </div>
        `;
        const btnMissing = document.getElementById("btn-ask-classic-missing");
        if (btnMissing) {
          btnMissing.addEventListener("click", () => {
            window.open(
              buildWaLink(
                `Hola Hernanbot! Estoy buscando el juego "${classicSearchQuery}" (${sec.key}) para instalar en tienda o en físico. ¿Lo tienen disponible?`
              ),
              "_blank",
              "noopener"
            );
          });
        }
        return;
      }

      container.innerHTML = `
        <div class="console-section-block">
          <div class="console-section-header">
            <div class="console-section-title">
              <span class="console-sec-badge">${sec.badge}</span>
              <h3>${sec.label}</h3>
            </div>
            <button type="button" class="btn-sec-back" data-select-console="TODOS">← Ver todas las secciones</button>
          </div>
          <div class="cards-grid">
            ${visibleItems.map((item, idx) => renderClassicCard(item, idx, sec.key)).join("")}
          </div>
        </div>
      `;
      return;
    }

    // MODO 2: Todas las secciones ordenadas (PS2 -> PS3 -> PSP -> Xbox 360 -> Wii -> DS -> 3DS -> Switch)
    loadMoreWrap.classList.add("hidden");
    let totalMatched = 0;
    const perSectionPreview = q ? 12 : 6;
    const sectionsHtml = [];

    sectionsToRender.forEach((sec) => {
      const items = allConsolesCatalog.filter((item) => {
        const matchesConsole = item.consolas.includes(sec.key);
        const matchesSearch =
          !q ||
          item.titulo.toLowerCase().includes(q) ||
          item.genero.toLowerCase().includes(q) ||
          sec.label.toLowerCase().includes(q);
        return matchesConsole && matchesSearch;
      });

      if (items.length === 0) return;
      totalMatched += items.length;
      const previewItems = items.slice(0, perSectionPreview);

      sectionsHtml.push(`
        <section class="console-section-block" id="sec-${sec.key.replace(/\s+/g, "-")}">
          <div class="console-section-header">
            <div class="console-section-title">
              <span class="console-sec-badge">${sec.badge}</span>
              <h3>${sec.label}</h3>
              <span class="console-sec-count">${items.length} juegos</span>
            </div>
            ${
              items.length > previewItems.length
                ? `<button type="button" class="btn-sec-see-all" data-select-console="${sec.key}">Ver los ${items.length} →</button>`
                : ""
            }
          </div>
          <div class="cards-grid">
            ${previewItems.map((item, idx) => renderClassicCard(item, idx, sec.key)).join("")}
          </div>
        </section>
      `);
    });

    if (sectionsHtml.length === 0) {
      countLabel.textContent = "0 coincidencias";
      container.innerHTML = `
        <div class="cards-grid">
          <article class="product-card" style="grid-column: 1 / -1; text-align: center;">
            <h3>¿Buscas "${classicSearchQuery}" para tu consola?</h3>
            <p class="card-sub">¡En tienda manejamos miles de títulos digitales listos para instalar y pedidos en físico!</p>
            <div>
              <button type="button" class="btn-primary-inline" id="btn-ask-classic-missing">
                Consultar "${classicSearchQuery}" por WhatsApp
              </button>
            </div>
          </article>
        </div>
      `;
      const btnMissing = document.getElementById("btn-ask-classic-missing");
      if (btnMissing) {
        btnMissing.addEventListener("click", () => {
          window.open(
            buildWaLink(
              `Hola Hernanbot! Estoy buscando el juego "${classicSearchQuery}" para instalar en tienda o en físico. ¿Lo tienen disponible?`
            ),
            "_blank",
            "noopener"
          );
        });
      }
      return;
    }

    countLabel.textContent = q
      ? `Resultados agrupados por consola (${totalMatched} coincidencias)`
      : `8 secciones por consola (${allConsolesCatalog.length} títulos totales • Top ${perSectionPreview} por sección)`;
    container.innerHTML = sectionsHtml.join("");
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

  function renderJuegos() {
    const grid = document.getElementById("juegos-grid");
    const filtered = data.juegos.filter((j) => {
      const matchesPlat =
        selectedPlatform === "TODOS" || j.plataformas.includes(selectedPlatform);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        j.titulo.toLowerCase().includes(q) ||
        j.genero.toLowerCase().includes(q) ||
        j.plataformas.some((p) => p.toLowerCase().includes(q));
      return matchesPlat && matchesSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <article class="product-card" style="grid-column: 1 / -1; text-align: center;">
          <h3>No encontramos "${searchQuery}" en pantalla, ¡pero seguro lo tenemos!</h3>
          <p class="card-sub">Escríbenos por WhatsApp y te cotizamos cualquier título digital al instante.</p>
          <div>
            <button type="button" class="btn-primary-inline" id="btn-ask-missing">
              Consultar "${searchQuery}" por WhatsApp
            </button>
          </div>
        </article>
      `;
      const btnAsk = document.getElementById("btn-ask-missing");
      if (btnAsk) {
        btnAsk.addEventListener("click", () => {
          window.open(
            buildWaLink(`Hola Hernanbot! Estoy buscando el juego digital "${searchQuery}" (${selectedPlatform}). ¿Lo tienen disponible?`),
            "_blank",
            "noopener"
          );
        });
      }
      return;
    }

    grid.innerHTML = filtered
      .map((juego) => {
        const plats = juego.plataformas
          .map((p) => `<span class="plat-tag">${p}</span>`)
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

        const coverHtml = juego.imagen
          ? `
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
          `
          : `
            <div class="game-cover-wrap cover-fallback">
              <span class="card-badge floating-badge">${juego.destacado}</span>
              <div class="floating-platforms">${plats}</div>
            </div>
          `;

        return `
          <article class="product-card game-card">
            <div>
              ${coverHtml}
              <div class="game-card-body">
                <h3>${juego.titulo}</h3>
                <p class="card-sub">${juego.genero}</p>
              </div>
            </div>
            <div class="options-list game-options">${mods}</div>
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
            <div>
              <div class="card-top-meta">
                <span class="card-badge">${lib.badge}</span>
                <span class="card-icon">${lib.icono}</span>
              </div>
              <h3>${lib.consola}</h3>
              <p class="card-sub" style="margin-top: 6px;">${lib.programas}</p>
            </div>
            <div class="liberacion-actions">
              <button type="button" class="btn-primary-inline" data-lib-idx="${idx}" style="width: 100%;">
                🔓 Cotizar Liberación / Programas
              </button>
            </div>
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
          <div class="service-header">
            <span class="service-icon">${srv.icono}</span>
            <h3>${srv.titulo}</h3>
          </div>
          <p>${srv.detalle}</p>
          <div>
            <button type="button" class="btn-secondary" data-srv-idx="${idx}">
              💬 Cotizar por WhatsApp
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
        renderClasicos();
        renderRecargas();
        renderJuegos();
      });
    });

    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.getAttribute("data-tab"));
      });
    });

    // Classic console search & filter pills
    document.getElementById("classic-search").addEventListener("input", (e) => {
      classicSearchQuery = e.target.value;
      classicVisibleLimit = 24;
      renderClasicos();
    });

    document.getElementById("classic-filters").addEventListener("click", (e) => {
      const btn = e.target.closest(".pill-btn");
      if (!btn) return;
      document
        .querySelectorAll("#classic-filters .pill-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedClassicConsole = btn.getAttribute("data-classic-console");
      classicVisibleLimit = 24;
      renderClasicos();
    });

    document.getElementById("btn-load-more-classics").addEventListener("click", () => {
      classicVisibleLimit += 24;
      renderClasicos();
    });

    // Online Games search & filter pills
    document.getElementById("game-search").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderJuegos();
    });

    document.getElementById("platform-filters").addEventListener("click", (e) => {
      const btn = e.target.closest(".pill-btn");
      if (!btn) return;
      document
        .querySelectorAll("#platform-filters .pill-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedPlatform = btn.getAttribute("data-platform");
      renderJuegos();
    });

    // Payment method change
    document.getElementById("payment-method").addEventListener("change", updatePaymentBoxVisibility);

    // Delegated clicks (Add to cart + Section shortcuts + Copy buttons)
    document.body.addEventListener("click", (e) => {
      const secBtn = e.target.closest("[data-select-console]");
      if (secBtn) {
        const target = secBtn.getAttribute("data-select-console");
        selectedClassicConsole = target;
        classicVisibleLimit = 24;
        document
          .querySelectorAll("#classic-filters .pill-btn")
          .forEach((b) =>
            b.classList.toggle("active", b.getAttribute("data-classic-console") === target)
          );
        renderClasicos();
        document.getElementById("classic-filters").scrollIntoView({ behavior: "smooth", block: "nearest" });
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
          if (mod) {
            addToCart(item.titulo, mod.tipo, mod.precio);
          }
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
      const textToCopy =
        bsTotal > 0 ? `${pegadoRapido} ${bsTotal.toFixed(2)}` : pegadoRapido;
      copyText(textToCopy, "Datos de Pago Móvil");
    });

    document.getElementById("btn-copy-pm-modal").addEventListener("click", () => {
      copyText(pegadoRapido, "0102 04124262568 29958255");
    });

    // Pago Móvil standalone modal
    document.getElementById("btn-open-pagomovil").addEventListener("click", () => {
      document.getElementById("pm-modal").classList.remove("hidden");
    });

    document.getElementById("btn-close-pm-modal").addEventListener("click", () => {
      document.getElementById("pm-modal").classList.add("hidden");
    });

    // Cart Modal controls
    document.getElementById("btn-open-cart").addEventListener("click", () => {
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
  renderClasicos();
  renderRecargas();
  renderJuegos();
  renderLiberacionYSoporte();
  setupEvents();
  initExchangeRate();
})();
