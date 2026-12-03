document.addEventListener('DOMContentLoaded', () => {
  
  //barre de recherche dans le header
  const searchInput = document.querySelector('.header-right input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      const cards = document.querySelectorAll('.manga-card');
      
      cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        if (title.includes(query)) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  // filtre de la page séries
  const genreFilter = document.getElementById('genre-filter');
  const statusFilter = document.getElementById('status-filter');
  
  if (genreFilter && statusFilter) {
    const filterMangas = () => {
      const selectedGenre = genreFilter.value;
      const selectedStatus = statusFilter.value;
      const cards = document.querySelectorAll('.manga-card');

      cards.forEach(card => {
        // récupération des attributs de données configurés sur le HTML
        const cardGenres = card.getAttribute('data-genres') ? card.getAttribute('data-genres').split(' ') : [];
        const cardStatus = card.getAttribute('data-status');

        const matchesGenre = (selectedGenre === 'all' || cardGenres.includes(selectedGenre));
        const matchesStatus = (selectedStatus === 'all' || cardStatus === selectedStatus);

        if (matchesGenre && matchesStatus) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    };

    genreFilter.addEventListener('change', filterMangas);
    statusFilter.addEventListener('change', filterMangas);
  }

  // formulaire de contact
  const contactForm = document.getElementById('contact-form');
  const successMessage = document.getElementById('form-success');
  
  if (contactForm && successMessage) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault(); // empêche le rechargement de la page de base
      
      // cache le formulaire et affiche le bloc de succès
      contactForm.style.display = 'none';
      successMessage.style.display = 'block';
    });
  }

  // navigation par sélecteur de chapitres
  const chapterSelect = document.getElementById('chapter-select');
  if (chapterSelect) {
    chapterSelect.addEventListener('change', (e) => {
      const chosenChapter = e.target.value;
      // met à jour dynamiquement le titre principal pour simuler le changement
      const mainTitle = document.querySelector('h1');
      if (mainTitle) {
        mainTitle.textContent = `Nano Machine - Chapitre ${chosenChapter}`;
      }
    });
  }
});