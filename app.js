document.addEventListener("DOMContentLoaded", () => {
  /* ========================================
   CART STATE
======================================== */

  let cart = JSON.parse(localStorage.getItem("tsg-cart")) || [];

  const loadCart = () => {
    cart = JSON.parse(localStorage.getItem("tsg-cart")) || [];
  };

  const normalizeCart = () => {
    const cleanCart = [];

    cart.forEach((item) => {
      if (!item.id || !item.name || !item.price || !item.quantity) {
        return;
      }

      const existingItem = cleanCart.find((product) => product.id === item.id);

      if (existingItem) {
        existingItem.quantity += Number(item.quantity);
      } else {
        cleanCart.push({
          ...item,
          price: Number(item.price),
          quantity: Number(item.quantity),
        });
      }
    });

    cart = cleanCart;
  };

  cart = cart.filter((item) => item.id && item.name && item.price && item.quantity > 0);

  const saveCart = () => {
    normalizeCart();

    localStorage.setItem("tsg-cart", JSON.stringify(cart));
  };

  saveCart();

  const addToCart = (product) => {
    loadCart();
    normalizeCart();

    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {
      existingProduct.quantity = Number(existingProduct.quantity) + 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    saveCart();
    renderMiniCart();
    renderCartPage();
    updateCartTotals();
    updateCartCount();
    renderCheckoutItems();
  };

  function updateCartTotals() {
    const cart = JSON.parse(localStorage.getItem("tsg-cart")) || [];

    const subtotal = cart.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    const total = subtotal;

    const subtotalEl = document.getElementById("cart-subtotal");
    const totalEl = document.getElementById("cart-total");

    if (subtotalEl) {
      subtotalEl.textContent = `€${subtotal.toFixed(2)}`;
    }

    if (totalEl) {
      totalEl.textContent = `€${total.toFixed(2)}`;
    }
  }

  function updateCartCount() {
    const countElements = document.querySelectorAll(".tsg-cart-count");

    const totalItems = cart.reduce((sum, item) => {
      return sum + item.quantity;
    }, 0);

    countElements.forEach((element) => {
      element.textContent = totalItems;
    });
  }

  const renderMiniCart = () => {
    const minicartBody = document.querySelector(".tsg-minicart-body");

    const minicartTotal = document.querySelector(".tsg-minicart-total span:last-child");

    if (!minicartBody || !minicartTotal) {
      return;
    }

    minicartBody.innerHTML = "";

    if (cart.length === 0) {
      minicartBody.innerHTML = `
      <p class="tsg-minicart-empty">
        Il carrello è vuoto.
      </p>
    `;

      minicartTotal.textContent = "€0";

      return;
    }

    let total = 0;

    cart.forEach((item) => {
      total += item.price * item.quantity;

      minicartBody.innerHTML += `
      <div class="tsg-minicart-item">

        <img src="${item.image}" alt="">

        <div>
          <div class="tsg-minicart-title">
            ${item.name}
          </div>

          <div class="tsg-minicart-meta">
            Quantità: ${item.quantity}
          </div>
        </div>

        <div>
          <div class="tsg-minicart-price">
            €${item.price * item.quantity}
          </div>

          <button
            class="tsg-minicart-remove"
            data-id="${item.id}"
          >
            ×
          </button>
        </div>

      </div>
    `;
    });

    minicartTotal.textContent = `€${total}`;
  };

  const renderCartPage = () => {
    const cartList = document.querySelector(".tsg-cart-list");

    if (!cartList) {
      return;
    }

    cartList.innerHTML = "";

    if (cart.length === 0) {
      cartList.innerHTML = `
      <div class="tsg-cart-empty">
        <h2>Il carrello è vuoto</h2>
        <p>Aggiungi un prodotto per continuare.</p>
      </div>
    `;

      return;
    }

    cart.forEach((item) => {
      cartList.innerHTML += `
      <article class="tsg-cart-item">

        <div class="tsg-cart-image">
          <img src="${item.image}" alt="">
        </div>

        <div>
          <h3 class="tsg-cart-title">
            ${item.name}
          </h3>

          <div class="tsg-cart-meta">
            SKU: ${item.id}
          </div>

          <div class="tsg-cart-actions">
            <div class="tsg-qty">
              <button class="tsg-cart-minus" data-id="${item.id}">-</button>
              <span>${item.quantity}</span>
              <button class="tsg-cart-plus" data-id="${item.id}">+</button>
            </div>

            <button class="tsg-remove" data-id="${item.id}">
              Rimuovi
            </button>
          </div>
        </div>

        <div class="tsg-cart-price">
          €${item.price * item.quantity}
        </div>

      </article>
    `;
    });
  };

  const renderCheckoutItems = () => {
    const checkoutItems = document.querySelector(".tsg-checkout-items");

    if (!checkoutItems) {
      return;
    }

    checkoutItems.innerHTML = "";

    if (cart.length === 0) {
      checkoutItems.innerHTML = `
      <div class="tsg-cart-empty">
        <h2>Carrello vuoto</h2>
        <p>Torna al carrello per aggiungere prodotti.</p>
      </div>
    `;

      return;
    }

    cart.forEach((item) => {
      checkoutItems.innerHTML += `
      <div class="tsg-order-item">
        <img src="${item.image}" alt="">

        <div>
          <div class="tsg-order-name">
            ${item.name}
          </div>

          <div class="tsg-order-meta">
            Quantità: ${item.quantity}
          </div>
        </div>

        <strong>
          €${item.price * item.quantity}
        </strong>
      </div>
    `;

      const subtotal = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
      }, 0);

      const checkoutSubtotal = document.getElementById("checkout-subtotal");

      const checkoutTotal = document.getElementById("checkout-total");

      if (checkoutSubtotal) {
        checkoutSubtotal.textContent = `€${subtotal.toFixed(2)}`;
      }

      if (checkoutTotal) {
        checkoutTotal.textContent = `€${subtotal.toFixed(2)}`;
      }
    });
  };

  const revealElements = document.querySelectorAll(".tsg-reveal, .tsg-fade, .tsg-scale");

  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.9;

    revealElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;

      if (elementTop < triggerBottom) {
        element.classList.add("active");
      }
    });
  };

  revealOnScroll();

  window.addEventListener("scroll", revealOnScroll);

  /* ========================================
   MOBILE MENU
======================================== */

  const mobileToggle = document.querySelector(".tsg-mobile-toggle");

  const mobileMenu = document.querySelector(".tsg-mobile-menu");

  const mobileOverlay = document.querySelector(".tsg-mobile-overlay");

  const mobileClose = document.querySelector(".tsg-mobile-close");

  if (mobileToggle && mobileMenu && mobileOverlay && mobileClose) {
    const openMobileMenu = () => {
      mobileMenu.classList.add("active");

      mobileOverlay.classList.add("active");
    };

    const closeMobileMenu = () => {
      mobileMenu.classList.remove("active");

      mobileOverlay.classList.remove("active");
    };

    mobileToggle.addEventListener("click", openMobileMenu);

    mobileClose.addEventListener("click", closeMobileMenu);

    mobileOverlay.addEventListener("click", closeMobileMenu);
  }

  /* ========================================
   DARK MODE
======================================== */

  const themeToggle = document.querySelector(".tsg-theme-toggle");

  const savedTheme = localStorage.getItem("tsg-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("tsg-dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("tsg-dark");

      if (document.body.classList.contains("tsg-dark")) {
        localStorage.setItem("tsg-theme", "dark");
      } else {
        localStorage.setItem("tsg-theme", "light");
      }
    });
  }

  const header = document.querySelector(".tsg-header");

  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 40) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    });
  }

  const selectableOptions = document.querySelectorAll(".tsg-shipping-option, .tsg-payment-option");

  selectableOptions.forEach((option) => {
    option.addEventListener("click", () => {
      const groupName = option.querySelector("input").name;

      document.querySelectorAll(`input[name="${groupName}"]`).forEach((input) => {
        input.closest(".tsg-shipping-option, .tsg-payment-option").classList.remove("is-active");
      });

      option.classList.add("is-active");
    });
  });

  const confirmBtn = document.querySelector(".tsg-confirm-btn");

  if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
      confirmBtn.classList.add("loading");

      setTimeout(() => {
        confirmBtn.classList.remove("loading");

        confirmBtn.classList.add("success");

        confirmBtn.innerHTML = "✅ Ordine Confermato";
      }, 2200);
    });
  }

  /* ========================================
   SEARCH OVERLAY
======================================== */

  const searchWrap = document.querySelector(".tsg-search-wrap");
  const searchOverlay = document.querySelector(".tsg-search-overlay");
  const searchClose = document.querySelector(".tsg-search-close");
  const searchLiveInput = document.querySelector(".tsg-search-live-input");

  if (searchWrap && searchOverlay && searchClose) {
    searchWrap.addEventListener("click", () => {
      searchOverlay.classList.add("active");

      setTimeout(() => {
        if (searchLiveInput) {
          searchLiveInput.focus();
        }
      }, 200);
    });

    searchClose.addEventListener("click", () => {
      searchOverlay.classList.remove("active");
    });

    searchOverlay.addEventListener("click", (event) => {
      if (event.target === searchOverlay) {
        searchOverlay.classList.remove("active");
      }
    });
  }

  /* ========================================
   TOAST SYSTEM
======================================== */

  const createToast = (type, title, message) => {
    let container = document.querySelector(".tsg-toast-container");

    if (!container) {
      container = document.createElement("div");

      container.className = "tsg-toast-container";

      document.body.appendChild(container);
    }

    const toast = document.createElement("div");

    toast.className = `tsg-toast tsg-toast-${type}`;

    let icon = "🔔";

    if (type === "success") icon = "✅";
    if (type === "error") icon = "❌";
    if (type === "warning") icon = "⚠️";

    toast.innerHTML = `
  
    <div class="tsg-toast-icon">
      ${icon}
    </div>

    <div class="tsg-toast-content">

      <strong>
        ${title}
      </strong>

      <span>
        ${message}
      </span>

    </div>

  `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("tsg-toast-hide");

      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 3200);
  };

  const addCartButtons = document.querySelectorAll(".tsg-add-cart");

  addCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (!button.dataset.id || !button.dataset.name || !button.dataset.price) {
        return;
      }

      const productId = button.getAttribute("data-id");
      const productName = button.getAttribute("data-name");
      const productPrice = button.getAttribute("data-price");
      const productImage = button.getAttribute("data-image");

      if (!productId || !productName || !productPrice) {
        createToast(
          "error",
          "Prodotto non configurato",
          "Questo bottone non ha ancora i dati prodotto."
        );

        return;
      }

      const product = {
        id: productId,
        name: productName,
        price: Number(productPrice),
        image: productImage || "https://placehold.co/120x120",
        quantity: 1,
      };

      addToCart(product);

      createToast("success", "Prodotto aggiunto", `${product.name} è stato aggiunto al carrello.`);
    });
  });

  const wishlistRemoveButtons = document.querySelectorAll(".tsg-wishlist-remove");

  const wishlistGrid = document.querySelector(".tsg-wishlist-page .tsg-grid");

  const wishlistEmpty = document.querySelector(".tsg-wishlist-empty");

  wishlistRemoveButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".tsg-product-card");

      card.style.opacity = "0";

      card.style.transform = "scale(.9)";

      setTimeout(() => {
        card.remove();

        createToast("warning", "Prodotto rimosso", "Il prodotto è stato rimosso dalla wishlist.");

        const remainingCards = document.querySelectorAll(".tsg-wishlist-page .tsg-product-card");

        if (remainingCards.length === 0 && wishlistEmpty) {
          wishlistEmpty.classList.add("active");
        }
      }, 250);
    });
  });

  /* ========================================
   MINICART
======================================== */

  const cartToggle = document.querySelector(".tsg-cart-toggle");

  const minicart = document.querySelector(".tsg-minicart");

  const minicartOverlay = document.querySelector(".tsg-minicart-overlay");

  const minicartClose = document.querySelector(".tsg-minicart-close");

  const openMinicart = () => {
    if (minicart && minicartOverlay) {
      minicart.classList.add("active");

      minicartOverlay.classList.add("active");
    }
  };

  const closeMinicart = () => {
    if (minicart && minicartOverlay) {
      minicart.classList.remove("active");

      minicartOverlay.classList.remove("active");
    }
  };

  if (cartToggle) {
    cartToggle.addEventListener("click", openMinicart);
  }

  if (minicartClose) {
    minicartClose.addEventListener("click", closeMinicart);
  }

  if (minicartOverlay) {
    minicartOverlay.addEventListener("click", closeMinicart);
  }

  /* ========================================
   PRODUCT GALLERY
======================================== */

  const productThumbs = document.querySelectorAll(".tsg-thumb");
  const mainProductImage = document.querySelector(".tsg-main-product-image");

  if (productThumbs.length && mainProductImage) {
    productThumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const newImage = thumb.dataset.image;

        productThumbs.forEach((item) => {
          item.classList.remove("is-active");
        });

        thumb.classList.add("is-active");

        mainProductImage.classList.add("is-changing");

        setTimeout(() => {
          mainProductImage.src = newImage;

          mainProductImage.classList.remove("is-changing");
        }, 180);
      });
    });
  }

  /* ========================================
   PRODUCT TABS
======================================== */

  const productTabs = document.querySelectorAll(".tsg-tab");

  const tabPanels = document.querySelectorAll(".tsg-tab-panel");

  productTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;

      productTabs.forEach((item) => {
        item.classList.remove("is-active");
      });

      tabPanels.forEach((panel) => {
        panel.classList.remove("is-active");
      });

      tab.classList.add("is-active");

      document.querySelector(`[data-panel="${target}"]`).classList.add("is-active");
    });
  });

  /* ========================================
   CATEGORY VIEW
======================================== */

  const viewButtons = document.querySelectorAll(".tsg-view-btn");

  const categoryCards = document.querySelectorAll(".tsg-category-products .tsg-product-card");

  viewButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      viewButtons.forEach((btn) => {
        btn.classList.remove("is-active");
      });

      button.classList.add("is-active");

      if (index === 1) {
        categoryCards.forEach((card) => {
          card.classList.add("is-list");
        });
      } else {
        categoryCards.forEach((card) => {
          card.classList.remove("is-list");
        });
      }
    });
  });

  /* ========================================
   CATEGORY FILTERS
======================================== */

  const mobileFiltersToggle = document.querySelector(".tsg-mobile-filters-toggle");

  const filtersSidebar = document.querySelector(".tsg-filters");

  if (mobileFiltersToggle && filtersSidebar) {
    mobileFiltersToggle.addEventListener("click", () => {
      const isOpen = filtersSidebar.classList.toggle("is-open");

      mobileFiltersToggle.classList.toggle("is-active", isOpen);

      mobileFiltersToggle.setAttribute("aria-expanded", isOpen);

      mobileFiltersToggle.textContent = isOpen ? "Nascondi filtri" : "Mostra filtri";
    });
  }

  const filterResetButtons = document.querySelectorAll(".tsg-filter-reset");

  const filterOptions = document.querySelectorAll(".tsg-filter-option");

  const categoryEmpty = document.querySelector(".tsg-category-empty");

  const categoryProducts = document.querySelector(".tsg-category-products");

  filterOptions.forEach((option) => {
    option.addEventListener("click", () => {
      option.classList.toggle("is-active");

      if (window.innerWidth <= 768 && filtersSidebar && mobileFiltersToggle) {
        filtersSidebar.classList.remove("is-open");

        mobileFiltersToggle.classList.remove("is-active");

        mobileFiltersToggle.setAttribute("aria-expanded", "false");

        mobileFiltersToggle.textContent = "Mostra filtri";
      }
    });
  });

  filterResetButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterOptions.forEach((option) => {
        option.classList.remove("is-active");
      });

      if (categoryEmpty && categoryProducts) {
        categoryEmpty.classList.remove("is-active");
        categoryProducts.style.display = "";
      }

      if (filtersSidebar && mobileFiltersToggle) {
        filtersSidebar.classList.remove("is-open");
        mobileFiltersToggle.classList.remove("is-active");
        mobileFiltersToggle.setAttribute("aria-expanded", "false");
        mobileFiltersToggle.textContent = "Mostra filtri";
      }

      createToast("warning", "Filtri resettati", "Tutti i filtri sono stati rimossi.");
    });
  });

  /* ========================================
   LIVE SEARCH
======================================== */

  const searchTags = document.querySelectorAll(".tsg-search-tag");
  const searchResults = document.querySelectorAll(".tsg-search-result");
  const searchEmpty = document.querySelector(".tsg-search-empty");

  searchTags.forEach((tag) => {
    tag.addEventListener("click", () => {
      if (searchLiveInput) {
        searchLiveInput.value = tag.textContent.trim();
        searchLiveInput.dispatchEvent(new Event("input"));
      }
    });
  });

  if (searchLiveInput) {
    searchLiveInput.addEventListener("input", () => {
      const query = searchLiveInput.value.toLowerCase().trim();
      let visibleCount = 0;

      searchResults.forEach((result) => {
        const text = result.textContent.toLowerCase();

        if (text.includes(query)) {
          result.style.display = "grid";
          visibleCount++;
        } else {
          result.style.display = "none";
        }
      });

      if (searchEmpty) {
        searchEmpty.classList.toggle("active", visibleCount === 0);
      }
    });
  }

  document.addEventListener("click", (event) => {
    if (event.target.classList.contains("tsg-minicart-remove")) {
      const productId = event.target.dataset.id;

      cart = cart.filter((item) => item.id !== productId);

      saveCart();
      renderMiniCart();
      renderCartPage();
      updateCartTotals();
      updateCartCount();
      renderCheckoutItems();

      createToast("warning", "Prodotto rimosso", "Il prodotto è stato rimosso dal carrello.");
    }
  });

  document.addEventListener("click", (event) => {
    const productId = event.target.dataset.id;

    if (event.target.classList.contains("tsg-cart-plus")) {
      const product = cart.find((item) => item.id === productId);

      if (product) {
        product.quantity++;
      }

      saveCart();
      renderMiniCart();
      renderCartPage();
      updateCartTotals();
      updateCartCount();
      renderCheckoutItems();
    }

    if (event.target.classList.contains("tsg-cart-minus")) {
      const product = cart.find((item) => item.id === productId);

      if (product && product.quantity > 1) {
        product.quantity--;
      } else {
        cart = cart.filter((item) => item.id !== productId);
      }

      saveCart();
      renderMiniCart();
      renderCartPage();
      updateCartTotals();
      updateCartCount();
      renderCheckoutItems();
    }

    if (event.target.classList.contains("tsg-remove")) {
      cart = cart.filter((item) => item.id !== productId);

      saveCart();
      renderMiniCart();
      renderCartPage();
      updateCartTotals();
      updateCartCount();
      renderCheckoutItems();

      createToast("warning", "Prodotto rimosso", "Il prodotto è stato rimosso dal carrello.");
    }
  });

  renderMiniCart();
  renderCartPage();
  updateCartTotals();
  updateCartCount();
  renderCheckoutItems();
});
