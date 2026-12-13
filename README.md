# Portfolio — Vania Dominguez
**BTS SIO SLAM / Cybersécurité · Développeuse web junior · RGPD**

> Portfolio personnel premium, design metal-tech sombre, 100% HTML/CSS/JS statique.

---

## 🗂 Structure des fichiers

```
portafolio_vania/
├── index.html                      ← Page d'accueil (hero + aperçus)
├── a_propos.html                   ← Profil, parcours, vision
├── competences.html                ← Cartes de compétences interactives (flip)
├── projets.html                    ← Cartes de projets (flip + filtre)
├── experiences.html                ← Timeline académique et professionnelle
├── veille.html                     ← Veille technologique par thème
├── contact.html                    ← Formulaire RGPD + carte + réseaux
├── sitemap.xml                     ← SEO sitemap
├── robots.txt                      ← Directives indexation
│
├── privacity/
│   ├── mentions-legales.html       ← Mentions légales conformes
│   └── politique-confidentialite.html ← Politique RGPD complète
│
└── assets/
    ├── css/
    │   ├── design-system.css       ← Variables, reset, nav, footer, animations
    │   ├── index.css               ← Styles spécifiques à l'accueil
    │   ├── competences.css         ← Styles cartes compétences
    │   ├── projets.css             ← Styles cartes projets
    │   └── pages.css               ← Styles partagés pages intérieures
    │
    ├── js/
    │   ├── main.js                 ← Cursor, particules, nav, reveal, form
    │   ├── competences.js          ← Données + filtre + flip compétences
    │   └── projets.js              ← Données + filtre + flip projets
    │
    ├── images/
    │   ├── avatar/
    │   │   ├── avatar.png          ← Avatar hero (à placer)
    │   │   └── Foto_DB.png         ← Photo profil (à placer)
    │   └── og-cover.jpg            ← Image Open Graph (à créer)
    │
    ├── icons/
    │   └── favicon.svg             ← Favicon (à placer)
    │
    └── documents/
        ├── CV_DBVS.pdf
        ├── canal_du_midi.pdf
        ├── atelier-cyber.pdf
        ├── contenus-digitaux.pdf
        └── identite-numerique.pdf
```

---

## 🎨 Design system

| Token | Valeur |
|---|---|
| `--bg` | `#050508` — fond principal |
| `--panel` | `#101015` — panneaux |
| `--violet` | `#8b5cf6` — couleur principale |
| `--violet2` | `#c084fc` — accents |
| `--cyan` | `#4cc9f0` — highlights |
| `--text` | `#f3f3f7` — texte principal |
| `--muted` | `#a5a5b8` — texte secondaire |

Police : **Inter** (Google Fonts) — 400, 500, 600, 700, 800, 900

---

## 🔒 Sécurité (headers HTTP)

Entêtes de sécurité définis dans chaque HTML via `<meta http-equiv>` :

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Pour GitHub Pages, ces entêtes sont définis côté HTML (pas de `.htaccess`).
Pour un hébergement Apache, créer un `.htaccess` avec :

```apache
Header always set X-Content-Type-Options "nosniff"
Header always set X-Frame-Options "DENY"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
```

---

## 🚀 Déploiement GitHub Pages

1. Pousser le dossier sur un repo GitHub
2. Settings → Pages → Source : `main` / `root`
3. Mettre à jour les URLs `canonical` et `sitemap.xml` avec votre domaine réel

---

## 📋 Checklist avant mise en ligne

- [ ] Remplacer `assets/images/avatar/avatar.png` par votre vrai avatar
- [ ] Remplacer `assets/images/avatar/Foto_DB.png` par votre vraie photo
- [ ] Créer `assets/images/og-cover.jpg` (1200×630px)
- [ ] Ajouter `assets/icons/favicon.svg`
- [ ] Mettre à jour les liens LinkedIn et GitHub dans `index.html` et le footer
- [ ] Vérifier les liens des projets dans `assets/js/projets.js`
- [ ] Mettre à jour `sitemap.xml` avec votre vrai domaine
- [ ] Tester le formulaire de contact (connecter Formspree ou Netlify Forms)

---

## 🔗 Connecter le formulaire (option Formspree)

```html
<form id="contact-form" action="https://formspree.io/f/VOTRE_ID" method="POST">
```

Créer un compte gratuit sur [formspree.io](https://formspree.io) pour recevoir les messages par email.

---

*Conçu et développé avec passion — 2026 Vania Dominguez*
