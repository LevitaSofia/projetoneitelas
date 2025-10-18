/* NEI Telas - JavaScript Principal
   Site institucional responsivo para redes de proteção
   Funcionalidades: Menu mobile, Lightbox, Máscaras, Validações, Animações
   Acessibilidade e Performance otimizadas
*/

// ==========================================
// UTILITIES E HELPERS
// ==========================================

// Debounce para otimizar performance
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle para scroll events
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// Smooth scroll polyfill
function smoothScrollTo(target, duration = 800) {
  const targetPosition = target.offsetTop - 70; // Altura do header
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime = null;

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const run = ease(timeElapsed, startPosition, distance, duration);
    window.scrollTo(0, run);
    if (timeElapsed < duration) requestAnimationFrame(animation);
  }

  function ease(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  }

  requestAnimationFrame(animation);
}

// ==========================================
// NAVIGATION MENU
// ==========================================
class NavigationMenu {
  constructor() {
    this.nav = document.querySelector('.nav');
    this.navToggle = document.querySelector('.nav-toggle');
    this.navMenu = document.querySelector('.nav-menu');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.header = document.querySelector('.header');
    
    this.init();
  }

  init() {
    if (this.navToggle && this.navMenu) {
      this.navToggle.addEventListener('click', () => this.toggleMenu());
      
      // Fechar menu ao clicar nos links
      this.navLinks.forEach(link => {
        link.addEventListener('click', () => this.closeMenu());
      });

      // Fechar menu ao clicar fora
      document.addEventListener('click', (e) => {
        if (!this.nav.contains(e.target) && this.navMenu.classList.contains('active')) {
          this.closeMenu();
        }
      });

      // Navegação por teclado
      this.navToggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.toggleMenu();
        }
      });
    }

    // Scroll header effect
    this.handleScrollEffect();
    
    // Active link highlighting
    this.handleActiveLinks();
  }

  toggleMenu() {
    const isOpen = this.navMenu.classList.contains('active');
    
    if (isOpen) {
      this.closeMenu();
    } else {
      this.openMenu();
    }
  }

  openMenu() {
    this.navMenu.classList.add('active');
    this.navToggle.classList.add('active');
    this.navToggle.setAttribute('aria-expanded', 'true');
    
    // Focar no primeiro link quando abrir
    const firstLink = this.navMenu.querySelector('.nav-link');
    if (firstLink) {
      firstLink.focus();
    }
    
    // Prevenir scroll do body
    document.body.style.overflow = 'hidden';
  }

  closeMenu() {
    this.navMenu.classList.remove('active');
    this.navToggle.classList.remove('active');
    this.navToggle.setAttribute('aria-expanded', 'false');
    
    // Restaurar scroll do body
    document.body.style.overflow = '';
  }

  handleScrollEffect() {
    const scrollHandler = throttle(() => {
      if (window.scrollY > 100) {
        this.header.classList.add('scrolled');
      } else {
        this.header.classList.remove('scrolled');
      }
    }, 100);

    window.addEventListener('scroll', scrollHandler);
  }

  handleActiveLinks() {
    // Highlight active section based on scroll position
    const sections = document.querySelectorAll('section[id]');
    
    const scrollHandler = throttle(() => {
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.pageYOffset >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      this.navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }, 100);

    window.addEventListener('scroll', scrollHandler);
  }
}

// ==========================================
// FORMULÁRIOS E VALIDAÇÕES
// ==========================================
class FormHandler {
  constructor() {
    this.forms = document.querySelectorAll('form');
    this.init();
  }

  init() {
    this.forms.forEach(form => {
      this.setupForm(form);
    });

    // Máscaras de entrada
    this.setupMasks();
  }

  setupForm(form) {
    const inputs = form.querySelectorAll('.form-input, .form-select, .form-textarea');
    
    inputs.forEach(input => {
      // Validação em tempo real
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearErrors(input));
    });

