/**
 * ============================================
 * DOCSEN ONLINE - Services & Mock Data
 * Simulated API services - Doctors & Hospitals
 * ============================================
 */

'use strict';

/**
 * Available medical specialties
 */
const SPECIALTIES = [
    'Médecine Générale',
    'Pédiatrie',
    'Gynécologie-Obstétrique',
    'Cardiologie',
    'Chirurgie Générale',
    'Ophtalmologie',
    'ORL',
    'Dermatologie',
    'Neurologie',
    'Pneumologie',
    'Orthopédie',
    'Radiologie',
    'Dentaire',
    'Psychiatrie'
];

/**
 * Article categories
 */
const ARTICLE_CATEGORIES = [
    { id: 'prevention', name: 'Prévention', color: 'primary' },
    { id: 'nutrition', name: 'Nutrition', color: 'success' },
    { id: 'bien-etre', name: 'Bien-être', color: 'warning' },
    { id: 'maladies', name: 'Maladies', color: 'danger' },
    { id: 'enfants', name: 'Enfants', color: 'info' },
    { id: 'actualites', name: 'Actualités', color: 'purple' }
];

/**
 * Mock Data - Health Articles
 */
const MOCK_ARTICLES = [
    {
        id: 'art-001',
        title: 'Paludisme : les gestes de prévention essentiels',
        slug: 'paludisme-prevention-essentiels',
        excerpt: 'Découvrez les mesures simples mais efficaces pour vous protéger du paludisme, première cause de consultation au Sénégal.',
        content: `
            <p>Le paludisme reste la première cause de consultation dans les structures de santé au Sénégal. Pourtant, des gestes simples permettent de réduire considérablement les risques de contamination.</p>
            
            <h2>Dormir sous moustiquaire imprégnée</h2>
            <p>La moustiquaire imprégnée d'insecticide reste le moyen de protection le plus efficace. Elle crée une barrière physique et chimique contre les moustiques vecteurs du paludisme.</p>
            
            <h2>Éliminer les eaux stagnantes</h2>
            <p>Les moustiques se reproduisent dans les eaux stagnantes. Videz régulièrement les récipients, pots de fleurs, et tout objet pouvant retenir l'eau de pluie autour de votre domicile.</p>
            
            <h2>Porter des vêtements couvrants le soir</h2>
            <p>Les moustiques anophèles, vecteurs du paludisme, piquent principalement entre le coucher et le lever du soleil. Privilégiez les vêtements longs et de couleur claire en soirée.</p>
            
            <h2>Consulter rapidement en cas de fièvre</h2>
            <p>Tout accès de fièvre doit faire suspecter un paludisme et nécessite une consultation rapide. Un diagnostic précoce permet un traitement efficace.</p>
        `,
        category: 'prevention',
        author: 'Dr. Fatou Sow',
        authorRole: 'Médecin de santé publique',
        readTime: 4,
        publishedAt: '2026-01-15',
        featured: true,
        image: null
    },
    {
        id: 'art-002',
        title: '5 aliments pour renforcer votre système immunitaire',
        slug: 'aliments-renforcer-systeme-immunitaire',
        excerpt: 'Une alimentation équilibrée est la clé d\'un système immunitaire fort. Voici 5 aliments locaux à intégrer dans votre régime.',
        content: `
            <p>Renforcer son système immunitaire passe d'abord par une alimentation saine et équilibrée. Voici 5 aliments disponibles localement qui peuvent vous aider.</p>
            
            <h2>1. Le bissap (hibiscus)</h2>
            <p>Riche en vitamine C et en antioxydants, le bissap aide à combattre les infections et renforce les défenses naturelles de l'organisme.</p>
            
            <h2>2. Le moringa</h2>
            <p>Appelé "arbre miracle", le moringa est exceptionnellement riche en vitamines A, C et E, ainsi qu'en protéines. Ses feuilles peuvent être consommées fraîches ou en poudre.</p>
            
            <h2>3. L'ail et l'oignon</h2>
            <p>Ces condiments omniprésents dans la cuisine sénégalaise ont des propriétés antibactériennes et antivirales reconnues.</p>
            
            <h2>4. Les agrumes locaux</h2>
            <p>Oranges, citrons et pamplemousses sont d'excellentes sources de vitamine C, essentielle au bon fonctionnement du système immunitaire.</p>
            
            <h2>5. Le poisson</h2>
            <p>Le thiof, le capitaine et autres poissons locaux sont riches en oméga-3 et en zinc, des nutriments clés pour l'immunité.</p>
        `,
        category: 'nutrition',
        author: 'Aminata Diallo',
        authorRole: 'Nutritionniste',
        readTime: 5,
        publishedAt: '2026-01-12',
        featured: true,
        image: null
    },
    {
        id: 'art-003',
        title: 'Hypertension artérielle : comprendre et agir',
        slug: 'hypertension-arterielle-comprendre-agir',
        excerpt: 'L\'hypertension touche de plus en plus de Sénégalais. Apprenez à la détecter et à la contrôler pour préserver votre santé cardiovasculaire.',
        content: `
            <p>L'hypertension artérielle (HTA) est souvent appelée le "tueur silencieux" car elle évolue sans symptômes apparents. Au Sénégal, on estime qu'un adulte sur trois est concerné.</p>
            
            <h2>Qu'est-ce que l'hypertension ?</h2>
            <p>On parle d'hypertension lorsque la pression du sang dans les artères est trop élevée de façon permanente. La tension normale est inférieure à 14/9.</p>
            
            <h2>Les facteurs de risque</h2>
            <p>Certains facteurs augmentent le risque : l'alimentation trop salée, le surpoids, la sédentarité, le stress, le tabac et l'alcool. L'hérédité joue également un rôle.</p>
            
            <h2>Comment la contrôler ?</h2>
            <p>Réduisez votre consommation de sel, pratiquez une activité physique régulière (30 min de marche par jour), maintenez un poids santé et limitez le stress.</p>
            
            <h2>L'importance du suivi médical</h2>
            <p>Faites contrôler votre tension régulièrement, surtout après 40 ans. Si vous êtes hypertendu, suivez scrupuleusement votre traitement et vos rendez-vous médicaux.</p>
        `,
        category: 'maladies',
        author: 'Dr. Moussa Ndiaye',
        authorRole: 'Cardiologue',
        readTime: 6,
        publishedAt: '2026-01-10',
        featured: false,
        image: null
    },
    {
        id: 'art-004',
        title: 'Vaccination des enfants : le calendrier à suivre',
        slug: 'vaccination-enfants-calendrier',
        excerpt: 'La vaccination protège votre enfant contre de nombreuses maladies graves. Découvrez le calendrier vaccinal recommandé au Sénégal.',
        content: `
            <p>La vaccination est l'un des moyens les plus efficaces pour protéger les enfants contre les maladies infectieuses graves. Voici le calendrier vaccinal à suivre.</p>
            
            <h2>À la naissance</h2>
            <p>BCG (tuberculose) et première dose de l'hépatite B, à administrer dans les 24 heures suivant la naissance.</p>
            
            <h2>À 6 semaines</h2>
            <p>Première dose du Pentavalent (diphtérie, tétanos, coqueluche, hépatite B, Haemophilus), Polio oral et Pneumocoque.</p>
            
            <h2>À 10 et 14 semaines</h2>
            <p>Deuxième et troisième doses des mêmes vaccins pour assurer une protection complète.</p>
            
            <h2>À 9 mois</h2>
            <p>Vaccin contre la rougeole et la fièvre jaune, ainsi que le rappel du Pneumocoque.</p>
            
            <h2>Conseils pratiques</h2>
            <p>Gardez précieusement le carnet de vaccination de votre enfant. En cas de retard, consultez votre médecin pour un rattrapage du calendrier vaccinal.</p>
        `,
        category: 'enfants',
        author: 'Dr. Khady Mbaye',
        authorRole: 'Pédiatre',
        readTime: 5,
        publishedAt: '2026-01-08',
        featured: true,
        image: null
    },
    {
        id: 'art-005',
        title: 'Gérer le stress au quotidien : conseils pratiques',
        slug: 'gerer-stress-quotidien-conseils',
        excerpt: 'Le stress chronique affecte la santé physique et mentale. Voici des techniques simples pour mieux le gérer au quotidien.',
        content: `
            <p>Le stress fait partie de la vie moderne, mais lorsqu'il devient chronique, il peut avoir des conséquences importantes sur la santé. Voici comment le gérer efficacement.</p>
            
            <h2>Identifier les sources de stress</h2>
            <p>La première étape consiste à reconnaître ce qui vous stresse : travail, famille, finances... Cette prise de conscience est essentielle pour agir.</p>
            
            <h2>Pratiquer la respiration profonde</h2>
            <p>Quand le stress monte, prenez 5 minutes pour respirer lentement et profondément. Inspirez par le nez en comptant jusqu'à 4, retenez 4 secondes, expirez par la bouche en comptant jusqu'à 6.</p>
            
            <h2>Faire de l'exercice régulièrement</h2>
            <p>L'activité physique libère des endorphines, les hormones du bien-être. 30 minutes de marche quotidienne peuvent faire une grande différence.</p>
            
            <h2>Maintenir des liens sociaux</h2>
            <p>Parler avec des proches, partager ses préoccupations aide à relativiser et à trouver du soutien. Ne restez pas isolé face au stress.</p>
            
            <h2>Prioriser le sommeil</h2>
            <p>Un sommeil de qualité est essentiel pour récupérer du stress. Visez 7 à 8 heures par nuit et adoptez une routine de coucher régulière.</p>
        `,
        category: 'bien-etre',
        author: 'Dr. Aissatou Ba',
        authorRole: 'Psychologue clinicienne',
        readTime: 5,
        publishedAt: '2026-01-05',
        featured: false,
        image: null
    },
    {
        id: 'art-006',
        title: 'Dengue : nouvelle campagne de prévention à Dakar',
        slug: 'dengue-campagne-prevention-dakar',
        excerpt: 'Face à la recrudescence des cas de dengue, les autorités sanitaires lancent une vaste campagne de sensibilisation dans la région de Dakar.',
        content: `
            <p>Le Ministère de la Santé a lancé cette semaine une campagne de prévention contre la dengue dans la région de Dakar, suite à une augmentation des cas signalés.</p>
            
            <h2>Situation épidémiologique</h2>
            <p>Depuis le début de l'année, le nombre de cas de dengue a augmenté de 30% par rapport à la même période l'an dernier. Les quartiers les plus touchés sont identifiés pour des actions ciblées.</p>
            
            <h2>Mesures de prévention</h2>
            <p>La campagne met l'accent sur l'élimination des gîtes larvaires (eaux stagnantes), l'utilisation de répulsifs et la consultation rapide en cas de symptômes (fièvre, douleurs articulaires, maux de tête).</p>
            
            <h2>Actions sur le terrain</h2>
            <p>Des équipes de pulvérisation interviendront dans les zones à risque. Des séances de sensibilisation sont prévues dans les marchés, écoles et lieux de culte.</p>
            
            <h2>Numéro vert</h2>
            <p>Un numéro vert (800 00 50 50) est mis à disposition pour signaler des cas suspects ou obtenir des informations sur la prévention.</p>
        `,
        category: 'actualites',
        author: 'Rédaction Docsen',
        authorRole: 'Équipe éditoriale',
        readTime: 3,
        publishedAt: '2026-01-18',
        featured: false,
        image: null
    }
];

