document.addEventListener('DOMContentLoaded', () => {

  const revealElements = document.querySelectorAll(
    '.tsg-reveal, .tsg-fade, .tsg-scale'
  );

  const revealOnScroll = () => {

    const triggerBottom = window.innerHeight * 0.9;

    revealElements.forEach(element => {

      const elementTop =
        element.getBoundingClientRect().top;

      if(elementTop < triggerBottom){

        element.classList.add('active');

      }

    });

  };

  revealOnScroll();

  window.addEventListener('scroll', revealOnScroll);



  const mobileToggle = document.querySelector(
    '.tsg-mobile-toggle'
  );

  const mobileMenu = document.querySelector(
    '.tsg-mobile-menu'
  );

  const mobileOverlay = document.querySelector(
    '.tsg-mobile-overlay'
  );

  const mobileClose = document.querySelector(
    '.tsg-mobile-close'
  );



  if(
    mobileToggle &&
    mobileMenu &&
    mobileOverlay &&
    mobileClose
  ){

    const openMobileMenu = () => {

      mobileMenu.classList.add('active');

      mobileOverlay.classList.add('active');

    };



    const closeMobileMenu = () => {

      mobileMenu.classList.remove('active');

      mobileOverlay.classList.remove('active');

    };



    mobileToggle.addEventListener(
      'click',
      openMobileMenu
    );

    mobileClose.addEventListener(
      'click',
      closeMobileMenu
    );

    mobileOverlay.addEventListener(
      'click',
      closeMobileMenu
    );

  }

const themeToggle = document.querySelector('.tsg-theme-toggle');

if(themeToggle){

  themeToggle.addEventListener('click', () => {

    document.body.classList.toggle('tsg-dark');

  });

}

const header = document.querySelector('.tsg-header');

if(header){

  window.addEventListener('scroll', () => {

    if(window.scrollY > 40){

      header.classList.add('is-scrolled');

    }else{

      header.classList.remove('is-scrolled');

    }

  });

}

const selectableOptions = document.querySelectorAll(
  '.tsg-shipping-option, .tsg-payment-option'
);

selectableOptions.forEach(option => {

  option.addEventListener('click', () => {

    const groupName = option.querySelector('input').name;

    document
      .querySelectorAll(`input[name="${groupName}"]`)
      .forEach(input => {
        input.closest('.tsg-shipping-option, .tsg-payment-option')
          .classList.remove('is-active');
      });

    option.classList.add('is-active');

  });

});

const confirmBtn = document.querySelector(
  '.tsg-confirm-btn'
);

if(confirmBtn){

  confirmBtn.addEventListener('click', () => {

    confirmBtn.classList.add('loading');

    setTimeout(() => {

      confirmBtn.classList.remove('loading');

      confirmBtn.classList.add('success');

      confirmBtn.innerHTML = '✅ Ordine Confermato';

    }, 2200);

  });

}

const searchWrap = document.querySelector('.tsg-search-wrap');
const searchOverlay = document.querySelector('.tsg-search-overlay');
const searchClose = document.querySelector('.tsg-search-close');
const searchLiveInput = document.querySelector('.tsg-search-live-input');

if(searchWrap && searchOverlay && searchClose){

  searchWrap.addEventListener('click', () => {
    searchOverlay.classList.add('active');

    setTimeout(() => {
      if(searchLiveInput){
        searchLiveInput.focus();
      }
    }, 200);
  });

  searchClose.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
  });

  searchOverlay.addEventListener('click', event => {
    if(event.target === searchOverlay){
      searchOverlay.classList.remove('active');
    }
  });

}

const createToast = (
  type,
  title,
  message
) => {

  let container = document.querySelector(
    '.tsg-toast-container'
  );

  if(!container){

    container = document.createElement('div');

    container.className = 'tsg-toast-container';

    document.body.appendChild(container);

  }

  const toast = document.createElement('div');

  toast.className = `tsg-toast tsg-toast-${type}`;

  let icon = '🔔';

  if(type === 'success') icon = '✅';
  if(type === 'error') icon = '❌';
  if(type === 'warning') icon = '⚠️';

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

    toast.classList.add('tsg-toast-hide');

    setTimeout(() => {

      toast.remove();

    }, 400);

  }, 3200);

};

const addCartButtons = document.querySelectorAll(
  '.tsg-add-cart'
);

addCartButtons.forEach(button => {

  button.addEventListener('click', () => {

    createToast(
      'success',
      'Prodotto aggiunto',
      'Il prodotto è stato aggiunto al carrello.'
    );

  });

});

const wishlistRemoveButtons = document.querySelectorAll(
  '.tsg-wishlist-remove'
);

const wishlistGrid = document.querySelector(
  '.tsg-wishlist-page .tsg-grid'
);

const wishlistEmpty = document.querySelector(
  '.tsg-wishlist-empty'
);

