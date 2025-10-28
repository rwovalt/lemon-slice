// jar.js – inject the just-saved memory as a new animated card
(function(){
    const grid = document.querySelector('.memory-grid');
    if (!grid) return;
  
    const isPending = localStorage.getItem('lemon.pendingDrop') === '1';
    const preview = JSON.parse(localStorage.getItem('lemon.pendingPreview') || 'null');
    const list = JSON.parse(localStorage.getItem('lemon.memories') || '[]');
  
    function renderCard(item, animate=false){
      const el = document.createElement('article');
      el.className = 'lemon-slice-container' + (animate ? ' lemon-drop' : '');
      const date = new Date(item.dateISO || Date.now());
      const month = date.toLocaleString(undefined, { month: 'short' }).toUpperCase();
      const day = String(date.getDate()).padStart(2,'0');
  
      el.innerHTML = `
        <div class="lemon-circle lemon-fresh-1day">
          <svg class="lemon-svg" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="48" fill="#FFEB3B" opacity="0.3"/>
            <circle cx="50" cy="50" r="40" fill="#FFF59D" opacity="0.4"/>
            <circle cx="50" cy="50" r="32" fill="#FFFDE7" opacity="0.5"/>
            <circle cx="50" cy="50" r="24" fill="#FFFDE7" opacity="0.6"/>
            <line x1="50" y1="50" x2="50" y2="2" stroke="#FDD835" stroke-width="1.5" opacity="0.6"/>
            <line x1="50" y1="50" x2="88" y2="25" stroke="#FDD835" stroke-width="1.5" opacity="0.6"/>
            <line x1="50" y1="50" x2="88" y2="75" stroke="#FDD835" stroke-width="1.5" opacity="0.6"/>
            <line x1="50" y1="50" x2="50" y2="98" stroke="#FDD835" stroke-width="1.5" opacity="0.6"/>
            <line x1="50" y1="50" x2="12" y2="75" stroke="#FDD835" stroke-width="1.5" opacity="0.6"/>
            <line x1="50" y1="50" x2="12" y2="25" stroke="#FDD835" stroke-width="1.5" opacity="0.6"/>
          </svg>
          <div class="lemon-content">
            <time class="date-stamp">${month} ${day}</time>
            <div class="memory-tags">${item.place ? item.place + '<br>' : ''}${item.tags || '—'}</div>
            <p class="memory-preview">"${item.text}"</p>
          </div>
        </div>
      `;
      grid.prepend(el);
    }
  
    // On first load after save → animate
    if (isPending && preview){
      renderCard(preview, true);
      localStorage.removeItem('lemon.pendingDrop');
      localStorage.removeItem('lemon.pendingPreview');
    }
  
    // Ensure persisted list is rendered on later visits (no animation)
    // Avoid duplicating the just-animated one by starting at 1 if applicable
    const start = (isPending && preview) ? 1 : 0;
    for (let i = start; i < list.length; i++){
      renderCard(list[i], false);
    }
  })();
  