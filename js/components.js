/**
 * IndexTTS2 - Components JavaScript
 * Interactive components and visualizations
 */

// ===== Chart Components =====
const Charts = {
  /**
   * Initialize performance charts
   */
  initPerformanceCharts() {
    this.initWERChart();
    this.initSimilarityChart();
    this.initEmotionChart();
    this.initRadarChart();
  },

  /**
   * Initialize Word Error Rate chart
   */
  initWERChart() {
    const canvas = document.getElementById('werChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['IndexTTS2', 'MaskGCT', 'F5-TTS', 'XTTS', 'CosyVoice2'],
        datasets: [{
          label: 'Word Error Rate (%)',
          data: [1.2, 2.8, 3.1, 2.5, 2.9],
          backgroundColor: [
            'rgba(37, 99, 235, 0.8)',
            'rgba(156, 163, 175, 0.6)',
            'rgba(156, 163, 175, 0.6)',
            'rgba(156, 163, 175, 0.6)',
            'rgba(156, 163, 175, 0.6)'
          ],
          borderColor: [
            'rgba(37, 99, 235, 1)',
            'rgba(156, 163, 175, 1)',
            'rgba(156, 163, 175, 1)',
            'rgba(156, 163, 175, 1)',
            'rgba(156, 163, 175, 1)'
          ],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `WER: ${context.parsed.y}%`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 4,
            ticks: {
              callback: function(value) {
                return value + '%';
              }
            }
          }
        }
      }
    });
  },

  /**
   * Initialize Speaker Similarity chart
   */
  initSimilarityChart() {
    const canvas = document.getElementById('similarityChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['IndexTTS2', 'MaskGCT', 'F5-TTS', 'CosyVoice2', 'XTTS'],
        datasets: [{
          label: 'Speaker Similarity (5.0 scale)',
          data: [4.5, 3.8, 3.9, 4.1, 4.1],
          backgroundColor: [
            'rgba(124, 58, 237, 0.8)',
            'rgba(156, 163, 175, 0.6)',
            'rgba(156, 163, 175, 0.6)',
            'rgba(156, 163, 175, 0.6)',
            'rgba(156, 163, 175, 0.6)'
          ],
          borderColor: [
            'rgba(124, 58, 237, 1)',
            'rgba(156, 163, 175, 1)',
            'rgba(156, 163, 175, 1)',
            'rgba(156, 163, 175, 1)',
            'rgba(156, 163, 175, 1)'
          ],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `Similarity: ${context.parsed.y}/5.0`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 5,
            ticks: {
              callback: function(value) {
                return value + '/5.0';
              }
            }
          }
        }
      }
    });
  },

  /**
   * Initialize Emotional Fidelity chart
   */
  initEmotionChart() {
    const canvas = document.getElementById('emotionChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['IndexTTS2', 'XTTS', 'MaskGCT', 'F5-TTS', 'CosyVoice2'],
        datasets: [{
          label: 'Emotional Fidelity (5.0 scale)',
          data: [4.3, 3.5, 3.2, 3.0, 3.3],
          backgroundColor: [
            'rgba(245, 158, 11, 0.8)',
            'rgba(156, 163, 175, 0.6)',
            'rgba(156, 163, 175, 0.6)',
            'rgba(156, 163, 175, 0.6)',
            'rgba(156, 163, 175, 0.6)'
          ],
          borderColor: [
            'rgba(245, 158, 11, 1)',
            'rgba(156, 163, 175, 1)',
            'rgba(156, 163, 175, 1)',
            'rgba(156, 163, 175, 1)',
            'rgba(156, 163, 175, 1)'
          ],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `Fidelity: ${context.parsed.y}/5.0`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 5,
            ticks: {
              callback: function(value) {
                return value + '/5.0';
              }
            }
          }
        }
      }
    });
  },

  /**
   * Initialize Radar chart for overall performance
   */
  initRadarChart() {
    const canvas = document.getElementById('radarChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['WER (Lower)', 'Speaker Similarity', 'Emotional Fidelity', 'Duration Control', 'Processing Speed'],
        datasets: [{
          label: 'IndexTTS2',
          data: [95, 90, 86, 100, 85],
          backgroundColor: 'rgba(37, 99, 235, 0.2)',
          borderColor: 'rgba(37, 99, 235, 1)',
          borderWidth: 2,
          pointBackgroundColor: 'rgba(37, 99, 235, 1)',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgba(37, 99, 235, 1)'
        }, {
          label: 'Competitors (Avg)',
          data: [70, 75, 65, 40, 70],
          backgroundColor: 'rgba(156, 163, 175, 0.2)',
          borderColor: 'rgba(156, 163, 175, 1)',
          borderWidth: 2,
          pointBackgroundColor: 'rgba(156, 163, 175, 1)',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgba(156, 163, 175, 1)'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: ${context.parsed.r}%`;
              }
            }
          }
        },
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: {
              callback: function(value) {
                return value + '%';
              }
            }
          }
        }
      }
    });
  }
};

