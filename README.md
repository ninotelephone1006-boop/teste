# BLACK VEIL — Système interne (simulation fictive)

PWA en HTML, CSS et JavaScript, sans dépendance. Données dans IndexedDB, sur l'appareil.

## Démarrage

### Ordinateur, sans serveur
Ouvrir `blackveil-autonome.html` avec Chrome, Edge ou Firefox. Ne pas déplacer ni renommer le fichier
ensuite : selon le navigateur, le stockage peut y être lié. Cette version n'est pas installable comme PWA.

### Test local de la PWA (ordinateur)
    python3 -m http.server 8000 --bind 127.0.0.1
puis ouvrir http://localhost:8000

### Android et iPhone
Un navigateur mobile n'installe une PWA que depuis une adresse HTTPS. Déposer le contenu de ce dossier
sur un hébergement de fichiers statiques (GitHub Pages, par exemple). Il ne distribue que le code :
l'application ne lui envoie aucune donnée saisie. L'hébergeur voit les requêtes de téléchargement
(adresse IP, date).
1. Ouvrir l'adresse une première fois avec connexion, attendre quelques secondes.
2. Installer : Android (Chrome) menu > « Installer l'application » ; iPhone (Safari) Partager > « Sur l'écran d'accueil ».
3. Lancer depuis l'icône, **puis** créer le compte. Sur iPhone, l'application installée et Safari
   ont des stockages distincts.
4. Vérifier le fonctionnement en mode avion.

Chaque appareil et chaque adresse possède sa propre base. Aucune synchronisation : le transfert passe
par l'exportation puis l'importation, qui remplace toutes les données de destination.

## Sécurité : ce qui est protégé, ce qui ne l'est pas
- Dossiers, opérations, messages, documents et journaux chiffrés en AES-256-GCM. Clé de données
  enveloppée pour chaque compte par PBKDF2-SHA256 (600 000 itérations). Clé gardée en mémoire
  seulement pendant la session.
- Restent en clair : identifiants de connexion, références internes des comptes, nombre et taille des
  enregistrements, tentatives échouées en attente (date, motif, référence du compte).
- **Grades, habilitations et permissions sont appliqués par l'interface.** Tous les comptes partagent la
  même clé de données : une personne disposant d'un compte valide et de compétences techniques peut tout
  lire ou modifier. Les journaux ne sont donc pas infalsifiables.
- Retirer un accès ne révoque pas une ancienne sauvegarde ou copie de la base, qui reste ouvrable avec
  les anciens identifiants.
- Le délai après échecs de connexion ne protège pas contre une copie de la base : utiliser des mots de passe longs.
- Le code doit venir d'une source de confiance : qui contrôle l'hébergement contrôle les mises à jour.
- Outil de simulation, non audité : ne pas y placer de véritables informations sensibles.

## Conservation des données
Les données persistent après fermeture. Elles peuvent être perdues si les données du navigateur sont
effacées, si l'application est désinstallée, en navigation privée, ou si le système libère de l'espace.
Exporter régulièrement. La sauvegarde est chiffrée par sa propre phrase secrète ; après restauration,
se connecter avec les comptes qu'elle contient. Aucune récupération de mot de passe ou de phrase.

## Organisation du code
- `js/storage.js` IndexedDB et chiffrement
- `js/core.js` modèle, permissions, authentification, journaux, sauvegardes
- `js/ui.js` composants (aucune injection HTML)
- `js/views-*.js` modules ; `js/app.js` navigation et session ; `js/seed.js` démonstration
- `sw.js` cache hors ligne

Après modification : incrémenter `VERSION` dans `sw.js`, lancer `python3 build-standalone.py`,
puis fermer et rouvrir l'application. Exporter une sauvegarde avant toute mise à jour.
