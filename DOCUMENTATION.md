# Docsen Online - Documentation Technique

> Template Frontend pour Système de Prise de Rendez-vous Médicaux

## Table des matières

1. [Présentation du Projet](#présentation-du-projet)
2. [Architecture](#architecture)
3. [Structure des Fichiers](#structure-des-fichiers)
4. [Design System](#design-system)
5. [Composants JavaScript](#composants-javascript)
6. [Services et API](#services-et-api)
7. [Pages et Fonctionnalités](#pages-et-fonctionnalités)
8. [Guide d'Intégration API](#guide-dintégration-api)
9. [Intégration CRM](#intégration-crm)
10. [Personnalisation](#personnalisation)
11. [Bonnes Pratiques](#bonnes-pratiques)
12. [Déploiement](#déploiement)

---

## Présentation du Projet

### Description

Docsen Online est un template frontend complet pour la prise de rendez-vous médicaux en ligne. Conçu pour le contexte sénégalais, il offre une interface moderne, accessible et responsive pour :

- Rechercher des médecins par spécialité ou établissement
- Consulter les profils des médecins
- Sélectionner des créneaux horaires disponibles
- Gérer l'authentification des patients
- Lire des articles de santé

### Caractéristiques Principales

| Caractéristique | Description |
|-----------------|-------------|
| **Mobile-First** | Design responsive optimisé pour tous les appareils |
| **Vanilla JS** | Aucune dépendance externe, code léger et performant |
| **API-Ready** | Architecture préparée pour l'intégration d'APIs réelles |
| **Accessible** | Conforme aux bonnes pratiques d'accessibilité (ARIA) |
| **Modulaire** | Structure SOLID facilitant la maintenance |

### Technologies Utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Variables CSS, Flexbox, Grid, Media Queries
- **JavaScript ES6+** : Modules, Classes, Async/Await
- **Fonts** : DM Sans, Nunito Sans (Google Fonts)

---

## Architecture

### Principes de Conception

Le projet suit les principes **KISS** (Keep It Simple, Stupid) et **SOLID** :

```
┌─────────────────────────────────────────────────────────────┐
│                      PAGES HTML                              │
│  (index.html, search.html, doctor.html, auth.html, etc.)    │
├─────────────────────────────────────────────────────────────┤
│                    JAVASCRIPT                                │
│  ┌─────────┐  ┌─────────┐  ┌──────────┐  ┌───────────┐     │
│  │ app.js  │  │ auth.js │  │calendar.js│  │ utils.js  │     │
│  │ (Main)  │  │ (Auth)  │  │(Booking) │  │ (Helpers) │     │
│  └────┬────┘  └────┬────┘  └────┬─────┘  └─────┬─────┘     │
│       │            │            │              │            │
│       └────────────┴────────────┴──────────────┘            │
│                           │                                  │
│                    ┌──────┴──────┐                          │
│                    │ services.js │                          │
│                    │ (API Layer) │                          │
│                    └─────────────┘                          │
├─────────────────────────────────────────────────────────────┤
│                        CSS                                   │
│  ┌──────────┐ ┌────────────┐ ┌──────────┐ ┌────────────┐   │
│  │ base.css │ │ layout.css │ │components│ │responsive  │   │
│  │ (Reset)  │ │ (Grid)     │ │   .css   │ │   .css     │   │
│  └──────────┘ └────────────┘ └──────────┘ └────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Flux de Données

```
User Action → DOM Event → Handler Function → ApiService → Storage/Display
                                    ↓
                         [Mock Data / Real API]
```

---

## Structure des Fichiers

```
template-docsen-online/
│
├── index.html              # Page d'accueil
├── search.html             # Recherche de médecins
├── doctor.html             # Profil médecin + réservation
├── auth.html               # Authentification (login/register)
├── articles.html           # Articles de santé
│
├── assets/
│   ├── css/
│   │   ├── base.css        # Reset, variables, typographie
│   │   ├── layout.css      # Containers, grilles, sections
│   │   ├── components.css  # Boutons, cartes, formulaires
│   │   └── responsive.css  # Media queries
│   │
│   ├── js/
│   │   ├── utils.js        # Utilitaires (DOM, Storage, Toast)
│   │   ├── services.js     # API simulée + données mock
│   │   ├── app.js          # Initialisation principale
│   │   ├── auth.js         # Gestion authentification
│   │   └── calendar.js     # Calendrier de réservation
│   │
│   └── img/
│       └── .gitkeep
│
└── DOCUMENTATION.md        # Ce fichier
```

---

## Design System

### Variables CSS

Toutes les valeurs de design sont centralisées dans `:root` (fichier `base.css`) :

#### Couleurs

```css
/* Couleurs principales */
--color-primary: #0D7377;        /* Teal - Couleur principale */
--color-primary-light: #14A3A8;
--color-primary-dark: #095456;
--color-primary-subtle: #E8F6F6;

/* Couleurs secondaires */
--color-secondary: #32936F;      /* Vert - Succès */
--color-accent: #F4A261;         /* Orange - Accent */

/* Couleurs sémantiques */
--color-success: #34A853;
--color-warning: #FBBC04;
--color-error: #EA4335;
--color-info: #4285F4;
```

#### Typographie

```css
/* Familles de polices */
--font-family-primary: 'Nunito Sans', sans-serif;  /* Corps */
--font-family-heading: 'DM Sans', sans-serif;       /* Titres */

/* Tailles de police */
--font-size-xs: 0.75rem;     /* 12px */
--font-size-sm: 0.875rem;    /* 14px */
--font-size-base: 1rem;      /* 16px */
--font-size-md: 1.125rem;    /* 18px */
--font-size-lg: 1.25rem;     /* 20px */
--font-size-xl: 1.5rem;      /* 24px */
--font-size-2xl: 1.875rem;   /* 30px */
```

#### Espacements

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
```

### Composants CSS

#### Boutons

```html
<!-- Bouton primaire -->
<button class="btn btn--primary">Confirmer</button>

<!-- Bouton secondaire -->
<button class="btn btn--secondary">Annuler</button>

<!-- Bouton large -->
<button class="btn btn--primary btn--lg">Grande action</button>

<!-- Bouton pleine largeur -->
<button class="btn btn--primary btn--block">Pleine largeur</button>
```

#### Cartes

```html
<!-- Carte de médecin -->
<article class="provider-card">
    <div class="provider-card__avatar">...</div>
    <div class="provider-card__content">
        <h3 class="provider-card__name">Dr. Nom</h3>
        <p class="provider-card__specialty">Spécialité</p>
        <p class="provider-card__location">Hôpital • Distance</p>
    </div>
</article>

<!-- Carte générique -->
<div class="card">
    <div class="card__header">...</div>
    <div class="card__body">...</div>
    <div class="card__footer">...</div>
</div>
```

#### Formulaires

```html
<div class="form-group">
    <label class="form-label form-label--required">Nom</label>
    <input type="text" class="form-input" placeholder="Votre nom">
    <p class="form-error">Message d'erreur</p>
</div>

<!-- Champ téléphone avec préfixe -->
<div class="phone-input">
    <span class="phone-input__prefix">🇸🇳 +221</span>
    <input type="tel" class="form-input phone-input__input">
</div>
```

#### Chips/Tags

```html
<div class="chips-container">
    <button class="chip chip--active" data-filter="all">Tous</button>
    <button class="chip" data-filter="cardiologie">Cardiologie</button>
</div>
```

---

## Composants JavaScript

### DOM Utilities (`utils.js`)

```javascript
// Sélection d'éléments
DOM.$('#element');           // querySelector
DOM.$$('.elements');         // querySelectorAll

// Événements
DOM.on('#btn', 'click', handler);
DOM.onAll('.btns', 'click', handler);

// Affichage
DOM.show(element);           // Retire la classe 'hidden'
DOM.hide(element);           // Ajoute la classe 'hidden'
DOM.toggleClass(element, 'active', true);
```

### Storage Utilities

```javascript
// Stockage local (préfixe automatique 'docsen_')
Storage.set('user', { id: 1, name: 'John' });
Storage.get('user');         // { id: 1, name: 'John' }
Storage.get('unknown', []);  // [] (valeur par défaut)
Storage.remove('user');
Storage.clear();             // Efface toutes les clés 'docsen_'
```

### Toast Notifications

```javascript
// Initialisation (une fois au chargement)
Toast.init();

// Affichage
Toast.success('Opération réussie');
Toast.error('Une erreur est survenue');
Toast.warning('Attention');
Toast.info('Information');
```

### Modal Manager

```javascript
// Ouvrir/Fermer
Modal.open('confirmModal');
Modal.close('confirmModal');
Modal.close();  // Ferme la modal active
```

### Format Utilities

```javascript
Format.phone('771234567');       // "77 123 45 67"
Format.maskPhone('771234567');   // "+221 77 *** ** 67"
Format.date(new Date());         // "lundi 19 janvier"
Format.time('09:30');            // "9h30"
Format.capitalize('hello');      // "Hello"
```

### Validation Utilities

```javascript
Validate.phone('771234567');     // true (Sénégal)
Validate.name('Amadou Diallo');  // true
Validate.form(formElement);      // Vérifie la validité HTML5
```

---

## Services et API

### ApiService (`services.js`)

Service centralisé pour toutes les interactions avec l'API :

```javascript
// Recherche de médecins
const doctors = await ApiService.searchDoctors({
    specialty: 'cardiologie',
    query: 'Diallo',
    sort: 'rating',          // 'relevance', 'distance', 'rating', 'name'
    availableOnly: true
});

// Récupérer un médecin
const doctor = await ApiService.getDoctor('doc-001');

// Créneaux horaires
const slots = await ApiService.getTimeSlots('doc-001', new Date());

// Authentification
const result = await ApiService.login(phone, password);
const result = await ApiService.register({ firstName, lastName, phone, password });
await ApiService.logout();

// Rendez-vous
const result = await ApiService.bookAppointment({
    doctorId: 'doc-001',
    date: new Date().toISOString(),
    time: '09h30'
});
const appointments = await ApiService.getAppointments();

// Articles
const articles = await ApiService.getArticles({ category: 'prevention', limit: 5 });
const article = await ApiService.getArticle('art-001');
```

### BookingService

Service dédié à la gestion de la réservation en cours :

```javascript
// Initialisation
BookingService.setDoctorId('doc-001');      // Synchrone
await BookingService.init('doc-001');        // Asynchrone (charge données médecin)

// Sélection
BookingService.setDate(new Date());
BookingService.setTime('09h30');

// Vérification
BookingService.isComplete();                 // true si date + time + doctorId
const summary = BookingService.getSummary(); // Résumé formaté

// Soumission
const result = await BookingService.submit();

// Persistance (pour redirection auth)
BookingService.savePending();
BookingService.getPending();
BookingService.prepareForAuth();             // Sauvegarde avant redirect
await BookingService.resumeAfterAuth();      // Restaure après auth
```

### LocationService

```javascript
// Position GPS
const position = await LocationService.getCurrentPosition();
// { lat: 14.6937, lng: -17.4441, accuracy: 10 }

// Distance
const km = LocationService.calculateDistance(point1, point2);
const formatted = LocationService.formatDistance(5.2); // "5.2 km"
```

---

## Pages et Fonctionnalités

### Page d'Accueil (`index.html`)

- Hero avec CTA principal
- Statistiques clés
- Options de recherche (par spécialité, hôpital, proximité)
- Spécialités populaires
- Hôpitaux partenaires (carousel horizontal)
- Comment ça marche (3 étapes)
- Section articles de santé
- CTA final

### Page Recherche (`search.html`)

- Barre de recherche avec debounce
- Filtres par spécialité (chips)
- Tri (pertinence, distance, note, nom)
- Liste des résultats (cards cliquables)
- Géolocalisation optionnelle
- Placeholder carte (prêt pour intégration maps)
- États : chargement, vide, résultats

### Page Médecin (`doctor.html`)

- Profil complet du médecin
- Informations hôpital
- Calendrier interactif (sélection date)
- Grille des créneaux horaires
- Modal de confirmation
- Gestion de l'état de réservation
- Redirection auth si non connecté

### Page Authentification (`auth.html`)

- Formulaire connexion
- Formulaire inscription
- Validation en temps réel
- Gestion des erreurs
- Redirection post-authentification
- Affichage de la réservation en cours
- État de succès après confirmation

### Page Articles (`articles.html`)

- Liste des articles avec filtres par catégorie
- Cartes d'articles avec badge, extrait, temps de lecture
- Vue détail d'un article
- Barre de progression de lecture
- Articles similaires
- Partage (Web Share API)

---

## Guide d'Intégration API

### Étape 1 : Modifier ApiService

Remplacez les méthodes simulées par des appels réels :

```javascript
// Avant (mock)
async searchDoctors(filters = {}) {
    await this.delay(300, 800);
    let results = MOCK_DOCTORS.map(doc => ({...}));
    // ... filtrage local
    return results;
}

// Après (API réelle)
async searchDoctors(filters = {}) {
    const params = new URLSearchParams();
    if (filters.specialty) params.append('specialty', filters.specialty);
    if (filters.query) params.append('q', filters.query);
    if (filters.sort) params.append('sort', filters.sort);
    
    try {
        const response = await fetch(`${API_BASE_URL}/doctors?${params}`);
        if (!response.ok) throw new Error('Network error');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}
```

### Étape 2 : Configuration API

Ajoutez un fichier de configuration :

```javascript
// config.js
const CONFIG = {
    API_BASE_URL: 'https://api.votredomaine.com/v1',
    API_TIMEOUT: 10000,
    AUTH_TOKEN_KEY: 'docsen_auth_token'
};

// Headers avec authentification
function getAuthHeaders() {
    const token = Storage.get('auth_token');
    return {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
    };
}
```

### Étape 3 : Gestion des Tokens

```javascript
// Login avec token
async login(phone, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password })
    });
    
    const data = await response.json();
    
    if (data.success && data.token) {
        Storage.set('auth_token', data.token);
        Storage.set('user', data.user);
    }
    
    return data;
}
```

### Étape 4 : Format des Données Attendu

#### Médecin
```json
{
    "id": "doc-001",
    "firstName": "Amadou",
    "lastName": "Diallo",
    "fullName": "Dr. Amadou Diallo",
    "gender": "male",
    "specialty": "Médecine Générale",
    "hospital": {
        "id": "hop-001",
        "name": "Hôpital Principal de Dakar",
        "address": "1 Avenue Nelson Mandela, Dakar"
    },
    "available": true,
    "nextSlot": "09:00",
    "rating": 4.8,
    "consultationFee": 15000
}
```

#### Créneaux Horaires
```json
{
    "doctorId": "doc-001",
    "date": "2026-01-20",
    "slots": [
        { "time": "09h00", "available": true },
        { "time": "09h30", "available": false },
        { "time": "10h00", "available": true }
    ]
}
```

#### Rendez-vous
```json
{
    "id": "rdv-001",
    "doctorId": "doc-001",
    "patientId": "pat-001",
    "date": "2026-01-20T09:00:00Z",
    "time": "09h00",
    "status": "confirmed",
    "doctor": { ... },
    "hospital": { ... }
}
```

---

## Intégration CRM

### Webhooks

Déclenchez des événements vers votre CRM :

```javascript
// Après une inscription réussie
async function onUserRegistered(user) {
    await fetch('https://votre-crm.com/webhooks/new-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            event: 'user.registered',
            data: {
                id: user.id,
                name: `${user.firstName} ${user.lastName}`,
                phone: user.phone,
                source: 'docsen_online'
            }
        })
    });
}

// Après une réservation
async function onAppointmentBooked(appointment) {
    await fetch('https://votre-crm.com/webhooks/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            event: 'appointment.created',
            data: appointment
        })
    });
}
```

### Points d'Intégration

| Événement | Où l'intégrer | Données disponibles |
|-----------|---------------|---------------------|
| Inscription | `auth.js` → `handleRegister()` | user object |
| Connexion | `auth.js` → `handleLogin()` | user object |
| Recherche | `app.js` → `loadResults()` | filters, results count |
| Réservation | `calendar.js` → `handleProceedToConfirm()` | appointment object |
| Consultation article | `articles.html` → `showArticle()` | article id, title |

### Analytics

Ajoutez le tracking dans `utils.js` :

```javascript
const Analytics = {
    track(event, properties = {}) {
        // Google Analytics
        if (window.gtag) {
            gtag('event', event, properties);
        }
        
        // Matomo
        if (window._paq) {
            _paq.push(['trackEvent', 'Docsen', event, JSON.stringify(properties)]);
        }
        
        // Custom CRM
        // fetch('/analytics', { method: 'POST', body: JSON.stringify({ event, properties }) });
    }
};

// Utilisation
Analytics.track('search', { specialty: 'cardiologie', results: 12 });
Analytics.track('booking_started', { doctorId: 'doc-001' });
Analytics.track('booking_completed', { appointmentId: 'rdv-001' });
```

---

## Personnalisation

### Changer les Couleurs

Modifiez les variables dans `base.css` :

```css
:root {
    /* Votre palette */
    --color-primary: #votre-couleur;
    --color-primary-light: #votre-couleur-claire;
    --color-primary-dark: #votre-couleur-foncee;
    --color-primary-subtle: #votre-couleur-tres-claire;
}
```

### Ajouter une Spécialité

Dans `services.js` :

```javascript
const SPECIALTIES = [
    'Médecine Générale',
    'Pédiatrie',
    // ... existantes
    'Votre Nouvelle Spécialité'
];
```

### Ajouter une Langue

1. Créez un fichier `translations/wolof.js` :

```javascript
const TRANSLATIONS = {
    'Connexion': 'Lonku',
    'Inscription': 'Bindu',
    'Rechercher': 'Wut',
    // ...
};
```

2. Ajoutez une fonction de traduction dans `utils.js` :

```javascript
function t(key) {
    return TRANSLATIONS[key] || key;
}
```

### Modifier le Calendrier

Options disponibles lors de l'instanciation :

```javascript
const calendar = new Calendar({
    doctorId: 'doc-001',
    container: DOM.$('#monCalendrier'),
    onDateSelect: (date) => { /* custom handler */ },
    onSlotSelect: (time) => { /* custom handler */ },
    onBookingReady: (summary) => { /* show modal */ }
});
```

---

## Bonnes Pratiques

### Performance

- ✅ Utilisez `debounce()` pour les recherches (400ms)
- ✅ Lazy load des images si ajoutées
- ✅ Préférez CSS aux animations JS
- ✅ Minifiez les fichiers en production

### Accessibilité

- ✅ Tous les boutons ont des `aria-label`
- ✅ Les formulaires utilisent des labels explicites
- ✅ Les états focus sont visibles
- ✅ Le contraste des couleurs est suffisant
- ✅ Navigation possible au clavier

### Sécurité

- ⚠️ Ne stockez jamais de mots de passe en clair
- ⚠️ Validez toujours côté serveur
- ⚠️ Utilisez HTTPS en production
- ⚠️ Sanitizez les entrées utilisateur

### Maintenance

- ✅ Commentez les fonctions complexes
- ✅ Suivez la convention de nommage BEM pour CSS
- ✅ Un fichier JS = une responsabilité
- ✅ Testez sur mobile avant desktop

---

## Déploiement

### Build (optionnel)

Sans bundler, les fichiers sont prêts à l'emploi. Pour optimiser :

```bash
# Minification CSS (avec cssnano)
npx cssnano assets/css/base.css assets/css/base.min.css

# Minification JS (avec terser)
npx terser assets/js/utils.js -o assets/js/utils.min.js
```

### Configuration Serveur

```nginx
# Nginx - Exemple de configuration
server {
    listen 80;
    server_name docsen.votredomaine.com;
    root /var/www/docsen-online;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache des assets
    location ~* \.(css|js|png|jpg|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Variables d'Environnement

Créez un fichier `config.js` chargé avant les autres scripts :

```javascript
// config.js - À adapter selon l'environnement
window.APP_CONFIG = {
    API_URL: 'https://api.production.com',  // ou localhost en dev
    DEBUG: false
};
```

---

## Support et Contribution

### Fichiers à Modifier Fréquemment

| Besoin | Fichier |
|--------|---------|
| Changer les couleurs | `assets/css/base.css` |
| Modifier les données mock | `assets/js/services.js` |
| Ajouter une page | Copier `index.html` + modifier |
| Changer les textes | HTML directement |
| Modifier la logique auth | `assets/js/auth.js` |

### Checklist Avant Production

- [ ] Remplacer les données mock par l'API réelle
- [ ] Configurer l'URL de l'API
- [ ] Tester sur mobile (Chrome DevTools)
- [ ] Vérifier les textes et traductions
- [ ] Ajouter les mentions légales
- [ ] Configurer le tracking analytics
- [ ] Tester le parcours complet de réservation
- [ ] Vérifier les emails/SMS de confirmation

---

## Licence

Ce template est fourni à titre d'exemple. Adaptez-le selon vos besoins et conditions d'utilisation.

---

*Documentation générée le 19 janvier 2026 - Docsen Online v1.0*