// ===== Animation Components =====
const Animations = {
  /**
   * Initialize scroll-triggered animations
   */
  initScrollAnimations() {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      // Observe elements with animation classes
      document.querySelectorAll('.fade-in, .slide-up, .scale-in').forEach(el => {
        observer.observe(el);
      });
    }
  },

  /**
   * Initialize counter animations
   */
  initCounterAnimations() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target);
      const duration = parseInt(counter.dataset.duration) || 2000;
      const increment = target / (duration / 16); // 60fps
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      };

      // Start animation when element comes into view
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            updateCounter();
            observer.unobserve(entry.target);
          }
        });
      });

      observer.observe(counter);
    });
  },

  /**
   * Initialize progress bar animations
   */
  initProgressAnimations() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    progressBars.forEach(bar => {
      const progress = bar.dataset.progress;
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            bar.style.width = progress + '%';
            observer.unobserve(entry.target);
          }
        });
      });

      observer.observe(bar);
    });
  }
};

// ===== Interactive Components =====
const Interactive = {
  /**
   * Initialize tooltips
   */
  initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
      const tooltip = document.createElement('div');
      tooltip.className = 'tooltip';
      tooltip.textContent = element.dataset.tooltip;
      document.body.appendChild(tooltip);

      element.addEventListener('mouseenter', (e) => {
        const rect = element.getBoundingClientRect();
        tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
        tooltip.classList.add('tooltip-visible');
      });

      element.addEventListener('mouseleave', () => {
        tooltip.classList.remove('tooltip-visible');
      });
    });
  },

  /**
   * Initialize tabs
   */
  initTabs() {
    const tabContainers = document.querySelectorAll('.tab-container');
    
    tabContainers.forEach(container => {
      const tabs = container.querySelectorAll('.tab');
      const tabContents = container.querySelectorAll('.tab-content');
      
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const target = tab.dataset.target;
          
          // Remove active class from all tabs and contents
          tabs.forEach(t => t.classList.remove('active'));
          tabContents.forEach(content => content.classList.remove('active'));
          
          // Add active class to clicked tab and target content
          tab.classList.add('active');
          const targetContent = container.querySelector(`[data-tab="${target}"]`);
          if (targetContent) {
            targetContent.classList.add('active');
          }
        });
      });
    });
  },

  /**
   * Initialize accordions
   */
  initAccordions() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
      const trigger = item.querySelector('.accordion-trigger');
      const content = item.querySelector('.accordion-content');
      
      if (trigger && content) {
        trigger.addEventListener('click', () => {
          const isOpen = item.classList.contains('open');
          
          // Close all other accordion items
          accordionItems.forEach(otherItem => {
            if (otherItem !== item) {
              otherItem.classList.remove('open');
              const otherContent = otherItem.querySelector('.accordion-content');
              if (otherContent) {
                otherContent.style.maxHeight = '0px';
              }
            }
          });
          
          // Toggle current item
          if (isOpen) {
            item.classList.remove('open');
            content.style.maxHeight = '0px';
          } else {
            item.classList.add('open');
            content.style.maxHeight = content.scrollHeight + 'px';
          }
        });
      }
    });
  },

  /**
   * Initialize modal dialogs
   */
  initModals() {
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modals = document.querySelectorAll('.modal');
    
    modalTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const modalId = trigger.dataset.modal;
        const modal = document.getElementById(modalId);
        
        if (modal) {
          modal.classList.add('modal-open');
          document.body.style.overflow = 'hidden';
          
          // Focus first focusable element
          const firstFocusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
          if (firstFocusable) {
            firstFocusable.focus();
          }
        }
      });
    });
    
    // Close modal on backdrop click or escape key
    modals.forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('modal-open');
          document.body.style.overflow = '';
        }
      });
      
      const closeButton = modal.querySelector('.modal-close');
      if (closeButton) {
        closeButton.addEventListener('click', () => {
          modal.classList.remove('modal-open');
          document.body.style.overflow = '';
        });
      }
    });
  }
};

// ===== Video Components =====
const VideoComponents = {
  /**
   * Initialize video players
   */
  initVideoPlayers() {
    const videoContainers = document.querySelectorAll('.video-container');
    
    videoContainers.forEach(container => {
      const iframe = container.querySelector('iframe');
      const playButton = container.querySelector('.video-play-button');
      
      if (iframe && playButton) {
        playButton.addEventListener('click', () => {
          // Show iframe and hide play button
          iframe.style.display = 'block';
          playButton.style.display = 'none';
          
          // Add autoplay parameter to YouTube URLs
          if (iframe.src.includes('youtube.com')) {
            iframe.src = iframe.src + (iframe.src.includes('?') ? '&' : '?') + 'autoplay=1';
          }
          

        });
      }
    });
  },

  /**
   * Initialize lazy loading for videos
   */
  initVideoLazyLoading() {
    const videoElements = document.querySelectorAll('video[data-src]');
    
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const video = entry.target;
            video.src = video.dataset.src;
            video.load();
            observer.unobserve(video);
          }
        });
      });

      videoElements.forEach(video => {
        observer.observe(video);
      });
    }
  }
};