/**
 * Mock Data - Hospitals (reference data)
 */
const HOSPITALS = {
    'hop-principal': {
        id: 'hop-principal',
        name: 'Hôpital Principal de Dakar',
        shortName: 'HP Dakar',
        type: 'Centre Hospitalier Universitaire',
        address: '1 Avenue Nelson Mandela, Plateau, Dakar',
        location: { lat: 14.6937, lng: -17.4441 }
    },
    'hop-dantec': {
        id: 'hop-dantec',
        name: 'Hôpital Aristide Le Dantec',
        shortName: 'Le Dantec',
        type: 'Centre Hospitalier Universitaire',
        address: 'Avenue Pasteur, Dakar',
        location: { lat: 14.6886, lng: -17.4343 }
    },
    'hop-fann': {
        id: 'hop-fann',
        name: 'Hôpital Fann',
        shortName: 'Fann',
        type: 'Centre Hospitalier National',
        address: 'Avenue Cheikh Anta Diop, Fann, Dakar',
        location: { lat: 14.6997, lng: -17.4656 }
    },
    'hop-hoggy': {
        id: 'hop-hoggy',
        name: 'Hôpital Général de Grand Yoff',
        shortName: 'HOGGY',
        type: 'Hôpital Général',
        address: 'Grand Yoff, Dakar',
        location: { lat: 14.7340, lng: -17.4550 }
    },
    'hop-abass': {
        id: 'hop-abass',
        name: 'Hôpital Abass Ndao',
        shortName: 'Abass Ndao',
        type: 'Hôpital Régional',
        address: 'Médina, Dakar',
        location: { lat: 14.6750, lng: -17.4480 }
    },
    'hop-pikine': {
        id: 'hop-pikine',
        name: 'Centre Hospitalier de Pikine',
        shortName: 'CH Pikine',
        type: 'Centre Hospitalier',
        address: 'Pikine, Dakar',
        location: { lat: 14.7511, lng: -17.3906 }
    },
    'hop-dalal': {
        id: 'hop-dalal',
        name: 'Hôpital Dalal Jamm',
        shortName: 'Dalal Jamm',
        type: 'Hôpital Public',
        address: 'Guédiawaye, Dakar',
        location: { lat: 14.7740, lng: -17.3930 }
    },
    'hop-rufisque': {
        id: 'hop-rufisque',
        name: 'Hôpital Youssou Mbargane Diop',
        shortName: 'HYM Rufisque',
        type: 'Hôpital Régional',
        address: 'Rufisque, Dakar',
        location: { lat: 14.7167, lng: -17.2667 }
    }
};