    // Submit handler
    form.addEventListener('submit', (e) => this.handleSubmit(e, form));
  }

  validateField(field) {
    const value = field.value.trim();
    const isRequired = field.hasAttribute('required');
    let isValid = true;
    let errorMessage = '';

    // Limpar erros anteriores
    this.clearErrors(field);

    // Verificar se é obrigatório
    if (isRequired && !value) {
      isValid = false;
      errorMessage = 'Este campo é obrigatório';
    }

    // Validações específicas por tipo
    if (value && !isValid === false) {
      switch (field.type) {
        case 'email':
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Digite um e-mail válido';
          }
          break;
        
        case 'tel':
          const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
          if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Digite um telefone válido: (xx) xxxxx-xxxx';
          }
          break;
      }
    }

    if (!isValid) {
      this.showError(field, errorMessage);
    }

    return isValid;
  }

  showError(field, message) {
    field.classList.add('error');
    
    let errorElement = field.parentNode.querySelector('.form-error');
    if (!errorElement) {
      errorElement = document.createElement('div');
      errorElement.className = 'form-error';
      errorElement.setAttribute('role', 'alert');
      field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    errorElement.style.display = 'block';
  }

  clearErrors(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.form-error');
    if (errorElement) {
      errorElement.style.display = 'none';
    }
  }

  handleSubmit(e, form) {
    e.preventDefault();
    
    const inputs = form.querySelectorAll('.form-input, .form-select, .form-textarea');
    let isFormValid = true;

    // Validar todos os campos
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      this.submitForm(form);
    } else {
      // Focar no primeiro campo com erro
      const firstError = form.querySelector('.form-input.error, .form-select.error, .form-textarea.error');
      if (firstError) {
        firstError.focus();
      }
    }
  }

  submitForm(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Mostrar loading
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="loading"></span> Enviando...';

    // Coletar dados do formulário
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Se for formulário de orçamento, redirecionar para WhatsApp
    if (form.id === 'orcamento-form') {
      this.sendToWhatsApp(data);
    } else {
      // Simular envio (aqui você integraria com seu backend)
      setTimeout(() => {
        this.showSuccessMessage(form);
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }, 2000);
    }
  }

  sendToWhatsApp(data) {
    const whatsappNumber = '5516981541704';
    
    let message = `Olá! Gostaria de solicitar um orçamento:\n\n`;
    message += `📋 *Dados do solicitante:*\n`;
    message += `Nome: ${data.nome || 'Não informado'}\n`;
    message += `WhatsApp: ${data.whatsapp || 'Não informado'}\n`;
    message += `E-mail: ${data.email || 'Não informado'}\n`;
    message += `Cidade/Bairro: ${data.cidade || 'Não informado'}\n\n`;
    
    message += `🏠 *Detalhes do serviço:*\n`;
    message += `Tipo de ambiente: ${data.ambiente || 'Não informado'}\n`;
    message += `Medidas aproximadas: ${data.medidas || 'Não informado'}\n`;
    message += `Melhor horário: ${data.horario || 'Não informado'}\n`;
    message += `Como nos encontrou: ${data.origem || 'Não informado'}\n\n`;
    
    if (data.observacoes) {
      message += `📝 *Observações:*\n${data.observacoes}\n\n`;
    }
    
    message += `Aguardo retorno! 😊`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Mostrar mensagem de sucesso
    const form = document.getElementById('orcamento-form');
    this.showSuccessMessage(form);
  }

  showSuccessMessage(form) {
    const successDiv = document.createElement('div');
    successDiv.className = 'alert alert-success';
    successDiv.style.cssText = `
      background: #10b981;
      color: white;
      padding: 1rem;
      border-radius: 0.5rem;
      margin-bottom: 1rem;
      text-align: center;
    `;
    successDiv.textContent = 'Mensagem enviada com sucesso! Você será redirecionado para o WhatsApp.';
    
    form.parentNode.insertBefore(successDiv, form);
    
    // Remover mensagem após 5 segundos
    setTimeout(() => {
      successDiv.remove();
    }, 5000);
  }

  setupMasks() {
    // Máscara para telefone
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
      input.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length >= 11) {
          value = value.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        } else if (value.length >= 10) {
          value = value.replace(/^(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
        } else if (value.length >= 6) {
          value = value.replace(/^(\d{2})(\d{4})/, '($1) $2');
        } else if (value.length >= 2) {
          value = value.replace(/^(\d{2})/, '($1) ');
        }
        
        e.target.value = value;
      });
    });

    // Máscara para CEP
    const cepInputs = document.querySelectorAll('input[data-mask="cep"]');
    cepInputs.forEach(input => {
      input.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/^(\d{5})(\d{3})/, '$1-$2');
        e.target.value = value;
      });
    });
  }
}

// ==========================================
// LIGHTBOX PARA GALERIA
// ==========================================
class Lightbox {
  constructor() {
    this.lightbox = null;
    this.currentImage = 0;
    this.images = [];
    this.init();
  }

  init() {
    this.createLightbox();
    this.bindEvents();
  }

