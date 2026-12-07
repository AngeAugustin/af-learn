import type { HandwrittenNotes } from "./types";

export const cybersecuriteNotes: HandwrittenNotes = {
  parcours: "cybersecurite",
  title: "Parcours Cybersécurité",
  intro: [
    { text: "==Objectif== comprendre les menaces, sécuriser, détecter et répondre aux incidents" },
    { text: "((prérequis : ligne de commande, lire du code simple ; aucune base en sécu requise))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondamentaux",
      title: "Fondamentaux de la cybersécurité",
      doodle: "shield",
      lines: [
        { chapter: "les métiers et le ==cadre légal==" },
        { chapter: "principes : confidentialité, intégrité, disponibilité" },
        { chapter: "gestion des risques et référentiels" },
      ],
    },
    {
      slug: "systemes-reseaux",
      title: "Réseaux et systèmes",
      doodle: "network",
      lines: [
        { chapter: "TCP/IP et sécurité réseau" },
        { chapter: "accès distants, Wi-Fi, messagerie, détection" },
        { chapter: "sécuriser un serveur ++Linux++" },
        { chapter: "Windows et ++Active Directory++" },
      ],
    },
    {
      slug: "cryptographie",
      title: "Cryptographie appliquée",
      doodle: "padlock",
      lines: [
        { chapter: "fondamentaux : symétrique, asymétrique, hachage" },
        { chapter: "TLS, certificats et PKI" },
        { chapter: "mots de passe et ==gestion des secrets==" },
      ],
    },
    {
      slug: "identite",
      title: "Identité et accès",
      newSheet: true,
      lines: [
        { chapter: "l'authentification ((MFA !))" },
        { chapter: "autorisation, IAM, OAuth et ==Zero Trust==" },
      ],
    },
    {
      slug: "securite-web",
      title: "Sécurité web, API et IA",
      doodle: "browser",
      lines: [
        { chapter: "OWASP Top 10 et développement sécurisé" },
        { chapter: "!!injections!! et XSS" },
        { chapter: "contrôle d'accès, CSRF, CORS, SSRF" },
        { chapter: "la sécurité des API" },
        { chapter: "sécuriser les applis d'IA et les LLM" },
      ],
    },
    {
      slug: "gestion-vulnerabilites",
      title: "Vulnérabilités, pentest et audits",
      flow: ["reconnaissance", "exploitation", "rapport", "correction"],
      lines: [
        { chapter: "gestion des vulnérabilités ((CVE, priorités))" },
        { chapter: "méthodologie du test d'intrusion ~~au hasard~~ avec autorisation" },
        { chapter: "audits et divulgation coordonnée" },
      ],
    },
    {
      slug: "detection-reponse",
      title: "Détection et réponse aux incidents",
      newSheet: true,
      flow: ["détecter", "contenir", "éradiquer", "rétablir", "retour d'expérience"],
      lines: [
        { chapter: "journalisation, ==SIEM== et SOC" },
        { chapter: "renseignement sur la menace et chasse" },
        { chapter: "la réponse à incident" },
      ],
    },
    {
      slug: "cloud-devsecops",
      title: "Cloud, environnements spécifiques et DevSecOps",
      doodle: "cloud",
      lines: [
        { chapter: "sécurité du cloud ((responsabilité partagée))" },
        { chapter: "mobiles, objets connectés, systèmes industriels" },
        { chapter: "DevSecOps et chaîne logicielle" },
      ],
    },
    {
      slug: "gouvernance-humain",
      title: "Facteur humain, conformité et projet final",
      doodle: "persona",
      lines: [
        { chapter: "facteur humain et ==ingénierie sociale==" },
        { project: "Conformité et projet final" },
      ],
    },
  ],
  remember: "À retenir : défense en profondeur, ==moindre privilège==, et toujours une autorisation écrite avant de tester.",
  signoff: "stay safe ✓",
};
