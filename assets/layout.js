
  const mascot = document.querySelector('.fox-wrapper'); 
  const container = document.querySelector('.flex-container');
  // Speichert die ursprüngliche mobile Reihenfolge der Blöcke
  const originalBloecke = Array.from(container.children);
  let istZweispaltig = null;

  // Misst die genaue Pixelbreite eines Zeichens ("0")
  function getCharWidth(el) {
    const span = document.createElement('span');
    span.textContent = '0';
    span.style.visibility = 'hidden';
    span.style.position = 'absolute';
    el.appendChild(span);
    const width = span.getBoundingClientRect().width;
    el.removeChild(span);
    return width;
  }

  function updateLayout(breiteInPixeln) {
    const zeichenBreite = getCharWidth(container);
    const anzahlZeichen = breiteInPixeln / zeichenBreite;

    // Wechsel zu ZWEISPALTIG (ab 80 Zeichen)
    if (anzahlZeichen >= 80 && istZweispaltig !== true) {
      istZweispaltig = true;
      container.classList.add('zweispaltig');

      const col1 = document.createElement('div');
      col1.className = 'col-breit';
      const col2 = document.createElement('div');
      col2.className = 'col-eng';

      originalBloecke.forEach(block => {
        if (block.classList.contains('spalte-1')) {
          col1.appendChild(block);
        } else {
          col2.appendChild(block);
        }
      });

      container.innerHTML = '';
      container.appendChild(col1);
      container.appendChild(col2);
      mascot.classList.remove('zentriert');
      mascot.classList.add('links');
    } 
    // Wechsel zurück zu EINSPALTIG (unter 80 Zeichen)
    else if (anzahlZeichen < 80 && istZweispaltig !== false) {
      istZweispaltig = false;
      container.classList.remove('zweispaltig');
      container.innerHTML = '';

      // Stellt die exakte mobile Reihenfolge wieder her
      originalBloecke.forEach(block => container.appendChild(block));
      mascot.classList.remove('links');
      mascot.classList.add('zentriert');
    }
  }

  // Überwacht Größenänderungen live (z. B. beim Drehen des Handys oder Fenster-Resize)
  const observer = new ResizeObserver(entries => {
    for (let entry of entries) {
      updateLayout(entry.contentRect.width);
    }
  });

  observer.observe(container);
