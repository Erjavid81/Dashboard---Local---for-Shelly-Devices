const TRANSLATIONS = {
  en: {
    // General
    "app.title": "Shelly Hub",
    "app.subtitle": "Your Local Smart Home Control Panel",
    "btn.addDevice": "Add Device",
    "btn.cloud": "Shelly Cloud",
    "btn.back": "← Dashboard",
    "btn.save": "⚡ Save Device",
    "btn.clear": "✕ Clear",
    "btn.copy": "📋 Copy",
    "btn.openAll": "Open All",
    "lbl.online": "● Online",
    
    // Stats
    "stat.devices": "Configured Devices",
    "stat.categories": "Categories",
    "stat.rooms": "Rooms",
    
    // Search & Filter
    "search.placeholder": "Search device, room, IP...",
    "view.label": "View:",
    "cat.all": "All Devices",
    
    // Categories
    "cat.tapparelle": "Rollers",
    "cat.energia": "Energy",
    "cat.illuminazione": "Lighting",
    "cat.riscaldamento": "Heating",
    "cat.sicurezza": "Security",
    "cat.prese": "Smart Plugs",
    "cat.altro": "Other",
    
    // Grid
    "card.open": "Open →",
    "empty.title": "No results",
    "empty.desc": "Try another search term or change category.",
    "section.results": "Search Results",
    "section.found": "found",
    "section.deviceCount": "devices",
    
    // Footer
    "footer.desc": "Shelly Hub • Local Smart Home Dashboard",
    "footer.manage": "Manage devices",
    "footer.community": "Community",
    
    // Add Device Page
    "add.title": "Manage <span>Devices</span>",
    "add.subtitle": "Configure your Shelly devices — Static IP, category, room",
    
    "add.panel1.title": "New Device",
    "add.panel1.sub": "Fill the form to save the device instantly",
    "add.info.how": "How it works:",
    "add.info.desc": "This form saves the device directly to your browser memory (localStorage). First, assign a static IP to your Shelly.",
    
    "lbl.name": "Device name *",
    "lbl.room": "Room",
    "lbl.model": "Shelly Model *",
    "lbl.category": "Category *",
    "lbl.ip": "Static IP Address *",
    "lbl.image": "Image (path in images/ folder)",
    "lbl.imageDesc": "Download images from shelly.com and save them in the images/ folder",
    "lbl.color": "Badge Color",
    "lbl.notes": "Notes (optional)",
    
    "add.code.title": "Generated Code",
    "add.code.sub": "Copy and paste into devices.js inside the SHELLY_DEVICES array",
    "add.code.desc": "Open devices.js with a text editor and paste this block inside the SHELLY_DEVICES array, followed by a comma.",
    
    "add.ip.title": "How to assign a Static IP",
    "add.ip.sub": "Three methods, from simplest to most reliable",
    "add.ip.m1": "Method 1 — Shelly App",
    "add.ip.m1d": "Shelly App → select device → ⚙️ Settings → Internet and Security → WiFi → Static IP",
    "add.ip.m2": "Method 2 — Device Web Page",
    "add.ip.m2d": "Open http://<current-ip> → Network → Static IP → enter IP, gateway, subnet",
    "add.ip.m3": "Method 3 — DHCP reservation (recommended)",
    "add.ip.m3d": "From router: find device by MAC address → always assign the same IP.",
    
    "add.list.title": "Configured Devices",
    "add.list.sub": "devices saved",
    "add.list.empty": "No devices configured",
    
    "add.img.title": "Images Folder",
    "add.img.sub": "Add photos of your devices",
    "add.img.desc1": "Save images in the images/ folder and use the name in the image field of the form.",
    "add.img.desc2": "Recommended names:",
    "add.img.desc3": "📥 Download from: shelly.com",
    
    // Toasts
    "toast.opening": "Opening",
    "toast.openingAll": "Opening all devices...",
    "toast.reqFields": "⚠️ Fill in mandatory fields",
    "toast.invIp": "⚠️ Invalid IP format",
    "toast.genCode": "✅ Device saved!",
    "toast.copied": "📋 Copied to clipboard!"
  },
  
  it: {
    "app.title": "Shelly Hub",
    "app.subtitle": "Il tuo pannello di controllo smart home",
    "btn.addDevice": "Aggiungi Device",
    "btn.cloud": "Shelly Cloud",
    "btn.back": "← Dashboard",
    "btn.save": "⚡ Salva Device",
    "btn.clear": "✕ Pulisci",
    "btn.copy": "📋 Copia",
    "btn.openAll": "Apri tutti",
    "lbl.online": "● Online",
    
    "stat.devices": "Device configurati",
    "stat.categories": "Categorie",
    "stat.rooms": "Stanze",
    
    "search.placeholder": "Cerca device, stanza, IP…",
    "view.label": "Vista:",
    "cat.all": "Tutti i Device",
    
    "cat.tapparelle": "Tapparelle",
    "cat.energia": "Energia",
    "cat.illuminazione": "Illuminazione",
    "cat.riscaldamento": "Riscaldamento",
    "cat.sicurezza": "Sicurezza",
    "cat.prese": "Prese Smart",
    "cat.altro": "Altro",
    
    "card.open": "Apri →",
    "empty.title": "Nessun risultato",
    "empty.desc": "Prova con un altro termine o cambia la categoria.",
    "section.results": "Risultati ricerca",
    "section.found": "trovati",
    "section.deviceCount": "device",
    
    "footer.desc": "Shelly Hub • Smart Home Dashboard locale",
    "footer.manage": "Gestisci device",
    "footer.community": "Community",
    
    "add.title": "Gestisci <span>Device</span>",
    "add.subtitle": "Configura i tuoi dispositivi Shelly — IP fisso, categoria, stanza",
    
    "add.panel1.title": "Nuovo Device",
    "add.panel1.sub": "Compila il form per salvare il dispositivo all'istante",
    "add.info.how": "Come funziona:",
    "add.info.desc": "Questo form salva il dispositivo direttamente nella memoria del tuo browser (localStorage). Assegna prima un IP fisso al tuo Shelly.",
    
    "lbl.name": "Nome device *",
    "lbl.room": "Stanza",
    "lbl.model": "Modello Shelly *",
    "lbl.category": "Categoria *",
    "lbl.ip": "Indirizzo IP fisso *",
    "lbl.image": "Immagine (path nella cartella images/)",
    "lbl.imageDesc": "Scarica le immagini da shelly.com e salvale nella cartella images/",
    "lbl.color": "Colore badge",
    "lbl.notes": "Note (opzionale)",
    
    "add.code.title": "Codice generato",
    "add.code.sub": "Copia e incolla in devices.js nell'array SHELLY_DEVICES",
    "add.code.desc": "Apri devices.js con un editor di testo e incolla questo blocco dentro l'array SHELLY_DEVICES, seguito da una virgola.",
    
    "add.ip.title": "Come assegnare un IP fisso",
    "add.ip.sub": "Tre metodi, dal più semplice al più affidabile",
    "add.ip.m1": "Metodo 1 — App Shelly",
    "add.ip.m1d": "App Shelly → seleziona device → ⚙️ Impostazioni → Internet e sicurezza → WiFi → IP statico",
    "add.ip.m2": "Metodo 2 — Pagina web del device",
    "add.ip.m2d": "Apri http://<ip-attuale> → Network → Static IP → inserisci IP, gateway, subnet",
    "add.ip.m3": "Metodo 3 — DHCP reservation (consigliato)",
    "add.ip.m3d": "Dal router: trova il device per MAC address → assegna sempre lo stesso IP.",
    
    "add.list.title": "Device configurati",
    "add.list.sub": "device salvati",
    "add.list.empty": "Nessun device configurato",
    
    "add.img.title": "Cartella immagini",
    "add.img.sub": "Aggiungi le foto dei tuoi device",
    "add.img.desc1": "Salva le immagini nella cartella images/ e usa il nome nel campo immagine del form.",
    "add.img.desc2": "Nomi consigliati:",
    "add.img.desc3": "📥 Scarica da: shelly.com",
    
    "toast.opening": "Apertura",
    "toast.openingAll": "Apertura tutti i device…",
    "toast.reqFields": "⚠️ Compila i campi obbligatori",
    "toast.invIp": "⚠️ Formato IP non valido",
    "toast.genCode": "✅ Dispositivo salvato!",
    "toast.copied": "📋 Copiato negli appunti!"
  },
  
  de: {
    "app.title": "Shelly Hub",
    "app.subtitle": "Dein lokales Smart Home Control Panel",
    "btn.addDevice": "Gerät hinzufügen",
    "btn.cloud": "Shelly Cloud",
    "btn.back": "← Dashboard",
    "btn.save": "⚡ Gerät speichern",
    "btn.clear": "✕ Löschen",
    "btn.copy": "📋 Kopieren",
    "btn.openAll": "Alle öffnen",
    "lbl.online": "● Online",
    
    "stat.devices": "Konfigurierte Geräte",
    "stat.categories": "Kategorien",
    "stat.rooms": "Räume",
    
    "search.placeholder": "Gerät, Raum, IP suchen...",
    "view.label": "Ansicht:",
    "cat.all": "Alle Geräte",
    
    "cat.tapparelle": "Rollläden",
    "cat.energia": "Energie",
    "cat.illuminazione": "Beleuchtung",
    "cat.riscaldamento": "Heizung",
    "cat.sicurezza": "Sicherheit",
    "cat.prese": "Steckdosen",
    "cat.altro": "Andere",
    
    "card.open": "Öffnen →",
    "empty.title": "Keine Ergebnisse",
    "empty.desc": "Versuchen Sie einen anderen Suchbegriff oder ändern Sie die Kategorie.",
    "section.results": "Suchergebnisse",
    "section.found": "gefunden",
    "section.deviceCount": "Geräte",
    
    "footer.desc": "Shelly Hub • Lokales Smart Home Dashboard",
    "footer.manage": "Geräte verwalten",
    "footer.community": "Community",
    
    "add.title": "Geräte <span>verwalten</span>",
    "add.subtitle": "Konfigurieren Sie Ihre Shelly-Geräte — Statische IP, Kategorie, Raum",
    
    "add.panel1.title": "Neues Gerät",
    "add.panel1.sub": "Füllen Sie das Formular aus und kopieren Sie den Code in devices.js",
    "add.info.how": "Wie es funktioniert:",
    "add.info.desc": "Dieses Formular generiert den Codeblock, der in die Datei devices.js kopiert werden soll. Weisen Sie Ihrem Shelly zunächst eine statische IP zu.",
    
    "lbl.name": "Gerätename *",
    "lbl.room": "Raum",
    "lbl.model": "Shelly Modell *",
    "lbl.category": "Kategorie *",
    "lbl.ip": "Statische IP-Adresse *",
    "lbl.image": "Bild (Pfad im Ordner images/)",
    "lbl.imageDesc": "Laden Sie Bilder von shelly.com herunter und speichern Sie sie im Ordner images/",
    "lbl.color": "Abzeichenfarbe",
    "lbl.notes": "Notizen (optional)",
    
    "add.code.title": "Generierter Code",
    "add.code.sub": "Kopieren und in devices.js im SHELLY_DEVICES-Array einfügen",
    "add.code.desc": "Öffnen Sie devices.js mit einem Texteditor und fügen Sie diesen Block in das Array SHELLY_DEVICES ein, gefolgt von einem Komma.",
    
    "add.ip.title": "Wie man eine statische IP zuweist",
    "add.ip.sub": "Drei Methoden, von einfach bis zuverlässig",
    "add.ip.m1": "Methode 1 — Shelly App",
    "add.ip.m1d": "Shelly App → Gerät auswählen → ⚙️ Einstellungen → Internet und Sicherheit → WiFi → Statische IP",
    "add.ip.m2": "Methode 2 — Geräte-Webseite",
    "add.ip.m2d": "Öffnen Sie http://<aktuelle-ip> → Netzwerk → Statische IP → IP, Gateway, Subnetz eingeben",
    "add.ip.m3": "Methode 3 — DHCP-Reservierung (empfohlen)",
    "add.ip.m3d": "Vom Router: Gerät anhand der MAC-Adresse finden → immer dieselbe IP zuweisen.",
    
    "add.list.title": "Konfigurierte Geräte",
    "add.list.sub": "Geräte in der Datei devices.js",
    "add.list.empty": "Keine Geräte konfiguriert",
    
    "add.img.title": "Bilderordner",
    "add.img.sub": "Fügen Sie Fotos Ihrer Geräte hinzu",
    "add.img.desc1": "Speichern Sie Bilder im Ordner images/ und verwenden Sie den Namen im Bildfeld des Formulars.",
    "add.img.desc2": "Empfohlene Namen:",
    "add.img.desc3": "📥 Herunterladen von: shelly.com — Produktseiten → Produktbilder",
    
    "toast.opening": "Öffnung",
    "toast.openingAll": "Alle Geräte öffnen...",
    "toast.reqFields": "⚠️ Pflichtfelder ausfüllen",
    "toast.invIp": "⚠️ Ungültiges IP-Format",
    "toast.genCode": "✅ Code generiert!",
    "toast.copied": "📋 In die Zwischenablage kopiert!"
  },
  
  es: {
    "app.title": "Shelly Hub",
    "app.subtitle": "Tu Panel de Control Smart Home Local",
    "btn.addDevice": "Añadir Dispositivo",
    "btn.cloud": "Shelly Cloud",
    "btn.back": "← Dashboard",
    "btn.save": "⚡ Generar Código",
    "btn.clear": "✕ Limpiar",
    "btn.copy": "📋 Copiar",
    "btn.openAll": "Abrir Todos",
    "lbl.online": "● Online",
    
    "stat.devices": "Dispositivos Configurados",
    "stat.categories": "Categorías",
    "stat.rooms": "Habitaciones",
    
    "search.placeholder": "Buscar dispositivo, habitación, IP...",
    "view.label": "Vista:",
    "cat.all": "Todos",
    
    "cat.tapparelle": "Persianas",
    "cat.energia": "Energía",
    "cat.illuminazione": "Iluminación",
    "cat.riscaldamento": "Calefacción",
    "cat.sicurezza": "Seguridad",
    "cat.prese": "Enchufes",
    "cat.altro": "Otros",
    
    "card.open": "Abrir →",
    "empty.title": "Sin resultados",
    "empty.desc": "Prueba con otro término o cambia de categoría.",
    "section.results": "Resultados",
    "section.found": "encontrados",
    "section.deviceCount": "dispositivos",
    
    "footer.desc": "Shelly Hub • Dashboard Local Smart Home",
    "footer.manage": "Gestionar dispositivos",
    "footer.community": "Comunidad",
    
    "add.title": "Gestionar <span>Dispositivos</span>",
    "add.subtitle": "Configura tus dispositivos Shelly — IP estática, categoría, habitación",
    
    "add.panel1.title": "Nuevo Dispositivo",
    "add.panel1.sub": "Rellena el formulario y copia el código en devices.js",
    "add.info.how": "Cómo funciona:",
    "add.info.desc": "Este formulario genera el bloque de código para copiar en devices.js. Primero, asigna una IP estática a tu Shelly.",
    
    "lbl.name": "Nombre del dispositivo *",
    "lbl.room": "Habitación",
    "lbl.model": "Modelo Shelly *",
    "lbl.category": "Categoría *",
    "lbl.ip": "Dirección IP estática *",
    "lbl.image": "Imagen (ruta en la carpeta images/)",
    "lbl.imageDesc": "Descarga imágenes de shelly.com y guárdalas en images/",
    "lbl.color": "Color del Badge",
    "lbl.notes": "Notas (opcional)",
    
    "add.code.title": "Código Generado",
    "add.code.sub": "Copia y pega en devices.js dentro del array SHELLY_DEVICES",
    "add.code.desc": "Abre devices.js con un editor de texto y pega este bloque dentro del array SHELLY_DEVICES, seguido de una coma.",
    
    "add.ip.title": "Cómo asignar una IP estática",
    "add.ip.sub": "Tres métodos, del más simple al más fiable",
    "add.ip.m1": "Método 1 — App Shelly",
    "add.ip.m1d": "App Shelly → selecciona dispositivo → ⚙️ Ajustes → Internet y Seguridad → WiFi → IP Estática",
    "add.ip.m2": "Método 2 — Página web del dispositivo",
    "add.ip.m2d": "Abre http://<ip-actual> → Network → Static IP → introduce IP, gateway, subnet",
    "add.ip.m3": "Método 3 — Reserva DHCP (recomendado)",
    "add.ip.m3d": "Desde el router: busca el dispositivo por dirección MAC → asigna siempre la misma IP.",
    
    "add.list.title": "Dispositivos Configurados",
    "add.list.sub": "dispositivos en devices.js",
    "add.list.empty": "Sin dispositivos configurados",
    
    "add.img.title": "Carpeta de imágenes",
    "add.img.sub": "Añade fotos de tus dispositivos",
    "add.img.desc1": "Guarda las imágenes en images/ y usa el nombre en el campo de imagen.",
    "add.img.desc2": "Nombres recomendados:",
    "add.img.desc3": "📥 Descarga desde: shelly.com",
    
    "toast.opening": "Abriendo",
    "toast.openingAll": "Abriendo todos los dispositivos...",
    "toast.reqFields": "⚠️ Rellena los campos obligatorios",
    "toast.invIp": "⚠️ Formato de IP inválido",
    "toast.genCode": "✅ ¡Código generado!",
    "toast.copied": "📋 ¡Copiado al portapapeles!"
  },
  
  fr: {
    "app.title": "Shelly Hub",
    "app.subtitle": "Votre panneau de contrôle domotique local",
    "btn.addDevice": "Ajouter un Appareil",
    "btn.cloud": "Shelly Cloud",
    "btn.back": "← Tableau de bord",
    "btn.save": "⚡ Générer le Code",
    "btn.clear": "✕ Effacer",
    "btn.copy": "📋 Copier",
    "btn.openAll": "Tout Ouvrir",
    "lbl.online": "● En ligne",
    
    "stat.devices": "Appareils Configurés",
    "stat.categories": "Catégories",
    "stat.rooms": "Pièces",
    
    "search.placeholder": "Chercher appareil, pièce, IP...",
    "view.label": "Vue:",
    "cat.all": "Tous les Appareils",
    
    "cat.tapparelle": "Volets",
    "cat.energia": "Énergie",
    "cat.illuminazione": "Éclairage",
    "cat.riscaldamento": "Chauffage",
    "cat.sicurezza": "Sécurité",
    "cat.prese": "Prises Smart",
    "cat.altro": "Autre",
    
    "card.open": "Ouvrir →",
    "empty.title": "Aucun résultat",
    "empty.desc": "Essayez un autre terme de recherche ou changez de catégorie.",
    "section.results": "Résultats",
    "section.found": "trouvés",
    "section.deviceCount": "appareils",
    
    "footer.desc": "Shelly Hub • Tableau de bord local Smart Home",
    "footer.manage": "Gérer les appareils",
    "footer.community": "Communauté",
    
    "add.title": "Gérer les <span>Appareils</span>",
    "add.subtitle": "Configurez vos appareils Shelly — IP statique, catégorie, pièce",
    
    "add.panel1.title": "Nouvel Appareil",
    "add.panel1.sub": "Remplissez le formulaire et copiez le code dans devices.js",
    "add.info.how": "Comment ça marche:",
    "add.info.desc": "Ce formulaire génère le bloc de code à copier dans devices.js. Attribuez d'abord une IP statique à votre Shelly.",
    
    "lbl.name": "Nom de l'appareil *",
    "lbl.room": "Pièce",
    "lbl.model": "Modèle Shelly *",
    "lbl.category": "Catégorie *",
    "lbl.ip": "Adresse IP statique *",
    "lbl.image": "Image (chemin dans le dossier images/)",
    "lbl.imageDesc": "Téléchargez des images sur shelly.com et enregistrez-les dans images/",
    "lbl.color": "Couleur du badge",
    "lbl.notes": "Notes (optionnel)",
    
    "add.code.title": "Code Généré",
    "add.code.sub": "Copiez et collez dans devices.js dans le tableau SHELLY_DEVICES",
    "add.code.desc": "Ouvrez devices.js avec un éditeur de texte et collez ce bloc dans le tableau SHELLY_DEVICES, suivi d'une virgule.",
    
    "add.ip.title": "Comment attribuer une IP statique",
    "add.ip.sub": "Trois méthodes, de la plus simple à la plus fiable",
    "add.ip.m1": "Méthode 1 — App Shelly",
    "add.ip.m1d": "App Shelly → sélectionnez l'appareil → ⚙️ Paramètres → Internet et Sécurité → WiFi → IP Statique",
    "add.ip.m2": "Méthode 2 — Page web de l'appareil",
    "add.ip.m2d": "Ouvrez http://<ip-actuelle> → Réseau → IP Statique → entrez IP, passerelle, sous-réseau",
    "add.ip.m3": "Méthode 3 — Réservation DHCP (recommandé)",
    "add.ip.m3d": "Depuis le routeur: trouvez l'appareil par adresse MAC → attribuez toujours la même IP.",
    
    "add.list.title": "Appareils Configurés",
    "add.list.sub": "appareils dans devices.js",
    "add.list.empty": "Aucun appareil configuré",
    
    "add.img.title": "Dossier d'images",
    "add.img.sub": "Ajoutez des photos de vos appareils",
    "add.img.desc1": "Enregistrez les images dans images/ et utilisez le nom dans le champ image.",
    "add.img.desc2": "Noms recommandés:",
    "add.img.desc3": "📥 Télécharger depuis: shelly.com",
    
    "toast.opening": "Ouverture",
    "toast.openingAll": "Ouverture de tous les appareils...",
    "toast.reqFields": "⚠️ Remplissez les champs obligatoires",
    "toast.invIp": "⚠️ Format IP invalide",
    "toast.genCode": "✅ Code généré!",
    "toast.copied": "📋 Copié dans le presse-papiers!"
  }
};

let currentLang = localStorage.getItem('shellyLang') || 'en';

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  localStorage.setItem('shellyLang', lang);
  applyTranslations();
  
  // Aggiorna classe attiva sui bottoni se presenti
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function applyTranslations() {
  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      // Se l'elemento ha span HTML all'interno che vogliamo preservare in alcuni casi
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = dict[key];
      } else {
        el.innerHTML = dict[key];
      }
    }
  });
}

// Inizializza al caricamento
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
});
