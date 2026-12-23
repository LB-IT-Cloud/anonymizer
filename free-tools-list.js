// Copyright (c) 2026 LB IT Cloud SAS. All rights reserved.
// Proprietary source of the LB IT Cloud website. See LICENSE.

/* ---------------------------------------------------------------------------
   LA LISTE DES OUTILS GRATUITS — UNE SEULE, ET TOUT LE SITE LA COMPTE.

   `outils.js` en tire la page Outils gratuits, une carte par outil ; `index.js` en tire les
   deux cartes de l'accueil, leurs liens et leurs nombres ; `a-propos.js`, `entris.js` et
   `exact.js` y comptent les outils qu'ils annoncent. Elle vivait dans outils.js jusqu'au
   10/10/2026, et l'accueil en tenait une seconde copie à la main — « Cinq outils de
   migration », cinq liens — qui avait un outil et deux scripts de retard le jour où Julien l'a
   relevée : *« il y aura plein d'autres choses, j'ai pas envie de devoir actualiser la page à
   chaque fois »*.

   POUR AJOUTER UN OUTIL : sa ligne dans menu.js, sa ligne ici, dans le même ordre. Rien
   d'autre — les pages le comptent et le listent d'elles-mêmes. Un test compare cette
   liste au groupe « Outils gratuits » de menu.js, dans les deux sens.

   `kind: "script"` pour ce qui se lance chez le lecteur plutôt que dans l'onglet. Ceux-là se
   comptent à part, partout : ils ne tiennent pas la promesse « rien à installer,
   rien ne quitte l'onglet », et les compter avec les autres la rendrait fausse.

   `fam` range l'outil sur la page Outils gratuits, à la question qu'il traite : "plan" (cadrer
   le projet), "size" (dimensionner un chantier), "make" (produire un fichier). L'ordre reste
   celui du menu ; un outil sans famille irait à la suite des autres, jamais à la trappe.

   Chaque description vient de la page de l'outil lui-même, resserrée : deux textes qui
   présentent la même chose divergent le jour où l'un des deux est retouché, et c'est toujours
   celui qu'on ne relit pas.

   LES REPÈRES « NOUVEAU » ET « VERSION » (07/12/2026, Julien : *« discret, joli, mais
   visible »*). `pub` est le jour où l'outil a paru sur le site, en ISO : pendant 14 jours, le
   menu, la carte et la page le marquent « Nouveau ». Les dates du 05/10/2026 sont celles où la
   page a pris son nom actuel, tirées de git : l'outil était souvent en ligne avant, et seule
   compte ici une date vieille de plus de 14 jours.

   `upd` est la DERNIÈRE mise à jour qui change quelque chose pour le lecteur, et une seule :
   la nouvelle remplace l'ancienne, l'historique complet vit sur la page de l'outil. Pendant 14
   jours elle met « Version x.y » (ou « Mis à jour » sans `v`) dans le menu et sur la carte, et
   un bandeau replié sous le titre de la page, qui la liste :
     upd: { on: "AAAA-MM-JJ", v: "1.73.0", what: [[fr, en], …], more: "#ancre" }
   `what` : une à trois lignes, ce que le lecteur voit de différent — jamais comment le code
   l'obtient. `more` : l'ancre de la section « Nouveautés » de la page, s'il y en a une.
   Une coquille, une capture refaite, un texte resserré ne sont pas des mises à jour.
   `node scripts/build-english.mjs` en tire le résumé que menu.js porte sur toutes les pages
   (scripts/build-news.mjs). Rien n'est gardé chez le lecteur : le repère ne dépend que de la
   date du jour, pas de ce qu'il a déjà vu.
   --------------------------------------------------------------------------- */