/**
 * Mock Data - Doctors
 */
const MOCK_DOCTORS = [
    {
        id: 'doc-001',
        firstName: 'Amadou',
        lastName: 'Diallo',
        fullName: 'Dr. Amadou Diallo',
        gender: 'male',
        specialty: 'Médecine Générale',
        hospitalId: 'hop-principal',
        phone: '+221 77 123 45 67',
        email: 'a.diallo@hopitaldakar.sn',
        experience: 15,
        languages: ['Français', 'Wolof', 'Anglais'],
        bio: "Le Dr. Amadou Diallo est médecin généraliste avec plus de 15 ans d'expérience. Il se spécialise dans la prise en charge globale des patients et la médecine préventive.",
        verified: true,
        available: true,
        nextSlot: '09:00',
        rating: 4.8,
        consultations: 2450,
        consultationFee: 15000
    },
    {
        id: 'doc-002',
        firstName: 'Fatou',
        lastName: 'Sow',
        fullName: 'Dr. Fatou Sow',
        gender: 'female',
        specialty: 'Pédiatrie',
        hospitalId: 'hop-principal',
        phone: '+221 77 234 56 78',
        email: 'f.sow@hopitaldakar.sn',
        experience: 12,
        languages: ['Français', 'Wolof'],
        bio: "Pédiatre passionnée, le Dr. Fatou Sow accompagne les enfants de la naissance à l'adolescence. Elle est reconnue pour son approche douce et rassurante.",
        verified: true,
        available: true,
        nextSlot: '10:30',
        rating: 4.9,
        consultations: 1890,
        consultationFee: 20000
    },
    {
        id: 'doc-003',
        firstName: 'Moussa',
        lastName: 'Ndiaye',
        fullName: 'Dr. Moussa Ndiaye',
        gender: 'male',
        specialty: 'Cardiologie',
        hospitalId: 'hop-dantec',
        phone: '+221 77 345 67 89',
        email: 'm.ndiaye@ledantec.sn',
        experience: 20,
        languages: ['Français', 'Wolof', 'Anglais'],
        bio: "Cardiologue de renom, le Dr. Moussa Ndiaye est spécialiste des maladies cardiovasculaires. Il a réalisé plus de 500 interventions cardiologiques.",
        verified: true,
        available: true,
        nextSlot: '14:00',
        rating: 4.7,
        consultations: 3200,
        consultationFee: 25000
    },
    {
        id: 'doc-004',
        firstName: 'Aissatou',
        lastName: 'Ba',
        fullName: 'Dr. Aissatou Ba',
        gender: 'female',
        specialty: 'Gynécologie-Obstétrique',
        hospitalId: 'hop-abass',
        phone: '+221 77 456 78 90',
        email: 'a.ba@abassndao.sn',
        experience: 18,
        languages: ['Français', 'Wolof', 'Peul'],
        bio: "Le Dr. Aissatou Ba est gynécologue-obstétricienne avec une expertise dans le suivi de grossesse et l'accouchement. Elle accompagne les femmes à chaque étape de leur vie.",
        verified: true,
        available: true,
        nextSlot: '09:30',
        rating: 4.9,
        consultations: 2100,
        consultationFee: 20000
    },
    {
        id: 'doc-005',
        firstName: 'Ibrahima',
        lastName: 'Fall',
        fullName: 'Dr. Ibrahima Fall',
        gender: 'male',
        specialty: 'Chirurgie Générale',
        hospitalId: 'hop-hoggy',
        phone: '+221 77 567 89 01',
        email: 'i.fall@hoggy.sn',
        experience: 22,
        languages: ['Français', 'Wolof'],
        bio: "Chirurgien expérimenté, le Dr. Ibrahima Fall pratique la chirurgie générale et digestive. Il est reconnu pour sa précision et son approche mini-invasive.",
        verified: true,
        available: true,
        nextSlot: '11:00',
        rating: 4.8,
        consultations: 1560,
        consultationFee: 30000
    },
    {
        id: 'doc-006',
        firstName: 'Mariama',
        lastName: 'Diop',
        fullName: 'Dr. Mariama Diop',
        gender: 'female',
        specialty: 'Dermatologie',
        hospitalId: 'hop-principal',
        phone: '+221 77 678 90 12',
        email: 'm.diop@hopitaldakar.sn',
        experience: 10,
        languages: ['Français', 'Wolof', 'Anglais'],
        bio: "Dermatologue, le Dr. Mariama Diop traite toutes les affections de la peau. Elle est spécialisée dans les pathologies cutanées tropicales.",
        verified: true,
        available: true,
        nextSlot: '15:00',
        rating: 4.6,
        consultations: 980,
        consultationFee: 18000
    },
    {
        id: 'doc-007',
        firstName: 'Ousmane',
        lastName: 'Gueye',
        fullName: 'Dr. Ousmane Gueye',
        gender: 'male',
        specialty: 'Ophtalmologie',
        hospitalId: 'hop-fann',
        phone: '+221 77 789 01 23',
        email: 'o.gueye@fann.sn',
        experience: 16,
        languages: ['Français', 'Wolof'],
        bio: "Ophtalmologiste, le Dr. Ousmane Gueye est spécialiste de la chirurgie de la cataracte et du glaucome. Il a équipé son cabinet des dernières technologies.",
        verified: true,
        available: true,
        nextSlot: '08:30',
        rating: 4.7,
        consultations: 2340,
        consultationFee: 22000
    },
    {
        id: 'doc-008',
        firstName: 'Khady',
        lastName: 'Mbaye',
        fullName: 'Dr. Khady Mbaye',
        gender: 'female',
        specialty: 'Pédiatrie',
        hospitalId: 'hop-pikine',
        phone: '+221 77 890 12 34',
        email: 'k.mbaye@chpikine.sn',
        experience: 8,
        languages: ['Français', 'Wolof', 'Sérère'],
        bio: "Jeune pédiatre dynamique, le Dr. Khady Mbaye est appréciée pour sa disponibilité et son écoute. Elle prend en charge les enfants de 0 à 15 ans.",
        verified: true,
        available: true,
        nextSlot: '10:00',
        rating: 4.8,
        consultations: 650,
        consultationFee: 15000
    },
    {
        id: 'doc-009',
        firstName: 'Cheikh',
        lastName: 'Thiam',
        fullName: 'Dr. Cheikh Thiam',
        gender: 'male',
        specialty: 'ORL',
        hospitalId: 'hop-dantec',
        phone: '+221 77 901 23 45',
        email: 'c.thiam@ledantec.sn',
        experience: 14,
        languages: ['Français', 'Wolof', 'Arabe'],
        bio: "ORL expérimenté, le Dr. Cheikh Thiam traite les pathologies de l'oreille, du nez et de la gorge. Il est spécialisé dans la chirurgie des amygdales.",
        verified: true,
        available: false,
        nextSlot: null,
        rating: 4.5,
        consultations: 1780,
        consultationFee: 20000
    },
    {
        id: 'doc-010',
        firstName: 'Ndèye',
        lastName: 'Sarr',
        fullName: 'Dr. Ndèye Sarr',
        gender: 'female',
        specialty: 'Médecine Générale',
        hospitalId: 'hop-dalal',
        phone: '+221 77 012 34 56',
        email: 'n.sarr@dalaljamm.sn',
        experience: 6,
        languages: ['Français', 'Wolof'],
        bio: "Médecin généraliste au service des populations de Guédiawaye, le Dr. Ndèye Sarr offre des soins de qualité accessibles à tous.",
        verified: true,
        available: true,
        nextSlot: '09:00',
        rating: 4.6,
        consultations: 420,
        consultationFee: 10000
    },
    {
        id: 'doc-011',
        firstName: 'Mamadou',
        lastName: 'Sy',
        fullName: 'Dr. Mamadou Sy',
        gender: 'male',
        specialty: 'Neurologie',
        hospitalId: 'hop-fann',
        phone: '+221 77 123 45 00',
        email: 'm.sy@fann.sn',
        experience: 25,
        languages: ['Français', 'Wolof', 'Anglais'],
        bio: "Neurologue senior, le Dr. Mamadou Sy est une référence dans le traitement des AVC et des épilepsies. Il dirige le service de neurologie de Fann.",
        verified: true,
        available: true,
        nextSlot: '14:30',
        rating: 4.9,
        consultations: 4100,
        consultationFee: 30000
    },
    {
        id: 'doc-012',
        firstName: 'Awa',
        lastName: 'Kane',
        fullName: 'Dr. Awa Kane',
        gender: 'female',
        specialty: 'Cardiologie',
        hospitalId: 'hop-principal',
        phone: '+221 77 234 56 00',
        email: 'a.kane@hopitaldakar.sn',
        experience: 11,
        languages: ['Français', 'Wolof', 'Peul'],
        bio: "Cardiologue, le Dr. Awa Kane est spécialisée dans la prévention des maladies cardiaques et l'accompagnement des patients hypertendus.",
        verified: true,
        available: true,
        nextSlot: '11:30',
        rating: 4.7,
        consultations: 1230,
        consultationFee: 25000
    },
    {
        id: 'doc-013',
        firstName: 'Abdoulaye',
        lastName: 'Diouf',
        fullName: 'Dr. Abdoulaye Diouf',
        gender: 'male',
        specialty: 'Orthopédie',
        hospitalId: 'hop-hoggy',
        phone: '+221 77 345 67 00',
        email: 'a.diouf@hoggy.sn',
        experience: 19,
        languages: ['Français', 'Wolof'],
        bio: "Chirurgien orthopédiste, le Dr. Abdoulaye Diouf traite les fractures et les pathologies de l'appareil locomoteur. Expert en prothèses de hanche et genou.",
        verified: true,
        available: true,
        nextSlot: '08:00',
        rating: 4.8,
        consultations: 2890,
        consultationFee: 25000
    },
    {
        id: 'doc-014',
        firstName: 'Bineta',
        lastName: 'Faye',
        fullName: 'Dr. Bineta Faye',
        gender: 'female',
        specialty: 'Gynécologie-Obstétrique',
        hospitalId: 'hop-pikine',
        phone: '+221 77 456 78 00',
        email: 'b.faye@chpikine.sn',
        experience: 13,
        languages: ['Français', 'Wolof', 'Sérère'],
        bio: "Gynécologue dévouée, le Dr. Bineta Faye assure le suivi des grossesses et pratique les accouchements au Centre Hospitalier de Pikine.",
        verified: true,
        available: true,
        nextSlot: '16:00',
        rating: 4.8,
        consultations: 1670,
        consultationFee: 18000
    },
    {
        id: 'doc-015',
        firstName: 'Pape',
        lastName: 'Seck',
        fullName: 'Dr. Pape Seck',
        gender: 'male',
        specialty: 'Dentaire',
        hospitalId: 'hop-abass',
        phone: '+221 77 567 89 00',
        email: 'p.seck@abassndao.sn',
        experience: 9,
        languages: ['Français', 'Wolof'],
        bio: "Chirurgien-dentiste, le Dr. Pape Seck pratique les soins dentaires courants et la chirurgie buccale. Cabinet équipé des dernières technologies.",
        verified: true,
        available: true,
        nextSlot: '10:00',
        rating: 4.6,
        consultations: 890,
        consultationFee: 12000
    },
    {
        id: 'doc-016',
        firstName: 'Rokhaya',
        lastName: 'Niang',
        fullName: 'Dr. Rokhaya Niang',
        gender: 'female',
        specialty: 'Pneumologie',
        hospitalId: 'hop-fann',
        phone: '+221 77 678 90 00',
        email: 'r.niang@fann.sn',
        experience: 17,
        languages: ['Français', 'Wolof', 'Anglais'],
        bio: "Pneumologue, le Dr. Rokhaya Niang est spécialisée dans le traitement de l'asthme, de la tuberculose et des maladies respiratoires chroniques.",
        verified: true,
        available: true,
        nextSlot: '13:00',
        rating: 4.7,
        consultations: 2100,
        consultationFee: 22000
    }
];

