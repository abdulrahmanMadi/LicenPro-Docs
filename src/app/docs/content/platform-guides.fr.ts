import type { DocTopic } from '../doc-topic.types';

const link = (path: string, label: string) =>
  `<a class="doc-inline-link" href="${path}">${label}</a>`;

/** Dashboard screenshot with lightbox (full-resolution asset, no compression). */
const screenshot = (file: string, alt: string) =>
  `<figure class="doc-figure doc-figure-card">
    <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/${file}" data-doc-image-alt="${alt}" aria-label="Afficher la capture en taille réelle">
      <img src="assets/docs/${file}" alt="${alt}" loading="lazy" decoding="async" />
    </button>
    <figcaption class="doc-figure-caption">Cliquez sur l'image pour ouvrir l'aperçu en pleine résolution.</figcaption>
  </figure>`;

const HOST = 'https://licenpro.runasp.net';

export const PLATFORM_GUIDES_FR: Record<string, DocTopic> = {
  overview: {
    title: "Vue d'ensemble du système",
    lead: "Comment le tableau de bord LicenPro, l'API REST hébergée et les SDK clients fonctionnent ensemble — de la première configuration d'un produit jusqu'à la validation dans l'application que vous livrez. Des guides SDK existent aujourd'hui pour .NET, VB.NET et Python (pip install licenpro) ; Java et C++ sont en préversion.",
    body: `
      <figure class="doc-figure doc-figure--hero doc-figure-card">
        <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/overview1.png" data-doc-image-alt="Flux LicenPro : tableau de bord pour la configuration par l'éditeur, API REST pour l'exécution, et SDK clients dans les applications des clients" aria-label="Afficher le diagramme de flux en taille réelle">
          <img src="assets/docs/overview1.png" alt="Flux LicenPro : tableau de bord pour la configuration par l'éditeur, API REST pour l'exécution, et SDK clients dans les applications des clients" loading="lazy" decoding="async" />
        </button>
        <figcaption class="doc-figure-caption">Cliquez sur l'image pour ouvrir l'aperçu en pleine résolution.</figcaption>
      </figure>
      <div class="help-callout info help-callout--plain"><i class="ki-outline ki-information" aria-hidden="true"></i><div>
        <span class="callout-title">Trois parties</span>
        <p>Le <strong>tableau de bord</strong> (JWT) est l'endroit où les éditeurs définissent les produits, les versions, les clés et les licences.
        L'<strong>API REST</strong> sert à l'automatisation et à l'exécution : validation, activations, sessions et télémétrie.
        Les <strong>SDK clients</strong> sont livrés dans votre application et vérifient les licences signées avec la clé publique du produit. Des SDK existent pour <strong>.NET</strong>, <strong>VB.NET</strong> et <strong>Python</strong> (<code>pip install licenpro</code>) ; Java et C++ sont en préversion. Tout autre langage peut appeler l'API REST.</p>
      </div></div>
      <div class="help-callout info help-callout--plain"><i class="ki-outline ki-key" aria-hidden="true"></i><div>
        <span class="callout-title">Les clés en un coup d'œil</span>
        <p><strong>Jeton de connexion (JWT)</strong> — pour les personnes qui utilisent le tableau de bord. Toutes les routes de gestion (institutions, produits, licences) le demandent : <code>Authorization: Bearer &lt;token&gt;</code>. Ne le mettez jamais dans l'application d'un client.</p>
        <p><strong>Clé API</strong> — pour votre application. Créez-la dans <strong>Settings → API keys</strong> ; une seule clé fonctionne pour tous les produits gérés par votre compte. Le SDK l'envoie comme <code>X-API-KEY</code>. Elle fonctionne seulement sur les routes que le SDK utilise, comme <code>POST /api/Licenses/validate</code>. ${link('/quick-start#api-key', 'Où la mettre')}.</p>
        <p><strong>Clé publique</strong> — une par produit, intégrée à votre application pour vérifier les fichiers de licence. <strong>Clé privée</strong> — reste sur le serveur LicenPro et signe les fichiers.</p>
      </div></div>
      <p>Base de l'API hébergée (cloud) : <code>${HOST}/api</code>. Résumés route par route : ${link('/api/overview', "Vue d'ensemble REST API")}.</p>

      <h2>Qui fait quoi</h2>
      <figure class="doc-figure doc-figure--hero doc-figure-card">
        <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/platform-overview-who-does-what.png" data-doc-image-alt="Qui fait quoi : opérateurs éditeur dans le tableau de bord, intégrateurs et automatisation depuis la CI et la facturation, applications des clients avec le SDK ou HTTPS — le tout via l'API REST LicenPro" aria-label="Afficher le diagramme qui fait quoi en taille réelle">
          <img src="assets/docs/platform-overview-who-does-what.png" alt="Qui fait quoi : opérateurs éditeur dans le tableau de bord, intégrateurs et automatisation depuis la CI et la facturation, applications des clients avec le SDK ou HTTPS — le tout via l'API REST LicenPro" loading="lazy" decoding="async" />
        </button>
        <figcaption class="doc-figure-caption">Cliquez sur l'image pour ouvrir l'aperçu en pleine résolution.</figcaption>
      </figure>
      <ul style="margin-left:1.25rem;">
        <li><strong>Opérateurs éditeur</strong> — les personnes de votre institution qui utilisent le tableau de bord pour créer les produits, les versions et les licences.</li>
        <li><strong>Intégrateurs</strong> — appellent les routes de gestion depuis des outils internes avec un jeton de connexion du tableau de bord. Une clé API ne fonctionne pas sur ces routes.</li>
        <li><strong>Applications des clients</strong> — utilisent le SDK (.NET, VB.NET, Python) ou appellent l'API REST ; elles vérifient <code>license.bin</code> hors ligne avec la clé publique et peuvent actualiser l'état en ligne auprès de <code>${HOST}/api</code>.</li>
      </ul>

      <h2>Phase 1 — Configurer (tableau de bord)</h2>
      <p>C'est le côté gauche du diagramme : tout ce que vous faites avant que l'ordinateur d'un client ne lance votre application.</p>
      <ol style="margin-left:1.25rem;">
        <li><strong>Institution</strong> (facultative) — pour une équipe : ses membres, ses invitations et ses produits.</li>
        <li><strong>Produit</strong> — le point d'attache des clés de signature, des versions, des droits et de chaque licence créée.</li>
        <li><strong>Versions</strong> — les lignes de version, pour que les licences et les contrôles de mise à jour visent un build ou un canal précis.</li>
        <li><strong>Fonctionnalités et jeux de droits</strong> — pour regrouper, si vous le voulez, des capacités en offres que vous assignez aux licences.</li>
        <li><strong>Clés RSA</strong> — créées avec le produit ; copiez la clé publique dans votre application.</li>
        <li><strong>Clé API</strong> — créez-la dans <strong>Settings → API keys</strong> et placez-la à côté de votre application (${link('/quick-start#api-key', 'comment faire')}).</li>
        <li><strong>Licences</strong> — choisissez le modèle (Perpetual, Trial, Subscription, Floating, Concurrent, Node-Locked, Credit-Based, Usage-Based, …), fixez les limites, exportez <code>license.bin</code> et la clé de licence.</li>
      </ol>
      <p>Pour aller plus loin : ${link('/guides/platform/organizations', 'Institutions')} · ${link('/first-organization', 'Première institution')} · ${link('/guides/platform/products', 'Produits')} · ${link('/guides/platform/releases', 'Versions')} · ${link('/guides/platform/features-entitlements', 'Fonctionnalités et droits')} · ${link('/rsa-keys', 'Clés RSA')} · ${link('/guides/platform/licenses', 'Licences (éditeur)')} · ${link('/first-product', 'Premier produit')} · ${link('/first-license', 'Première licence')}.</p>

      <h2>Carte de navigation du tableau de bord</h2>
      <p>Les parties principales de la barre latérale, et où en savoir plus :</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Dashboard</strong> (<code>/dashboard</code>) — totaux, graphiques, activations récentes, principaux produits et licences qui se terminent bientôt.</li>
        <li><strong>Institutions</strong> — ${link('/guides/platform/organizations', 'Guide Institutions')} · onglets : Overview, Products, Members, Invitations, Audit Logs, Settings.</li>
        <li><strong>Products</strong> — ${link('/guides/platform/products', 'Guide Produits')} · onglets : Overview, Features, Entitlement Sets, Usage API, Releases, Licenses, Users, Access Matrix, Audit Logs, Settings. Meter Plans apparaît quand le produit a une licence Credit-Based ou Usage-Based.</li>
        <li><strong>Releases</strong> — ${link('/guides/platform/releases', 'Guide Versions')} (liste globale + onglet par produit).</li>
        <li><strong>Licenses</strong> — ${link('/guides/platform/licenses', 'Guide Licences')} · assistant + onglets de détail (Overview, Activations, Active Sessions, Device Binding, Access Attempts, Usage).</li>
        <li><strong>Activations</strong> — ${link('/guides/platform/activations', 'Guide Activations')}.</li>
        <li><strong>Sessions</strong> — ${link('/guides/platform/sessions', 'Guide Sessions')}.</li>
        <li><strong>Trials</strong> — ${link('/guides/platform/trials', 'Guide Essais')}.</li>
        <li><strong>Storage</strong> — ${link('/guides/platform/storage', 'Guide Stockage')} (Drive, OneDrive, serveur personnalisé, compatible S3).</li>
        <li><strong>Analytics</strong> — ${link('/guides/platform/analytics', 'Guide Analytics')}.</li>
        <li><strong>Settings</strong> — ${link('/guides/platform/account-settings', 'Paramètres du compte')} (profil, sécurité, plan, clés API).</li>
        <li><strong>My Audit Logs</strong> (<code>/dashboard/audit-logs</code>) — vos actions, et ce que vos applications font avec vos clés API (plan Pro).</li>
      </ul>

      <p>Un client qui n'a pas de produit à lui voit un menu plus court : Dashboard, My Licenses, Downloads, Support et Settings.</p>

      <h2>Phase 2 — Exploiter (API REST)</h2>
      <p>Le milieu du diagramme : le serveur LicenPro à l'adresse <code>${HOST}/api</code>.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Validation en ligne</strong> — <code>POST /api/Licenses/validate</code> avec votre <code>X-API-KEY</code> : le serveur vérifie la licence, l'appareil et si elle a été révoquée.</li>
        <li><strong>Activations et sessions</strong> — en option : limite des sièges, nombre d'utilisateurs Floating en même temps, et visibilité par heartbeat pour le support et la conformité.</li>
        <li><strong>Télémétrie et mises à jour</strong> — les routes que le SDK utilise pour trouver les mises à jour et pour envoyer ses erreurs (activé par défaut ; définissez votre propre <code>Logger</code> pour changer cela).</li>
        <li><strong>Automatisation</strong> — les routes de gestion demandent le jeton de connexion d'un utilisateur qui gère le produit.</li>
      </ul>
      <p>Commencez ici : ${link('/api/overview', "Vue d'ensemble REST API")} · ${link('/api/licenses', 'API Licences')} · ${link('/api/activations-sessions', 'Activations et sessions')} · ${link('/api/telemetry', 'Télémétrie et journaux')}.</p>

      <h2>Phase 3 — Appliquer (SDK clients)</h2>
      <p>Le côté droit du diagramme : le code livré dans votre application. Les étapes ci-dessous utilisent les noms <strong>.NET</strong> ; VB.NET et Python suivent les mêmes étapes.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Un seul démarrage</strong> — appelez <code>SdkBootstrap.OnApplicationStartup()</code> dans les applications de bureau, avant la première fenêtre. L'adresse du serveur est déjà intégrée.</li>
        <li><strong>Confiance hors ligne</strong> — <code>LicenseClient</code> vérifie la signature RSA de <code>license.bin</code> avec la clé publique intégrée ; aucune clé privée dans le client.</li>
        <li><strong>Contrôles du serveur</strong> — une licence Online interroge le serveur ; quand il est injoignable, la plupart des types continuent pendant ${link('/sdk/offline-grace#online-days', 'les jours que vous autorisez')}. Une licence Offline a besoin du serveur une fois sur chaque appareil ; ensuite, l'application vérifie le fichier.</li>
      </ul>
      <p>Continuez avec ${link('/sdk/overview', "Vue d'ensemble du .NET SDK")} · ${link('/sdk/configuration', 'Configuration et initialisation')} · ${link('/sdk/dotnet', 'Intégration .NET')} · ${link('/sdk/license-client', 'Cycle de vie LicenseClient')}.</p>

      <h2>Options à l'exécution</h2>
      <p>Quand l'essentiel fonctionne, les équipes ajoutent en général un ou plusieurs de ces éléments :</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Activations et sessions</strong> — ${link('/sessions-activations', 'Guide sessions et activations')} et les pages ${link('/guides/platform/activations', 'Activations')} / ${link('/guides/platform/sessions', 'Sessions')} de la plateforme.</li>
        <li><strong>Modèles de licence</strong> — Perpetual, Trial, Subscription, Floating, Concurrent, Node-Locked, Credit-Based, Usage-Based (<em>Modèles de licence</em> dans la barre latérale).</li>
        <li><strong>Webhooks</strong> — ${link('/webhooks', 'Webhooks')} du compteur d'utilisation : votre serveur est prévenu quand un jour ou un mois d'utilisation se termine.</li>
        <li><strong>Mises à jour et journaux</strong> — ${link('/sdk/updates-logging', 'Mises à jour et journaux du SDK')} pour les contrôles de mise à jour liés à la licence et les journaux structurés.</li>
      </ul>
    `,
  },
  organizations: {
    title: "Institutions",
    lead: "L'espace de votre équipe, de vos produits, de vos invitations et de votre historique d'audit. Comprenez les rôles d'une institution, chaque onglet du tableau de bord et le parcours d'un membre, de l'invitation au retrait.",
    body: `
      <p>Une <strong>institution</strong> regroupe les personnes de votre équipe et les produits qui lui sont assignés. Elle est <strong>facultative</strong> : vous pouvez créer des produits et des licences sans elle. Créez-la quand d'autres personnes doivent aussi gérer vos produits ; elle décide qui, dans votre équipe, peut les voir et les gérer.</p>
      <p>Pas à pas : ${link('/first-organization', 'Créer votre première institution')}.</p>

      <h2>Modèle de rôles (à lire en premier)</h2>
      <p>LicenPro utilise <strong>trois niveaux de permissions</strong>. La documentation du tableau de bord emploie souvent « admin » dans plus d'un sens — reliez chaque action au bon niveau :</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Rôle système (JWT)</strong> — <code>Admin</code> (opérateur de la plateforme) ou <code>User</code> (éditeur inscrit). Contrôle des éléments de la barre latérale comme les journaux système, les tickets et les abonnés. Il ne fait <em>pas</em> automatiquement de quelqu'un le propriétaire d'un produit.</li>
        <li><strong>Rôle dans l'institution</strong> — votre place dans l'institution : <strong>Owner</strong>, <strong>Institution Admin</strong>, <strong>Reseller Admin</strong>, <strong>Product Owner</strong> ou <strong>Member</strong>.</li>
        <li><strong>Propriété du produit</strong> — la personne qui a créé le produit. Elle seule voit ses onglets Users, Access Matrix, Audit Logs et Settings (clés de signature). L'Owner, l'Admin et le Reseller Admin de l'institution peuvent gérer les licences, les versions et les fonctionnalités des produits assignés à l'institution ; un Product Owner peut le faire pour les produits qui lui sont assignés.</li>
      </ul>
      <div class="help-callout info help-callout--plain"><i class="ki-outline ki-information" aria-hidden="true"></i><div>
        <span class="callout-title">Interface et API</span>
        <p>Certaines pages vérifient seulement que vous êtes connecté à la plateforme. <strong>Les contrôles qui comptent se font dans l'API.</strong> Si un bouton apparaît mais que le serveur répond 403, votre rôle dans l'institution ou sur le produit n'a pas cette permission.</p>
      </div></div>

      <h2>Cycle de vie d'une institution</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Créer</strong> — assistant à <code>/dashboard/organizations</code> (Identity : nom, site web, rôle par défaut ; Branding : logo et description).</li>
        <li><strong>Configurer</strong> — onglet Settings : rôle par défaut des membres (déjà choisi quand vous invitez quelqu'un), logo et description. On rejoint une institution uniquement sur invitation.</li>
        <li><strong>Inviter</strong> (plan Pro) — une invitation avec un rôle, y compris pour les personnes qui ont déjà un compte LicenPro : personne n'est ajouté avant d'avoir accepté. Les comptes existants la voient dans LicenPro (notification, puis <strong>Institutions → Invitations for you</strong> : Accept ou Decline) ; tout le monde peut accepter depuis le lien de l'e-mail <code>/auth/accept-invitation?token=…</code> (connexion requise).</li>
        <li><strong>Assigner des produits</strong> — liez des produits à l'institution ; ajoutez des propriétaires de produit et des accès par version dans Access Matrix.</li>
        <li><strong>Exploiter</strong> — les membres travaillent sur les produits auxquels ils ont accès ; les admins gèrent l'équipe.</li>
        <li><strong>Supprimer</strong> — seul l'Owner peut supprimer l'institution. La propriété ne peut pas passer à une autre personne.</li>
      </ol>

      <h2>Onglets de l'institution</h2>
      <p>Chaque onglet est une page de l'institution. Les onglets <strong>Members</strong>, <strong>Invitations</strong>, <strong>Audit Logs</strong> et <strong>Settings</strong> apparaissent seulement quand <code>myRole</code> est <code>Owner</code>, <code>Admin</code>, <code>ProductOwner</code> ou <code>ResellerAdmin</code>. <strong>Overview</strong> et <strong>Products</strong> sont visibles par tous les membres.</p>

      <h3>Overview</h3>
      <p>Le premier onglet quand vous ouvrez une institution : un coup d'œil rapide sur ce qui se passe.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Cartes</strong> — membres, produits assignés, membres actifs.</li>
        <li><strong>Graphiques</strong> — activations dans le temps, et licences par statut (valides, expirées, révoquées).</li>
        <li><strong>Changement d'institution</strong> — si vous faites partie de plusieurs institutions, vérifiez le nom dans l'en-tête avant d'agir sur les données.</li>
      </ul>
      <p><strong>Tâches courantes :</strong> contrôle hebdomadaire, résumé pour la direction avant un appel de renouvellement, vérifier qu'un nouveau produit est bien assigné.</p>

      <h3>Products</h3>
      <p>Les produits assignés à cette institution. Assigner un produit ici ne crée <em>pas</em> de licences — cela donne à l'institution (et à ses membres) la visibilité et l'accès à des produits que vous avez déjà créés dans votre compte éditeur.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Assigner un produit</strong> — l'Owner, un Admin ou un Reseller Admin peut assigner les produits dont il est propriétaire : cliquez sur <strong>Assign Product</strong> et choisissez-en un ou plusieurs. Les membres voient les produits auxquels ils ont accès dans cet onglet et sur la page <strong>Products</strong>.</li>
        <li><strong>Retirer un produit</strong> — supprime le lien avec l'institution ; ne supprime ni le produit ni ses licences sur la plateforme.</li>
        <li><strong>Vue d'un membre</strong> — les Members voient seulement les produits qui leur sont assignés ou ouverts par version dans Access Matrix — pas tous les produits de votre compte.</li>
        <li><strong>Étape suivante</strong> — après l'assignation, les propriétaires du produit ajoutent des utilisateurs et des accès dans l'espace du produit (${link('/guides/platform/products', 'Guide Produits')}).</li>
      </ul>
      ${screenshot('platform-organization-assign-product.png', "Fenêtre Assign Product : choisir les produits à lier à l'institution")}

      <h3>Members</h3>
      <p>Les membres de l'institution : qui ils sont, leur rôle, et depuis quand ils en font partie.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Add Member</strong> (plan Pro) — e-mail + rôle : Member, Product Owner, Admin ou Reseller Admin. Seul l'Owner peut donner Admin ou Reseller Admin.</li>
        <li><strong>Changer un rôle</strong> — vous pouvez seulement donner ou changer des rôles inférieurs au vôtre. Personne ne peut devenir Owner.</li>
        <li><strong>Retirer</strong> — la même règle : seulement des personnes dont le rôle est inférieur au vôtre. Un Product Owner peut seulement inviter et retirer des Members.</li>
        <li><strong>Rôle et accès aux produits</strong> — le rôle dans l'institution contrôle ses onglets ; les propriétaires du produit et Access Matrix contrôlent le travail sur les licences de chaque produit.</li>
      </ul>
      <p><strong>Les rôles en bref :</strong> Member = utilise les produits auxquels il a accès ; Product Owner = gère les produits qui lui sont assignés ; Admin et Reseller Admin = équipe, paramètres et tous les produits assignés, sauf ce que seul l'Owner peut faire.</p>
      ${screenshot('platform-organization-invite-member.png', "Fenêtre Invite Team Member : e-mail, rôle et message d'invitation")}

      <h3>Invitations</h3>
      <p>La liste des personnes qui n'ont pas encore accepté. Utilisez-la quand quelqu'un n'a pas reçu l'invitation, ou pour annuler une erreur.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Statut</strong> — Pending. Une invitation est valable 7 jours. Recherche par e-mail.</li>
        <li><strong>Renvoyer</strong> — envoie un e-mail avec un nouveau lien, sans changer le rôle choisi.</li>
        <li><strong>Cancel Invitation</strong> — désactive le lien immédiatement.</li>
        <li><strong>Expiration</strong> — chaque ligne montre quand l'invitation se termine. Ensuite, elle quitte la liste : invitez la personne de nouveau.</li>
        <li><strong>Rôles affichés</strong> — les mêmes que dans l'onglet Members ; Admin et ResellerAdmin sont grisés pour tout le monde sauf l'Owner.</li>
      </ul>
      ${screenshot('platform-organization-invitations.png', "Onglet Team Invitations : invitations en attente avec rôle, statut et date d'expiration")}

      <h3>Audit Logs</h3>
      <p>L'onglet montre <strong>vos propres actions</strong> dans cette institution. Il demande le plan Pro.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Colonnes</strong> — date et heure, action (par exemple InvitationSent, LicenseCreated), produit, type d'élément, nom de l'élément, adresse IP.</li>
        <li><strong>Filtres</strong> — type d'action, type d'élément, période, et recherche libre.</li>
        <li><strong>Export CSV</strong> — télécharger la vue filtrée pour un SIEM ou un tableur.</li>
        <li><strong>Détails</strong> — l'icône en forme d'œil ouvre les données d'un événement.</li>
        <li><strong>Avec Analytics</strong> — l'audit montre des événements précis ; ${link('/guides/platform/analytics', 'Analytics')} montre les tendances dans le temps.</li>
      </ul>
      ${screenshot('platform-organization-audit-logs.png', "Onglet Audit Logs de l'institution : activité des licences et des invitations, avec filtres et export")}

      <h3>Settings</h3>
      <p>La configuration, surtout pour l'Owner, en plusieurs parties (menu à gauche dans Settings) :</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>General Settings</strong> — nom, description et site web de l'institution.</li>
        <li><strong>Branding</strong> — le logo de l'institution (PNG, JPG, GIF ou WebP, 2 Mo maximum).</li>
        <li><strong>Invitations</strong> — le rôle déjà choisi quand vous ouvrez la fenêtre d'invitation.</li>
        <li><strong>Delete institution</strong> — supprimer l'institution (Owner uniquement ; irréversible) : ses membres, ses assignations de produits et ses invitations en attente sont supprimés ; les produits, les versions et les licences restent à leurs propriétaires.</li>
      </ul>
      <p><strong>Avant d'enregistrer :</strong> vos membres voient la description et le site web sur la page de l'institution ; le rôle par défaut s'applique à la prochaine invitation, pas aux membres actuels.</p>
      ${screenshot('platform-organization-settings-general.png', "Settings de l'institution, General Configuration : nom, description, site web et menu Branding")}

      <h2>Tableau des rôles de l'institution</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Owner</strong> — tout, y compris supprimer l'institution et donner les rôles Admin et Reseller Admin.</li>
        <li><strong>Institution Admin</strong> — invite, modifie et retire les Product Owners et les Members ; gère les paramètres et tous les produits assignés. Ne peut pas supprimer l'institution.</li>
        <li><strong>Product Owner</strong> — invite et retire des Members ; gère les produits qui lui sont assignés.</li>
        <li><strong>Member</strong> — voit la page Overview et les produits auxquels il a accès ; aucune gestion des membres.</li>
        <li><strong>Reseller Admin</strong> — mêmes droits qu'un Admin : membres, produits, paramètres et licences des produits de l'institution. Prévu pour un partenaire qui vend vos produits ; donné par l'Owner uniquement.</li>
      </ul>

      <h2>Inviter quelqu'un (pas à pas)</h2>
      <ol style="margin-left:1.25rem;">
        <li>Ouvrez <strong>Members</strong> → <strong>Add Member</strong>, ou <strong>Invitations</strong> → <strong>Invite Member</strong>. Inviter des personnes demande le plan Pro.</li>
        <li>Saisissez l'e-mail, choisissez le rôle, ajoutez un message si vous le voulez → envoyez.</li>
        <li>La personne reçoit l'e-mail avec un lien. Si elle a déjà un compte, elle reçoit aussi une notification et voit l'invitation sous <strong>Institutions → Invitations for you</strong>.</li>
        <li>Elle accepte ou refuse dans LicenPro, ou se connecte (ou s'inscrit) depuis le lien de l'e-mail → <code>/auth/accept-invitation?token=…</code>.</li>
        <li>Si elle accepte, elle rejoint l'institution avec le rôle choisi et les admins sont prévenus. Si elle refuse, la personne qui a invité et les admins sont prévenus, et cet e-mail peut être invité de nouveau.</li>
        <li>Vous pouvez renvoyer ou annuler les invitations en attente depuis <strong>Invitations</strong>.</li>
      </ol>

      <h2>Automatisation REST</h2>
      <p>Les routes sous <code>/api/organizations</code> font la même chose que le tableau de bord. Elles demandent votre jeton de connexion (JWT). Les clés API n'y fonctionnent pas : elles sont pour votre application et le SDK.</p>
      <p>${link('/api/organizations', 'API Institutions')} · ${link('/api/auth-users', 'Connexion et utilisateurs')} · ${link('/guides/platform/products', 'Produits')} · ${link('/guides/platform/overview', "Vue d'ensemble du système")}</p>
    `,
  },
  products: {
    title: "Produits",
    lead: "Le point d'attache des clés RSA, des versions, des droits et des licences. Chaque onglet, règle de propriété et partie des paramètres d'un produit est expliqué.",
    body: `
      <p>Un <strong>produit</strong> est le logiciel que vous licencez. Ses fichiers de licence, ses versions et ses clés de signature RSA n'appartiennent qu'à lui. Les institutions regroupent des produits pour une équipe ; les <strong>propriétaires du produit</strong> gèrent les licences au quotidien.</p>
      <p>Pas à pas : ${link('/first-product', 'Créer votre premier produit')} · ${link('/rsa-keys', 'Clés RSA et clé API')}.</p>

      <h2>Cycle de vie d'un produit</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Créer</strong> — nom, numéro et niveau de la première version, description et image facultatives.</li>
        <li><strong>Configurer</strong> — fonctionnalités, jeux de droits, mises à jour des clients ; copiez la clé publique depuis Settings dans votre application.</li>
        <li><strong>Équipe</strong> — ajoutez des membres de l'institution dans l'onglet <strong>Users</strong> ; précisez l'accès aux versions dans <strong>Access Matrix</strong>.</li>
        <li><strong>Publier</strong> — créez des versions dans l'onglet <strong>Releases</strong> (${link('/guides/platform/releases', 'Guide Versions')}).</li>
        <li><strong>Créer des licences</strong> — onglet <strong>Licenses</strong> ou liste globale (${link('/guides/platform/licenses', 'Guide Licences')}).</li>
        <li><strong>Exploiter</strong> — activations, sessions et chiffres filtrés sur ce produit.</li>
        <li><strong>Retirer</strong> — rendez-le inactif avec <strong>Edit product</strong>, ou supprimez-le dans Settings → <strong>Critical zone</strong> (ses versions et ses licences sont supprimées aussi).</li>
      </ol>

      <h2>Qui voit un produit</h2>
      <p>Dans LicenPro, seuls votre équipe et vos clients voient un produit :</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Votre équipe</strong> — le propriétaire du produit ; l'Owner, les Admins et les Reseller Admins de l'institution à laquelle il est assigné ; et les membres que vous ajoutez au produit.</li>
        <li><strong>Vos clients</strong> — les personnes qui ont une licence pour ce produit. Ils n'ont pas besoin d'être membres de votre institution.</li>
      </ul>

      <h2>Onglets du produit (vue complète du propriétaire)</h2>
      <p>Les onglets visibles dépendent du produit et de votre rôle :</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Client ou membre</strong> — Overview, Releases, Licenses.</li>
        <li><strong>Owner, Admin et Reseller Admin de l'institution, et Product Owner assigné au produit</strong> — aussi Features, Entitlement Sets et Usage API.</li>
        <li><strong>Propriétaire du produit</strong> — tous les onglets, avec Users, Access Matrix, Audit Logs et Settings.</li>
        <li><strong>Meter Plans</strong> apparaît quand le produit a une licence Credit-Based ou Usage-Based.</li>
      </ul>

      <h3>Overview</h3>
      <p>L'onglet affiché par défaut quand vous ouvrez un produit. Il montre les propriétaires, la version actuelle et le nombre de licences, avant que vous ne créiez des clés ou ne modifiiez des droits.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Badge de statut</strong> — Active ou Inactive. Si votre plan Pro est terminé et que le produit est verrouillé, un message avec <strong>Renew Pro</strong> s'affiche au-dessus.</li>
        <li><strong>Chiffres rapides</strong> — versions, licences, activations, utilisateurs et fonctionnalités.</li>
        <li><strong>Propriétaires</strong> — qui peut ouvrir Users, Access Matrix, Audit Logs et Settings.</li>
        <li><strong>Arrivée des utilisateurs</strong> — les Members assignés commencent souvent ici, puis ouvrent Releases ou Licenses.</li>
      </ul>

      <h3>Features</h3>
      <p>La liste des fonctionnalités de ce produit. Votre application vérifie une fonctionnalité par son <strong>nom</strong> avec <code>FeatureManager</code> du SDK.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Create Feature</strong> — nom, description, et les jeux de droits dont elle fait partie.</li>
        <li><strong>Recherche</strong> — filtrer une longue liste avant de regrouper des fonctionnalités en jeux.</li>
        <li><strong>Ne renommez pas</strong> une fonctionnalité après avoir livré votre application : votre code cherche le nom exact, majuscules comprises.</li>
      </ul>
      <p>En détail : ${link('/guides/platform/features-entitlements', 'Fonctionnalités et droits')}.</p>

      <h3>Entitlement Sets</h3>
      <p>Des offres réutilisables qui regroupent des fonctionnalités pour créer des licences. Vous choisissez un jeu dans l'assistant de licence au lieu de cocher des dizaines d'options pour chaque client.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Create Set</strong> — nom, fonctionnalités incluses, description.</li>
        <li><strong>Lier à une version</strong> — modifiez la version et choisissez le jeu à son étape <strong>Entitlement Sets</strong>.</li>
        <li><strong>Assistant de licence</strong> — choisissez les jeux à la dernière étape, Details. Un jeu qui n'est pas lié à la version choisie n'y apparaît pas.</li>
      </ul>

      <h3>Releases</h3>
      <p>Les versions de ce produit. Une licence couvre une ou plusieurs versions et, par défaut, reçoit aussi chaque nouvelle version publiée.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>New Release</strong> — assistant en plusieurs étapes : informations de base, jeux de droits, fichiers, notes.</li>
        <li><strong>Colonnes du tableau</strong> — version, type (Stable/Beta/…), statut, dates de création et de publication, licences liées, appareils.</li>
        <li><strong>Page Releases de la barre latérale</strong> — les versions de tous les produits dont vous êtes propriétaire.</li>
      </ul>
      <p>Voir le ${link('/guides/platform/releases', 'Guide Versions')} pour la différence entre brouillon et publié, et pour lier des fichiers.</p>

      <h3>Licenses</h3>
      <p>Créer, modifier, révoquer et télécharger les licences de ce produit.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>New License</strong> — quatre étapes : License Type, Activation, Basic Info, Details.</li>
        <li><strong>Distribuer</strong> — clé de licence + <code>license.bin</code> signé, depuis la page de détail.</li>
        <li><strong>Vue d'un membre</strong> — les membres voient les licences qui leur sont attribuées ; seules les personnes qui gèrent le produit peuvent créer ou modifier des licences.</li>
        <li><strong>Types</strong> — Perpetual, Trial, Subscription, Floating, Concurrent, Node-Locked, Credit-Based, Usage-Based (${link('/guides/platform/licenses', 'Guide Licences')}).</li>
      </ul>

      <h3>Users</h3>
      <p>Ajoutez des membres de votre institution à ce produit. Les personnes ajoutées ici voient le produit, mais n'ont <strong>accès à aucune version tant qu'Access Matrix ne leur en ouvre pas</strong>.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Select Institution</strong> — les institutions auxquelles ce produit est assigné.</li>
        <li><strong>Choisir plusieurs membres</strong> — prenez des personnes qui ne sont pas encore sur le produit.</li>
        <li><strong>Liste vide</strong> — quand tous les membres de l'institution sont déjà assignés, la fenêtre l'indique.</li>
        <li><strong>Propriétaires</strong> — ils sont dans la liste avec le rôle Owner et ne peuvent pas être retirés ici.</li>
      </ul>
      ${screenshot('platform-product-add-user.png', "Fenêtre Add User : choisir l'institution et ses membres")}

      <h3>Access Matrix</h3>
      <p>Des accès précis, par utilisateur et par version. Indispensable quand des membres ne doivent voir que certaines versions.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Manage Access</strong> — la liste de toutes les versions, plus <strong>Grant to all versions</strong> (comprend les versions futures).</li>
        <li><strong>Recherche de versions</strong> — filtrer une longue liste dans la fenêtre.</li>
        <li><strong>Bandeau d'état</strong> — montre combien de versions l'utilisateur a déjà, sur le total disponible.</li>
        <li><strong>Sans accès</strong> — un membre ne peut ni ouvrir ni télécharger cette version, sauf s'il a une licence valide qui la couvre. Access Matrix n'empêche pas d'activer une clé de licence dans votre application. Pour <strong>Node-Locked</strong>, elle décide aussi qui vous pouvez choisir comme client.</li>
      </ul>
      ${screenshot('platform-product-access-matrix-manage.png', "Fenêtre Manage Access : ouvrir des versions à un utilisateur, y compris les versions futures")}

      <h3>Audit Logs</h3>
      <p>L'historique de ce produit — plus étroit que celui de l'institution, mais avec les événements des licences de ce logiciel. Les journaux d'audit demandent le plan Pro.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Actions courantes</strong> — License Created, License Deleted, License File Download.</li>
        <li><strong>Filtres et export</strong> — comme pour l'institution : action, type d'élément, période, export CSV.</li>
        <li><strong>Pour le support</strong> — comparez le ticket du client avec l'adresse IP et l'heure avant de révoquer une clé.</li>
      </ul>
      ${screenshot('platform-product-audit-logs.png', "Onglet Audit Logs du produit : qui a fait quoi, et quand")}

      <h3>Settings</h3>
      <p>Les propriétaires du produit y règlent son comportement et ses clés. Les utilisateurs finaux et les non-propriétaires ne voient jamais cet onglet.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>General</strong> — modifiez la description ici. Cliquez sur <strong>Edit product</strong> pour changer le nom, l'image ou le statut.</li>
        <li><strong>Client product updates</strong> — l'interrupteur <strong>Offer product updates to clients</strong> ; quand il est désactivé, les routes de mise à jour ne proposent aucune nouvelle version de ce produit.</li>
        <li><strong>Self-service trials</strong> — laisser un ordinateur démarrer son propre essai depuis votre application, sans compte (${link('/trial-license', 'Trial')}).</li>
        <li><strong>Working without internet</strong> — combien de jours les licences Online continuent quand le serveur est injoignable (0 à 30, 7 au départ), et si les appareils Offline doivent se connecter une fois tous les quelques jours (${link('/sdk/offline-grace#online-days', 'Hors ligne et délai de grâce')}).</li>
        <li><strong>License signing keys (RSA)</strong> — copiez la clé publique pour votre application ; la clé privée ne quitte jamais le serveur (${link('/rsa-keys', 'Guide RSA')}).</li>
        <li><strong>Critical zone</strong> — supprimer le produit avec ses versions et ses licences.</li>
      </ul>
      <p>Les clés sont créées une seule fois ; il n'y a pas de bouton Regenerate. S'il faut les remplacer, ouvrez un ticket de support : les applications compilées avec l'ancienne clé refusent les nouveaux fichiers de licence. Voir ${link('/rsa-keys#replace-keys', 'Remplacer les clés')}.</p>
      ${screenshot('product-keys-build-into-app.png', "Product Settings, License signing keys (RSA) : la partie Build into your app avec la clé publique et son bouton Copy")}

      <h2>Qui peut faire quoi sur les produits</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Propriétaire du produit</strong> — tout : licences, versions, fonctionnalités, Users, Access Matrix, Audit Logs, Settings.</li>
        <li><strong>Owner, Admin, Reseller Admin de l'institution</strong> — licences, versions, fonctionnalités et jeux de droits de chaque produit assigné à l'institution.</li>
        <li><strong>Product Owner (rôle dans l'institution)</strong> — la même chose, pour les produits qui lui sont assignés.</li>
        <li><strong>Member</strong> — voit le produit et ses versions publiées, ouvre seulement les versions auxquelles il a accès, et voit ses propres licences.</li>
      </ul>

      <h2>REST et exécution</h2>
      <p><code>/api/Products/…</code> — produits, clés et paramètres, avec votre jeton de connexion. Votre application utilise une clé API (<code>X-API-KEY</code>) sur les routes du SDK.</p>
      <p>${link('/api/catalog', 'API Produits et versions')} · ${link('/api/licenses', 'API Licences')} · ${link('/sdk/dotnet', '.NET SDK')} · ${link('/guides/platform/overview', "Vue d'ensemble du système")}</p>
    `,
  },
  releases: {
    title: "Versions",
    lead: "Les versions du logiciel que les licences visent et que le contrôle de mise à jour utilise. Liste globale et onglet du produit, niveaux de version, et le chemin du brouillon à la publication.",
    body: `
      <p>Une <strong>version</strong> (release) est une ligne de version d'un produit — par exemple <code>1.0.0 Stable</code> ou <code>2.0.0-beta</code>. Chaque licence créée fait référence à un id de version, pour que la validation, les droits et les contrôles de mise à jour sachent quel canal s'applique.</p>

      <h2>Pourquoi les versions comptent</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Création du produit</strong> — le numéro de version initial crée la première version (voir ${link('/first-product', 'Premier produit')}).</li>
        <li><strong>Création d'une licence</strong> — vous choisissez la version à l'étape Basic Info de l'assistant.</li>
        <li><strong>Validation par le SDK</strong> — le fichier de licence dit quelles versions il couvre.</li>
        <li><strong>Mises à jour</strong> — les gestionnaires de mise à jour du SDK et <code>/api/Updates/…</code> comparent la version du client à la liste des versions.</li>
        <li><strong>Access Matrix</strong> — décidez quelles versions chaque membre peut voir et télécharger.</li>
      </ol>

      <h2>Onglet Releases du produit</h2>
      <p>L'endroit principal pour gérer les versions, dans l'espace du produit. La page <strong>Releases</strong> de la barre latérale liste les versions de tous les produits dont vous êtes propriétaire.</p>
      ${screenshot('platform-product-releases-list.png', "Onglet Releases du produit : liste des versions avec type, statut et nombre de licences")}

      <h2>Champs d'une version (courants)</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Numéro de version</strong> — sémantique (<code>1.0.0</code>), préversion (<code>1.0.0-alpha.1</code>), simple (<code>1</code>) ou avec build (<code>1.0.0.1</code>), selon votre choix dans l'assistant.</li>
        <li><strong>Niveau de version</strong> — Stable (production), Beta, Alpha, RC — indique le support attendu et la règle de mise à jour.</li>
        <li><strong>Statut</strong> — Draft : les clients ne la voient pas. Published : les clients qui y ont accès peuvent l'obtenir. La première version, créée avec le produit, est un brouillon elle aussi.</li>
        <li><strong>Changelog</strong> — vos clients le voient dans la fenêtre de mise à jour de l'application. <strong>Notes de version</strong> — un texte plus long, sur la page de la version.</li>
        <li><strong>Jeux de droits</strong> — liez les jeux qui s'appliquent à cette version (voir l'étape 2 de l'assistant).</li>
        <li><strong>Fichiers</strong> — les installeurs passent par les ${link('/guides/platform/storage', 'connecteurs de stockage')} (Google Drive, OneDrive, serveur personnalisé, bucket compatible S3) au lieu de gros envois par l'API.</li>
      </ul>

      <h2>Pas à pas</h2>
      <ol style="margin-left:1.25rem;">
        <li>Ouvrez le produit → onglet <strong>Releases</strong> (ou la liste globale Releases).</li>
        <li><strong>Créer une version</strong> — étape 1 : format de version, numéro de version et niveau.</li>
        <li>Étape 2 : choisissez les jeux de droits qui s'appliquent à cette version.</li>
        <li>Étape 3 : envoyez le fichier de la version (<code>.zip</code> pour les mises à jour en un clic, 500 Mo maximum) ou choisissez-en un dans votre stockage.</li>
        <li>Étape 4 : changelog et notes de version.</li>
        <li>Une nouvelle version est toujours un brouillon. Quand elle est prête, ouvrez sa page et cliquez sur <strong>Publish Release</strong>.</li>
        <li>Pour y faire passer les clients, utilisez <strong>Mandatory update</strong> ou <strong>Minimum supported version</strong> si nécessaire (ci-dessous).</li>
      </ol>
      ${screenshot('platform-create-release-basic-info.png', "Assistant Create Release, étape 1 : format de version, numéro de version et niveau")}

      <h2>Page d'une version</h2>
      <p>S'ouvre depuis une ligne du tableau des versions ou de la liste globale. Elle montre tout ce dont le support a besoin pour une version.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Badges de l'en-tête</strong> — format de version (Semantic), niveau (Stable) et statut Published.</li>
        <li><strong>Changelog et notes de version</strong> — texte modifiable pour votre équipe et vos clients.</li>
        <li><strong>Jeux de droits</strong> — quelles offres s'appliquent à cette version.</li>
        <li><strong>Carte des fichiers</strong> — le fichier lié dans le stockage, avec un bouton de téléchargement (par exemple un fichier Google Drive).</li>
        <li><strong>Edit</strong> — modifier les informations sans recréer l'id de la version (créez plutôt une nouvelle version pour un changement incompatible).</li>
      </ul>
      ${screenshot('platform-release-detail.png', "Page d'une version : changelog, notes, jeux de droits et téléchargement du fichier Google Drive")}

      <h2>Paquet de mise à jour (mises à jour en un clic)</h2>
      <p>Envoyez un <strong>zip des fichiers contenus dans le dossier de votre application</strong> comme fichier de la version, pour que les applications sous licence installent cette version avec « Update &amp; restart ». Le <code>.exe</code> doit être au premier niveau du zip, pas dans un dossier, et sa version de fichier doit être la même que celle de la version. À la publication, LicenPro calcule l'empreinte du zip (SHA-256) et la signe avec la clé RSA du produit ; la carte <strong>Update package</strong> de la page de la version affiche alors « Ready for one-click update ».</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Main executable</strong> — le fichier à la racine du zip qui démarre après la mise à jour. Laissez vide pour utiliser le nom de l'exécutable en cours.</li>
        <li><strong>Mandatory update</strong> — l'utilisateur ne peut ni la reporter ni l'ignorer ; une fois téléchargée, elle s'installe au prochain démarrage.</li>
        <li><strong>Minimum supported version</strong> — les clients plus anciens doivent installer cette mise à jour.</li>
        <li><strong>Verify package</strong> — après avoir remplacé le fichier d'une version publiée, vérifiez-le pour que son empreinte soit recalculée et signée de nouveau.</li>
        <li><strong>Audience</strong> — la carte montre à combien de licences actives la mise à jour est proposée. Une licence reçoit les nouvelles versions quand <strong>Receives new releases</strong> est activé (par défaut pour les nouvelles licences) ; les versions Beta et les autres niveaux n'atteignent que les applications sur ce canal.</li>
      </ul>
      <p>Les fichiers des versions viennent de vos ${link('/guides/platform/storage', 'connecteurs de stockage')}. Côté application : ${link('/sdk/auto-updates', 'Ajouter les mises à jour en un clic')} (pas à pas) et ${link('/sdk/updates-logging', 'Mise à jour automatique')} (référence).</p>

      <h2>Rôles</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Les personnes qui gèrent le produit</strong> — créent, modifient et publient les versions. Seul un brouillon peut être supprimé.</li>
        <li><strong>Member</strong> — voit et télécharge les versions publiées auxquelles il a accès.</li>
      </ul>

      <h2>API et SDK</h2>
      <p>Routes : <code>/api/software-releases</code> (${link('/api/catalog', 'API catalogue')}).</p>
    `,
  },
  'features-entitlements': {
    title: "Fonctionnalités & jeux de droits",
    lead: "Définissez des fonctionnalités, regroupez-les en offres, mettez-les sur des licences et vérifiez-les dans votre application avec le SDK.",
    body: `
      <p>Une <strong>fonctionnalité</strong> (feature) est une capacité de votre application, par exemple <code>ExportPdf</code>. Un <strong>jeu de droits</strong> (entitlement set) est un groupe de fonctionnalités. Vous mettez des jeux sur une licence, et votre application demande au SDK quelles fonctionnalités la licence contient.</p>

      <h2>Étapes</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Créer les fonctionnalités</strong> — produit → <strong>Features</strong> → <strong>Create Feature</strong>.</li>
        <li><strong>Créer un jeu</strong> — produit → <strong>Entitlement Sets</strong> → <strong>Create Set</strong>, et choisissez ses fonctionnalités.</li>
        <li><strong>Lier le jeu à une version</strong> — modifiez la version et choisissez le jeu à son étape <strong>Entitlement Sets</strong>.</li>
        <li><strong>Le mettre sur une licence</strong> — dans l'assistant de licence, choisissez les jeux à la dernière étape, <strong>Details</strong>. Seuls les jeux liés à la version choisie y apparaissent. Vous pouvez en choisir plusieurs.</li>
        <li><strong>Le vérifier dans votre application</strong> — <code>FeatureManager.IsFeatureEnabled("ExportPdf")</code>.</li>
      </ol>

      <h2>Onglet Features</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Name</strong> — votre code vérifie ce nom exact ; les majuscules comptent. Ne renommez pas une fonctionnalité après avoir livré votre application.</li>
        <li><strong>Description</strong> — pour vous et votre équipe.</li>
        <li><strong>Entitlement sets</strong> — les étiquettes bleues montrent les jeux qui contiennent la fonctionnalité.</li>
        <li><strong>Token cost</strong> — affiché pour les produits qui ont des licences Credit-Based : combien de crédits coûte une utilisation.</li>
      </ul>
      <p>Une fonctionnalité est seulement activée ou désactivée. Pour donner des limites différentes, créez une fonctionnalité par niveau, par exemple <code>Projects10</code> et <code>ProjectsUnlimited</code>.</p>
      ${screenshot('platform-product-features.png', "Onglet Features du produit : les fonctionnalités et les jeux de droits dont elles font partie")}

      <h2>Onglet Entitlement Sets</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Create Set</strong> — nom, fonctionnalités incluses, description.</li>
        <li><strong>Releases</strong> — les étiquettes montrent les versions auxquelles le jeu est lié. Le lien se fait depuis la version, pas ici.</li>
        <li><strong>Features</strong> — combien de fonctionnalités le jeu contient.</li>
        <li><strong>Après la modification d'un jeu</strong> — chaque licence qui a ce jeu reçoit le changement dans son prochain fichier de licence. Téléchargez le fichier de nouveau et envoyez-le au client ; jusque-là, l'application garde les anciennes fonctionnalités.</li>
      </ul>
      ${screenshot('platform-product-entitlement-sets.png', "Onglet Entitlement Sets : les jeux avec leurs fonctionnalités et les versions liées")}

      <h2>Licences mesurées</h2>
      <p>Pour débiter des crédits ou des utilisations pour une fonctionnalité, appelez <code>LicenseClient.ConsumeMeterAsync</code> : voir ${link('/credit-based-license', 'Credit-Based')} et ${link('/usage-based-license', 'Usage-Based')}. N'utilisez pas <code>FeatureUsageTracker</code> pour facturer : il n'envoie rien au serveur.</p>

      <h2>Rôles</h2>
      <p>Les personnes qui gèrent le produit voient ces deux onglets. Les membres et les clients ne les voient pas.</p>

      <p>${link('/sdk/features-usage', 'SDK : fonctionnalités et utilisation')} · ${link('/api/catalog', 'Catalogue REST')} · ${link('/guides/platform/licenses', 'Licences (éditeur)')} · ${link('/guides/platform/products', 'Produits')}</p>
    `,
  },
  licenses: {
    title: "Licences (espace éditeur)",
    lead: "Créer, distribuer, révoquer et suivre les licences depuis le tableau de bord. Cette page couvre l'assistant de création en quatre étapes, les onglets de détail (dont Usage pour les types mesurés), les types de licence, et ce que voient l'éditeur et l'utilisateur final.",
    body: `
      <p>L'éditeur crée des <strong>licences</strong> pour un produit et une version, puis distribue la <strong>clé de licence</strong> et le fichier signé <code>license.bin</code>. Le <em>type</em> de licence détermine l'expiration, les sièges, les activations, les sessions et les règles de validation du SDK.</p>
      <p>Pas à pas : ${link('/first-license', 'Générer votre première licence')} · Guides des modèles : ${link('/perpetual-license', 'Perpetual')}, ${link('/trial-license', 'Trial')}, ${link('/subscription-license', 'Subscription')}, ${link('/floating-license', 'Floating')}, ${link('/concurrent-license', 'Concurrent')}, ${link('/node-locked-license', 'Node-Locked')}, ${link('/credit-based-license', 'Credit-Based')}, ${link('/usage-based-license', 'Usage-Based')}.</p>

      <h2>Les modèles de licence en un coup d'œil</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Perpetual</strong> — payée une fois ; n'expire jamais ; en ligne ou hors ligne ; limite d'appareils (1 par défaut).</li>
        <li><strong>Trial</strong> — évaluation limitée dans le temps ; à prolonger ou à convertir en licence payante.</li>
        <li><strong>Subscription</strong> — durée renouvelable ; à renouveler, ou à révoquer si le client part.</li>
        <li><strong>Floating</strong> — sièges partagés ; comptés par les <em>sessions ouvertes</em> ; toujours en ligne.</li>
        <li><strong>Concurrent</strong> — une clé partagée par l'équipe ; sièges comptés par les <em>activations d'appareils</em>.</li>
        <li><strong>Node-Locked</strong> — un ordinateur par licence ; liée au matériel, avec déplacement possible ; liaison automatique ou avec votre accord ; les tentatives de partage depuis d'autres ordinateurs sont enregistrées et signalées au propriétaire.</li>
        <li><strong>Credit-Based</strong> (<code>MeteredToken</code>) — en ligne uniquement ; réserve de crédits partagée ; prix en crédits par fonctionnalité. ${link('/credit-based-license', 'Guide complet')}.</li>
        <li><strong>Usage-Based</strong> (<code>MeteredCount</code>) — en ligne uniquement ; compteur d'utilisations partagé ; une utilisation par consommation. ${link('/usage-based-license', 'Guide complet')}.</li>
      </ul>

      <p>Avec le plan <strong>Free</strong>, vous pouvez créer des licences Perpetual et Trial (jusqu'à 7 licences et 7 activations). Tous les autres types demandent que le propriétaire du produit ait le plan Pro.</p>

      <h2>Cycle de vie d'une licence (côté éditeur)</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Avant de commencer</strong> — un produit avec une version. Ses clés RSA sont créées avec lui.</li>
        <li><strong>Créer</strong> — assistant en quatre étapes (License Type → Activation → Basic Info → Details).</li>
        <li><strong>Distribuer</strong> — copiez la clé de licence ; téléchargez <code>license.bin</code> depuis la page de détail.</li>
        <li><strong>Activer (client)</strong> — votre application valide la licence avec le SDK et votre clé API.</li>
        <li><strong>Exploiter</strong> — suivez les activations et les sessions ; prolongez les essais ; ajustez les sièges quand c'est possible.</li>
        <li><strong>Révoquer / supprimer</strong> — effet immédiat en ligne ; les fichiers hors ligne sont refusés à la prochaine actualisation en ligne.</li>
        <li><strong>Déplacer</strong> — changer le client de la licence, ou l'appareil d'une licence Node-Locked, quand les règles le permettent.</li>
      </ol>

      <h2>Où travailler dans le tableau de bord</h2>
      <p>Utilisez la liste <strong>Licenses</strong> de la barre latérale pour chercher dans tous les produits, ou ouvrez un produit → onglet <strong>Licenses</strong> quand vous connaissez déjà le logiciel. Les clients utilisent <strong>My Licenses</strong> pour les licences attribuées à leur e-mail.</p>
      ${screenshot('platform-licenses-list.png', "Liste Licenses — colonnes Type, Mode et Status")}

      <h2>Assistant de création — étape 1 : License Type</h2>
      <p>Choisissez d'abord un type ; <strong>Next</strong> reste désactivé jusque-là. Tout ce qui suit (sièges, sessions, crédits, liaison à un appareil) dépend de ce choix. Les types que votre plan ne comprend pas portent un badge <strong>Pro</strong>.</p>
      ${screenshot('license-type-perpetual.png', "Étape 1, License Type : les cartes, avec la carte Perpetual marquée")}

      <h2>Assistant de création — étape 2 : Activation</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Online</strong> — le serveur vérifie la licence ; les activations et les sessions apparaissent dans le tableau de bord. Sans internet, Perpetual, Trial, Subscription et Node-Locked continuent pendant ${link('/sdk/offline-grace#online-days', 'les jours que vous autorisez')} (7 au départ).</li>
        <li><strong>Offline</strong> — l'application vérifie le fichier de licence signé. Chaque appareil a besoin d'Internet une fois, à la première activation. Possible pour Perpetual, Trial, Subscription, Node-Locked et Concurrent (avec une limite : voir ${link('/concurrent-license#offline', 'Concurrent hors ligne')}).</li>
      </ul>
      <p>Floating, Credit-Based et Usage-Based fonctionnent toujours en ligne.</p>
      ${screenshot('walkthrough-activation-mode.png', "Étape 2, Activation : les cartes Online et Offline")}

      <h2>Assistant de création — étape 3 : Basic Info</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>License name</strong> — obligatoire ; apparaît dans les listes. Le fichier que vous téléchargez s'appelle <code>&lt;license name&gt;_license.bin</code>.</li>
        <li><strong>Product</strong> — déjà rempli quand vous partez d'un produit. <strong>Software release</strong> — choisissez-la toujours.</li>
        <li><strong>Receives new releases</strong> — activé par défaut : la licence reçoit chaque nouvelle version publiée.</li>
        <li><strong>Client</strong> — pour Perpetual : <strong>Customer email (optional)</strong>. Pour Node-Locked : <strong>Enduser Customer</strong>, choisi dans la liste. Pour les autres types : <strong>Customer / Institution</strong>, obligatoire ; saisissez l'e-mail du client.</li>
        <li><strong>Issuer</strong> — le nom de votre entreprise, facultatif ; l'application peut l'afficher.</li>
      </ul>
      ${screenshot('vendor-basic-info.png', "Étape 3, Basic Info : (1) produit, (2) version, (3) client, (4) nom de la licence")}

      <h2>Assistant de création — étape 4 : Details</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Durée</strong> — la période d'essai ou la durée de l'abonnement. Perpetual n'a pas de date de fin.</li>
        <li><strong>Sièges</strong> — Perpetual : <strong>Device limit</strong>, obligatoire. Subscription : <strong>Device limit</strong>, 1 par défaut ; vide veut dire illimité. Trial : laissez 1, car un essai fonctionne sur un seul PC. Concurrent et Floating : <strong>Max Users</strong>, obligatoire. Node-Locked : toujours un seul appareil.</li>
        <li><strong>Crédits ou utilisations</strong> — Credit-Based et Usage-Based : <strong>Initial credits balance</strong> ou <strong>Initial uses balance</strong>, et un <strong>Meter plan</strong> si vous voulez une quantité chaque mois.</li>
        <li><strong>Device binding mode</strong> — Node-Locked uniquement : <em>Auto-bind</em> ou <em>Product owner approval</em>.</li>
        <li><strong>Entitlement Sets</strong> — les fonctionnalités de cette licence. Seuls les jeux liés à la version choisie apparaissent.</li>
        <li><strong>Notes</strong> — pour votre équipe.</li>
      </ul>
      <p>Cliquez sur <strong>Generate License</strong>. Copiez ensuite la clé de licence et téléchargez le fichier de licence.</p>
      ${screenshot('vendor-details-perpetual.png', "Étape 4, Details d'une licence Perpetual : (1) la limite d'appareils")}

      <h2>Onglets de détail d'une licence (éditeur)</h2>
      <p>S'ouvrent depuis n'importe quelle ligne de licence. Les onglets visibles dépendent du type de licence.</p>

      <h3>Overview (toujours)</h3>
      <p>Un résumé sur une seule page pour le travail de tous les jours.</p>
      <ul style="margin-left:1.25rem;">
        <li>Clé de licence, badge de statut, type, version, client, expiration.</li>
        <li>Télécharger <code>license.bin</code>, révoquer, supprimer, changer d'utilisateur, lien de modification.</li>
        <li>Copier la clé pour l'envoyer par e-mail ; le journal d'audit relie les téléchargements à une adresse IP.</li>
      </ul>

      <h3>Activations</h3>
      <p>Les appareils qui utilisent cette licence. L'onglet apparaît pour les licences Online de tous les types sauf Floating, et pour Concurrent dans les deux modes.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>View</strong> ouvre l'appareil ; <strong>Deactivate</strong> libère son siège.</li>
        <li>Pour <strong>bloquer</strong> un appareil, utilisez la page <strong>Activations</strong> de la barre latérale.</li>
        <li>Pour <strong>approuver</strong> un appareil Node-Locked, utilisez l'onglet <strong>Device Binding</strong>.</li>
      </ul>
      ${screenshot('platform-node-locked-activations-tab.png', "Détail d'une licence — onglet Activations avec les appareils et leur statut")}
      <p>Voir ${link('/guides/platform/activations', 'Activations')}.</p>

      <h3>Active Sessions</h3>
      <p>Les connexions ouvertes, avec l'heure du dernier heartbeat. Affichées pour les licences qui peuvent être en ligne — surtout ${link('/floating-license', 'Floating')}, où les sièges suivent les <em>sessions ouvertes</em>, et pour suivre ${link('/perpetual-license', 'Perpetual en ligne')} / ${link('/node-locked-license', 'Node-Locked en ligne')}.</p>
      <ul style="margin-left:1.25rem;">
        <li>Déconnecter les clients qui gardent un siège après un plantage de l'application.</li>
        <li>Cliquez sur l'icône en forme d'œil pour ouvrir une session : version de l'application, adresse IP, lieu et identifiant matériel, et <strong>Disconnect</strong>.</li>
        <li>Filtrer par en ligne ou hors ligne.</li>
      </ul>
      ${screenshot('platform-node-locked-sessions-tab.png', "Détail d'une licence — onglet Active Sessions avec une session ouverte")}
      <p>Voir ${link('/guides/platform/sessions', 'Sessions')}.</p>

      <h3>Usage</h3>
      <p>Licences <strong>Credit-Based</strong> et <strong>Usage-Based</strong> uniquement : solde de crédits ou compteurs, historique de consommation et ajustements faits par l'éditeur. Voir les guides ${link('/credit-based-license', 'Credit-Based')} et ${link('/usage-based-license', 'Usage-Based')}.</p>

      <h3>Device Binding et Access Attempts</h3>
      <p>Licences <strong>Node-Locked</strong> uniquement. <strong>Device Binding</strong> montre l'appareil lié et son historique ; quand un appareil attend votre accord, cliquez ici sur <strong>Approve Device</strong> ou <strong>Reject</strong>. Pour délier ou déplacer la licence, utilisez la carte <strong>Transfer</strong> dans <strong>Overview</strong>.</p>
      <p><strong>Access Attempts</strong> liste les autres appareils qui ont essayé la même licence et ont été refusés, avec l'identifiant matériel de l'appareil refusé, l'adresse IP et le nombre de tentatives. Vous recevez une notification et pouvez marquer chaque ligne comme vue. Voir ${link('/node-locked-license', "Détection du partage d'une licence Node-Locked")}.</p>

      <h2>Statuts d'une licence</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Valid</strong> — la licence fonctionne.</li>
        <li><strong>Expired</strong> — la date de fin est passée ; renouvelez-la ou prolongez-la.</li>
        <li><strong>Revoked</strong> — arrêtée définitivement. Cette action est irréversible.</li>
        <li><strong>Invalid</strong> — suspendue. Remettez-la sur Valid dans <strong>Edit</strong> pour qu'elle fonctionne de nouveau.</li>
      </ul>

      <h2>Rôles</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Les personnes qui gèrent le produit</strong> — créent, modifient, révoquent et suppriment les licences.</li>
        <li><strong>Member</strong> — voit les licences qui lui sont attribuées ; ne peut pas en créer.</li>
        <li><strong>Client</strong> — voit la page <strong>My Licenses</strong>, avec les licences attribuées à son e-mail.</li>
      </ul>

      <h2>Ce que votre application appelle</h2>
      <p>Les applications appellent <code>POST ${HOST}/api/Licenses/validate</code> avec votre clé API (<code>X-API-KEY</code>) ; le SDK le fait pour vous.</p>
      <p>${link('/api/licenses', 'API Licences')} · ${link('/sdk/license-client', 'SDK LicenseClient')} · ${link('/guides/platform/products', 'Produits')}</p>
    `,
  },
  activations: {
    title: "Activations",
    lead: "Les appareils et environnements qui ont pris un siège de licence. Suivi global, onglet par licence, blocage et déblocage, et comment chaque type de licence compte les appareils.",
    body: `
      <p>Une <strong>activation</strong> enregistre qu'un ordinateur, un utilisateur ou un environnement précis a pris une place sur une licence. Les modèles Node-Locked et Concurrent dépendent des activations ; Perpetual en ligne les suit pour la conformité et l'audit.</p>
      <p>Guide commun avec les sessions : ${link('/sessions-activations', 'Guide sessions et activations')} · ${link('/perpetual-license', 'Perpetual')} · ${link('/node-locked-license', 'Node-Locked')}.</p>

      <h2>Cycle de vie d'une activation</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Le client active</strong> — validation du SDK ou <code>ActivationManager</code>, avec l'empreinte matérielle ou l'id de l'appareil.</li>
        <li><strong>Le serveur enregistre</strong> — une ligne d'activation : id de la licence, informations de l'appareil, heure, statut (actif, inactif, bloqué).</li>
        <li><strong>Limite</strong> — quand le maximum de sièges est atteint, les nouvelles activations sont refusées.</li>
        <li><strong>Accord pour Node-Locked</strong> — l'appareil attend que vous l'approuviez dans la licence, onglet <strong>Device Binding</strong> (quand la licence demande un accord).</li>
        <li><strong>Bloquer</strong> — vous bloquez un appareil suspect ; le client est refusé au prochain contrôle en ligne.</li>
        <li><strong>Désactiver</strong> — le client ou vous libérez le siège pour un autre appareil.</li>
      </ol>

      <h2>Page Activations globale</h2>
      <p>Barre latérale : <strong>Activations</strong>. Une vue de tous les produits, quand vous ne savez pas encore de quelle clé de licence il s'agit.</p>
      ${screenshot('platform-activations-global-list.png', "Page Activations globale — recherche, filtres, colonnes appareil, utilisateur, adresse IP et statut")}
      <ul style="margin-left:1.25rem;">
        <li><strong>Recherche</strong> — nom de l'appareil, empreinte, adresse IP, utilisateur système.</li>
        <li><strong>Filtre de statut</strong> — Active, Inactive, Blocked.</li>
        <li><strong>Périodes</strong> — 7D / 30D / 90D / tout / période personnalisée, pour étudier un incident.</li>
        <li><strong>Bloquer / débloquer</strong> — au bout de la ligne, cliquez sur <strong>View Details</strong> (l'icône en forme de flèche), puis sur <strong>Block Device</strong> ou <strong>Remove Block</strong>. Un appareil bloqué est refusé à son prochain contrôle en ligne, pour toutes les licences qu'il utilise.</li>
        <li><strong>Modifier les notes</strong> — ouvrez la licence → <strong>Activations</strong> → <strong>View</strong> → <strong>Edit Details</strong>.</li>
        <li><strong>Licence d'un appareil</strong> — dans la même fenêtre, <strong>View license</strong> l'ouvre.</li>
      </ul>
      <p>Vous voyez les appareils des produits dont vous êtes propriétaire ou que vous gérez.</p>

      <h2>Onglet Activations d'une licence</h2>
      <p>Plus rapide quand le support a déjà la clé de licence. Il montre les appareils d'une seule licence, avec <strong>View</strong> et <strong>Deactivate</strong>.</p>
      ${screenshot('platform-node-locked-activations-tab.png', "Onglet Activations d'une licence — les appareils d'une seule licence")}

      <h2>Par modèle de licence</h2>
      <table>
        <thead><tr><th>Modèle</th><th>Rôle des activations</th><th>Affichage habituel dans la liste</th></tr></thead>
        <tbody>
          <tr><td><strong>Node-Locked</strong></td><td>Un seul appareil lié</td><td><code>1/1</code></td></tr>
          <tr><td><strong>Concurrent</strong></td><td>Nombre maximum d'appareils enregistrés</td><td><code>3/5</code></td></tr>
          <tr><td><strong>Perpetual en ligne</strong></td><td>Limite d'appareils, 1 par défaut</td><td><code>1/1</code></td></tr>
          <tr><td><strong>Floating</strong></td><td>Non utilisées ; les sièges viennent des sessions</td><td><code>2/5</code> (sessions ouvertes / Max Users)</td></tr>
          <tr><td><strong>Credit-Based / Usage-Based</strong></td><td>Chaque appareil est enregistré ; il n'y a pas de limite d'appareils</td><td>nombre d'appareils</td></tr>
          <tr><td>Licences <strong>Offline</strong> (sauf Concurrent)</td><td>Pas d'onglet Activations, et la limite d'appareils n'est pas appliquée</td><td><code>0/1</code></td></tr>
        </tbody>
      </table>

      <h2>Rôles</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Les personnes qui gèrent le produit</strong> — voient la liste, bloquent, débloquent et désactivent des appareils.</li>
        <li><strong>Member</strong> — pas de page Activations.</li>
      </ul>

      <p>${link('/api/activations-sessions', 'API Activations et sessions')} · ${link('/sdk/activation-session', 'Activation avec le SDK')} · ${link('/guides/platform/sessions', 'Sessions')}</p>
    `,
  },
  sessions: {
    title: "Sessions",
    lead: "Les connexions ouvertes, en direct : contrôle par heartbeat, nombre d'utilisateurs Floating en même temps, suivi de Perpetual et Node-Locked, et visibilité en temps réel pour le support.",
    body: `
      <p>Une <strong>session</strong> est la connexion en ligne active d'un client — utilisateur, appareil, version de l'application, dernier heartbeat. Les sessions complètent les activations : les licences Floating limitent les sessions <em>ouvertes en même temps</em> ; les licences Perpetual et Node-Locked en ligne utilisent les sessions pour que vous voyiez qui est en ligne.</p>
      <p>Guide commun : ${link('/sessions-activations', 'Guide sessions et activations')} · ${link('/perpetual-license', 'Perpetual en ligne')} · ${link('/node-locked-license', 'Node-Locked en ligne')}.</p>

      <h2>Cycle de vie d'une session</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Début</strong> — <code>SessionManager</code> du SDK ouvre la session après une validation ou une activation réussie.</li>
        <li><strong>Heartbeat</strong> — un signal régulier garde la session ouverte ; sans signal récent, elle passe hors ligne.</li>
        <li><strong>Contrôle des places</strong> — pour Floating, les sessions ouvertes sont comparées à <strong>Max Users</strong>.</li>
        <li><strong>Fin</strong> — la fermeture de l'application ou un appel explicite libère le siège.</li>
        <li><strong>Disconnect (opérateur)</strong> — fermer une session bloquée depuis le tableau de bord.</li>
      </ol>

      <h2>Page Sessions globale</h2>
      <p>Barre latérale : <strong>Sessions</strong> (Active Sessions). Elle montre qui est en ligne maintenant. Elle demande que le propriétaire du produit ait le plan Pro.</p>
      ${screenshot('platform-sessions-global-list.png', "Page Active Sessions globale — interrupteur Live, recherche, âge du heartbeat, déconnexion")}
      <ul style="margin-left:1.25rem;">
        <li><strong>Live</strong> — actualisation automatique tant que l'option est activée (jours de publication, migrations de licences).</li>
        <li><strong>Recherche</strong> — utilisateur, appareil, nom de la licence, adresse IP, système d'exploitation.</li>
        <li><strong>Disconnect</strong> — cliquez sur l'icône en forme de flèche au bout de la ligne, puis sur <strong>Disconnect</strong>. Floating : le siège est libre et l'application s'arrête à son prochain heartbeat. Autres types : seule la session se ferme ; la licence reste valide et l'application se reconnecte à sa prochaine validation.</li>
        <li><strong>Détails</strong> — version de l'application, adresse IP, lieu et identifiant matériel.</li>
      </ul>

      <h2>Onglet Sessions d'une licence</h2>
      <p>Les mêmes données que la page globale, pour une seule licence — pratique pour une clé Perpetual, Node-Locked ou Floating.</p>
      ${screenshot('platform-node-locked-sessions-tab.png', "Onglet Active Sessions d'une licence avec heartbeat et boutons de déconnexion")}

      <h2>Quand les sessions comptent</h2>
      <table>
        <thead><tr><th>Modèle</th><th>Rôle des sessions</th></tr></thead>
        <tbody>
          <tr><td><strong>Floating</strong></td><td>Contrôle principal — sessions ouvertes en même temps = nombre de sièges</td></tr>
          <tr><td><strong>Perpetual en ligne</strong></td><td>Visibilité, détection des abus, déconnexion par le support</td></tr>
          <tr><td><strong>Node-Locked en ligne</strong></td><td>En général une seule session active ; le heartbeat prouve que l'application est encore ouverte</td></tr>
          <tr><td><strong>Subscription</strong></td><td>Montre qui utilise l'application en ce moment</td></tr>
          <tr><td><strong>Credit-Based / Usage-Based</strong></td><td>Toujours une session tant que l'application est ouverte ; les crédits et les utilisations sont dans l'onglet Usage</td></tr>
        </tbody>
      </table>

      <h2>Rôles</h2>
      <p>Le propriétaire du produit et l'Owner, les Admins et les Reseller Admins de l'institution voient les sessions ici. Un Product Owner de l'institution les voit sur la page de chaque licence. Les Members ne les voient pas.</p>

      <p>${link('/api/activations-sessions', 'Sujet REST')} · ${link('/sdk/activation-session', 'Sessions avec le SDK')} · ${link('/guides/platform/activations', 'Activations')}</p>
    `,
  },
  trials: {
    title: "Essais",
    lead: "Les licences d'évaluation limitées dans le temps, les campagnes d'essai, la prolongation et la conversion, et la différence entre un essai et un abonnement.",
    body: `
      <p>Les <strong>licences Trial</strong> donnent des droits limités dans le temps, pour évaluer votre logiciel. La page <strong>Trials</strong> du tableau de bord montre un seul essai en cours par version, et ses essais terminés. Toutes les licences Trial sont dans <strong>Licenses</strong>, avec le filtre de type.</p>

      <h2>Cycle de vie d'un essai</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Créer</strong> — assistant de licence, type Trial + durée de l'essai (jours/heures).</li>
        <li><strong>Activer</strong> — le client utilise la clé. Le temps commence quand vous créez la licence d'essai, pas quand le client l'active.</li>
        <li><strong>Suivre</strong> — <code>/dashboard/trials</code> filtre Active, Expired, Converted, Cancelled.</li>
        <li><strong>Prolonger</strong> — vous ajoutez du temps pour le suivi commercial (API + interface).</li>
        <li><strong>Terminer plus tôt</strong> — vous annulez l'essai avant sa fin normale.</li>
        <li><strong>Convertir</strong> — crée une <strong>nouvelle licence</strong> (Perpetual, Node-Locked ou Subscription) avec une <strong>nouvelle clé</strong>. Les jeux de droits sont copiés. LicenPro envoie la nouvelle clé par e-mail quand l'essai contient l'e-mail du client ; sinon, envoyez-la vous-même.</li>
      </ol>

      <h2>Que faire dans la page Trials</h2>
      <p>Barre latérale : <strong>Trials</strong>. Extend et Convert apparaissent seulement tant que l'essai est <strong>Active</strong>.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Filtrer par statut</strong> — Active, Expired, Converted, Cancelled.</li>
        <li><strong>Recherche</strong> — nom de l'essai, version, produit, nom de la licence, clé de licence.</li>
        <li><strong>Prolonger l'essai</strong> — repousse la date de fin ; ajoute une ligne au journal d'audit.</li>
        <li><strong>Terminer l'essai</strong> — l'application s'arrête à son prochain contrôle en ligne. Un essai Offline qui ne se connecte pas fonctionne jusqu'à sa date de fin.</li>
        <li><strong>Create trial license</strong> — ouvre l'assistant de licence avec le type <strong>Trial</strong> déjà choisi.</li>
        <li><strong>Ouvrir le détail de la licence</strong> — toutes les activations et sessions, pour les cas difficiles.</li>
      </ul>

      <h2>Essai ou abonnement</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Trial</strong> — offre d'évaluation ; souvent un seul siège ; pour attirer des clients ; peut expirer sans paiement.</li>
        <li><strong>Subscription</strong> — durée renouvelable liée au renouvellement du paiement ; voir ${link('/subscription-license', 'Modèle Subscription')}.</li>
      </ul>

      <h2>Rôles</h2>
      <p>Le propriétaire du produit peut prolonger, terminer et convertir ses essais. Les Members ne le peuvent pas.</p>

      <p>${link('/api/trials-transfers', 'API Essais et déplacements')} · ${link('/trial-license', 'Modèle de licence Trial')} · ${link('/guides/platform/licenses', 'Licences (éditeur)')} · ${link('/guides/platform/analytics', 'Analytics')}</p>
    `,
  },
  analytics: {
    title: "Analytics & statistiques",
    lead: "Chiffres d'adoption, tendances des activations, répartition des licences et exports, pour les produits d'une institution.",
    body: `
      <p>La page <strong>Analytics</strong> réunit les chiffres d'exploitation : combien de licences sont actives, quand les activations augmentent, où en est la conversion des essais, et l'adoption de chaque produit. Elle complète les listes (Licenses, Activations) avec des vues dans le temps.</p>

      <h2>Où la trouver</h2>
      <p>Ouvrez <strong>Analytics</strong> dans la barre latérale. Une seule page, avec des parties à filtrer — sans sous-onglets.</p>

      <h2>Parties de la page</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Institution</strong> — vous avez besoin d'une institution. La page compte les produits assignés à celle que vous choisissez.</li>
        <li><strong>Période</strong> — 7D, 30D, 90D, 1Y ou All.</li>
        <li><strong>Graphiques</strong> — activations dans le temps, types de licence, licences par statut, et les produits qui ont le plus de licences.</li>
        <li><strong>Essais et tickets</strong> — les chiffres des essais et vos tickets de support.</li>
        <li><strong>Crédits et utilisation</strong> — pour les licences Credit-Based et Usage-Based.</li>
      </ul>

      <h2>Export</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Export</strong> — choisissez l'institution, le format (PDF, CSV, Excel) et les dates dans la fenêtre d'export. Les boutons rapides PDF, CSV et Excel exportent toutes vos institutions.</li>
      </ul>

      <h2>Pages d'audit liées</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>My Audit Logs</strong> (<code>/dashboard/audit-logs</code>) — vos actions, et ce que vos applications font avec vos clés API, par exemple les contrôles de licence.</li>
        <li>L'onglet <strong>Audit Logs</strong> d'une institution ou d'un produit.</li>
      </ul>

      <p>Les journaux d'audit demandent le plan Pro.</p>

      <h2>Sources des données (API)</h2>
      <p>Les mêmes chiffres sont sous <code>/api/Statistics</code> : ${link('/api/telemetry', 'Statistiques, journaux et notifications')}.</p>

      <h2>Rôles</h2>
      <p>L'Owner, les Admins et les Reseller Admins de l'institution voient ses chiffres. Un Product Owner voit seulement les produits qui lui sont assignés. Les Members n'en voient aucun.</p>

      <p>${link('/guides/platform/organizations', 'Institutions')} · ${link('/guides/platform/activations', 'Activations')} · ${link('/guides/platform/overview', "Vue d'ensemble du système")}</p>
    `,
  },
  storage: {
    title: "Connecteurs de stockage",
    lead: "Gardez les fichiers de vos versions dans votre propre stockage : Google Drive, OneDrive, votre propre serveur ou un bucket compatible S3.",
    body: `
      <p>LicenPro ne garde pas les fichiers de vos versions. Vous connectez un stockage, et le fichier <code>.zip</code> de chaque version y reste.</p>

      <h2>Cycle de vie du stockage</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Connecter</strong> — ouvrez <strong>Storage</strong> et choisissez un fournisseur.</li>
        <li><strong>Envoyer</strong> — envoyez le fichier depuis le formulaire de version. Avec OneDrive, S3 ou votre propre serveur, vous pouvez aussi choisir un fichier qui s'y trouve déjà.</li>
        <li><strong>Publier</strong> — publiez la ${link('/guides/platform/releases', 'version')} : LicenPro vérifie et signe le fichier.</li>
        <li><strong>Mettre à jour</strong> — l'application télécharge la mise à jour depuis LicenPro, après la vérification de la licence.</li>
        <li><strong>Déconnecter</strong> — les fichiers des versions qui utilisent ce stockage ne peuvent plus être téléchargés jusqu'à ce que vous le connectiez de nouveau.</li>
      </ol>

      <h2>Page Storage</h2>
      <p>Barre latérale : <strong>Storage</strong>. Connectez un stockage avant d'ajouter des fichiers aux versions.</p>

      <h2>Comparaison des fournisseurs</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Google Drive</strong> — en un clic avec l'application Google de LicenPro (sans projet Google Cloud) ; LicenPro ne voit que les fichiers qu'il crée ; envoi/liste/suppression via <code>/api/storage/google-drive/…</code> ; plan Pro.</li>
        <li><strong>OneDrive</strong> — en un clic avec l'application Microsoft de LicenPro (sans inscription d'application Azure) ; comptes personnels, professionnels ou scolaires ; un dossier <code>LicenPro</code> est créé à la connexion ; liste/envoi via <code>/api/storage/onedrive/…</code> ; plan Pro.</li>
        <li><strong>Custom server</strong> — votre propre serveur par SFTP, FTPS, FTP ou WebDAV HTTP(S) ; liste/envoi via <code>/api/storage/custom-server/…</code> ; inclus dans tous les plans (le seul stockage du plan Free).</li>
        <li><strong>S3-compatible</strong> — votre propre bucket sur Amazon S3, Cloudflare R2, Backblaze B2, Wasabi, DigitalOcean Spaces, Hetzner ou MinIO ; clé d'accès au lieu d'OAuth ; liste/envoi via <code>/api/storage/s3/…</code> ; plan Pro.</li>
      </ul>

      <h2>Google Drive</h2>
      <p>Ouvrez <strong>Storage → Google Drive</strong> (ou choisissez Google Drive dans une version) et cliquez sur <strong>Connect Google Drive</strong>. Choisissez le compte Google de vos fichiers de version (n'importe lequel, pas forcément celui de LicenPro) et validez un seul écran de consentement. Aucun projet Google Cloud, Client ID ou secret n'est nécessaire.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Ce à quoi LicenPro accède</strong> — uniquement les fichiers et dossiers qu'il crée dans votre Drive (autorisation Google <code>drive.file</code>). Il ne peut ni voir ni modifier vos autres fichiers. Un dossier <code>LicenPro</code> est créé pour vos versions.</li>
        <li><strong>Envoyer par LicenPro</strong> — LicenPro ne voit pas les fichiers que vous ajoutez vous-même à Drive : envoyez donc les fichiers de version depuis le formulaire de version.</li>
        <li><strong>Connecté avant octobre 2026 avec votre propre client Google Cloud ?</strong> Cliquez encore une fois sur <strong>Connect</strong>. Vos clients peuvent toujours télécharger les fichiers liés avant le changement ; envoyez-en un à nouveau depuis sa version pour le passer à la nouvelle connexion.</li>
        <li>Les jetons sont stockés chiffrés. <strong>Disconnect</strong> retire l'accès de LicenPro ; vous pouvez aussi le retirer depuis la page d'accès tiers de votre compte Google.</li>
      </ul>

      <h2>OneDrive</h2>
      <p>Ouvrez <strong>Storage → OneDrive</strong> (ou choisissez OneDrive dans une version) et cliquez sur <strong>Connect OneDrive</strong>. Connectez-vous avec le compte Microsoft de vos fichiers de version (personnel, professionnel ou scolaire ; pas forcément celui que vous utilisez pour LicenPro) et validez un seul écran de consentement. Aucune inscription d'application Azure, aucun Client ID, secret ou URI de redirection n'est nécessaire.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Ce à quoi LicenPro accède</strong> — vos propres fichiers OneDrive (autorisation Microsoft <code>Files.ReadWrite</code>, affichée comme « lire et écrire vos fichiers »), votre e-mail (<code>User.Read</code>) et une connexion durable (<code>offline_access</code>). LicenPro travaille uniquement dans les dossiers que vous utilisez pour les versions.</li>
        <li><strong>Dossier LicenPro</strong> — créé à la racine de votre OneDrive à la connexion ; un dossier <code>LicenPro</code> existant est réutilisé.</li>
        <li><strong>Comptes professionnels ou scolaires</strong> — certaines organisations ne laissent qu'un administrateur approuver de nouvelles applications. Si Microsoft demande l'accord d'un administrateur, demandez à votre administrateur Microsoft 365 d'approuver « LicenPro Storage », ou connectez un compte personnel. Un compte professionnel a aussi besoin d'une licence OneDrive (SharePoint Online).</li>
        <li><strong>Déjà connecté avec votre propre application Azure ?</strong> Cliquez encore une fois sur <strong>Connect</strong> avec le même compte Microsoft : votre dossier et les fichiers de version déjà liés continuent de fonctionner.</li>
        <li>Les jetons sont stockés chiffrés et renouvelés automatiquement. <strong>Disconnect</strong> retire l'accès de LicenPro ; vous pouvez aussi le retirer sur <code>account.microsoft.com/privacy/app-access</code> (personnel) ou <code>myapps.microsoft.com</code> (professionnel).</li>
      </ul>

      <h2>Stockage compatible S3</h2>
      <p>Un seul connecteur couvre tous les services qui parlent l'API S3. Chaque service (Amazon S3, Cloudflare R2, Backblaze B2, Wasabi, DigitalOcean Spaces, Hetzner, MinIO) a sa propre carte sous <strong>Storage → Connect a provider</strong> ; <strong>Connect</strong> ouvre la configuration avec ce service choisi, et le format du point de terminaison et le style d'adressage déjà remplis (ainsi que la région pour R2).</p>
      <ol style="margin-left:1.25rem;">
        <li><strong>Cloudflare R2</strong> — créez un bucket, puis un jeton API R2 avec <em>Object Read &amp; Write</em> limité à ce bucket. Point de terminaison <code>https://&lt;account-id&gt;.r2.cloudflarestorage.com</code>, région <code>auto</code>. R2 ne facture aucun frais de sortie, ce qui convient à la distribution des mises à jour.</li>
        <li><strong>Amazon S3</strong> — créez un bucket et un utilisateur IAM dont la stratégie autorise <code>s3:ListBucket</code> sur le bucket (limité à votre préfixe par une condition <code>s3:prefix</code>) et <code>s3:GetObject</code>, <code>s3:PutObject</code>, <code>s3:DeleteObject</code> sur <code>arn:aws:s3:::BUCKET/PREFIX*</code>. Aucun point de terminaison requis ; saisissez la région du bucket. La page de configuration génère cette stratégie pour vous.</li>
        <li><strong>Autres</strong> (B2, Wasabi, Spaces, Hetzner, MinIO) — saisissez le point de terminaison et la région indiqués avec votre bucket ; l'adressage de type chemin est activé par défaut.</li>
        <li>Définissez, si vous le voulez, un <strong>préfixe de dossier</strong> (par défaut <code>licenpro/</code>) : LicenPro ne liste et n'envoie que sous ce préfixe.</li>
        <li><strong>Save &amp; Test</strong> — LicenPro liste le préfixe, puis écrit, lit et supprime un petit objet de test. La clé secrète est stockée chiffrée et n'est plus jamais affichée.</li>
      </ol>
      <ul style="margin-left:1.25rem;">
        <li>Le point de terminaison doit être en <code>https</code> sur une adresse publique ; les adresses privées, loopback et de métadonnées cloud sont refusées.</li>
        <li>Le bucket peut rester privé. Les paquets de mise à jour du SDK se téléchargent par l'API LicenPro après la vérification de la licence, comme pour tous les fournisseurs, et sont vérifiés (taille, SHA-256, signature) avant l'installation.</li>
        <li>Les clients téléchargent par LicenPro, après la vérification de la licence.</li>
        <li>Changer de point de terminaison ou de bucket alors que des versions l'utilisent demande une confirmation ; le paquet de mise à jour de ces versions doit être vérifié à nouveau.</li>
      </ul>

      <h2>Pas à pas</h2>
      <ol style="margin-left:1.25rem;">
        <li>Ouvrez <strong>Storage</strong> dans la barre latérale.</li>
        <li>Choisissez un fournisseur. Google Drive et OneDrive : connectez-vous et donnez votre accord. Votre propre serveur : nom d'hôte ou adresse IP, port, nom d'utilisateur, mot de passe et chemin de base. S3 : point de terminaison, région, bucket et clé d'accès.</li>
        <li>Votre propre serveur : cliquez sur <strong>Test Connection</strong>. S3 : <strong>Save &amp; Test</strong>.</li>
        <li>Dans le formulaire de version, à l'étape <strong>Files</strong>, cliquez sur <strong>Upload</strong> ou <strong>Browse</strong>.</li>
        <li>Testez la mise à jour avec une seule licence avant de la proposer à tout le monde.</li>
      </ol>

      <h2>Rôles et plans</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Propriétaires de produit</strong> — configurent en général le stockage de leurs versions.</li>
        <li><strong>Plan Free</strong> — Custom Server uniquement.</li>
        <li><strong>Plan Pro</strong> — Custom Server, Google Drive, OneDrive et tous les services compatibles S3.</li>
        <li><strong>Connexions existantes</strong> — un compte Free déjà connecté à Google Drive, OneDrive ou S3 peut toujours gérer cette connexion ou la retirer.</li>
      </ul>

      <p>${link('/api/storage', 'Sujet REST Stockage')} · ${link('/guides/platform/releases', 'Versions')} · ${link('/sdk/updates-logging', 'Mises à jour du SDK')}</p>
    `,
  },
  'account-settings': {
    title: "Paramètres du compte",
    lead: "Votre profil, la sécurité, les notifications, le plan, la facturation, les clés API et la suppression du compte — séparés des clés RSA de chaque produit.",
    body: `
      <p>Les <strong>paramètres du compte</strong> vous concernent <em>vous</em>, comme utilisateur de la plateforme — pas un produit ni une institution. Les clés de signature d'un produit sont sous Product → Settings (${link('/rsa-keys', 'Guide des clés RSA')}) ; la <strong>clé API</strong> dont votre application a besoin est ici, dans votre compte.</p>

      <h2>Où les trouver</h2>
      <p>Ouvrez <strong>Settings</strong> (icône d'engrenage) dans la barre latérale. Le menu contient My Profile, Security, Notifications, Manage plan, Billing, API keys et Danger zone. Billing est une page à part.</p>

      <h2>Parties des paramètres</h2>

      <h3>My Profile</h3>
      <p>Photo, nom complet, entreprise, téléphone, date de naissance, pays, adresse et un court texte sur vous. L'e-mail ne peut pas être changé ici.</p>

      <h3>Security</h3>
      <p>Changez votre mot de passe (les comptes connectés avec Google ou Microsoft le changent chez eux) et voyez où votre compte est connecté.</p>
      <p><strong>Signed-in devices</strong> liste chaque navigateur connecté à votre compte : le navigateur et le système, l'adresse IP, la dernière activité, et <strong>This device</strong> pour celui que vous utilisez. <strong>Sign out</strong> ferme une connexion ; <strong>Sign out of all other devices</strong> les ferme toutes sauf celle-ci. Un navigateur déconnecté cesse de fonctionner en moins d'une minute. Déconnectez tout appareil que vous ne reconnaissez pas, puis changez votre mot de passe.</p>
      ${screenshot('account-signed-in-devices.png', "Account Settings, Security, Signed-in devices : This device 1, Sign out 2, Sign out of all other devices 3 ; adresses IP masquées")}

      <h3>Notifications</h3>
      <p>Activez ou désactivez : Email Notifications (tous les e-mails), Product Updates, License Alerts, Security Alerts, Marketing Emails, et la recherche automatique de mises à jour. Les e-mails de sécurité critiques sont toujours envoyés.</p>

      <h3>Manage plan</h3>
      <p>Votre plan et ses limites, et le passage au plan Pro. Le plan <strong>Free</strong> comprend : 1 institution, 1 produit, 3 versions par produit, 7 licences, 7 activations, 2 jeux de droits par produit avec 5 fonctionnalités chacun, les licences Perpetual et Trial, et le stockage Custom Server. Le plan <strong>Pro</strong> n'a pas ces limites, et ajoute tous les types de licence, les invitations, les journaux d'audit, la page Sessions, les analyses avancées et le stockage cloud. Si le plan Pro se termine, les produits en plus sont verrouillés jusqu'au renouvellement.</p>

      <h3>Billing</h3>
      <p>Les montants à payer, les paiements récents, les rappels de renouvellement et l'annulation du plan.</p>

      <h3>API keys</h3>
      <p>Votre application a besoin d'une clé API pour activer et valider les licences. Cliquez sur <strong>Generate API Key</strong> :</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Name</strong>, <strong>Description</strong> (facultatif), <strong>Expiration Date</strong> (laissez-la vide pour une clé placée dans une application que vous livrez).</li>
        <li>La clé fonctionne pour tous les produits gérés par votre compte. Il n'y a pas de scopes à choisir.</li>
        <li>Elle n'est affichée qu'une fois : copiez-la dans <code>licenpro.settings.json</code> (${link('/quick-start#api-key', 'pas à pas')}).</li>
        <li><strong>Revoke Key</strong> et <strong>Delete key</strong> — les nouveaux contrôles avec cette clé sont refusés immédiatement. Une application déjà ouverte continue de fonctionner jusqu'à son prochain démarrage.</li>
      </ul>

      <h3>Danger zone</h3>
      <p><strong>Sign Out Everywhere</strong> ferme toutes vos connexions. <strong>Supprimer votre compte</strong> est définitif : cela supprime aussi les institutions dont vous êtes propriétaire et tous vos produits, avec leurs versions et leurs licences.</p>

      <p>${link('/api/auth-users', 'API Connexion et utilisateurs')} · ${link('/api/security', 'API Sécurité')} · ${link('/api/billing', 'Votre plan (API)')} · ${link('/guides/platform/overview', "Vue d'ensemble du système")}</p>
    `,
  },
};
