import type { ChangelogEntry } from './changelog.types';

export const CHANGELOG_ENTRIES_FR: ChangelogEntry[] = [
    {
      version: '2.9.0',
      date: '4 décembre 2026',
      type: 'minor',
      highlights: [
        'Compteur d\'usage : comptez les jetons IA et tout autre usage, depuis votre serveur (signé) ou depuis votre application (SDK 1.17) ; LicenPro compte et rapporte, vous facturez',
        'Les plans de compteur donnent aux licences Credit-Based et Usage-Based un solde qui se renouvelle, avec report et alertes',
        'SDK 1.17.0 : ReportAiUsageAsync et GetUsageAsync en .NET, VB.NET et Python'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Onglet Usage API sur chaque produit : guide de mise en place, totaux par client et par modèle, derniers événements avec leur Source (Server ou App), exports CSV, points de contrôle quotidiens et relevés mensuels signés, webhooks',
            'Déclaration signée par le serveur : identifiants Ed25519 avec portées write, read et admin, liste d\'adresses IP facultative, un nonce par requête, annulations au lieu de modifications',
            'Déclaration par l\'application (désactivée par défaut) : Settings → Let the app report usage ; la licence décide à qui revient l\'usage',
            'Page de licence : carte compteur IA avec les jetons du mois, les requêtes et les modèles',
            'Onglet Meter Plans : allocation récurrente (jour, semaine, mois, année), périodes depuis le début de la licence ou selon le calendrier, règles de report, alertes de 50 à 100 %',
            'SDK 1.17.0 : UsageEvent, UsageReportManager, LicenseClient.ReportUsageAsync, ReportAiUsageAsync et GetUsageAsync ; fonctions natives lp_client_report_usage et lp_client_usage ; Python report_usage, report_ai_usage et usage',
            'BillCraft Desktop 1.8 : fenêtres Credits & usage et AI assistant'
          ]
        },
        {
          category: 'security',
          items: [
            'Le registre d\'usage est en ajout seul (déclencheurs de base de données) et chaîné par hachage ; un mois se clôt après la fenêtre des événements tardifs et son relevé est définitif',
            'Limites de sécurité par produit : plus grande valeur par champ, plafond horaire par client (mis de côté pour revue, jamais compté en silence), modèles autorisés'
          ]
        },
        {
          category: 'improved',
          items: [
            'BillCraft Desktop 1.8.1 : les fenêtres AI assistant et Credits s\'ouvrent en haut sur les petits écrans et leurs encadrés affichent toutes les lignes'
          ]
        }
      ]
    },
    {
      version: '2.8.0',
      date: '22 novembre 2026',
      type: 'minor',
      highlights: [
        'Les clients déplacent une licence Node-Locked vers un nouveau PC depuis l’application ; le propriétaire du produit approuve sur la page de la licence',
        'SDK 1.16.1 : après un déplacement approuvé, le nouveau PC reçoit son propre fichier de licence',
        'Paramètres du compte → Sécurité liste les appareils connectés et permet de les déconnecter'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Carte Device move requests sur la page de la licence (De, Vers, Demandé, Raison) avec Approve move et Decline (raison facultative montrée au client) ; le propriétaire du produit est notifié',
            'SDK 1.16.0 : CompleteTransferAsync renvoie AwaitingApproval = true tant que le déplacement attend l’approbation ; rappelez-la avec le même code après l’approbation',
            'SDK 1.16.1 : NodeLockedTransferCompletionResult.NewLicenseData (le fichier de licence du nouveau PC) et TransferCompletionResult.LicenseKey',
            'Signed-in devices : navigateur, adresse IP, dernière activité et This device ; déconnexion d’un appareil ou de tous les autres (effet en moins d’une minute)',
            'Exemple BillCraft Desktop : fenêtre Move license to another device (MoveLicenseForm.cs)'
          ]
        },
        {
          category: 'improved',
          items: [
            'SDK 1.16.0 : la vérification des mises à jour et le téléchargement sous licence envoient la clé API de l’application ; le serveur donne la raison exacte quand une licence n’a pas de mise à jour',
            'SDK 1.16.0 : les refus de déplacement et de mise à jour affichent la phrase du serveur au lieu de la réponse brute',
            'SDK 1.16.1 : LicenseTransferManager.CancelTransferAsync fonctionne avec la clé API de l’application',
            'SDK 1.15.0 : quand le serveur refuse de rétablir une session (siège pris pendant la coupure, appareil bloqué, licence retirée), le SDK décharge la licence et déclenche SessionDisconnected avec la raison SessionRefused',
            'Déplacements limités à 3 par licence et par an, avec 30 jours entre deux ; un code de transfert vaut 24 heures et une demande d’approbation 7 jours'
          ]
        },
        {
          category: 'fixed',
          items: [
            'Un PC Floating revenu en ligne après la prise de son siège restait affiché comme valide, en nouvelle tentative (SDK 1.15.0)',
            'Après un déplacement, un fichier de licence téléchargé avant pouvait nommer l’ancien PC et était refusé sur le nouveau (SDK 1.16.1 fournit un nouveau fichier)'
          ]
        }
      ]
    },
    {
      version: '2.7.0',
      date: '29 octobre 2026',
      type: 'minor',
      highlights: [
        'Les licences Perpetual en mode Offline peuvent être émises depuis le tableau de bord',
        'Le SDK arrête les fonctionnalités sous licence dès qu’une licence est révoquée ou rejetée',
        'Les clients ne voient que les licences qui leur sont émises, avec la clé complète'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Perpetual est disponible en mode Offline dans l’assistant de licence, y compris pour les produits Opened',
            'Les nouveaux produits sont créés avec des clés de signature RSA',
            'L’assistant de licence avertit lorsque le produit sélectionné n’a pas de clés de signature et renvoie vers ses paramètres',
            'SessionDisconnected signale un serveur inaccessible (raison Unreachable) après 3 heartbeats sans réponse'
          ]
        },
        {
          category: 'improved',
          items: [
            'Generate Another réinitialise tous les champs sauf le produit et la release',
            'Produit sans clés de signature : la création de licence et le téléchargement du fichier renvoient 409 ProductKeysMissing et le tableau de bord affiche RSA Keys Required au lieu d’une erreur générique',
            'Les mises à jour de licence sont auditées champ par champ (ancien -> nouveau), avec une entrée distincte pour les changements de statut'
          ]
        },
        {
          category: 'fixed',
          items: [
            'Une date d’expiration héritée de Trial ou Subscription était enregistrée sur les licences Perpetual et Node-Locked',
            'SDK : les fonctionnalités restaient activées après une révocation, une activation échouée ou une licence rejetée',
            'SDK : une licence expirée sur le mauvais appareil ou avec la mauvaise clé pouvait être acceptée pendant la période de grâce, et la période de grâce redémarrait à chaque lancement de l’app',
            'Le blocage d’un appareil et la désactivation via le SDK ne libéraient pas le compteur de sièges',
            'La connexion de session acceptait des clés de licence sans enregistrement de licence'
          ]
        },
        {
          category: 'security',
          items: [
            'Retirer un produit d’une organisation ne révoque plus ses licences ; auparavant, toutes les licences du produit étaient révoquées',
            'Une licence et sa clé ne peuvent être lues que par ses gestionnaires ou son titulaire ; les clients ne voient plus les licences émises à d’autres clients',
            'La révocation est définitive : le formulaire de modification peut suspendre une licence mais ne peut ni la révoquer ni la réactiver',
            'Les clés privées des produits ne sont jamais renvoyées par l’API'
          ]
        }
      ]
    },
    {
      version: '2.6.0',
      date: '16 août 2026',
      type: 'minor',
      highlights: [
        'Détection de partage de licence pour les licences Node-locked',
        'Tentatives d’accès non autorisées dans l’onglet Liaison appareil',
        'Alertes in-app pour les propriétaires produit lorsqu’une licence est utilisée depuis une autre machine'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Les licences Node-locked enregistrent désormais chaque machine refusée car la licence est liée ailleurs',
            'Carte Tentatives d’accès non autorisées dans l’onglet Liaison appareil de la licence, affichant les IDs matériel tenté et lié, l’adresse IP, le point d’entrée, le nombre de tentatives et les horodatages',
            'Notification in-app aux propriétaires produit lors de la première tentative depuis chaque machine non reconnue',
            'Marquer les tentatives comme revues pour effacer la bannière d’avertissement licence et le badge d’onglet',
            'API: GET /api/Licenses/{id}/access-attempts and POST /api/Licenses/{id}/access-attempts/{attemptId}/acknowledge'
          ]
        },
        {
          category: 'security',
          items: [
            'Le détail des tentatives d’accès est réservé aux propriétaires produit et administrateurs ; les IDs matériel restent masqués dans les journaux et le texte de notification',
            'Les alertes propriétaire sont limitées à une par machine fautive par jour, afin qu’un client en boucle de retry ne puisse pas inonder les notifications'
          ]
        },
        {
          category: 'improved',
          items: [
            'La détection est uniquement observationnelle — codes d’erreur de validation, messages client et état de liaison inchangés, et rien n’est révoqué automatiquement'
          ]
        }
      ]
    },
    {
      version: '2.5.0',
      date: '10 janvier 2026',
      type: 'minor',
      highlights: [
        'Nouveau centre d’aide et de documentation',
        'Interface de page profil améliorée',
        'Navigation améliorée avec méga menu déroulant'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Centre d’aide et de documentation complet avec guides catégorisés',
            'Méga menu déroulant pour accès rapide à la documentation',
            'Page FAQ avec questions et réponses recherchables',
            'Page journal des modifications pour suivre mises à jour et améliorations',
            'Page À propos avec informations société',
            'Guide de démarrage rapide pour nouveaux utilisateurs',
            'Documentation des types de licence (Standard, Trial, Floating, etc.)',
            'Guides d’intégration SDK pour .NET, WinForms et WPF'
          ]
        },
        {
          category: 'improved',
          items: [
            'Page profil repensée avec mise en page en cartes moderne',
            'Barre de navigation mieux organisée avec menus déroulants',
            'Lien paramètres du compte ajouté à la navigation',
            'Meilleure hiérarchie visuelle dans les composants tableau de bord'
          ]
        },
        {
          category: 'fixed',
          items: [
            'Correction des problèmes de z-index du menu déroulant',
            'Résolution des débordements de navigation mobile',
            'Correction de la gestion d’erreur d’upload d’image de profil'
          ]
        }
      ]
    },
    {
      version: '2.4.0',
      date: '15 décembre 2025',
      type: 'minor',
      highlights: [
        'Tableau de bord gestion des sessions',
        'Surveillance heartbeat en temps réel',
        'Analytique licence améliorée'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Page gestion des sessions pour voir et gérer les sessions actives',
            'Surveillance heartbeat en temps réel pour licences Floating',
            'Fonction de déconnexion de session pour administrateurs',
            'Affichage du nombre d’utilisateurs actifs sur les détails licence',
            'Historique de session et journalisation d’audit'
          ]
        },
        {
          category: 'improved',
          items: [
            'La liste des licences affiche maintenant le nombre de sessions actives',
            'Meilleurs messages d’erreur pour problèmes liés aux sessions',
            'Configuration d’intervalle heartbeat optimisée'
          ]
        },
        {
          category: 'fixed',
          items: [
            'Correction du nettoyage de session pour heartbeats expirés',
            'Résolution d’une condition de course dans la gestion de sessions concurrentes'
          ]
        }
      ]
    },
    {
      version: '2.3.0',
      date: '20 novembre 2025',
      type: 'minor',
      highlights: [
        'Intégration Google Drive',
        'Partage de fichiers avec les licences',
        'Gestion du stockage'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Intégration Google Drive pour stockage des fichiers de version',
            'Partage automatique de fichiers lors de la génération de licences',
            'Tableau de bord gestion du stockage',
            'Indicateurs de progression d’upload',
            'Prise en charge de plusieurs pièces jointes par version'
          ]
        },
        {
          category: 'improved',
          items: [
            'Le formulaire de version prend maintenant en charge les pièces jointes',
            'Meilleure validation des types de fichier',
            'Gestion d’erreur d’upload améliorée'
          ]
        },
        {
          category: 'security',
          items: [
            'Ajout de la validation de portée OAuth2 pour Google Drive',
            'Mise en œuvre de permissions de partage de fichiers sécurisées'
          ]
        }
      ]
    },
    {
      version: '2.2.0',
      date: '5 octobre 2025',
      type: 'minor',
      highlights: [
        'Système de notifications',
        'Alertes e-mail',
        'Notifications in-app'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Centre de notifications in-app',
            'Notifications e-mail pour événements importants',
            'Préférences de notification dans les paramètres',
            'Rappels d’expiration de licence',
            'Alertes de nouvelle activation'
          ]
        },
        {
          category: 'improved',
          items: [
            'L’en-tête du tableau de bord affiche maintenant un badge de notification',
            'Meilleur regroupement et filtrage des notifications'
          ]
        }
      ]
    },
    {
      version: '2.1.0',
      date: '1 septembre 2025',
      type: 'minor',
      highlights: [
        'Gestion des clés API',
        'Améliorations REST API',
        'Prise en charge des Webhooks'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Génération et gestion de clés API',
            'Configuration Webhooks pour événements licence',
            'Analytique d’usage API',
            'Contrôles de limitation de débit',
            'Améliorations de la documentation API'
          ]
        },
        {
          category: 'improved',
          items: [
            'Temps de réponse REST API réduits de 40 %',
            'Meilleurs messages et codes d’erreur API',
            'Pagination pour tous les endpoints de liste'
          ]
        },
        {
          category: 'security',
          items: [
            'Prise en charge de la rotation des clés API',
            'Liste blanche IP pour accès API',
            'Authentification API renforcée'
          ]
        }
      ]
    },
    {
      version: '2.0.0',
      date: '1 août 2025',
      type: 'major',
      highlights: [
        'Refonte complète de l’interface',
        'Nouvelle expérience tableau de bord',
        'Migration Angular 18'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Tableau de bord entièrement repensé avec UI moderne',
            'Prise en charge du mode sombre',
            'Design responsive pour appareils mobiles',
            'Nouvelle interface de gestion produits',
            'Assistant de génération de licence amélioré',
            'Visionneuse de journal d’audit'
          ]
        },
        {
          category: 'improved',
          items: [
            'Migration vers Angular 18 avec composants standalone',
            'Performance améliorée avec chargement paresseux',
            'Meilleure conformité accessibilité',
            'Navigation rationalisée'
          ]
        },
        {
          category: 'deprecated',
          items: [
            'Ancienne UI tableau de bord (sera supprimée en v3.0)',
            'Anciens endpoints API v1 (utiliser v2 à la place)'
          ]
        }
      ]
    },
    {
      version: '1.5.0',
      date: '15 juin 2025',
      type: 'minor',
      highlights: [
        'Prise en charge licence Floating',
        'Gestion des utilisateurs concurrents',
        'Regroupement de licences'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Type de licence Floating pour utilisateurs concurrents',
            'Gestion de pool de licences',
            'Suivi en temps réel de la disponibilité des sièges',
            'Nettoyage automatique des sessions'
          ]
        },
        {
          category: 'improved',
          items: [
            'Le SDK prend maintenant en charge tous les types de licence',
            'Meilleure documentation pour licences Floating'
          ]
        }
      ]
    },
    {
      version: '1.0.0',
      date: '1 mars 2025',
      type: 'major',
      highlights: [
        'Version initiale',
        'Fonctionnalités de licence de base',
        '.NET SDK'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Génération de licence Perpetual',
            'Prise en charge licence d’essai',
            'Gestion des clés RSA',
            'Chiffrement du fichier de licence',
            '.NET SDK pour validation de licence',
            'Tableau de bord de base pour gestion des licences',
            'Authentification et inscription utilisateur'
          ]
        }
      ]
    }
  ];