  createLightbox() {
    this.lightbox = document.createElement('div');
    this.lightbox.className = 'lightbox';
    this.lightbox.innerHTML = `
      <div class="lightbox-content">
        <button class="lightbox-close" aria-label="Fechar galeria">&times;</button>
        <img src="" alt="">
        <div class="lightbox-nav">
          <button class="lightbox-prev" aria-label="Imagem anterior">‹</button>
          <button class="lightbox-next" aria-label="Próxima imagem">›</button>
        </div>
      </div>
    `;
    document.body.appendChild(this.lightbox);
  }

  bindEvents() {
    // Abrir lightbox ao clicar em imagens da galeria
    document.addEventListener('click', (e) => {
      if (e.target.matches('.gallery-item img')) {
        e.preventDefault();
        this.openLightbox(e.target);
      }
    });

    // Fechar lightbox
    const closeBtn = this.lightbox.querySelector('.lightbox-close');
    closeBtn.addEventListener('click', () => this.closeLightbox());

    // Navegação
    const prevBtn = this.lightbox.querySelector('.lightbox-prev');
    const nextBtn = this.lightbox.querySelector('.lightbox-next');
    
    prevBtn.addEventListener('click', () => this.previousImage());
    nextBtn.addEventListener('click', () => this.nextImage());

    // Fechar com ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.lightbox.classList.contains('active')) {
        this.closeLightbox();
      }
      if (e.key === 'ArrowLeft' && this.lightbox.classList.contains('active')) {
        this.previousImage();
      }
      if (e.key === 'ArrowRight' && this.lightbox.classList.contains('active')) {
        this.nextImage();
      }
    });

    // Fechar ao clicar no fundo
    this.lightbox.addEventListener('click', (e) => {
      if (e.target === this.lightbox) {
        this.closeLightbox();
      }
    });
  }

  openLightbox(img) {
    // Coletar todas as imagens da galeria
    this.images = Array.from(document.querySelectorAll('.gallery-item img'));
    this.currentImage = this.images.indexOf(img);

    // Mostrar imagem atual
    this.showImage();
    
    // Mostrar lightbox
    this.lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Focar no botão fechar para acessibilidade
    setTimeout(() => {
      this.lightbox.querySelector('.lightbox-close').focus();
    }, 100);
  }

  closeLightbox() {
    this.lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  showImage() {
    const img = this.lightbox.querySelector('img');
    const currentImg = this.images[this.currentImage];
    
    img.src = currentImg.src;
    img.alt = currentImg.alt;

    // Atualizar navegação
    const prevBtn = this.lightbox.querySelector('.lightbox-prev');
    const nextBtn = this.lightbox.querySelector('.lightbox-next');
    
    prevBtn.style.display = this.currentImage > 0 ? 'block' : 'none';
    nextBtn.style.display = this.currentImage < this.images.length - 1 ? 'block' : 'none';
  }

  previousImage() {
    if (this.currentImage > 0) {
      this.currentImage--;
      this.showImage();
    }
  }

  nextImage() {
    if (this.currentImage < this.images.length - 1) {
      this.currentImage++;
      this.showImage();
    }
  }
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
class ScrollAnimations {
  constructor() {
    this.observer = null;
    this.init();
  }

  init() {
    // Usar Intersection Observer para animações mais performáticas
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => this.handleIntersection(entries),
        {
          threshold: 0.1,
          rootMargin: '0px 0px -50px 0px'
        }
      );

      // Observar elementos animáveis
      const animatedElements = document.querySelectorAll('.card, .step-item, .service-card, .testimonial-card');
      animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        this.observer.observe(el);
      });
    }

    // Back to top button
    this.setupBackToTop();
  }

  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        this.observer.unobserve(entry.target);
      }
    });
  }

  setupBackToTop() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.setAttribute('aria-label', 'Voltar ao topo');
    document.body.appendChild(backToTopBtn);

    // Mostrar/esconder botão baseado no scroll
    const scrollHandler = throttle(() => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }, 100);

    window.addEventListener('scroll', scrollHandler);

    // Ação do botão
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// ==========================================
// LAZY LOADING PARA IMAGENS
// ==========================================
class LazyLoader {
  constructor() {
    this.images = document.querySelectorAll('img[data-src]');
    this.init();
  }

  init() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.loadImage(entry.target);
            observer.unobserve(entry.target);
          }
        });
      });

      this.images.forEach(img => imageObserver.observe(img));
    } else {
      // Fallback para navegadores antigos
      this.images.forEach(img => this.loadImage(img));
    }
  }

  loadImage(img) {
    img.src = img.dataset.src;
    img.classList.add('fade-in');
    img.removeAttribute('data-src');
  }
}

