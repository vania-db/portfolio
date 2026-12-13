/* projets.js — project cards + filter */
(function () {
  "use strict";

  const projects = [
    { id:"canal-du-midi",   number:"01", title:"Canal du Midi",           type:"Site vitrine responsive",         icon:"devicon-html5-plain colored",       cats:["slam","design","gestion"], desc:"Maquette HTML/CSS avec Bootstrap pour un site vitrine structuré, lisible et adapté aux usages mobiles.",                                      tags:["HTML5","CSS3","JS","Bootstrap","Responsive","Kanban"], tools:["devicon-html5-plain colored","devicon-css3-plain colored","devicon-javascript-plain colored","devicon-bootstrap-plain colored"], link:"assets/documents/canal_du_midi.pdf" },
    { id:"fenouatech",      number:"02", title:"FenouaTech",              type:"Support et services informatiques",icon:"devicon-php-plain colored",          cats:["slam","gestion"],           desc:"Projet orienté support SI, modélisation de base de données et automatisation de tâches SQL/PHP.",                                              tags:["PHP","PDO","POO","SQL","MySQL","WampServer"],          tools:["devicon-php-plain colored","devicon-mysql-plain colored","devicon-github-original colored"],                                          link:"#fenouatech" },
    { id:"nutripattes",     number:"03", title:"NutriPattes",             type:"Application de gestion",           icon:"devicon-mysql-plain colored",        cats:["slam","gestion","design"],  desc:"Application web de gestion avec base de données SQL, interfaces utilisateur et architecture applicative.",                                    tags:["PHP","MySQL","MCD/MLD","UML","Kanban"],                tools:["devicon-php-plain colored","devicon-mysql-plain colored","devicon-html5-plain colored","devicon-css3-plain colored"],                  link:"#nutripattes" },
    { id:"projet-php",      number:"04", title:"Projet final PHP",        type:"Application web complète",         icon:"devicon-php-plain colored",          cats:["slam","gestion"],           desc:"Application dynamique en PHP/PDO avec connexion à la base de données, pages web et documentation technique.",                                 tags:["PHP","PDO","MySQL","JS","GitHub","README"],            tools:["devicon-php-plain colored","devicon-mysql-plain colored","devicon-javascript-plain colored","devicon-github-original colored"],       link:"#projet-php" },
    { id:"mouthoumet",      number:"05", title:"MoutHoumet",              type:"Audit technique et refonte",       icon:"devicon-google-plain colored",       cats:["cyber","design","gestion"], desc:"Audit d'un site avec analyse de performance, conformité RGPD, optimisation SEO et recommandations d'amélioration.",                           tags:["Audit","RGPD","PIA","SEO","PageSpeed","CNIL"],         tools:["devicon-google-plain colored","devicon-html5-plain colored","🛡️","📄"],                                                               link:"#mouthoumet" },
    { id:"permabook",       number:"06", title:"Permabook",               type:"Mise en conformité RGPD",          icon:"🛡️",                               cats:["cyber","gestion"],           desc:"Mise en conformité d'un site e-commerce fictif avec kit RGPD, analyse des risques et protection des données.",                                tags:["RGPD","PIA","Kit RGPD","E-commerce","Données"],        tools:["🛡️","📄","devicon-html5-plain colored","devicon-css3-plain colored"],                                                                  link:"#permabook" },
    { id:"simulateur-bts",  number:"07", title:"Simulateur BTS",          type:"Outil interactif JavaScript",      icon:"devicon-javascript-plain colored",   cats:["slam"],                     desc:"Outil en JavaScript pour manipuler le DOM et simuler des probabilités de réussite selon des paramètres saisis.",                              tags:["JavaScript","DOM","Interface","Simulation"],           tools:["devicon-javascript-plain colored","devicon-html5-plain colored","devicon-css3-plain colored"],                                         link:"#simulateur-bts" },
    { id:"simulateur-attaques",number:"08",title:"Simulateur d'attaques", type:"Cyber pédagogique",                icon:"devicon-python-plain colored",       cats:["cyber","ia"],               desc:"Projet pédagogique sur les mécanismes d'attaques par dictionnaire et brute force en environnement contrôlé.",                                tags:["Python","cURL","SSL/TLS","Prévention","Cyber"],         tools:["devicon-python-plain colored","devicon-bash-plain colored","🛡️","🔐"],                                                               link:"#simulateur-attaques" },
    { id:"atelier-cyber",   number:"09", title:"Atelier Cyber",           type:"Sensibilisation en entreprise",    icon:"🔐",                                cats:["cyber","gestion"],           desc:"Atelier de sensibilisation pour employeurs et collaborateurs sur les risques cyber, le RGPD et les bons réflexes.",                           tags:["ANSSI","CNIL","RGPD","PSSI","Sensibilisation"],        tools:["🔐","🛡️","📄","devicon-google-plain colored"],                                                                                        link:"assets/documents/atelier-cyber.pdf" },
    { id:"wordpress-site",  number:"10", title:"Mini site WordPress",     type:"Projet personnel",                 icon:"devicon-wordpress-plain colored",    cats:["slam","design"],            desc:"Création d'un site vitrine responsive avec pages Accueil, Services, À propos et Contact.",                                                    tags:["WordPress","CMS","Responsive","SEO","UX/UI"],          tools:["devicon-wordpress-plain colored","devicon-html5-plain colored","devicon-css3-plain colored"],                                          link:"https://vaniadominguez.wordpress.com" },
    { id:"contenus-digitaux",number:"11",title:"Contenus digitaux",       type:"Gestion de contenu",               icon:"📄",                                cats:["design","gestion"],          desc:"Projet digital autour de contenus PDF, structuration de l'offre, organisation de l'information et ressources numériques.",                    tags:["PDF","E-commerce","Rédaction","Veille","Organisation"], tools:["📄","devicon-wordpress-plain colored","devicon-google-plain colored"],                                                                   link:"assets/documents/contenus-digitaux.pdf" },
    { id:"identite-numerique",number:"12",title:"Identité numérique",     type:"Mission de sensibilisation",       icon:"🧬",                                cats:["cyber","gestion"],           desc:"Mission sur la réputation, preuve électronique, risques cyber, fraudes et protection juridique de l'identité numérique.",                     tags:["Identité numérique","Open Badge","Cyberdéfense","Veille"],tools:["🧬","🛡️","🔐","📄"],                                                                                                                          link:"assets/documents/identite-numerique.pdf" }
  ];

  const grid       = document.getElementById("projectsGrid");
  const filterBtns = [...document.querySelectorAll(".filter-btn")];

  function iconHTML(icon) {
    return icon.startsWith("devicon-")
      ? `<i class="${icon}" aria-hidden="true"></i>`
      : `<span aria-hidden="true">${icon}</span>`;
  }

  function render(list) {
    grid.innerHTML = list.map((p, i) => `
      <article class="proj-card" id="${p.id}" data-cats="${p.cats.join(" ")}"
               style="animation-delay:${Math.min(i * .04, .5)}s"
               aria-label="${p.title} — ${p.type}">
        <div class="proj-inner">
          <div class="proj-face front">
            <div>
              <span class="proj-number">${p.number}</span>
              <h3>${p.title}</h3>
              <p>${p.desc}</p>
            </div>
            <div>
              <div class="proj-tools">
                ${p.tools.map(t => iconHTML(t)).join("")}
              </div>
            </div>
          </div>
          <div class="proj-face back">
            <div>
              <span class="back-title">${p.type}</span>
              <h3>${p.title}</h3>
              <div class="tags" style="margin-top:12px">
                ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
              </div>
            </div>
            <a class="proj-link"
               href="${p.link}"
               ${p.link.startsWith("http") || p.link.endsWith(".pdf") ? 'target="_blank" rel="noopener noreferrer"' : ""}
               aria-label="Voir le projet ${p.title}">
              Voir le projet →
            </a>
          </div>
        </div>
      </article>
    `).join("");

    /* Reveal */
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = "1"; e.target.style.transform = "none"; io.unobserve(e.target) } });
    }, { threshold: .08 });
    grid.querySelectorAll(".proj-card").forEach(c => io.observe(c));
  }

  function applyFilter(filter) {
    filterBtns.forEach(b => b.classList.toggle("active", b.dataset.filter === filter));
    const list = filter === "all" ? projects : projects.filter(p => p.cats.includes(filter));
    render(list);
  }

  filterBtns.forEach(btn => btn.addEventListener("click", () => applyFilter(btn.dataset.filter)));
  applyFilter("all");

  /* Scroll to anchor from URL hash */
  if (location.hash) {
    setTimeout(() => {
      const el = document.getElementById(location.hash.slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 600);
  }

})();
