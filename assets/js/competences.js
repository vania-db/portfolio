/* competences.js — skill cards data + filter + flip */
(function () {
  "use strict";

  const skills = [
    { name:"HTML5",       icon:"devicon-html5-plain colored",    cats:["slam","design"], title:"Structure sémantique",       desc:"Sections claires, contenu bien hiérarchisé et pages lisibles.", detail:"Sites vitrines responsives avec structure propre, pages Accueil, Services, À propos et Contact.", project:"projets.html#html5" },
    { name:"CSS3",        icon:"devicon-css3-plain colored",     cats:["slam","design"], title:"Interface et identité",       desc:"Layouts premium, glass effect, gradients et responsive design.", detail:"Mise en forme avancée, animations, adaptation mobile et cohérence visuelle.", project:"projets.html#css3" },
    { name:"JavaScript",  icon:"devicon-javascript-plain colored",cats:["slam","design"],title:"Interactivité fluide",        desc:"Animations, filtres, menus et comportements dynamiques.", detail:"Manipulation du DOM, logique d'interface, simulateurs et interactions utilisateur.", project:"projets.html#javascript" },
    { name:"Python",      icon:"devicon-python-plain colored",   cats:["slam","cyber","ia"],title:"Automatisation & analyse", desc:"Scripts, logique, traitement de données et outils pratiques.", detail:"Automatisation, prompting IA, scripts et simulateur d'attaques par dictionnaire/brute force.", project:"projets.html#python" },
    { name:"PHP",         icon:"devicon-php-plain colored",      cats:["slam"],          title:"Logique serveur",             desc:"Formulaires, sessions et traitement côté back-end.", detail:"Développement PHP avec PDO/POO, connexion à la base de données et pages dynamiques.", project:"projets.html#php" },
    { name:"SQL / MySQL", icon:"devicon-mysql-plain colored",    cats:["slam"],          title:"Requêtes et données",         desc:"Création de tables, requêtes et organisation des données.", detail:"Modélisation MCD/MLD, requêtes SQL, bases MySQL et gestion des données applicatives.", project:"projets.html#sql" },
    { name:"React",       icon:"devicon-react-original colored", cats:["slam","design"], title:"Composants modernes",         desc:"Architecture modulaire et composants réutilisables.", detail:"Interfaces composées, composants front-end et logique SPA.", project:"projets.html#react" },
    { name:"Bootstrap",   icon:"devicon-bootstrap-plain colored",cats:["slam","design"], title:"UI rapide et cohérente",      desc:"Grilles, composants et mise en page rapide pour prototypes.", detail:"Maquettes responsives, pages vitrines et structuration front-end rapide.", project:"projets.html#bootstrap" },
    { name:"Tailwind",    icon:"devicon-tailwindcss-plain colored",cats:["slam","design"],title:"Utilitaires rapides",        desc:"Interfaces modulaires, design adaptatif et prototypage moderne.", detail:"Composants personnalisés, classes utilitaires et design cohérent.", project:"projets.html#tailwind" },
    { name:"VS Code",     icon:"devicon-vscode-plain colored",   cats:["slam","gestion"],title:"Éditeur de référence",        desc:"Environnement de travail pour coder, structurer et organiser.", detail:"Extensions, personnalisation et productivité dans les projets web.", project:"projets.html#vscode" },
    { name:"Git / GitHub",icon:"devicon-github-original colored",cats:["slam","gestion"],title:"Versionning",                desc:"Branches, commits, suivi des versions et travail collaboratif.", detail:"Gestion de repositories, README, documentation et partage des livrables.", project:"projets.html#github" },
    { name:"WordPress",   icon:"devicon-wordpress-plain colored",cats:["slam","design"], title:"CMS et gestion de contenu",   desc:"Création rapide de sites et organisation de contenus.", detail:"Maquettes WordPress, contenu web, optimisation mobile et gestion éditoriale.", project:"projets.html#wordpress" },
    { name:"UX/UI",       icon:"✨",                             cats:["design"],         title:"Expérience et interface",    desc:"Lisibilité, parcours utilisateur et cohérence visuelle.", detail:"Interfaces adaptées aux usages, aux profils et aux contraintes du projet.", project:"projets.html#uxui" },
    { name:"SEO",         icon:"📈",                            cats:["design"],          title:"Visibilité et structure",    desc:"Balises, contenu et optimisation pour mieux référencer.", detail:"Référencement web, hiérarchie, performance et contenus accessibles.", project:"projets.html#seo" },
    { name:"Responsive",  icon:"📱",                            cats:["design","slam"],   title:"Adaptation multi-écrans",   desc:"Sites fluides sur mobile, tablette et desktop.", detail:"Grilles flexibles et amélioration de l'expérience utilisateur.", project:"projets.html#responsive" },
    { name:"Cybersécurité",icon:"🛡️",                          cats:["cyber"],           title:"Protection et prévention",  desc:"Analyse des risques, hygiène numérique et sécurisation.", detail:"Sensibilisation cyber, bonnes pratiques, attaques par dictionnaire et brute force.", project:"projets.html#cybersecurite" },
    { name:"RGPD",        icon:"📄",                            cats:["cyber","design"],  title:"Respect des données",       desc:"Protection de la vie privée et conformité.", detail:"Pages légales, politique de confidentialité, cookies, consentement et conformité web.", project:"projets.html#rgpd" },
    { name:"PIA / CNIL",  icon:"⚖️",                           cats:["cyber"],           title:"Analyse d'impact",          desc:"Évaluation des risques liés aux données personnelles.", detail:"Démarche PIA, guide CNIL, mentions d'information et correction de sites.", project:"projets.html#pia" },
    { name:"ANSSI / PSSI",icon:"🔐",                            cats:["cyber"],           title:"Cadre de sécurité",         desc:"Références, hygiène informatique et charte de sécurité.", detail:"Sensibilisation, charte PSSI, SecNumAcadémie et bonnes pratiques.", project:"projets.html#anssi" },
    { name:"SSL/TLS/HTTPS",icon:"🔒",                           cats:["cyber","slam"],    title:"Sécurisation des échanges", desc:"Chiffrement, protocoles et confiance dans les échanges web.", detail:"Compréhension des protocoles, certificats et protection des communications.", project:"projets.html#ssl" },
    { name:"Réseaux",     icon:"🌐",                            cats:["cyber"],           title:"Comprendre les flux",       desc:"Adresses, routeurs, protocoles et bases du fonctionnement réseau.", detail:"IPv4, DNS, HTTP, FTP/FTPS/SFTP, SSH, SMTP, POP/IMAP et notions de flux.", project:"projets.html#reseaux" },
    { name:"Support IT",  icon:"💼",                            cats:["cyber","gestion"], title:"Assistance et diagnostic",  desc:"Résolution d'incidents, assistance utilisateur et suivi technique.", detail:"Support Helpdesk, écoute utilisateur, documentation et mise à disposition.", project:"projets.html#support" },
    { name:"MCD / MLD",   icon:"🧩",                            cats:["slam","gestion"],  title:"Modélisation des données",  desc:"Organisation conceptuelle et logique des bases de données.", detail:"Diagrammes, modèles conceptuels, logiques et génération de structures SQL.", project:"projets.html#mcd" },
    { name:"UML",         icon:"📐",                            cats:["slam","gestion"],  title:"Analyse et conception",     desc:"Cas d'utilisation, diagrammes de classe et architecture projet.", detail:"Modélisation des besoins, fonctionnalités et relations entre objets.", project:"projets.html#uml" },
    { name:"Scrum",       icon:"📌",                            cats:["gestion"],          title:"Gestion agile",            desc:"Itérations, priorisation et suivi de progression.", detail:"Méthode agile pour organiser les tâches, les sprints et le travail d'équipe.", project:"projets.html#scrum" },
    { name:"Kanban",      icon:"🧩",                            cats:["gestion"],          title:"Suivi visuel",             desc:"Organisation des tâches, colonnes et flux de travail.", detail:"Tableaux de suivi pour les projets Canal du Midi, NutriPattes et autres livrables.", project:"projets.html#kanban" },
    { name:"Trello",      icon:"devicon-trello-plain colored",  cats:["gestion"],          title:"Organisation des tâches",  desc:"Tableaux, suivi d'avancement et gestion collaborative.", detail:"Suivi des étapes, priorisation, tâches et progression d'équipe.", project:"projets.html#trello" },
    { name:"Prompting IA",icon:"💬",                            cats:["ia"],               title:"Utilisation intelligente", desc:"Formulation de demandes claires pour obtenir des résultats utiles.", detail:"Optimisation de contenus, assistance technique, automatisation et rédaction.", project:"projets.html#prompting" },
    { name:"Chatbots",    icon:"🤖",                            cats:["ia"],               title:"Assistance conversationnelle",desc:"Intégration d'un assistant pour guider l'utilisateur.", detail:"Expérience interactive, accompagnement et amélioration de parcours utilisateur.", project:"projets.html#chatbots" },
    { name:"Agents IA",   icon:"🧠",                            cats:["ia"],               title:"Automatisation intelligente",desc:"Workflows, aide à la productivité et assistance technique.", detail:"Automatisations, analyse de besoins, synthèse et adaptation des contenus.", project:"projets.html#agents-ia" },
    { name:"PowerShell",  icon:"devicon-powershell-plain colored",cats:["cyber","gestion"],title:"Administration & scripts", desc:"Commandes, automatisation et diagnostic système.", detail:"Utilisation dans des contextes d'administration, maintenance et support.", project:"projets.html#powershell" },
    { name:"Pack Office", icon:"📊",                            cats:["gestion"],          title:"Outils bureautiques",      desc:"Documentation, tableaux, supports et organisation de contenus.", detail:"Rédaction, synthèse, présentation, suivi et gestion de l'information.", project:"projets.html#office" }
  ];

  const grid       = document.getElementById("skillGrid");
  const filterBtns = [...document.querySelectorAll(".filter-btn")];

  function iconHTML(icon) {
    return icon.startsWith("devicon-")
      ? `<i class="${icon}" aria-hidden="true"></i>`
      : `<span aria-hidden="true">${icon}</span>`;
  }

  function render(list) {
    grid.innerHTML = list.map((skill, i) => `
      <article class="skill-card reveal" data-cats="${skill.cats.join(" ")}"
               style="animation-delay:${Math.min(i * .03, .5)}s"
               aria-label="${skill.name} — ${skill.title}">
        <div class="skill-inner">
          <div class="face front">
            <div>
              <div class="skill-top">
                <div class="skill-logo">${iconHTML(skill.icon)}</div>
                <span class="skill-id">${String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3>${skill.name}</h3>
              <p>${skill.title}</p>
            </div>
            <div class="tags">${skill.cats.map(c => `<span class="tag">${c.toUpperCase()}</span>`).join("")}</div>
          </div>
          <div class="face back">
            <div>
              <span class="back-title">${skill.title}</span>
              <h3>${skill.name}</h3>
              <p class="back-text">${skill.desc}<br><br>${skill.detail}</p>
            </div>
            <a class="project-btn" href="${skill.project}">Projet →</a>
          </div>
        </div>
      </article>
    `).join("");

    /* Re-trigger reveal for newly rendered cards */
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target) } });
    }, { threshold: .08 });
    grid.querySelectorAll(".skill-card").forEach(c => io.observe(c));
  }

  function applyFilter(filter) {
    filterBtns.forEach(b => b.classList.toggle("active", b.dataset.filter === filter));
    const list = filter === "all" ? skills : skills.filter(s => s.cats.includes(filter));
    render(list);
  }

  filterBtns.forEach(btn => btn.addEventListener("click", () => applyFilter(btn.dataset.filter)));

  /* Auto-apply filter from URL param e.g. competences.html?filter=cyber */
  const urlFilter = new URLSearchParams(location.search).get("filter");
  applyFilter(urlFilter && ["slam","cyber","design","gestion","ia"].includes(urlFilter) ? urlFilter : "all");

})();
