// ============================================================
// SCRIPT.JS - Main JavaScript functionality
// ============================================================

(function() {
  'use strict';

  // ---------- RENDER EDUCATION ----------
  const eduGrid = document.getElementById('eduGrid');
  if (eduGrid) {
    eduGrid.innerHTML = '';
    educationData.forEach((school) => {
      const card = document.createElement('div');
      card.className = 'edu-card';
      if (school.glow) card.classList.add('glow-mcm');
      card.innerHTML = `
        <img src="${school.logo}" alt="${school.name}">
        <div class="school-name">${school.name}</div>
        <div class="school-detail">${school.detail}</div>
      `;
      card.addEventListener('click', function(e) {
        this.classList.toggle('active');
      });
      eduGrid.appendChild(card);
    });

    // Glowing cursor effect for MCM card
    const mcmCard = document.querySelector('.edu-card.glow-mcm');
    if (mcmCard) {
      document.addEventListener('mousemove', function(e) {
        const rect = mcmCard.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mcmCard.style.setProperty('--x', x + '%');
        mcmCard.style.setProperty('--y', y + '%');
      });
    }
  }

  // ---------- RENDER PROJECTS ----------
  function renderGrid(containerId, urls) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    urls.forEach(url => {
      const img = document.createElement('img');
      img.src = url;
      img.alt = 'media';
      img.loading = 'lazy';
      container.appendChild(img);
    });
  }

  renderGrid('projectGrid', projectUrls);
  renderGrid('certGrid', certUrls);
  renderGrid('hobbyGrid', hobbyUrls);

})();