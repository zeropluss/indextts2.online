/**
 * IndexTTS2 Performance Page JavaScript
 * Charts and interactive performance visualizations
 */

// ===== Performance Charts Configuration =====
const PerformanceCharts = {
  /**
   * Initialize all performance charts
   */
  init() {
    this.initWERChart();
    this.initSimilarityChart();
    this.initEmotionChart();
    this.initRadarChart();
    this.initBenchmarkComparisons();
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
          borderWidth: 2,
          borderRadius: 4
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
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: 'rgba(37, 99, 235, 0.5)',
            borderWidth: 1,
            cornerRadius: 8,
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
            grid: {
              color: 'rgba(156, 163, 175, 0.2)'
            },
            ticks: {
              callback: function(value) {
                return value + '%';
              },
              color: '#6b7280'
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: '#6b7280'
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
          borderWidth: 2,
          borderRadius: 4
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
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: 'rgba(124, 58, 237, 0.5)',
            borderWidth: 1,
            cornerRadius: 8,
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
            grid: {
              color: 'rgba(156, 163, 175, 0.2)'
            },
            ticks: {
              callback: function(value) {
                return value + '/5.0';
              },
              color: '#6b7280'
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: '#6b7280'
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
          borderWidth: 2,
          borderRadius: 4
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
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: 'rgba(245, 158, 11, 0.5)',
            borderWidth: 1,
            cornerRadius: 8,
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
            grid: {
              color: 'rgba(156, 163, 175, 0.2)'
            },
            ticks: {
              callback: function(value) {
                return value + '/5.0';
              },
              color: '#6b7280'
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: '#6b7280'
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
          borderWidth: 3,
          pointBackgroundColor: 'rgba(37, 99, 235, 1)',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgba(37, 99, 235, 1)',
          pointHoverBorderWidth: 3
        }, {
          label: 'Competitors (Avg)',
          data: [70, 75, 65, 40, 70],
          backgroundColor: 'rgba(156, 163, 175, 0.2)',
          borderColor: 'rgba(156, 163, 175, 1)',
          borderWidth: 2,
          pointBackgroundColor: 'rgba(156, 163, 175, 1)',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgba(156, 163, 175, 1)',
          pointHoverBorderWidth: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              padding: 20,
              color: '#6b7280'
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: 'rgba(37, 99, 235, 0.5)',
            borderWidth: 1,
            cornerRadius: 8,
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
            grid: {
              color: 'rgba(156, 163, 175, 0.2)'
            },
            angleLines: {
              color: 'rgba(156, 163, 175, 0.2)'
            },
            pointLabels: {
              color: '#6b7280',
              font: {
                size: 12
              }
            },
            ticks: {
              color: '#6b7280',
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
   * Initialize benchmark comparison interactions
   */
  initBenchmarkComparisons() {
    const benchmarkCards = document.querySelectorAll('.benchmark-card');
    
    benchmarkCards.forEach(card => {
      card.addEventListener('click', () => {
        // Remove active class from all cards
        benchmarkCards.forEach(c => c.classList.remove('active'));
        // Add active class to clicked card
        card.classList.add('active');
        

      });
    });
  }
};

// ===== Performance Metrics Calculator =====
const PerformanceCalculator = {
  /**
   * Calculate improvement percentage
   */
  calculateImprovement(baseline, current) {
    return ((baseline - current) / baseline * 100).toFixed(1);
  },

  /**
   * Format performance metrics
   */
  formatMetric(value, type) {
    switch (type) {
      case 'percentage':
        return `${value}%`;
      case 'score':
        return `${value}/5.0`;
      case 'time':
        return `${value}ms`;
      default:
        return value;
    }
  },

  /**
   * Update dynamic metrics
   */
  updateDynamicMetrics() {
    const metrics = {
      'wer-improvement': this.calculateImprovement(2.5, 1.2),
      'similarity-improvement': this.calculateImprovement(4.1, 4.5),
      'emotion-improvement': this.calculateImprovement(3.5, 4.3)
    };

    Object.entries(metrics).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) {
        element.textContent = `${value}%`;
      }
    });
  }
};

// ===== Interactive Performance Features =====
const InteractivePerformance = {
  /**
   * Initialize interactive features
   */
  init() {
    this.initMetricHoverEffects();
    this.initComparisonTableSorting();
    this.initPerformanceFilters();
    this.initMetricTooltips();
  },

  /**
   * Initialize metric hover effects
   */
  initMetricHoverEffects() {
    const metricCards = document.querySelectorAll('.metric-card');
    
    metricCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px) scale(1.02)';
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
      });
    });
  },

  /**
   * Initialize comparison table sorting
   */
  initComparisonTableSorting() {
    const table = document.querySelector('.comparison-table');
    if (!table) return;

    const headers = table.querySelectorAll('th');
    headers.forEach((header, index) => {
      if (index > 0) { // Skip first column (model names)
        header.style.cursor = 'pointer';
        header.addEventListener('click', () => {
          this.sortTable(table, index);
        });
        
        // Add sort indicator
        const indicator = document.createElement('span');
        indicator.className = 'sort-indicator';
        indicator.textContent = '↕';
        header.appendChild(indicator);
      }
    });
  },

  /**
   * Sort table by column
   */
  sortTable(table, columnIndex) {
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    // Get current sort direction
    const header = table.querySelector(`th:nth-child(${columnIndex + 1})`);
    const currentDirection = header.dataset.sortDirection || 'asc';
    const newDirection = currentDirection === 'asc' ? 'desc' : 'asc';
    
    // Update sort direction
    header.dataset.sortDirection = newDirection;
    
    // Update sort indicator
    const indicator = header.querySelector('.sort-indicator');
    indicator.textContent = newDirection === 'asc' ? '↑' : '↓';
    
    // Sort rows
    rows.sort((a, b) => {
      const aValue = parseFloat(a.cells[columnIndex].textContent) || 0;
      const bValue = parseFloat(b.cells[columnIndex].textContent) || 0;
      
      if (newDirection === 'asc') {
        return aValue - bValue;
      } else {
        return bValue - aValue;
      }
    });
    
    // Reorder rows
    rows.forEach(row => tbody.appendChild(row));
  },

  /**
   * Initialize performance filters
   */
  initPerformanceFilters() {
    const filterButtons = document.querySelectorAll('.performance-filter');
    
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        
        // Update active filter
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Apply filter
        this.applyPerformanceFilter(filter);
      });
    });
  },

  /**
   * Apply performance filter
   */
  applyPerformanceFilter(filter) {
    const metricCards = document.querySelectorAll('.metric-card');
    
    metricCards.forEach(card => {
      const cardType = card.dataset.type;
      
      if (filter === 'all' || cardType === filter) {
        card.style.display = 'block';
        card.style.animation = 'fadeIn 0.3s ease-in-out';
      } else {
        card.style.display = 'none';
      }
    });
  },

  /**
   * Initialize metric tooltips
   */
  initMetricTooltips() {
    const tooltipElements = document.querySelectorAll('[data-metric-tooltip]');
    
    tooltipElements.forEach(element => {
      const tooltip = document.createElement('div');
      tooltip.className = 'metric-tooltip';
      tooltip.textContent = element.dataset.metricTooltip;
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
  }
};

// ===== Performance Data Export =====
const PerformanceExport = {
  /**
   * Export performance data as CSV
   */
  exportAsCSV() {
    const data = [
      ['Model', 'WER (%)', 'Speaker Similarity', 'Emotional Fidelity', 'MOS'],
      ['IndexTTS2', '1.2', '4.5/5.0', '4.3/5.0', '4.01/5.0'],
      ['MaskGCT', '2.8', '3.8/5.0', '3.2/5.0', '3.5/5.0'],
      ['F5-TTS', '3.1', '3.9/5.0', '3.0/5.0', '3.4/5.0'],
      ['XTTS', '2.5', '4.1/5.0', '3.5/5.0', '3.8/5.0'],
      ['CosyVoice2', '2.9', '4.1/5.0', '3.3/5.0', '3.6/5.0']
    ];

    const csvContent = data.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'indextts2-performance-benchmarks.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  },

  /**
   * Export performance data as JSON
   */
  exportAsJSON() {
    const data = {
      benchmarks: {
        'IndexTTS2': {
          'Word Error Rate (%)': 1.2,
          'Speaker Similarity': '4.5/5.0',
          'Emotional Fidelity': '4.3/5.0',
          'Mean Opinion Score': '4.01/5.0'
        },
        'MaskGCT': {
          'Word Error Rate (%)': 2.8,
          'Speaker Similarity': '3.8/5.0',
          'Emotional Fidelity': '3.2/5.0',
          'Mean Opinion Score': '3.5/5.0'
        },
        'F5-TTS': {
          'Word Error Rate (%)': 3.1,
          'Speaker Similarity': '3.9/5.0',
          'Emotional Fidelity': '3.0/5.0',
          'Mean Opinion Score': '3.4/5.0'
        },
        'XTTS': {
          'Word Error Rate (%)': 2.5,
          'Speaker Similarity': '4.1/5.0',
          'Emotional Fidelity': '3.5/5.0',
          'Mean Opinion Score': '3.8/5.0'
        },
        'CosyVoice2': {
          'Word Error Rate (%)': 2.9,
          'Speaker Similarity': '4.1/5.0',
          'Emotional Fidelity': '3.3/5.0',
          'Mean Opinion Score': '3.6/5.0'
        }
      },
      metadata: {
        'test_date': new Date().toISOString(),
        'version': 'IndexTTS2 v2.0',
        'description': 'Performance benchmarks for IndexTTS2 and competing models'
      }
    };

    const jsonContent = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'indextts2-performance-benchmarks.json';
    a.click();
    window.URL.revokeObjectURL(url);
  }
};

// ===== Initialize Performance Page =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize charts if Chart.js is available
  if (typeof Chart !== 'undefined') {
    PerformanceCharts.init();
  }
  
  // Initialize interactive features
  InteractivePerformance.init();
  
  // Update dynamic metrics
  PerformanceCalculator.updateDynamicMetrics();
  
  // Add export functionality
  const exportButtons = document.querySelectorAll('[data-export]');
  exportButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const format = button.dataset.export;
      
      if (format === 'csv') {
        PerformanceExport.exportAsCSV();
      } else if (format === 'json') {
        PerformanceExport.exportAsJSON();
      }
      

    });
  });
});

// ===== Export for global access =====
window.IndexTTS2Performance = {
  Charts: PerformanceCharts,
  Calculator: PerformanceCalculator,
  Interactive: InteractivePerformance,
  Export: PerformanceExport
}; 