/**
 * Helper: Get hospital info for a doctor
 */
function getDoctorHospital(doctor) {
    return HOSPITALS[doctor.hospitalId] || null;
}

/**
 * Helper: Calculate distance (mock - based on hospital)
 */
function getDoctorDistance(doctor) {
    const hospital = HOSPITALS[doctor.hospitalId];
    if (!hospital) return null;
    
    // Mock distances based on hospital
    const distances = {
        'hop-principal': 1.2,
        'hop-dantec': 1.8,
        'hop-fann': 3.5,
        'hop-hoggy': 5.2,
        'hop-abass': 2.1,
        'hop-pikine': 8.5,
        'hop-dalal': 10.2,
        'hop-rufisque': 25.0
    };
    
    return distances[doctor.hospitalId] || 5.0;
}

/**
 * Mock Time Slots Generator
 */
function generateTimeSlots(date) {
    const slots = [];
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const today = new Date();
    const isToday = date.toDateString() === today.toDateString();
    const currentHour = today.getHours();
    
    // No slots on Sunday
    if (dayOfWeek === 0) {
        return [];
    }
    
    // Saturday: shorter hours
    const startHour = 8;
    const endHour = isWeekend ? 14 : 18;
    
    // Generate slots every 30 minutes
    for (let hour = startHour; hour < endHour; hour++) {
        for (let minute of [0, 30]) {
            // Skip past times for today
            if (isToday && (hour < currentHour || (hour === currentHour && minute <= today.getMinutes()))) {
                continue;
            }
            
            // Randomly make some slots unavailable (20% chance)
            const isAvailable = Math.random() > 0.2;
            
            slots.push({
                time: `${hour.toString().padStart(2, '0')}h${minute.toString().padStart(2, '0')}`,
                available: isAvailable
            });
        }
    }
    
    return slots;
}