// ==========================================
// SMOOTH SCROLL PARA LINKS INTERNOS
// ==========================================
class SmoothScroll {
  constructor() {
    this.init();
  }

  init() {
    document.addEventListener('click', (e) => {
      if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        
        if (target) {
          smoothScrollTo(target);
          
          // Fechar menu mobile se estiver aberto
          const navMenu = document.querySelector('.nav-menu');
          if (navMenu && navMenu.classList.contains('active')) {
            const navToggle = document.querySelector('.nav-toggle');
            navToggle.click();
          }
        }
      }
    });
  }
}

// ==========================================
// COOKIE CONSENT
// ==========================================
class CookieConsent {
  constructor() {
    this.cookieName = 'nei-telas-cookies-accepted';
    this.init();
  }

  init() {
    if (!this.hasConsent()) {
      this.showBanner();
    }
  }

  hasConsent() {
    return localStorage.getItem(this.cookieName) === 'true';
  }

  showBanner() {
    const banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.style.cssText = `
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: var(--secondary-color);
      color: white;
      padding: 1rem;
      text-align: center;
      z-index: 10000;
      transform: translateY(100%);
      transition: transform 0.3s ease;
    `;
    
    banner.innerHTML = `
      <div class="container">
        <p style="margin-bottom: 1rem;">
          Este site utiliza cookies para melhorar sua experiência. 
          <a href="/privacidade.html" style="color: var(--accent-color);">Política de Privacidade</a>
        </p>
        <button class="btn btn-primary" onclick="this.parentElement.parentElement.style.display='none'; localStorage.setItem('${this.cookieName}', 'true');">
          Aceitar
        </button>
      </div>
    `;
    
    document.body.appendChild(banner);
    
    // Mostrar banner com animação
    setTimeout(() => {
      banner.style.transform = 'translateY(0)';
    }, 1000);
  }
}

// ==========================================
// WHATSAPP ANALYTICS
// ==========================================
class WhatsAppAnalytics {
  constructor() {
    this.init();
  }

  init() {
    // Trackear cliques nos links do WhatsApp
    document.addEventListener('click', (e) => {
      if (e.target.matches('a[href*="wa.me"], a[href*="whatsapp"]')) {
        this.trackWhatsAppClick(e.target);
      }
    });
  }

  trackWhatsAppClick(element) {
    // Aqui você pode integrar com Google Analytics ou outro sistema
    if (typeof gtag !== 'undefined') {
      gtag('event', 'whatsapp_click', {
        'event_category': 'engagement',
        'event_label': element.textContent || 'WhatsApp Link',
        'value': 1
      });
    }
    
    console.log('WhatsApp click tracked:', element.href);
  }
}

// ==========================================
// PERFORMANCE MONITOR
// ==========================================
class PerformanceMonitor {
  constructor() {
    this.init();
  }

  init() {
    // Monitorar Web Vitals
    if ('PerformanceObserver' in window) {
      // Largest Contentful Paint
      this.observeLCP();
      
      // First Input Delay
      this.observeFID();
      
      // Cumulative Layout Shift
      this.observeCLS();
    }
  }

  observeLCP() {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      console.log('LCP:', lastEntry.startTime);
    });
    
    observer.observe({ entryTypes: ['largest-contentful-paint'] });
  }

  observeFID() {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach(entry => {
        console.log('FID:', entry.processingStart - entry.startTime);
      });
    });
    
    observer.observe({ entryTypes: ['first-input'] });
  }

  observeCLS() {
    let clsValue = 0;
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach(entry => {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
        }
      });
      console.log('CLS:', clsValue);
    });
    
    observer.observe({ entryTypes: ['layout-shift'] });
  }
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Verificar se o usuário prefere movimento reduzido
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    document.body.classList.add('reduced-motion');
  }

  // Inicializar todas as funcionalidades
  new NavigationMenu();
  new FormHandler();
  new Lightbox();
  new SmoothScroll();
  new CookieConsent();
  new WhatsAppAnalytics();
  
  // Só inicializar animações se o usuário não preferir movimento reduzido
  if (!prefersReducedMotion) {
    new ScrollAnimations();
  }
  
  // Lazy loading
  new LazyLoader();
  
  // Performance monitoring (apenas em desenvolvimento)
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    new PerformanceMonitor();
  }

  // Preload de recursos críticos
  const criticalResources = [
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap'
  ];

  criticalResources.forEach(url => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = url;
    document.head.appendChild(link);
  });
});

// Service Worker para cache (se disponível)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}