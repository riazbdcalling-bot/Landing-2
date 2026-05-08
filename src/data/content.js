// To replace placeholder visuals with real media:
//   1. Drop your video or image in /public/projects/
//      e.g. /public/projects/support-agent.mp4 and /public/projects/support-agent.jpg
//   2. Set `media.video` and/or `media.poster` below
//   3. The carousel and project cards will pick them up automatically

export const projects = [
  {
    id: 'support-agent',
    title: { en: 'Multilingual Support Agent', fr: 'Agent de Support Multilingue' },
    client: 'Logistics SaaS',
    region: 'Berlin, Germany',
    flag: '🇩🇪',
    category: 'AI',
    year: '2025',
    metric: { en: '−68% support tickets', fr: '−68% tickets de support' },
    summary: {
      en: 'A RAG-powered support agent answering technical questions across English, German, and French — trained on 4 years of internal docs and ticket history.',
      fr: "Un agent de support basé RAG répondant à des questions techniques en anglais, allemand et français — entraîné sur 4 ans de documentation interne et d'historique de tickets.",
    },
    stack: ['Claude', 'Pinecone', 'Next.js', 'Supabase'],
    media: { video: null, poster: null },
    bg: '#1a3a4a', // teal-deep
    accent: '#5ea3b8',
  },
  {
    id: 'lead-pipeline',
    title: { en: 'Lead-to-Invoice Pipeline', fr: 'Pipeline Lead-vers-Facture' },
    client: 'Marketing Agency',
    region: 'Lyon, France',
    flag: '🇫🇷',
    category: 'Automation',
    year: '2025',
    metric: { en: '14h/week saved', fr: '14h/semaine gagnées' },
    summary: {
      en: 'End-to-end automation from inbound form to signed contract to invoice. Replaced 6 manual handoffs across 3 tools.',
      fr: 'Automatisation complète du formulaire entrant au contrat signé puis à la facture. A remplacé 6 transferts manuels entre 3 outils.',
    },
    stack: ['n8n', 'Airtable', 'Stripe', 'DocuSign'],
    media: { video: null, poster: null },
    bg: '#2d3a1f', // forest
    accent: '#8aa67e',
  },
  {
    id: 'whatsapp-funnel',
    title: { en: 'WhatsApp Sales Funnel', fr: 'Funnel de Vente WhatsApp' },
    client: 'E-commerce Brand',
    region: 'Lagos, Nigeria',
    flag: '🇳🇬',
    category: 'Chatbots',
    year: '2024',
    metric: { en: '+3.2× conversion', fr: '+3,2× conversion' },
    summary: {
      en: 'Conversational shopping experience on WhatsApp Business — product discovery, payment, and delivery tracking in a single thread.',
      fr: "Expérience d'achat conversationnelle sur WhatsApp Business — découverte produit, paiement et suivi de livraison dans un seul fil.",
    },
    stack: ['Manychat', 'WhatsApp API', 'Shopify', 'Paystack'],
    media: { video: null, poster: null },
    bg: '#3a2a1f', // warm earth
    accent: '#c89b7b',
  },
  {
    id: 'doc-intelligence',
    title: { en: 'Document Intelligence System', fr: "Système d'Intelligence Documentaire" },
    client: 'Law Firm',
    region: 'Paris, France',
    flag: '🇫🇷',
    category: 'AI',
    year: '2024',
    metric: { en: '9× faster review', fr: '9× plus rapide' },
    summary: {
      en: 'Contract review and summarization tool. Lawyers query a 50K-document corpus and get cited answers with paragraph-level provenance.',
      fr: "Outil de relecture et synthèse de contrats. Les avocats interrogent un corpus de 50K documents et obtiennent des réponses sourcées au paragraphe près.",
    },
    stack: ['GPT-4', 'LlamaIndex', 'FastAPI', 'Postgres'],
    media: { video: null, poster: null },
    bg: '#1f2a3a', // navy
    accent: '#7d96b8',
  },
  {
    id: 'ops-center',
    title: { en: 'Operations Command Center', fr: 'Centre de Commande Opérationnel' },
    client: 'Fintech',
    region: 'Casablanca, Morocco',
    flag: '🇲🇦',
    category: 'Automation',
    year: '2024',
    metric: { en: '100% audit coverage', fr: "100% couverture d'audit" },
    summary: {
      en: 'A unified operations dashboard that pulls from 8 internal systems, runs nightly reconciliation, and flags anomalies for compliance.',
      fr: 'Un tableau de bord unifié qui agrège 8 systèmes internes, effectue une réconciliation nocturne et signale les anomalies pour audit.',
    },
    stack: ['n8n', 'Postgres', 'Grafana', 'Python'],
    media: { video: null, poster: null },
    bg: '#3a1f2a', // burgundy
    accent: '#b8788d',
  },
  {
    id: 'voice-agent',
    title: { en: 'Voice-First AI Assistant', fr: 'Assistant IA Vocal' },
    client: 'Healthcare',
    region: 'Austin, USA',
    flag: '🇺🇸',
    category: 'AI',
    year: '2025',
    metric: { en: '92% intent accuracy', fr: "92% précision d'intention" },
    summary: {
      en: "A voice agent handling appointment scheduling and triage over the phone. Integrates with the practice's EHR and calendar in real time.",
      fr: "Un agent vocal qui gère la prise de rendez-vous et le triage par téléphone. Intégré en temps réel avec le DPI et l'agenda du cabinet.",
    },
    stack: ['Claude', 'Deepgram', 'Twilio', 'FHIR'],
    media: { video: null, poster: null },
    bg: '#2a1f3a', // plum
    accent: '#9d83b8',
  },
]

export const team = [
  {
    name: 'Aïcha Ndiaye',
    role: { en: 'Founding Partner · AI Engineer', fr: 'Associée Fondatrice · Ingénieure IA' },
    bio: {
      en: '10 years in machine learning. Previously at Hugging Face. Leads the AI agents practice.',
      fr: '10 ans en machine learning. Anciennement chez Hugging Face. Pilote la pratique agents IA.',
    },
    location: 'Dakar',
    avatar: null,
  },
  {
    name: 'Marc Lefèvre',
    role: { en: 'Founding Partner · Automation', fr: 'Associé Fondateur · Automatisation' },
    bio: {
      en: 'Built systems for 30+ SMEs across France. Specialist in n8n, Make, and Python orchestration.',
      fr: 'Systèmes pour 30+ PME françaises. Spécialiste n8n, Make et orchestration Python.',
    },
    location: 'Paris',
    avatar: null,
  },
  {
    name: 'Tomás Reyes',
    role: { en: 'Founding Partner · Infrastructure', fr: 'Associé Fondateur · Infrastructure' },
    bio: {
      en: 'Backend & infra specialist. Keeps everything we ship monitored, observable, and recoverable.',
      fr: 'Spécialiste backend & infra. Garde tout ce que nous livrons monitoré, observable et restaurable.',
    },
    location: 'Berlin',
    avatar: null,
  },
]