/**
 * API Service (Simulated)
 */
const ApiService = {
    /**
     * Simulate network delay
     */
    delay(min = 200, max = 600) {
        const time = Math.random() * (max - min) + min;
        return new Promise(resolve => setTimeout(resolve, time));
    },

    /**
     * Search doctors
     * @param {Object} filters - Search filters
     * @returns {Promise<Array>}
     */
    async searchDoctors(filters = {}) {
        await this.delay(300, 800);

        let results = MOCK_DOCTORS.map(doc => ({
            ...doc,
            hospital: getDoctorHospital(doc),
            distance: getDoctorDistance(doc)
        }));

        // Filter by specialty
        if (filters.specialty && filters.specialty !== 'all') {
            const specialtyMap = {
                'general': 'Médecine Générale',
                'pediatrie': 'Pédiatrie',
                'gynecologie': 'Gynécologie-Obstétrique',
                'cardiologie': 'Cardiologie',
                'chirurgie': 'Chirurgie Générale',
                'ophtalmologie': 'Ophtalmologie',
                'orl': 'ORL',
                'dermatologie': 'Dermatologie',
                'neurologie': 'Neurologie',
                'dentaire': 'Dentaire',
                'orthopédie': 'Orthopédie',
                'pneumologie': 'Pneumologie'
            };
            const specialtyFilter = specialtyMap[filters.specialty] || filters.specialty;
            results = results.filter(d => 
                d.specialty.toLowerCase().includes(specialtyFilter.toLowerCase())
            );
        }

        // Filter by hospital
        if (filters.hospital && filters.hospital !== 'all') {
            results = results.filter(d => d.hospitalId === filters.hospital);
        }

        // Filter by search query
        if (filters.query) {
            const query = filters.query.toLowerCase();
            results = results.filter(d => 
                d.fullName.toLowerCase().includes(query) ||
                d.specialty.toLowerCase().includes(query) ||
                d.hospital?.name.toLowerCase().includes(query) ||
                d.hospital?.address.toLowerCase().includes(query)
            );
        }

        // Filter only available
        if (filters.availableOnly) {
            results = results.filter(d => d.available);
        }

        // Sort results
        if (filters.sort) {
            switch (filters.sort) {
                case 'distance':
                    results.sort((a, b) => a.distance - b.distance);
                    break;
                case 'availability':
                    results.sort((a, b) => {
                        if (a.nextSlot && !b.nextSlot) return -1;
                        if (!a.nextSlot && b.nextSlot) return 1;
                        if (a.nextSlot && b.nextSlot) {
                            return a.nextSlot.localeCompare(b.nextSlot);
                        }
                        return 0;
                    });
                    break;
                case 'rating':
                    results.sort((a, b) => b.rating - a.rating);
                    break;
                case 'name':
                    results.sort((a, b) => a.lastName.localeCompare(b.lastName));
                    break;
                default:
                    // Relevance: verified first, then by rating
                    results.sort((a, b) => {
                        if (a.verified !== b.verified) return b.verified - a.verified;
                        return b.rating - a.rating;
                    });
            }
        }

        return results;
    },

    /**
     * Get doctor by ID
     * @param {string} id - Doctor ID
     * @returns {Promise<Object|null>}
     */
    async getDoctor(id) {
        await this.delay(100, 300);
        const doctor = MOCK_DOCTORS.find(d => d.id === id);
        if (!doctor) return null;
        
        return {
            ...doctor,
            hospital: getDoctorHospital(doctor),
            distance: getDoctorDistance(doctor)
        };
    },

    /**
     * Get all hospitals
     * @returns {Promise<Array>}
     */
    async getHospitals() {
        await this.delay(100, 200);
        return Object.values(HOSPITALS);
    },

    /**
     * Get available time slots for a doctor on a date
     * @param {string} doctorId - Doctor ID
     * @param {Date} date - Selected date
     * @returns {Promise<Array>}
     */
    async getTimeSlots(doctorId, date) {
        await this.delay(200, 400);
        
        // Check if date is in the past
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (date < today) {
            return [];
        }
        
        // Check if date is too far in the future (max 60 days)
        const maxDate = new Date();
        maxDate.setDate(maxDate.getDate() + 60);
        
        if (date > maxDate) {
            return [];
        }
        
        return generateTimeSlots(date);
    },

    /**
     * Login user with phone and password
     * @param {string} phone - Phone number
     * @param {string} password - Password
     * @returns {Promise<Object>}
     */
    async login(phone, password) {
        await this.delay(500, 1000);
        
        // Get registered users from storage
        const users = Storage.get('registered_users', []);
        const user = users.find(u => u.phone.replace(/\D/g, '') === phone.replace(/\D/g, ''));
        
        // Check if user exists and password matches
        if (user && user.password === password) {
            // Save current user session
            const userSession = {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                phone: user.phone,
                location: user.location
            };
            Storage.set('user', userSession);
            
            return {
                success: true,
                user: userSession,
                message: 'Connexion réussie'
            };
        }
        
        // Demo: Allow login with any 6+ char password for testing
        if (password && password.length >= 6) {
            const demoUser = {
                id: generateId(),
                firstName: 'Utilisateur',
                lastName: 'Demo',
                phone: phone,
                location: 'Dakar'
            };
            Storage.set('user', demoUser);
            
            return {
                success: true,
                user: demoUser,
                message: 'Connexion réussie'
            };
        }
        
        return {
            success: false,
            error: 'invalid_credentials',
            message: 'Identifiants incorrects'
        };
    },

    /**
     * Register a new user
     * @param {Object} userData - User registration data
     * @returns {Promise<Object>}
     */
    async register(userData) {
        await this.delay(500, 1000);
        
        // Get registered users from storage
        const users = Storage.get('registered_users', []);
        
        // Check if phone already exists
        const phoneExists = users.some(u => 
            u.phone.replace(/\D/g, '') === userData.phone.replace(/\D/g, '')
        );
        
        if (phoneExists) {
            return {
                success: false,
                error: 'phone_exists',
                message: 'Ce numéro est déjà utilisé'
            };
        }
        
        // Create new user
        const newUser = {
            id: generateId(),
            firstName: userData.firstName,
            lastName: userData.lastName,
            phone: userData.phone,
            location: userData.location || '',
            password: userData.password,
            createdAt: new Date().toISOString()
        };
        
        // Save to registered users
        users.push(newUser);
        Storage.set('registered_users', users);
        
        // Create session (without password)
        const userSession = {
            id: newUser.id,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            phone: newUser.phone,
            location: newUser.location
        };
        Storage.set('user', userSession);
        
        return {
            success: true,
            user: userSession,
            message: 'Compte créé avec succès'
        };
    },

    /**
     * Logout user
     * @returns {Promise<Object>}
     */
    async logout() {
        await this.delay(100, 200);
        Storage.remove('user');
        return { success: true, message: 'Déconnexion réussie' };
    },

    /**
     * Save user profile
     */
    async saveProfile(userData) {
        await this.delay(300, 500);
        
        Storage.set('user', {
            ...userData,
            id: generateId(),
            createdAt: new Date().toISOString()
        });
        
        return { success: true, message: 'Profil enregistré' };
    },

    /**
     * Book appointment with a doctor
     */
    async bookAppointment(appointmentData) {
        await this.delay(500, 1000);
        
        const doctor = MOCK_DOCTORS.find(d => d.id === appointmentData.doctorId);
        const hospital = doctor ? getDoctorHospital(doctor) : null;
        
        const appointment = {
            id: generateId(),
            ...appointmentData,
            doctor: doctor ? {
                id: doctor.id,
                fullName: doctor.fullName,
                specialty: doctor.specialty
            } : null,
            hospital: hospital ? {
                id: hospital.id,
                name: hospital.name,
                address: hospital.address
            } : null,
            status: 'confirmed',
            createdAt: new Date().toISOString()
        };
        
        const appointments = Storage.get('appointments', []);
        appointments.push(appointment);
        Storage.set('appointments', appointments);
        Storage.set('current_appointment', appointment);
        
        return {
            success: true,
            appointment,
            message: 'Rendez-vous confirmé'
        };
    },

    /**
     * Get user's appointments
     */
    async getAppointments() {
        await this.delay(200, 400);
        return Storage.get('appointments', []);
    },

    /**
     * Cancel appointment
     */
    async cancelAppointment(appointmentId) {
        await this.delay(300, 500);
        
        const appointments = Storage.get('appointments', []);
        const index = appointments.findIndex(a => a.id === appointmentId);
        
        if (index !== -1) {
            appointments[index].status = 'cancelled';
            Storage.set('appointments', appointments);
            return { success: true, message: 'Rendez-vous annulé' };
        }
        
        return { success: false, message: 'Rendez-vous non trouvé' };
    },

    // =========================================
    // ARTICLES API
    // =========================================

    /**
     * Get all articles
     * @param {Object} filters - Optional filters (category, featured, limit)
     * @returns {Promise<Array>}
     */
    async getArticles(filters = {}) {
        await this.delay(200, 400);
        
        let articles = [...MOCK_ARTICLES];
        
        // Filter by category
        if (filters.category && filters.category !== 'all') {
            articles = articles.filter(a => a.category === filters.category);
        }
        
        // Filter featured only
        if (filters.featured) {
            articles = articles.filter(a => a.featured);
        }
        
        // Sort by date (newest first)
        articles.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
        
        // Limit results
        if (filters.limit && filters.limit > 0) {
            articles = articles.slice(0, filters.limit);
        }
        
        // Add category info
        return articles.map(article => ({
            ...article,
            categoryInfo: ARTICLE_CATEGORIES.find(c => c.id === article.category)
        }));
    },

    /**
     * Get article by ID or slug
     * @param {string} idOrSlug - Article ID or slug
     * @returns {Promise<Object|null>}
     */
    async getArticle(idOrSlug) {
        await this.delay(100, 300);
        
        const article = MOCK_ARTICLES.find(
            a => a.id === idOrSlug || a.slug === idOrSlug
        );
        
        if (!article) return null;
        
        return {
            ...article,
            categoryInfo: ARTICLE_CATEGORIES.find(c => c.id === article.category)
        };
    },

    /**
     * Get related articles
     * @param {string} articleId - Current article ID
     * @param {number} limit - Number of related articles
     * @returns {Promise<Array>}
     */
    async getRelatedArticles(articleId, limit = 3) {
        await this.delay(100, 200);
        
        const currentArticle = MOCK_ARTICLES.find(a => a.id === articleId);
        if (!currentArticle) return [];
        
        // Get articles from same category, excluding current
        let related = MOCK_ARTICLES.filter(
            a => a.id !== articleId && a.category === currentArticle.category
        );
        
        // If not enough, add from other categories
        if (related.length < limit) {
            const others = MOCK_ARTICLES.filter(
                a => a.id !== articleId && a.category !== currentArticle.category
            );
            related = [...related, ...others];
        }
        
        return related.slice(0, limit).map(article => ({
            ...article,
            categoryInfo: ARTICLE_CATEGORIES.find(c => c.id === article.category)
        }));
    },

    /**
     * Get article categories
     * @returns {Promise<Array>}
     */
    async getArticleCategories() {
        await this.delay(50, 100);
        return ARTICLE_CATEGORIES;
    }
};

