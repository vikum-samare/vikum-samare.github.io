import { project } from './project-media';
import { SiteContent } from '@/types';

export const deContent: SiteContent = {
  locale: 'de',
  meta: {
    title: 'Vikum Samaranayake - Senior Full Stack & Product Engineer',
    description: 'Vikum Samaranayake ist Senior Full Stack & Product Engineer in Mannheim mit 10 Jahren Erfahrung in der Entwicklung von Web-, Mobile- und Backend-Produkten für Marktplatz-, Fintech- und SaaS-Unternehmen.',
  },
  profile: {
    name: 'Vikum',
    title: 'Full Stack',
    subtitle: '& Product',
    email: 'hello@vikum.dev',
    location: 'Ansässig in Mannheim',
    avatarUrl: '/profile.webp',
    copyright: '© 2026 Vikum. Alle Rechte vorbehalten',
    hireButtonText: 'Kontakt aufnehmen',
    cvUrl: '', // '/vikum-samaranayake-cv.pdf' once the PDF is in /public
    cvButtonText: 'Lebenslauf herunterladen',
    socialLinks: [
      { platform: 'github', url: 'https://github.com/vikum-samare', label: 'GitHub' },
      { platform: 'linkedin', url: 'https://www.linkedin.com/in/vikum-samaranayake', label: 'LinkedIn' },
      { platform: 'instagram', url: 'https://www.instagram.com/vikum_samare', label: 'Instagram' },
      { platform: 'youtube', url: 'https://www.youtube.com/@vikumsamaranayake1723', label: 'YouTube' },
    ],
  },
  hero: {
    sectionLabel: 'VORSTELLUNG',
    greeting: 'Hallo, das ist',
    name: 'Vikum',
    title: 'Senior Full Stack & Product Engineer',
    description: 'Ich entwickle Web-, Mobile- und Backend-Produkte von Anfang bis Ende. Mir ist wichtig, was ein Feature für Nutzer und Geschäft bewirkt, nicht nur, ob es live geht.',
    scrollCta: 'MEINE PROJEKTE',
  },
  about: {
    sectionLabel: 'ÜBER MICH',
    heading: 'Jedes großartige Design beginnt mit einer noch',
    headingAccent: 'besseren Geschichte',
    paragraphs: [
      "Ich gedeihe in produktbasierten Entwicklungskulturen mit ergebnisorientierten Arbeiten und spezialisiere mich auf Web-, Backend- und Mobile-Entwicklung, um wirkungsvolle Lösungen zu liefern.",
      "In 10 Jahren in Fintech, Proptech, Food Tech und Hospitality-SaaS habe ich Produkte vom Problem bis in die Produktion verantwortet: mit Product und Design geschärft, über Frontend, Backend und Mobile gebaut, mit Live-Daten gemessen und nachgebessert, wo es hakte. Dabei habe ich Teams und Squads geleitet, von der Admin-Plattform eines Hospitality-SaaS bis zu zwei parallelen Squads an der neuen Mobile-Banking-App von Maybank Singapore. Heute arbeite ich bei PropertyGuru an Marktplatz-Produkten. Ich lebe in Mannheim und habe eine volle Arbeitserlaubnis in Deutschland."
    ],
  },
  resume: {
    sectionLabel: 'LEBENSLAUF',
    heading: 'Ausbildung &',
    headingAccent: 'Erfahrung',
    sections: [
      {
        id: 'current',
        label: '2021 - Heute',
        items: [
          {
            id: 'exp-5',
            period: '2022 - Heute',
            title: 'Full Stack Engineer → Senior Full Stack Engineer (Product)',
            organization: 'PropertyGuru Group',
            description: 'Neuentwicklung der Reporting- und Billing-Module für Web und Mobile als Ersatz für ein unzuverlässiges, fünf Jahre altes Micro-Frontend, durchgehend schneller gemacht. Einen Abbruch von 89 % nach der Registrierung auf der Pay-per-Listing-Plattform analysiert und mit Product eine Preisänderung umgesetzt: 7 % mehr erstellte Inserate in zwei Wochen. Zugehörige Support-Tickets mit Transaktions-Sync, Alerting und einem Recovery-Tool nahezu auf null gebracht, ein Self-Service-Portal mit spürbarem Umsatzanteil ausgeliefert und maßgeblich an der Migration der alten PHP-Symfony-Codebasis nach TypeScript mitgewirkt.',
          },
          {
            id: 'exp-4',
            period: '2021 - 2022',
            title: 'Software Engineer → Lead Engineer',
            organization: 'Maybank Singapore',
            description: 'Start auf der neuen Internet-Banking-Plattform (Web) mit React: Module zur Erhöhung des Kreditkartenlimits und das Wealth360-Dashboard. Danach als Lead Engineer in der neuen Mobile-Banking-App: zwei Squads parallel geleitet und Revenue360, Wealth360 Mobile und Auslandsüberweisungen unter festen Fristen und MAS-Vorgaben ausgeliefert.',
          },
        ],
      },
      {
        id: 'past',
        label: '2015 - 2021',
        items: [
          {
            id: 'exp-3',
            period: '2021 - 2021',
            title: 'Senior Software-Ingenieur',
            organization: 'Aeturnum Lanka (Pvt) Ltd',
            description: 'Zusammenarbeit mit Incentivio, einem US-amerikanischen Food-Tech-Startup, zur Entwicklung und Bereitstellung webbasierter Funktionen für deren digitale Bestellplattform.'
          },
          {
            id: 'exp-2',
            period: '2018 - 2021',
            title: 'Software Engineer → Team Lead',
            organization: 'Noetic Marketing Technologies (Pvt) Ltd',
            description: 'Leitung von Mobile/Web-Entwicklungsteams, Integration von Microservices in Frontend-Produkte und Verwaltung des Noetic-Ingenieursteams.',
          },
          {
            id: 'exp-1',
            period: '2015 - 2018',
            title: 'Associate Software Engineer → Software Engineer',
            organization: 'Innovative Software Engineering (Pvt) Ltd',
            description: 'Arbeit an verschiedenen Webentwicklungsprojekten mit PHP, JavaScript und MySQL. Unterstützung bei der Entwicklung und Wartung von Kunden-Websites und internen Tools.',
          },
        ],
      },
      {
        id: 'education',
        label: 'Ausbildung',
        items: [
          {
            id: 'edu-1',
            period: '2012 - 2017',
            title: 'Bachelor of Science in Informatik',
            organization: 'University College Dublin, National University of Ireland',
            description: 'Meine akademische Reise schuf eine solide Grundlage in Software-Engineering, verteilten Systemen, Algorithmen und KI, während praktische Projekte meine Fähigkeit stärkten, Theorie auf reale, produktionsreife Systeme anzuwenden.',
          },
        ],
      },
    ],
  },
  contributions: {
    sectionLabel: 'BEITRÄGE',
    heading: 'GitHub',
    headingAccent: 'Beiträge',
    totalLabel: 'Gesamt',
    contributionsLabel: 'Beiträge',
    lessLabel: 'Weniger',
    moreLabel: 'Mehr',
    noDataLabel: 'Keine Beitragsdaten verfügbar',
    contributionTypes: {
      commits: 'Commits',
      pullRequests: 'Pull Requests',
      reviews: 'Code-Review',
      issues: 'Issues',
    },
  },
  services: {
    sectionLabel: 'DIENSTLEISTUNGEN',
    heading: 'Meine',
    headingAccent: 'Spezialisierungen',
    services: [
      {
        id: 'svc-1',
        title: 'Frontend & Produktentwicklung',
        description:
          'Ich entwickle skalierbare, benutzerzentrierte Webanwendungen mit React, Next.js, Tailwind CSS und modernem State-Management. Meine Arbeit legt Wert auf klare Architektur, Performance und messbare Produktergebnisse statt nur visuelle Gestaltung.',
        projectLabel: 'PROJEKTE',
        icon: 'design',
      },
      {
        id: 'svc-2',
        title: 'Backend & Systemarchitektur',
        description:
          'Ich entwerfe und entwickle Backend-Systeme mit NestJS, MySQL, MongoDB und Redis. Mein Fokus liegt auf wartbaren APIs, Datenintegrität und Architekturen, die in Produktionsumgebungen zuverlässig skalieren.',
        projectLabel: 'PROJEKTE',
        icon: 'code',
      },
      {
        id: 'svc-3',
        title: 'Mobile & DevOps Engineering',
        description:
          'Ich entwickle plattformübergreifende mobile Apps mit React Native und verwalte containerisierte Deployments mit Docker. Ich richte CI-Pipelines mit GitHub Actions ein, setze Code-Qualität mit SonarQube und QLTY durch und deploye auf AWS, DigitalOcean und selbstgehosteter Infrastruktur.',
        projectLabel: 'PROJEKTE',
        icon: 'seo',
      },
    ],
  },
  skills: {
    sectionLabel: 'MEINE FÄHIGKEITEN',
    heading: 'Meine',
    headingAccent: 'Vorteile',
    skills: [
      { id: 'skill-1',  name: 'TypeScript',     category: 'Languages',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { id: 'skill-2',  name: 'JavaScript',     category: 'Languages',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { id: 'skill-3',  name: 'Node.js',        category: 'Languages',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { id: 'skill-4',  name: 'PHP',            category: 'Languages',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
      { id: 'skill-5',  name: 'NestJS',         category: 'Frameworks',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg' },
      { id: 'skill-6',  name: 'Express',        category: 'Frameworks',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      { id: 'skill-7',  name: 'React',          category: 'Frameworks',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { id: 'skill-8',  name: 'React Native',   category: 'Frameworks',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { id: 'skill-17', name: 'Tailwind CSS',   category: 'Frameworks',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
      { id: 'skill-18', name: 'Bootstrap',      category: 'Frameworks',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
      { id: 'skill-9',  name: 'AWS',            category: 'Cloud & Infra', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
      { id: 'skill-19', name: 'AWS Lambda',     category: 'Cloud & Infra', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
      { id: 'skill-10', name: 'Docker',         category: 'Cloud & Infra', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { id: 'skill-11', name: 'Kubernetes',     category: 'Cloud & Infra', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
      { id: 'skill-12', name: 'Terraform',      category: 'Cloud & Infra', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg' },
      { id: 'skill-13', name: 'GitHub Actions', category: 'Cloud & Infra', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { id: 'skill-20', name: 'Cloudflare',     category: 'Cloud & Infra', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg' },
      { id: 'skill-14', name: 'MySQL',          category: 'Databases',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { id: 'skill-15', name: 'MongoDB',        category: 'Databases',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { id: 'skill-16', name: 'DynamoDB',       category: 'Databases',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dynamodb/dynamodb-original.svg' },
      { id: 'skill-21', name: 'BigQuery',       category: 'Databases',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg' },
    ],
  },
  portfolio: {
    sectionLabel: 'PORTFOLIO',
    heading: 'Ausgewählte',
    headingAccent: 'Projekte',
    projects: [
      project('proj-1', {
        title: 'Endurep – Fitnessplattform',
        category: 'Privates Projekt',
        subtitle: 'Eine Trainings- und Ernährungsplattform für Coaches und ihre Kunden',
        description: [
          'Endurep ist eine Fitnessplattform auf Basis eines <strong>NestJS-Microservice-Backends</strong> und eines React-Native-Clients. Coaches erstellen Programme, weisen sie Kunden zu und verfolgen die Umsetzung an einem Ort.',
          'Das Backend ist ereignisgesteuert, mit BullMQ-Job-Queues, Redis-Caching und Meilisearch-Indexierung, und läuft auf einem selbst gehosteten Kubernetes-Cluster (K3s) mit MongoDB als primärem Datenspeicher. Deployments laufen über GitHub Actions und Flux-GitOps.',
          'Mehr zur Architektur auf <a href="https://github.com/vikum-samare" target="_blank" rel="noopener noreferrer">GitHub</a>. Am schwierigsten war es, Trainingseinheiten offline konsistent zu halten: Der mobile Client puffert Schreibvorgänge lokal und gleicht sie ab, sobald wieder eine Verbindung besteht.',
        ],
        linkLabel: 'Endurep ansehen',
      }),
      project('proj-2', {
        title: 'Clyde & Co – Produktivitäts-App',
        category: 'Freelance',
        subtitle: 'Produktivitäts- und Leistungstracking für Partner und Mitarbeitende',
        description: [
          'Eine App zur Produktivitäts- und Leistungserfassung für Partner und Mitarbeitende von Clyde &amp; Co, veröffentlicht für Android und iOS aus einer einzigen <strong>React-Native</strong>-Codebasis mit Redux (thunk) für das State-Management.',
          'Ich war als freiberuflicher Mobile- und Middleware-Entwickler beteiligt. Ich habe die Middleware-Schicht aufgesetzt und integriert &mdash; ein Node.js-Service auf AWS EC2 &mdash; und ihre Releases bis in die Produktion verantwortet.',
          'Testbuilds liefen über <strong>Microsoft App Center</strong>, und ich habe die Wissenstransfer-Sessions durchgeführt, mit denen die Arbeit an das interne Team übergeben wurde.',
        ],
      }),
      project('proj-3', {
        title: 'PropertyGuru – Marktplatz für Makler',
        category: 'Proptech',
        subtitle: 'Ein Marktplatz, der Immobilienmakler und Käufer zusammenbringt',
        description: [
          'Ein Maklermarktplatz für PropertyGuru, aufgebaut auf einem <strong>NestJS</strong>-Backend mit React im Web und React Native auf dem Smartphone.',
          'Läuft auf AWS mit DynamoDB als primärem Datenspeicher.',
        ],
        linkLabel: 'Projekt ansehen',
      }),
      project('proj-4', {
        title: 'Maybank2u – Digital-Banking-Plattform',
        category: 'Fintech',
        subtitle: 'Web- und Mobile-Banking für Maybank Singapur',
        description: [
          'Ich kam als <strong>Frontend-Entwickler mit React</strong> zum Web-App-Team von Maybank und lieferte dort das Modul zur dauerhaften und temporären Erhöhung des Kreditkartenlimits sowie das Wealth360-Showcase-Modul.',
          'Anschließend wechselte ich als <strong>Lead Engineer</strong> in das Team für die neue Mobile-Banking-App. Dort leitete ich zwei Squads parallel an Revenue360, Wealth360 auf mobiler Seite und Auslandsüberweisungen und habe an den Rechnungszahlungen mitgearbeitet.',
          'Neben der Entwicklungsarbeit habe ich Junior-Entwickler betreut, mich mit einem Offshore-Team abgestimmt und dem Management regelmäßig berichtet. Ein Jahr Auslieferung unter engen Fristen in einem regulierten Umfeld, ohne Abstriche bei der Qualität.',
        ],
      }),
      project('proj-5', {
        title: 'Incentivio – Online-Bestellung v2',
        category: 'Food-Tech',
        subtitle: 'Die zweite Generation einer Bestellstrecke für Restaurants',
        description: [
          'Ein Neuaufbau der Online-Bestellstrecke von Incentivio in <strong>React</strong>, gestützt auf Node.js-Services auf AWS.',
          'Zahlungen laufen über Dwolla als Bank-zu-Bank-Überweisung.',
        ],
        linkLabel: 'Projekt ansehen',
      }),
      project('proj-6', {
        title: 'Noetic1 – SaaS-Plattform für die Hotellerie',
        category: 'Hospitality-Tech',
        subtitle: 'Eine mandantenfähige SaaS-Plattform für Gastgewerbebetriebe',
        description: [
          'Noetic1 ist eine SaaS-Plattform für das Gastgewerbe mit einer <strong>React</strong>-Web-App, einem React-Native-Client für mobile Geräte und Node.js-Services im Hintergrund.',
          'Der Stack ist mit Docker containerisiert, läuft hinter NGINX und wird über Jenkins auf AWS ausgerollt.',
        ],
        linkLabel: 'Projekt ansehen',
      }),
    ],
  },
  publications: {
    sectionLabel: 'SCHREIBEN',
    heading: 'Aktuelle',
    headingAccent: 'Artikel',
    readMoreLabel: 'Auf Medium lesen',
    viewAllLabel: 'Alle Artikel auf Medium',
    viewAllUrl: 'https://vikum-samare.medium.com',
  },
  testimonials: {
    sectionLabel: 'REFERENZEN',
    heading: 'Vertrauen von',
    headingAccent: 'hunderten Kunden',
    testimonials: [
      {
        id: 'test-1',
        quote: 'Vikum - Ein Entwickler mit Kreativität, Professionalität und Meisterschaft im Code. Viel mehr als erwartet. Hochwertige Produkte & flexible Preise. Empfehlenswert!',
        authorName: 'Paublo Dybala',
        authorTitle: 'CEO',
        authorCompany: 'IBM Global',
        authorImageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        projectLink: '#',
        projectLabel: 'PROJEKT',
      },
      {
        id: 'test-2',
        quote: 'Außergewöhnliche Arbeitsqualität und tolle Kommunikation während des gesamten Projekts. Würde definitiv wieder mit Vikum arbeiten!',
        authorName: 'Sarah Johnson',
        authorTitle: 'Gründerin',
        authorCompany: 'StartupXYZ',
        authorImageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        projectLink: '#',
        projectLabel: 'PROJEKT',
      },
      {
        id: 'test-3',
        quote: 'Die Liebe zum Detail und das Designgefühl sind herausragend. Vikum hat unsere Vision in Realität verwandelt.',
        authorName: 'Michael Chen',
        authorTitle: 'Produktmanager',
        authorCompany: 'TechCorp',
        authorImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        projectLink: '#',
        projectLabel: 'PROJEKT',
      },
    ],
  },
  clients: {
    heading: 'ZUSAMMENARBEIT MIT 60+ MARKEN WELTWEIT',
    clients: [
      { id: 'client-1', name: 'BLB', logoUrl: 'https://via.placeholder.com/150x50?text=BLB' },
      { id: 'client-2', name: 'Christopher Willis', logoUrl: 'https://via.placeholder.com/150x50?text=CW' },
      { id: 'client-3', name: 'Serenity Hotel', logoUrl: 'https://via.placeholder.com/150x50?text=Serenity' },
      { id: 'client-4', name: 'Artchive', logoUrl: 'https://via.placeholder.com/150x50?text=Artchive' },
      { id: 'client-5', name: 'Neuton Interactive', logoUrl: 'https://via.placeholder.com/150x50?text=Neuton' },
      { id: 'client-6', name: 'Papillon', logoUrl: 'https://via.placeholder.com/150x50?text=Papillon' },
      { id: 'client-7', name: 'Good Habits', logoUrl: 'https://via.placeholder.com/150x50?text=GoodHabits' },
      { id: 'client-8', name: 'Creative Space', logoUrl: 'https://via.placeholder.com/150x50?text=Creative' },
    ],
  },
  contact: {
    sectionLabel: 'KONTAKT',
    heading: 'Lass uns',
    headingAccent: 'zusammenarbeiten!',
    email: 'hello@Vikum.design',
    fields: [
      { id: 'name', label: 'VOLLSTÄNDIGER NAME', placeholder: 'Ihr vollständiger Name', type: 'text', required: true },
      { id: 'email', label: 'E-MAIL', placeholder: 'Ihre E-Mail-Adresse', type: 'email', required: true },
      { id: 'phone', label: 'TELEFON (optional)', placeholder: 'Ihre Telefonnummer', type: 'tel', required: false },
      { id: 'subject', label: 'BETREFF', placeholder: 'Wählen Sie einen Betreff', type: 'select', required: true, options: ['Website Design', 'Entwicklung', 'SEO/Marketing', 'Sonstiges'] },
      { id: 'budget', label: 'IHR BUDGET (optional)', placeholder: 'Ein Budgetrahmen für Ihr Projekt', type: 'text', required: false },
      { id: 'message', label: 'NACHRICHT', placeholder: 'Schreiben Sie Ihre Nachricht hier ...', type: 'textarea', required: true },
    ],
    attachmentLabel: 'ANHANG HINZUFÜGEN',
    submitButtonText: 'NACHRICHT SENDEN',
  },
  navigation: {
    items: [
      { id: 'nav-1', label: 'Start', icon: 'home', sectionId: 'hero' },
      { id: 'nav-2', label: 'Über mich', icon: 'about', sectionId: 'about' },
      { id: 'nav-3', label: 'Lebenslauf', icon: 'resume', sectionId: 'resume' },
      { id: 'nav-3b', label: 'Beiträge', icon: 'contributions', sectionId: 'contributions' },
      { id: 'nav-4', label: 'Dienste', icon: 'services', sectionId: 'services' },
      { id: 'nav-5', label: 'Fähigkeiten', icon: 'skills', sectionId: 'skills' },
      { id: 'nav-6', label: 'Portfolio', icon: 'portfolio', sectionId: 'portfolio' },
      { id: 'nav-7', label: 'Schreiben', icon: 'publications', sectionId: 'publications' },
    ],
  },
  theme: {
    toggleTheme: 'Thema wechseln',
    lightMode: 'Zu hellem Modus wechseln',
    darkMode: 'Zu dunklem Modus wechseln',
  },
  cookieBanner: {
    message: 'Ich nutze Google Analytics, um zu sehen, welche Seiten gelesen werden. Dabei wird ein Cookie gesetzt. Wenn Sie ablehnen, funktioniert die Website genauso.',
    acceptLabel: 'Erlauben',
    declineLabel: 'Nein, danke',
    privacyLinkLabel: 'Was dabei erfasst wird',
    withdrawLabel: 'Cookie-Auswahl ändern',
    withdrawDoneLabel: 'Gelöscht. Der Hinweis erscheint erneut.',
  },
  privacy: {
    metaTitle: 'Datenschutz · Vikum Samaranayake',
    metaDescription: 'Was diese Website erfasst, was nicht, und wie Sie mich dazu erreichen.',
    backLabel: '← Zurück zur Website',
    heading: 'Datenschutz',
    lastUpdatedLabel: 'Zuletzt aktualisiert',
    lastUpdated: '18. September 2026',
    intro: [
      'Dies ist mein persönliches Portfolio. Es gibt keine Konten, keine Anmeldung und nichts zu kaufen, also gibt es hier wenig zu sagen &mdash; was es aber zu sagen gibt, sage ich lieber klar, als es in Juristendeutsch zu verstecken.',
    ],
    sections: [
      {
        heading: 'Statistiken',
        paragraphs: [
          'Ich nutze Google Analytics, um zu sehen, wie viele Menschen vorbeikommen und welche Seiten sie lesen. So erfahre ich, ob die Arbeit, die ich in diese Website stecke, jemanden erreicht. Dabei werden zwei Cookies in Ihrem Browser gesetzt, <code>_ga</code> und <code>_ga_Z4XVZ5T2GG</code>. Sie laufen nach zwei Jahren ab und erkennen einen wiederholten Besuch, ohne zu wissen, wer Sie sind.',
          'Ich erfasse außerdem, wenn jemand auf die Kontaktschaltfläche klickt, und auf welche der drei Schaltflächen. Das ist eine Zählung, keine Identität &mdash; ich kann nicht erkennen, welche Besucherin oder welcher Besucher geklickt hat.',
          'Google verarbeitet diese Daten in meinem Auftrag und erhält dabei Ihre IP-Adresse und Angaben zu Ihrem Browser. Ich sehe Ihre IP-Adresse nie und verknüpfe nichts davon mit anderen Daten. Wenn Sie lieber nicht mitgezählt werden möchten: Jeder Werbe- oder Tracker-Blocker verhindert das, und die Website funktioniert genauso gut ohne.',
        ],
      },
      {
        heading: 'Kontakt aufnehmen',
        paragraphs: [
          'Die Kontaktschaltfläche öffnet Ihr E-Mail-Programm und sendet eine Nachricht direkt an <a href="mailto:{email}">{email}</a>. Diese E-Mail landet in meinem Postfach wie jede andere. Ich bewahre sie so lange auf, wie das Gespräch nützlich ist, setze Sie auf keine Verteilerliste und gebe sie an niemanden weiter.',
        ],
      },
      {
        heading: 'Was von anderswo geladen wird',
        paragraphs: [
          'Einige Bilder auf dieser Website stammen von meinem eigenen Asset-Server unter assets.vikum.dev, andere von Unsplash. Die GitHub-Beitragsgrafik nutzt Daten, die ich beim Erstellen der Website vorab abrufe, nicht während Sie lesen. Immer wenn Ihr Browser eine Datei vom Server eines anderen Unternehmens lädt, kann dieses Unternehmen Ihre IP-Adresse sehen &mdash; so funktioniert das Web, und das sollte man wissen.',
          'Die Website selbst besteht aus statischen Dateien. Es gibt keine Datenbank und keinen Server von mir, der dahinter läuft.',
        ],
      },
      {
        heading: 'Ihre Rechte',
        paragraphs: [
          'Wenn Sie in der EU oder im Vereinigten Königreich leben, haben Sie das Recht zu erfahren, welche Daten Sie betreffen, deren Berichtigung oder Löschung zu verlangen und sich bei Ihrer nationalen Datenschutzbehörde zu beschweren. Praktisch heißt das: Haben Sie mir geschrieben, schreiben Sie mir noch einmal, und ich lösche den Verlauf. Haben Sie nur die Website gelesen, habe ich nichts, womit ich Sie identifizieren könnte.',
        ],
      },
      {
        heading: 'Änderungen',
        paragraphs: [
          'Ändert sich, was diese Website erfasst, aktualisiere ich diese Seite und das Datum oben. Fragen dazu sind unter der oben genannten Adresse willkommen.',
        ],
      },
    ],
  },
  notFound: {
    title: 'Seite nicht gefunden',
    heading: '404',
    description: 'Hoppla! Die gesuchte Seite existiert nicht. Sie wurde möglicherweise verschoben oder gelöscht.',
    homeButtonText: 'Zurück zur Startseite',
  },
};