// ===== Search Components =====
const SearchComponents = {
  /**
   * Initialize search functionality
   */
  initSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchResults = document.querySelector('.search-results');
    
    if (!searchInput || !searchResults) return;
    
    let searchTimeout;
    
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      const query = e.target.value.trim();
      
      if (query.length < 2) {
        searchResults.style.display = 'none';
        return;
      }
      
      searchTimeout = setTimeout(() => {
        this.performSearch(query, searchResults);
      }, 300);
    });
    
    // Close search results when clicking outside
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.style.display = 'none';
      }
    });
  },

  /**
   * Perform search
   */
  async performSearch(query, resultsContainer) {
    // Simulate search (replace with actual search implementation)
    const mockResults = [
      { title: 'IndexTTS2 Technology', url: '/technology.html', excerpt: 'Learn about the revolutionary three-module architecture...' },
      { title: 'Performance Benchmarks', url: '/performance.html', excerpt: 'See how IndexTTS2 outperforms competitors...' },
      { title: 'Applications', url: '/applications.html', excerpt: 'Discover real-world use cases and applications...' }
    ].filter(result => 
      result.title.toLowerCase().includes(query.toLowerCase()) ||
      result.excerpt.toLowerCase().includes(query.toLowerCase())
    );
    
    if (mockResults.length > 0) {
      resultsContainer.innerHTML = mockResults.map(result => `
        <div class="search-result">
          <a href="${result.url}">
            <h4>${result.title}</h4>
            <p>${result.excerpt}</p>
          </a>
        </div>
      `).join('');
      resultsContainer.style.display = 'block';
    } else {
      resultsContainer.innerHTML = '<div class="search-result">No results found</div>';
      resultsContainer.style.display = 'block';
    }
  }
};

// ===== Notification Components =====
const Notifications = {
  /**
   * Show notification
   */
  show(message, type = 'info', duration = 5000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-message">${message}</span>
        <button class="notification-close">&times;</button>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.classList.add('notification-visible');
    }, 100);
    
    // Close button
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', () => {
      this.hide(notification);
    });
    
    // Auto hide
    if (duration > 0) {
      setTimeout(() => {
        this.hide(notification);
      }, duration);
    }
    
    return notification;
  },

  /**
   * Hide notification
   */
  hide(notification) {
    notification.classList.remove('notification-visible');
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  },

  /**
   * Show success notification
   */
  success(message, duration) {
    return this.show(message, 'success', duration);
  },

  /**
   * Show error notification
   */
  error(message, duration) {
    return this.show(message, 'error', duration);
  },

  /**
   * Show warning notification
   */
  warning(message, duration) {
    return this.show(message, 'warning', duration);
  }
};

// ===== Loading Components =====
const LoadingComponents = {
  /**
   * Show loading spinner
   */
  show(container) {
    const spinner = document.createElement('div');
    spinner.className = 'loading-spinner';
    spinner.innerHTML = `
      <div class="spinner"></div>
      <p>Loading...</p>
    `;
    
    if (container) {
      container.appendChild(spinner);
    } else {
      document.body.appendChild(spinner);
    }
    
    return spinner;
  },

  /**
   * Hide loading spinner
   */
  hide(spinner) {
    if (spinner && spinner.parentNode) {
      spinner.parentNode.removeChild(spinner);
    }
  }
};

// ===== Initialize Components =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize charts if Chart.js is available
  if (typeof Chart !== 'undefined') {
    Charts.initPerformanceCharts();
  }
  
  // Initialize animations
  Animations.initScrollAnimations();
  Animations.initCounterAnimations();
  Animations.initProgressAnimations();
  
  // Initialize interactive components
  Interactive.initTooltips();
  Interactive.initTabs();
  Interactive.initAccordions();
  Interactive.initModals();
  
  // Initialize video components
  VideoComponents.initVideoPlayers();
  VideoComponents.initVideoLazyLoading();
  
  // Initialize search
  SearchComponents.initSearch();
});

// ===== Export for global access =====
window.IndexTTS2Charts = Charts;
window.IndexTTS2Animations = Animations;
window.IndexTTS2Interactive = Interactive;
window.IndexTTS2Video = VideoComponents;
window.IndexTTS2Search = SearchComponents;
window.IndexTTS2Notifications = Notifications;
window.IndexTTS2Loading = LoadingComponents; 