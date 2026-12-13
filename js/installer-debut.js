  // Ouverte depuis l'écran d'accueil (l'icône ajoutée ici) : direction l'app.
  // ?partage : ouverte depuis Réglages pour montrer le QR code à un ami, on reste ici.
  if ((matchMedia('(display-mode: standalone)').matches || navigator.standalone) && !location.search.includes('partage')) location.replace('./#/programmes');