/**
 * Location Service (Geolocation)
 */
const LocationService = {
    getCurrentPosition() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Géolocalisation non supportée'));
                return;
            }
            
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    resolve({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                        accuracy: position.coords.accuracy
                    });
                },
                (error) => {
                    let message;
                    switch (error.code) {
                        case error.PERMISSION_DENIED:
                            message = 'Accès à la localisation refusé';
                            break;
                        case error.POSITION_UNAVAILABLE:
                            message = 'Position non disponible';
                            break;
                        case error.TIMEOUT:
                            message = 'Délai de localisation dépassé';
                            break;
                        default:
                            message = 'Erreur de localisation';
                    }
                    reject(new Error(message));
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 60000
                }
            );
        });
    },

    calculateDistance(point1, point2) {
        const R = 6371;
        const dLat = this.toRad(point2.lat - point1.lat);
        const dLng = this.toRad(point2.lng - point1.lng);
        const a = 
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this.toRad(point1.lat)) * Math.cos(this.toRad(point2.lat)) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return Math.round(R * c * 10) / 10;
    },

    toRad(deg) {
        return deg * Math.PI / 180;
    },

    formatDistance(km) {
        if (km < 1) {
            return `${Math.round(km * 1000)} m`;
        }
        return `${km.toFixed(1)} km`;
    }
};