wishlistRemoveButtons.forEach(button => {

  button.addEventListener('click', () => {

    const card = button.closest(
      '.tsg-product-card'
    );

    card.style.opacity = '0';

    card.style.transform = 'scale(.9)';

    setTimeout(() => {

      card.remove();

      createToast(
        'warning',
        'Prodotto rimosso',
        'Il prodotto è stato rimosso dalla wishlist.'
      );

      const remainingCards = document.querySelectorAll(
        '.tsg-wishlist-page .tsg-product-card'
      );

      if(
        remainingCards.length === 0 &&
        wishlistEmpty
      ){

        wishlistEmpty.classList.add('active');

      }

    }, 250);

  });

});

/* MINICART */

const cartToggle = document.querySelector(
  '.tsg-cart-toggle'
);

const minicart = document.querySelector(
  '.tsg-minicart'
);

const minicartOverlay = document.querySelector(
  '.tsg-minicart-overlay'
);

const minicartClose = document.querySelector(
  '.tsg-minicart-close'
);

const openMinicart = () => {

  if(minicart && minicartOverlay){

    minicart.classList.add('active');

    minicartOverlay.classList.add('active');

  }

};

const closeMinicart = () => {

  if(minicart && minicartOverlay){

    minicart.classList.remove('active');

    minicartOverlay.classList.remove('active');

  }

};

if(cartToggle){

  cartToggle.addEventListener(
    'click',
    openMinicart
  );

}

if(minicartClose){

  minicartClose.addEventListener(
    'click',
    closeMinicart
  );

}

if(minicartOverlay){

  minicartOverlay.addEventListener(
    'click',
    closeMinicart
  );

}

const minicartRemoveButtons = document.querySelectorAll(
  '.tsg-minicart-remove'
);

minicartRemoveButtons.forEach(button => {

  button.addEventListener('click', () => {

    const item = button.closest(
      '.tsg-minicart-item'
    );

    item.style.opacity = '0';

    item.style.transform = 'translateX(40px)';

    setTimeout(() => {

      item.remove();

      createToast(
        'warning',
        'Prodotto rimosso',
        'Il prodotto è stato rimosso dal carrello.'
      );

    }, 250);

  });

});

const productThumbs = document.querySelectorAll('.tsg-thumb');
const mainProductImage = document.querySelector('.tsg-main-product-image');

if(productThumbs.length && mainProductImage){

  productThumbs.forEach(thumb => {

    thumb.addEventListener('click', () => {

      const newImage = thumb.dataset.image;

      productThumbs.forEach(item => {
        item.classList.remove('is-active');
      });

      thumb.classList.add('is-active');

      mainProductImage.classList.add('is-changing');

      setTimeout(() => {

        mainProductImage.src = newImage;

        mainProductImage.classList.remove('is-changing');

      }, 180);

    });

  });

}

const productTabs = document.querySelectorAll(
  '.tsg-tab'
);

const tabPanels = document.querySelectorAll(
  '.tsg-tab-panel'
);

productTabs.forEach(tab => {

  tab.addEventListener('click', () => {

    const target = tab.dataset.tab;

    productTabs.forEach(item => {
      item.classList.remove('is-active');
    });

    tabPanels.forEach(panel => {
      panel.classList.remove('is-active');
    });

    tab.classList.add('is-active');

    document
      .querySelector(`[data-panel="${target}"]`)
      .classList.add('is-active');

  });

});

const viewButtons = document.querySelectorAll(
  '.tsg-view-btn'
);

const categoryCards = document.querySelectorAll(
  '.tsg-category-products .tsg-product-card'
);

viewButtons.forEach((button, index) => {

  button.addEventListener('click', () => {

    viewButtons.forEach(btn => {
      btn.classList.remove('is-active');
    });

    button.classList.add('is-active');

    if(index === 1){

      categoryCards.forEach(card => {
        card.classList.add('is-list');
      });

    }else{

      categoryCards.forEach(card => {
        card.classList.remove('is-list');
      });

    }

  });

});

const filterResetButton = document.querySelector(
  '.tsg-filter-reset'
);

if(filterResetButton){

  filterResetButton.addEventListener('click', () => {

    filterOptions.forEach(option => {
      option.classList.remove('is-active');
    });

    createToast(
      'warning',
      'Filtri resettati',
      'Tutti i filtri sono stati rimossi.'
    );

  });

}

const searchTags = document.querySelectorAll('.tsg-search-tag');
const searchResults = document.querySelectorAll('.tsg-search-result');
const searchEmpty = document.querySelector('.tsg-search-empty');

searchTags.forEach(tag => {
  tag.addEventListener('click', () => {
    if(searchLiveInput){
      searchLiveInput.value = tag.textContent.trim();
      searchLiveInput.dispatchEvent(new Event('input'));
    }
  });
});

if(searchLiveInput){

  searchLiveInput.addEventListener('input', () => {

    const query = searchLiveInput.value.toLowerCase().trim();
    let visibleCount = 0;

    searchResults.forEach(result => {
      const text = result.textContent.toLowerCase();

      if(text.includes(query)){
        result.style.display = 'grid';
        visibleCount++;
      }else{
        result.style.display = 'none';
      }
    });

    if(searchEmpty){
      searchEmpty.classList.toggle('active', visibleCount === 0);
    }

  });

}

});