window.LB_TOOLS = [
  /* LE PREMIER, le 20/11/2026 : celui d’amont. Il décrit le parc entier et en sort une trajectoire ;
     les suivants chiffrent chacun un chantier de cette trajectoire. */
  { f: "modern-management-advisor-fr.html", pub: "2026-11-20", ic: "compass",
    t: ["Modern Management Advisor", "Modern Management Advisor"],
    d: ["Décrivez vos populations de postes : il nomme le scénario de chacune — co-management, Full Entra, Intune seul —, trace la trajectoire par phases et chiffre la charge en jours-homme.",
        "Describe your device populations: it names each one’s scenario — co-management, Full Entra, Intune only — draws the path in phases and puts person-days on the effort."],
    fam: "plan" },
  { f: "license-advisor-fr.html", pub: "2026-10-05", ic: "card",
    t: ["License Advisor", "License Advisor"],
    d: ["Décrivez vos profils d'utilisateurs : il nomme la licence Microsoft qui les couvre, ce qu'elle coûte, et ce que vous payez pour des sièges que personne n'utilise.",
        "Describe your user profiles: it names the Microsoft licence that covers them, what it costs, and what you are paying for seats nobody uses."],
    fam: "plan" },
  { f: "autopilot-advisor-fr.html", pub: "2026-10-05", ic: "laptop",
    t: ["Autopilot Advisor", "Autopilot Advisor"],
    d: ["Décrivez vos populations de postes : il nomme le scénario qui leur convient — V1, V2, pré-provisionné ou non — dimensionne l'équipe et écrit le plan.",
        "Describe your device populations: it names the scenario that fits each — V1, V2, pre-provisioned or not — sizes the team and writes the plan."],
    fam: "size" },
  { f: "csp-management-advisor-fr.html", pub: "2026-10-05", ic: "layers",
    t: ["CSP Management Advisor", "CSP Management Advisor"],
    d: ["Socle commun, duplication ou exclusion : comment découper vos paramètres en policies, et combien d'objets cela vous laissera à maintenir.",
        "A shared baseline, duplication or exclusion: how to cut your settings into policies, and how many objects that leaves you to maintain."],
    fam: "size" },
  { f: "hybrid-to-full-cloud-fr.html", pub: "2026-10-05", ic: "cloud",
    t: ["Hybrid to Full Cloud", "Hybrid to Full Cloud"],
    d: ["Réinstaller au poste, pré-provisionner en atelier, ou acheter un outil de migration de profil : il calcule vos jours-homme et ce que chaque voie coûte vraiment.",
        "Reinstall at the desk, pre-provision in a workshop, or buy a profile migration tool: it works out your man-days and what each route actually costs."],
    fam: "plan" },
  { f: "delivery-optimization-advisor-fr.html", pub: "2026-10-05", ic: "network",
    t: ["Delivery Optimization Advisor", "Delivery Optimization Advisor"],
    d: ["Décrivez vos sites et vos liens : il nomme le mode qui leur convient, dit où un cache se justifie, et écrit les politiques à poser.",
        "Describe your sites and your links: it names the mode that fits them, says where a cache earns its place, and writes the policies to apply."],
    fam: "size" },
  { f: "application-advisor-fr.html", pub: "2026-10-05", ic: "box",
    t: ["Application Advisor", "Application Advisor"],
    d: ["Décrivez vos familles d'applications : il nomme la méthode Intune qui convient à chacune, compte celles qui demandent du packaging et chiffre les jours.",
        "Describe your application families: it names the Intune method that fits each, counts those needing packaging, and puts a number of days on it."],
    fam: "size" },
  /* Le huitième, le 27/10/2026 : un outil de chantier, donc avant l'Anonymizer. Le seul qui
     rende des fichiers à importer ailleurs — deux scripts PowerShell — et il les écrit avec le
     moteur de Meti. Même politique de sécurité que l'Anonymizer. */
  { f: "gpp-remediation-fr.html", pub: "2026-10-28", ic: "shield",
    t: ["Intune GPP Editor", "Intune GPP Editor"],
    d: ["Décrivez une préférence de stratégie de groupe — registre, lecteur mappé, raccourci, variable — et téléchargez ses deux scripts, détection et remédiation, à importer dans Intune.",
        "Describe a Group Policy preference — registry, mapped drive, shortcut, variable — and download its two scripts, detection and remediation, to import into Intune."],
    fam: "make" },
  /* Le septième, le 09/10/2026 — et le seul qui ne calcule rien : il prépare ce qu'on va
     confier à une IA. Sa page a une politique de sécurité plus stricte que les autres. */
  { f: "anonymizer-fr.html", pub: "2026-10-09", ic: "mask",
    t: ["Anonymizer", "Anonymizer"],
    d: ["Collez un texte ou déposez un fichier — transcript, script, document Office — et récupérez-le anonymisé avant de le confier à une IA. Votre navigateur interdit à la page toute connexion.",
        "Paste a text or drop a file — a transcript, a script, an Office document — and get it back anonymized before you hand it to an AI. Your browser forbids the page any connection."],
    fam: "make" },
  /* LES SCRIPTS, après les outils et jamais au milieu, comme dans le menu (Julien, 01/10/2026).
     Le health check MECM a rejoint le diagnostic Intune le même jour. */
  { f: "intune-diagnostics-fr.html", pub: "2026-10-05", kind: "script", ic: "laptop",
    t: ["Intune Diagnostics", "Intune Diagnostics"],
    d: ["Tout ce qu'Intune éparpille sur un poste Windows — journaux, événements, registre, état live — rassemblé, décodé et croisé, en un rapport HTML et PDF.",
        "Everything Intune scatters across a Windows device — logs, events, registry, live state — gathered, decoded and cross-checked, in one HTML and PDF report."],
    upd: { on: "2026-12-07", v: "1.7.1", what: [
      ["Une section Co-gestion : si le poste est co-géré, et sinon pourquoi — client ConfigMgr, santé remontée à Intune, charges de travail comparées à la stratégie reçue.",
       "A Co-management section: whether the device is co-managed, and if not why — ConfigMgr client, health reported to Intune, workloads compared with the policy received."],
      ["Chaque essai d'enrôlement de CoManagementHandler.log, avec son code expliqué, et les erreurs des journaux du client.",
       "Every enrolment attempt in CoManagementHandler.log, with its code explained, and the errors in the client's logs."],
      ["Ce qui empêche l'enrôlement ou le client : stratégie qui le désactive, service push absent, ESP, passerelle de gestion cloud. Vingt-sept contrôles de plus : plus de cent soixante en tout.",
       "What blocks enrolment or the client: a policy that disables it, a missing push service, the ESP, the cloud management gateway. Twenty-seven more checks: over a hundred and sixty in all."]] } },
  { f: "mecm-health-check-fr.html", pub: "2026-10-05", kind: "script", ic: "server",
    t: ["MECM Health Check", "MECM Health Check"],
    d: ["Un site Configuration Manager lu de bout en bout — serveurs, clients, santé, sécurité, durcissement, journaux — en lecture seule, en un rapport HTML.",
        "A Configuration Manager site read end to end — servers, clients, health, security, hardening, logs — read-only, in one HTML report."],
    upd: { on: "2026-12-08", v: "1.73.7", more: "#nouveautes", what: [
      ["Les lectures que certains sites refusent aboutissent (onglet Active Directory, charges basculées sur Intune, synchronisation des mises à jour, historique des messages d'état), et une lecture qui échoue dit pourquoi.",
       "Reads some sites refuse now get through (Active Directory tab, workloads moved to Intune, update synchronisation, status message history), and a read that fails says why."],
      ["Les compteurs des déploiements, des collections et du HTTPS des points de distribution sont lus correctement.",
       "The counters of deployments, collections and distribution point HTTPS are read correctly."],
      ["Plus de détail derrière chaque ligne (tableaux, erreurs les plus fréquentes des composants et des déploiements, machines sans client, fenêtres exactes, périmètre par famille d'OS et anneaux qui filtrent dans l'onglet Active Directory), et les seuils d'un client sain se règlent au lancement.",
       "More detail behind each row (tables, most frequent errors of components and deployments, machines without a client, exact windows, a scope by OS family and donuts that filter in the Active Directory tab), and the thresholds of a healthy client are set at launch."]] } },
  /* Le troisième script, le 28/10/2026 : MECM et Active Directory lus pour dire, objet par objet,
     ce qui passe vers Intune et Entra ID. */
  { f: "cloud-migration-readiness-fr.html", pub: "2026-10-28", kind: "script", ic: "cloud",
    t: ["Cloud Migration Readiness", "Cloud Migration Readiness"],
    d: ["Votre parc est-il prêt pour Intune et Entra ID ? MECM et Active Directory lus en lecture seule, et pour chaque objet : il passe tel quel, après adaptation, ou pas du tout.",
        "Is your estate ready for Intune and Entra ID? MECM and Active Directory read-only, and for every object: it moves as is, after adaptation, or not at all."] }
];