/**
 * ===========================================
 * BOOKING SERVICE
 * Centralized booking management
 * Ready for future API integration
 * ===========================================
 */
const BookingService = {
    // Storage keys
    KEYS: {
        PENDING: 'pending_booking',
        CURRENT: 'current_booking',
        APPOINTMENTS: 'appointments'
    },

    /**
     * Current booking state
     */
    state: {
        doctorId: null,
        doctor: null,
        date: null,
        time: null,
        isValid: false
    },

    /**
     * Set doctor ID synchronously (call before async init)
     * @param {string} doctorId - Doctor ID
     */
    setDoctorId(doctorId) {
        this.state.doctorId = doctorId;
    },

    /**
     * Initialize booking with doctor data
     * @param {string} doctorId - Doctor ID
     * @param {Object} doctor - Doctor data (optional, will be fetched if not provided)
     */
    async init(doctorId, doctor = null) {
        // Ensure doctorId is set
        this.state.doctorId = doctorId;
        
        if (doctor) {
            this.state.doctor = doctor;
        } else {
            this.state.doctor = await ApiService.getDoctor(doctorId);
        }
        
        // Check for pending booking from previous session
        const pending = this.getPending();
        if (pending && pending.doctorId === doctorId) {
            this.state.date = pending.date ? new Date(pending.date) : null;
            this.state.time = pending.time || null;
            this.updateValidity();
        }
        
        return this.state;
    },

    /**
     * Set selected date
     * @param {Date} date - Selected date
     * @param {string} doctorId - Optional doctor ID to ensure it's set
     */
    setDate(date, doctorId = null) {
        // Ensure doctorId is set if provided
        if (doctorId && !this.state.doctorId) {
            this.state.doctorId = doctorId;
        }
        this.state.date = date;
        // Clear time when date changes
        this.state.time = null;
        this.updateValidity();
        this.savePending();
    },

    /**
     * Set selected time slot
     * @param {string} time - Selected time (e.g., "09h30")
     * @param {string} doctorId - Optional doctor ID to ensure it's set
     */
    setTime(time, doctorId = null) {
        // Ensure doctorId is set if provided
        if (doctorId && !this.state.doctorId) {
            this.state.doctorId = doctorId;
        }
        this.state.time = time;
        this.updateValidity();
        this.savePending();
    },

    /**
     * Update booking validity state
     */
    updateValidity() {
        this.state.isValid = !!(
            this.state.doctorId && 
            this.state.date && 
            this.state.time
        );
    },

    /**
     * Check if booking is complete and valid
     * @returns {boolean}
     */
    isComplete() {
        return this.state.isValid;
    },

    /**
     * Get current booking state
     * @returns {Object}
     */
    getState() {
        return { ...this.state };
    },

    /**
     * Get formatted booking summary
     * @returns {Object}
     */
    getSummary() {
        if (!this.state.isValid) {
            return null;
        }

        return {
            doctorId: this.state.doctorId,
            doctorName: this.state.doctor?.fullName || 'Médecin',
            specialty: this.state.doctor?.specialty || '',
            hospitalName: this.state.doctor?.hospital?.name || '',
            hospitalAddress: this.state.doctor?.hospital?.address || '',
            date: this.state.date,
            dateFormatted: Format.date(this.state.date),
            time: this.state.time,
            dateTimeFormatted: `${Format.date(this.state.date)} à ${this.state.time}`,
            fee: this.state.doctor?.consultationFee || 0,
            feeFormatted: this.state.doctor?.consultationFee 
                ? `${this.state.doctor.consultationFee.toLocaleString('fr-FR')} FCFA`
                : 'Non spécifié'
        };
    },

    /**
     * Save pending booking to storage
     */
    savePending() {
        if (!this.state.doctorId) return;

        const pending = {
            doctorId: this.state.doctorId,
            date: this.state.date ? this.state.date.toISOString() : null,
            time: this.state.time,
            savedAt: new Date().toISOString()
        };

        Storage.set(this.KEYS.PENDING, pending);
    },

    /**
     * Get pending booking from storage
     * @returns {Object|null}
     */
    getPending() {
        const pending = Storage.get(this.KEYS.PENDING);
        
        // Check if pending booking is still valid (not expired)
        if (pending && pending.savedAt) {
            const savedAt = new Date(pending.savedAt);
            const now = new Date();
            const hoursDiff = (now - savedAt) / (1000 * 60 * 60);
            
            // Expire after 24 hours
            if (hoursDiff > 24) {
                this.clearPending();
                return null;
            }
        }

        return pending;
    },

    /**
     * Clear pending booking
     */
    clearPending() {
        Storage.remove(this.KEYS.PENDING);
    },

    /**
     * Submit booking to API
     * @param {Object} patientData - Optional patient data
     * @returns {Promise<Object>}
     */
    async submit(patientData = null) {
        if (!this.state.isValid) {
            return {
                success: false,
                error: 'incomplete_booking',
                message: 'Veuillez sélectionner une date et un créneau'
            };
        }

        // Get user session
        const user = Storage.get('user');
        if (!user) {
            return {
                success: false,
                error: 'not_authenticated',
                message: 'Veuillez vous connecter pour confirmer'
            };
        }

        try {
            // Prepare booking data
            const bookingData = {
                doctorId: this.state.doctorId,
                date: this.state.date.toISOString(),
                time: this.state.time,
                patientId: user.id,
                patientName: `${user.firstName} ${user.lastName}`,
                patientPhone: user.phone,
                notes: patientData?.notes || '',
                reason: patientData?.reason || 'Consultation'
            };

            // Call API (simulated for now)
            const result = await ApiService.bookAppointment(bookingData);

            if (result.success) {
                // Clear pending booking
                this.clearPending();
                
                // Store confirmed booking
                Storage.set(this.KEYS.CURRENT, result.appointment);
            }

            return result;

        } catch (error) {
            console.error('Booking error:', error);
            return {
                success: false,
                error: 'server_error',
                message: 'Erreur lors de la réservation'
            };
        }
    },

    /**
     * Prepare booking for authentication redirect
     * Saves all necessary data before redirecting to auth
     */
    prepareForAuth() {
        this.savePending();
        
        // Also save doctor info for display after auth
        if (this.state.doctor) {
            Storage.set('current_doctor', this.state.doctor);
        }
    },

    /**
     * Resume booking after authentication
     * @returns {Promise<Object|null>}
     */
    async resumeAfterAuth() {
        const pending = this.getPending();
        
        if (!pending) {
            return null;
        }

        // Re-initialize with pending data
        await this.init(pending.doctorId);
        
        if (pending.date) {
            this.state.date = new Date(pending.date);
        }
        if (pending.time) {
            this.state.time = pending.time;
        }
        
        this.updateValidity();
        
        return this.getState();
    },

    /**
     * Reset booking state
     */
    reset() {
        this.state = {
            doctorId: null,
            doctor: null,
            date: null,
            time: null,
            isValid: false
        };
        this.clearPending();
    }
};

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ApiService, LocationService, BookingService, MOCK_DOCTORS, HOSPITALS, SPECIALTIES };
}
