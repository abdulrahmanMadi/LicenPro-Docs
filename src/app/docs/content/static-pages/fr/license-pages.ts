import { fig, said, status } from '../examples-helpers';

/**
 * Les six pages de types de licence (Perpetual, Trial, Subscription, Floating, Concurrent, Node-Locked), rédigées comme une
 * explication chacune, avec de vraies captures d’écran masquées du service en production (BillCraft Desktop 1.5.0, SDK 1.14).
 * Les numéros orange sur une image correspondent aux points numérotés à côté.
 */

const MASKED = `<p class="doc-figure-hint">Toutes les images sont de vrais écrans. Les clés de licence, les e-mails, les noms d’appareil, les hardware ID et les adresses IP sont masqués.</p>`;

const ACTIVATION_STEP = `
  ${fig('walkthrough-activation-mode.png', 'Generate License, étape Activation : cartes Offline et Online avec le tableau comparatif', "Étape 2 — Activation. Online : l’app interroge le serveur et vous pouvez l’arrêter à sa prochaine vérification. Offline : chaque PC a besoin d’internet une fois, à la première activation ; ensuite il fonctionne sans internet (Concurrent a une limite : voir sa page).")}`;

const BASIC_INFO_STEP = (note: string) => `
  ${fig('vendor-basic-info.png', 'Generate License, étape Basic Info avec Product, Software Release, Customer et License Name repérés de 1 à 4', 'Étape 3 — Basic Info.')}
  <ol>
    <li><strong>Product</strong> — l’app pour laquelle est cette licence.</li>
    <li><strong>Software Release</strong> — la version avec laquelle la licence commence. Gardez <strong>Receives new releases of this product</strong> coché pour que les versions plus récentes soient proposées comme mises à jour.</li>
    <li><strong>Customer</strong> — l’e-mail du client. Le champ s’appelle <strong>Customer email</strong> pour Perpetual et <strong>Customer / Institution</strong> pour les autres types. Grâce à cet e-mail, le client voit la licence sous <strong>My licenses</strong> et vous pouvez utiliser <strong>Send to customer</strong>. ${note}</li>
    <li><strong>License Name</strong> — affiché dans les listes et dans le nom du fichier de licence. Le client le voit aussi.</li>
  </ol>`;

const CREATED_STEP = `
  ${fig('walkthrough-license-created.png', 'Fenêtre License Generated Successfully avec Copy, Send to customer et Download license file', 'Après Generate License : copiez la clé, utilisez Send to customer ou Download license file. (Exemple pris sur une licence Floating ; la fenêtre est la même pour tous les types.)')}
  <p>Le client a besoin de deux éléments de la <strong>même</strong> licence : la <strong>clé de licence</strong> et le <strong>fichier de licence</strong> (un fichier <code>.bin</code> qui porte le nom de la licence). <strong>Send to customer</strong> envoie un lien par e-mail : le client se connecte avec cette adresse (un compte gratuit suffit), copie la clé et télécharge le fichier. L’e-mail ne contient ni la clé ni le fichier, et le bouton n’apparaît que si la licence a l’e-mail d’un client.</p>`;

const CUSTOMER_LINK = `<p>Comment le client trouve la clé et le fichier, installe l’app et les saisit, pas à pas avec des images : <a class="doc-inline-link" href="/first-license#customer-guide">Première licence → étapes du client</a>.</p>`;

const RUNNING_SHARED = `
  <h3>Sur toute app en cours d’exécution</h3>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>Ce qu’affiche l’app</th></tr></thead>
    <tbody>
      <tr><td>Internet coupe pendant que l’app est ouverte (licence Online)</td><td>${status('VALID — offline, retrying', 'warn')} : l’app continue de fonctionner et réessaie. Le message s’affiche après environ 3 minutes. Quand le serveur répond de nouveau : ${status('VALID — back online', 'ok')}, sans aucun clic.</td></tr>
      <tr><td>Le vendeur <strong>suspend</strong> la licence (Edit License → License Status → Invalid)</td><td>${status('INVALID', 'bad')} ${said('This license is not valid. Contact your product owner or support.')} Lors d’une nouvelle validation : ${said('License is not valid (server status: Invalid).')}</td></tr>
      <tr><td>Le vendeur <strong>révoque</strong> la licence (saisir le nom de la licence pour confirmer)</td><td>${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')} en une minute environ sur une app Online ; les fonctionnalités sous licence sont retirées.</td></tr>
      <tr><td>L’app est rouverte plus tard</td><td>${status('VALID (AUTO)', 'ok')} — elle vérifie toute seule sa copie enregistrée ; pas de clé ni de fichier à saisir de nouveau. Une licence <strong>Online</strong> interroge le serveur ; sans internet, Perpetual, Trial, Subscription et Node-Locked s’ouvrent encore pendant <a class="doc-inline-link" href="/sdk/offline-grace#online-days">les jours autorisés par le vendeur</a> (7 au départ). Une licence <strong>Offline</strong> n’a pas besoin d’internet, sauf Concurrent Offline (<a class="doc-inline-link" href="/concurrent-license#offline">pourquoi</a>).</td></tr>
    </tbody>
  </table>
  <p>Chaque statut et ce qu’il faut faire : <a class="doc-inline-link" href="/first-license#app-messages">Messages de l’app et solutions</a>.</p>`;

const DEV_LINKS = (extra: string) => `
  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>Voir aussi</h2>
    <div class="integration-grid">
      <a href="/first-license#customer-guide" class="integration-card"><i class="ki-outline ki-user"></i><h4>Étapes du client</h4><p>Trouver la clé et le fichier, lancer l’app</p></a>
      <a href="/first-license#app-messages" class="integration-card"><i class="ki-outline ki-information"></i><h4>Messages de l’app</h4><p>Chaque statut et sa solution</p></a>
      <a href="/sdk/license-client" class="integration-card"><i class="ki-outline ki-code"></i><h4>Pour les développeurs</h4><p>LicenseClient et le SDK</p></a>
      ${extra}
    </div>
  </section>`;

const SEATS_TABLE = `
  <table class="doc-table">
    <thead><tr><th></th><th>Floating</th><th>Concurrent</th></tr></thead>
    <tbody>
      <tr><td><strong>Un siège, c’est…</strong></td><td>une app ouverte (une session active)</td><td>un PC activé</td></tr>
      <tr><td><strong>Siège libéré quand…</strong></td><td>l’app est fermée (immédiatement), ou environ 3 minutes après un plantage ou une perte de connexion</td><td>le vendeur clique sur <strong>Deactivate</strong> pour ce PC</td></tr>
      <tr><td><strong>Idéal pour</strong></td><td>beaucoup d’employés, peu en même temps, n’importe quel PC</td><td>un ensemble fixe de PC</td></tr>
      <tr><td><strong>Activation</strong></td><td>toujours Online</td><td>Online ou Offline (mais voir <a class="doc-inline-link" href="/concurrent-license#offline">Concurrent Offline</a>)</td></tr>
    </tbody>
  </table>`;

/** Le plan Free ne contient que Perpetual et Trial. */
const PRO_PLAN = `<p>Ce type demande que le propriétaire du produit ait le plan <strong>Pro</strong>. Le plan Free contient Perpetual et Trial.</p>`;

/* ------------------------------------------------------------------ Perpetual */

export const PERPETUAL = `<header class="help-page-header">
    <h1>Licence Perpetual</h1>
    <p class="lead">Le client achète une fois et continue d’utiliser l’app. La licence n’expire jamais. Une licence Online fonctionne sur un nombre fixe de PC, un seul par défaut. Choisissez-la pour un logiciel de bureau vendu en un seul paiement.</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-key"></i><h4>Un achat unique</h4><p>Pas de date de fin, pas de renouvellement.</p></div>
    <div class="integration-card"><i class="ki-outline ki-screen"></i><h4>Device limit</h4><p>1 PC par défaut ; augmentez-la pour plus de PC.</p></div>
    <div class="integration-card"><i class="ki-outline ki-wifi"></i><h4>Online ou Offline</h4><p>Offline a besoin d’internet une fois par PC, à la première activation ; ensuite il fonctionne sans.</p></div>
  </div>
  ${MASKED}

  <h2>1. Créer la licence (vendeur)</h2>
  <p>Ouvrez <strong>Licenses → Generate License</strong>. L’assistant comporte quatre étapes.</p>
  ${fig('license-type-perpetual.png', 'Generate License, étape License Type avec la carte Perpetual License repérée', 'Étape 1 — License Type : choisissez Perpetual License.')}
  ${ACTIVATION_STEP}
  ${BASIC_INFO_STEP("Pour Perpetual, l’e-mail est facultatif ; sans lui, la licence n’est pas liée à un compte client.")}
  ${fig('vendor-details-perpetual.png', 'Generate License, étape Details avec Device limit repérée 1', 'Étape 4 — Details : (1) Device limit, obligatoire, 1 par défaut. Saisissez un nombre plus élevé pour plus de PC.')}
  ${CREATED_STEP}

  <h2>2. Ce que voit le client</h2>
  ${fig('example-portal-perpetual.png', 'License Details du portail client pour une licence Perpetual : type repéré 1, Expires On N/A repéré 2 ; clé masquée', 'Portail client → My licenses → la licence : (1) type Perpetual, (2) Expires On N/A — elle ne se termine jamais.')}
  ${fig('example-portal-perpetual-devices.png', 'Active Devices et Activation Status du portail client : 1 sur 1 utilisé', '(3) Active Devices : le PC qui utilise la licence. (4) Activation Status : 1 sur 1 utilisé, 0 emplacement libre.')}
  ${fig('example-app-valid.png', 'BillCraft Desktop avec une licence Perpetual validée : VALID, License Details Type Perpetual ; clé masquée', "L’app après une vérification réussie : (4) VALID, (5) License Details avec Type Perpetual et pas de date de fin, (6) les fonctionnalités que cette licence débloque.")}
  ${CUSTOMER_LINK}

  <h2>3. Ce qui se passe ensuite</h2>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>Ce qu’affiche l’app</th><th>Que faire</th></tr></thead>
    <tbody>
      <tr><td>Le premier PC valide</td><td>${status('VALID', 'ok')}</td><td>Rien. Avec une licence Online, le PC apparaît sous Active Devices (1/1).</td></tr>
      <tr><td>Online : un deuxième PC utilise la même clé alors que la limite est 1</td><td>${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td><td>Vendeur : libérez l’ancien PC (ci-dessous) ou augmentez la Device limit.</td></tr>
      <tr><td>Offline : plus de PC que la Device limit</td><td>${status('VALID', 'ok')} — LicenPro ne compte pas les PC d’une licence Offline.</td><td>Choisissez Online si la limite est importante.</td></tr>
      <tr><td>Le vendeur désactive un PC</td><td>Si son app est ouverte, elle affiche ${status('DEACTIVATED', 'bad')} à sa prochaine vérification.</td><td>Validez sur le nouveau PC avant de rouvrir l’app sur l’ancien : l’ancien PC reprendrait la place libre.</td></tr>
      <tr><td>Une licence Offline sur un nouveau PC sans internet (premier lancement)</td><td>${status('INVALID', 'bad')} ${said('Unable to reach the licensing server. Please check your internet connection and try again.')}</td><td>Connectez-vous une fois : la première activation sur chaque PC configure la licence. Ensuite, elle fonctionne sans internet.</td></tr>
      <tr><td>Perpetual Offline, sans internet</td><td>${status('VALID (AUTO)', 'ok')} — l’app continue de fonctionner ; une révocation l’atteint la prochaine fois que l’app démarre ou valide avec internet.</td><td>Choisissez Online si vous devez pouvoir arrêter l’app ; avec 0 <strong>days without internet</strong>, elle ne s’ouvre jamais sans le serveur.</td></tr>
    </tbody>
  </table>
  ${RUNNING_SHARED}

  <h2>4. La gérer (vendeur)</h2>
  ${fig('vendor-license-overview.png', 'Page de licence du vendeur, Overview, avec le cadre License Key repéré 1 et Usage Statistics repéré 2 ; clé et e-mail masqués', 'Licenses → la licence → Overview : (1) la clé avec Copy, (2) les appareils utilisés par rapport à la limite.')}
  ${fig('vendor-activations-tab.png', 'Onglet Activations de la licence du vendeur : Status Active repéré 1, boutons de détail et Deactivate repérés 2 ; appareil, utilisateur et IP masqués', "Onglet Activations : (1) statut de chaque PC, (2) voir les détails ou Deactivate. Désactiver libère l’emplacement pour un autre PC.")}
  ${DEV_LINKS('<a href="/trial-license" class="integration-card"><i class="ki-outline ki-timer"></i><h4>Trial</h4><p>Laisser les clients essayer avant</p></a>')}
`;

/* ---------------------------------------------------------------------- Trial */

export const TRIAL = `<header class="help-page-header">
    <h1>Licence Trial</h1>
    <p class="lead">Le client utilise l’app complète pendant une courte durée, par exemple 14 jours. À l’heure de fin, l’app s’arrête (une app Online ouverte en une minute environ, une app Offline à son prochain démarrage) ; vous pouvez prolonger l’essai, le terminer plus tôt ou le transformer en licence payante. L’essai fonctionne sur un seul PC : le premier qui le valide (<a class="doc-inline-link" href="/trial-license#one-trial">la règle et sa limite</a>).</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-timer"></i><h4>Fin exacte</h4><p>Jours et heures, affichés au client en heure locale.</p></div>
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>Prolonger ou convertir</h4><p>Depuis la page Trials ; atteint l’app en ligne.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>Un par PC</h4><p>Un deuxième essai de la même release est refusé sur ce PC.</p></div>
  </div>
  ${MASKED}

  <h2>1. Créer la licence (vendeur)</h2>
  <p>Ouvrez <strong>Licenses → Generate License</strong> (ou <strong>Trials → Create trial license</strong>).</p>
  ${fig('license-type-trial.png', 'Generate License, étape License Type avec la carte Trial repérée', 'Étape 1 — License Type : choisissez Trial.')}
  ${ACTIVATION_STEP}
  ${BASIC_INFO_STEP('Pour un essai, le client est obligatoire.')}
  ${fig('vendor-details-trial.png', 'Generate License, étape Details pour un Trial : Optional Expiration 1, Trial Period 2, Device limit 3', 'Étape 4 — Details : (2) Trial Period en jours et en heures ; (1) la date de fin qui en résulte (ou choisissez vous-même une date) ; (3) Device limit : laissez 1, car un essai ne fonctionne que sur le premier PC qui le valide.')}
  ${CREATED_STEP}

  <h2>2. Ce que voit le client</h2>
  ${fig('example-portal-trial.png', 'License Details du portail client pour un Trial : type Trial 1, Expires On avec les jours restants 2, Activate License 3 ; clé masquée', 'Portail client : (1) type Trial, (2) Expires On avec les jours restants, (3) Activate License.')}
  <p>Quand l’app valide, la fenêtre <strong>License Valid!</strong> affiche <strong>Expires: … (local time)</strong> — la fin exacte selon l’horloge du PC.</p>
  ${fig('example-portal-trial-expired.png', 'License Details du portail client pour un Trial expiré : statut Expired 1 et Expires On (Expired) 2 ; clé masquée', 'Après la fin : (1) statut Expired, (2) Expires On marqué (Expired).')}
  ${CUSTOMER_LINK}

  <h2>3. Ce qui se passe ensuite</h2>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>Ce qu’affiche l’app</th></tr></thead>
    <tbody>
      <tr><td>Pendant l’essai</td><td>${status('VALID', 'ok')} ; le portail affiche les jours restants.</td></tr>
      <tr><td>L’heure de fin passe</td><td>${status('EXPIRED', 'bad')} en une minute environ sur une app en cours d’exécution ; au démarrage si elle était fermée.</td></tr>
      <tr><td>Le vendeur <strong>prolonge</strong> l’essai</td><td>La nouvelle fin arrive dans l’app à sa prochaine vérification en ligne ; pas de nouveau fichier.</td></tr>
      <tr><td>Le vendeur <strong>termine</strong> l’essai maintenant</td><td>${status('EXPIRED', 'bad')} ${said('This license has expired. Contact your product owner to renew or receive a new license.')} Au démarrage suivant : ${said('License has expired.')}</td></tr>
      <tr><td>Le vendeur le <strong>convertit</strong> en licence payante (nouvelle clé)</td><td>${status('EXPIRED', 'bad')} ${said('This trial has expired: it was converted to a paid license. Enter your new license key (sent to your e-mail).')} Au démarrage suivant : ${said('License has expired.')} La licence payante est une nouvelle licence : le client télécharge <strong>son propre fichier</strong> depuis My licenses, le choisit dans l’app et colle la nouvelle clé.</td></tr>
      <tr><td>Une deuxième clé d’essai pour la même release sur le même PC</td><td>${status('INVALID', 'bad')} ${said('A trial has already been used on this device for this product. Contact the product owner to purchase a license.')}</td></tr>
    </tbody>
  </table>
  ${RUNNING_SHARED}

  <div id="one-trial" class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Un seul essai en cours par release</span>
      <p>LicenPro suit <strong>un seul essai en cours pour chaque release</strong> : celui de la page <strong>Trials</strong>. Seul cet essai a la règle d’un seul PC, Extend, End et Convert. Vous pouvez créer d’autres licences Trial pour la même release dans <strong>Licenses</strong>, et elles fonctionnent jusqu’à leur date de fin, mais elles ne figurent pas sur la page Trials et seule leur <strong>Device limit</strong> arrête un deuxième PC.</p>
    </div>
  </div>

  <h2>4. La gérer (vendeur)</h2>
  ${fig('vendor-trials-menu.png', "Page Trials avec le menu d’une ligne ouvert : Extend trial 1, End trial et Convert to paid 2", 'Page Trials → menu de la ligne : (1) Extend trial, (2) End trial ou Convert to paid. Extension requests (SDK) liste les demandes envoyées depuis les apps.')}
  ${DEV_LINKS('<a href="/subscription-license" class="integration-card"><i class="ki-outline ki-calendar-tick"></i><h4>Subscription</h4><p>Après l’essai</p></a>')}
`;

/* --------------------------------------------------------------- Subscription */

export const SUBSCRIPTION = `<header class="help-page-header">
    <h1>Licence Subscription</h1>
    <p class="lead">La licence fonctionne pendant une période payée, par exemple un mois ou un an. Avant la fin, le client reçoit un rappel ; quand vous repoussez la date de fin, l’app la récupère toute seule. Si elle n’est pas renouvelée, l’app s’arrête à l’heure de fin.</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-calendar-tick"></i><h4>Période payée</h4><p>Jours et heures à partir d’aujourd’hui.</p></div>
    <div class="integration-card"><i class="ki-outline ki-notification-on"></i><h4>Rappels</h4><p>« Ending soon » dans l’app et sur le tableau de bord.</p></div>
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>Renouvellement</h4><p>Atteint l’app en ligne, pas de nouveau fichier.</p></div>
  </div>
  ${MASKED}

  <h2>1. Créer la licence (vendeur)</h2>
  ${PRO_PLAN}
  ${fig('license-type-subscription.png', 'Generate License, étape License Type avec la carte Subscription repérée', 'Étape 1 — License Type : choisissez Subscription.')}
  ${ACTIVATION_STEP}
  ${BASIC_INFO_STEP('Pour un abonnement, le client est obligatoire.')}
  ${fig('vendor-details-subscription.png', 'Generate License, étape Details pour une Subscription : Duration 1 et Device limit 2', 'Étape 4 — Details : (1) Duration en jours et en heures, avec la date de fin qui en résulte ; (2) Device limit, 1 par défaut ; vide = illimité.')}
  ${CREATED_STEP}

  <h2>2. Ce que voit le client</h2>
  ${fig('example-portal-subscription.png', 'License Details du portail client pour une Subscription : type 1, Expires On avec les jours restants 2, Activate License 3 ; clé masquée', 'Portail client : (1) type Subscription, (2) Expires On avec les jours restants, (3) Activate License.')}
  ${fig('example-portal-subscription-expired.png', 'License Details du portail client pour une Subscription terminée : statut Expired 1 et Expires On (Expired) 2 ; clé masquée', 'Non renouvelée : (1) statut Expired, (2) Expires On marqué (Expired).')}
  ${CUSTOMER_LINK}

  <h2>3. Ce qui se passe ensuite</h2>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>Ce qu’affiche l’app</th></tr></thead>
    <tbody>
      <tr><td>Pendant la période</td><td>${status('VALID', 'ok')} / ${status('VALID (AUTO)', 'ok')}</td></tr>
      <tr><td>Quelques jours avant la fin</td><td>Une fenêtre <strong>Subscription ending soon</strong>, et au démarrage ${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}. Le tableau de bord la compte sous <strong>Expiring Soon</strong>.</td></tr>
      <tr><td>Le vendeur repousse la date de fin (<strong>Extend subscription</strong>, ou Duration dans Edit License)</td><td>La nouvelle date arrive dans l’app à sa prochaine vérification en ligne ; pas de nouveau fichier.</td></tr>
      <tr><td>L’heure de fin passe sans renouvellement</td><td>${status('EXPIRED', 'bad')} en une minute environ sur une app Online ouverte ; au démarrage si elle était fermée.</td></tr>
      <tr><td>Online : un deuxième PC alors que la Device limit est atteinte</td><td>${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td></tr>
      <tr><td>Une licence Offline sur un nouveau PC sans internet (premier lancement)</td><td>${status('INVALID', 'bad')} ${said('Unable to reach the licensing server. Please check your internet connection and try again.')} — Connectez-vous une fois : la première activation sur chaque PC configure la licence. Ensuite, elle fonctionne sans internet.</td></tr>
      <tr><td>Offline : plus de PC que la Device limit</td><td>${status('VALID', 'ok')} — LicenPro ne compte pas les PC d’une licence Offline. Choisissez Online si la limite est importante.</td></tr>
      <tr><td>Subscription Offline sans internet</td><td>Fonctionne jusqu’à la date de fin inscrite dans son fichier ; les renouvellements et les révocations prennent effet la prochaine fois que l’app démarre ou valide avec internet.</td></tr>
    </tbody>
  </table>
  ${RUNNING_SHARED}

  <h2>4. La gérer (vendeur)</h2>
  <p>La page de la licence fonctionne comme celle de Perpetual : la clé et les appareils dans <strong>Overview</strong>, chaque PC dans <strong>Activations</strong> avec <strong>Deactivate</strong>. Pour renouveler, cliquez sur <strong>Extend subscription</strong> : ajoutez des jours ou choisissez la nouvelle date de fin. Vous pouvez aussi changer <strong>Duration</strong> dans <strong>Edit License</strong>.</p>
  ${fig('vendor-activations-tab.png', 'Onglet Activations de la licence du vendeur avec Deactivate repéré ; appareil, utilisateur et IP masqués', 'Onglet Activations : (2) Deactivate un PC pour libérer son emplacement.')}
  ${DEV_LINKS('<a href="/sdk/offline-grace" class="integration-card"><i class="ki-outline ki-wifi-square"></i><h4>Offline &amp; grace</h4><p>Renouvellements, check-in et jours de grâce</p></a>')}
`;

/* ------------------------------------------------------------------- Floating */

export const FLOATING = `<header class="help-page-header">
    <h1>Licence Floating</h1>
    <p class="lead">Une équipe partage un certain nombre de sièges. Celui qui ouvre l’app prend un siège ; fermer l’app le rend immédiatement. N’importe quel PC peut l’utiliser, mais seulement autant en même temps qu’il y a de sièges. Floating est toujours Online.</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-people"></i><h4>Sièges partagés</h4><p>Max Users = combien en même temps.</p></div>
    <div class="integration-card"><i class="ki-outline ki-time"></i><h4>Le siège suit l’app</h4><p>Libéré à la fermeture ; environ 3 minutes après un plantage.</p></div>
    <div class="integration-card"><i class="ki-outline ki-wifi"></i><h4>Toujours en ligne</h4><p>Il n’existe pas de Floating hors ligne.</p></div>
  </div>
  ${SEATS_TABLE}
  ${MASKED}

  <h2>1. Créer la licence (vendeur)</h2>
  ${PRO_PLAN}
  ${fig('license-type-floating.png', 'Generate License, étape License Type avec la carte Floating repérée', 'Étape 1 — License Type : choisissez Floating.')}
  <p><strong>Étape 2 — Activation :</strong> gardez <strong>Online</strong>. Floating n’a pas de mode hors ligne.</p>
  ${BASIC_INFO_STEP('Pour Floating, le client est obligatoire.')}
  ${fig('vendor-details-floating.png', 'Generate License, étape Details pour Floating : Optional Expiration 1 et Max Users 2', 'Étape 4 — Details : (1) date de fin facultative, (2) Max Users — le nombre de sièges.')}
  ${CREATED_STEP}

  <h2>2. Ce que voit le client</h2>
  ${fig('example-portal-floating.png', 'License Details du portail client pour une licence Floating : type 1 et Expires On N/A 2 ; clé masquée', 'Portail client : (1) type Floating, (2) pas de date de fin.')}
  ${CUSTOMER_LINK}

  <h2>3. Ce qui se passe ensuite (un siège, deux PC)</h2>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>Ce qu’affiche l’app</th></tr></thead>
    <tbody>
      <tr><td>PC 1 ouvre l’app</td><td>${status('VALID', 'ok')} ; le siège est pris (1/1).</td></tr>
      <tr><td>PC 2 ouvre l’app pendant que PC 1 l’a ouverte</td><td>${status('INVALID', 'bad')} ${said('All seats of this license are in use. Close the app on another device and try again.')}</td></tr>
      <tr><td>PC 1 ferme l’app normalement</td><td>Le siège est libre immédiatement ; PC 2 valide → ${status('VALID', 'ok')}.</td></tr>
      <tr><td>PC 1 plante (coupure de courant, app arrêtée de force)</td><td>Le siège reste occupé environ 3 minutes, puis est libéré.</td></tr>
      <tr><td>Le vendeur clique sur <strong>Disconnect</strong></td><td>${status('SESSION ENDED', 'warn')} ${said('This session was ended from the LicenPro dashboard and its seat was released. Validate the license again to take a free seat.')}</td></tr>
      <tr><td>Le vendeur bloque le PC</td><td>${status('BLOCKED', 'bad')} ${said('This device has been blocked from using this license. Contact your product owner or support.')} Une nouvelle validation affiche ${status('INVALID', 'bad')} avec la même phrase jusqu’au déblocage.</td></tr>
    </tbody>
  </table>
  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Un PC qui perd internet</span>
      <p>Un PC qui perd sa connexion affiche ${status('VALID — offline, retrying', 'warn')}. Après environ 3 minutes, le serveur libère son siège et un autre PC peut le prendre. Les applications construites avec <code>LicenPro.SDK</code> 1.15.0 ou plus récent (BillCraft Desktop 1.6.0 et versions ultérieures) s’arrêtent alors au retour de la connexion et disent pourquoi, par exemple ${said('All concurrent seats for this license are in use. Close the application on another device and try again.')} Les applications plus anciennes restaient sur <em>offline, retrying</em> : mettez-les à jour.</p>
    </div>
  </div>
  ${RUNNING_SHARED}

  <h2>4. La gérer (vendeur)</h2>
  ${fig('walkthrough-floating-active-sessions.png', "Page d’une licence Floating, onglet Active Sessions avec une session active ; utilisateur, appareil, IP et clé masqués", 'Licenses → la licence → Active Sessions : qui occupe un siège en ce moment.')}
  ${fig('walkthrough-floating-session-details.png', 'Fenêtre Session Details avec les boutons Block floating device et Disconnect ; données personnelles masquées', "L’icône en forme d’œil sur une ligne → Session Details : Disconnect libère le siège maintenant (ce n’est pas une interdiction) ; Block floating device tient ce PC à l’écart.")}
  ${fig('walkthrough-floating-block-device.png', "Fenêtre Block floating device avec le motif et le bouton Block device and disconnect ; nom de l’appareil masqué", 'Block floating device. Les PC bloqués sont listés sur la page de la licence sous Blocked floating devices, avec Unblock.')}
  <p><strong>Sièges :</strong> Edit License → augmentez <strong>Max Users</strong> et un autre PC peut rejoindre immédiatement. Impossible de descendre en dessous des sièges utilisés : ${said("The license wasn't saved — Max active users cannot be lower than the current seat usage (2).")}</p>

  <h3>Questions fréquentes des clients</h3>
  <ul>
    <li><strong>« Il est indiqué que tous les sièges sont utilisés, mais personne ne travaille. »</strong> Un PC qui a planté garde son siège environ 3 minutes. Attendez et réessayez, ou demandez au vendeur de faire Disconnect sur la session restée ouverte.</li>
    <li><strong>« Mon app affiche soudain SESSION ENDED. »</strong> Le vendeur a terminé votre session. Cliquez sur <strong>Validate License</strong> pour prendre un siège libre.</li>
    <li><strong>« Puis-je l’utiliser sans internet ? »</strong> Non. Un siège Floating est une connexion active.</li>
  </ul>
  ${DEV_LINKS('<a href="/concurrent-license" class="integration-card"><i class="ki-outline ki-users"></i><h4>Concurrent</h4><p>Sièges occupés par des PC</p></a>')}
`;

/* ----------------------------------------------------------------- Concurrent */

export const CONCURRENT = `<header class="help-page-header">
    <h1>Licence Concurrent</h1>
    <p class="lead">Un nombre fixe de PC peut utiliser la licence. Chaque PC prend un siège la première fois qu’il valide et le garde — <strong>fermer l’app ne rend pas le siège</strong>. Pour donner un siège à un autre PC, le vendeur désactive l’ancien.</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-screen"></i><h4>Siège = PC</h4><p>Max Users = combien de PC.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-cross"></i><h4>Libéré par le vendeur</h4><p>Deactivate dans l’onglet Activations.</p></div>
    <div class="integration-card"><i class="ki-outline ki-wifi"></i><h4>Plutôt Online</h4><p>Offline a une limite : voir la partie 4.</p></div>
  </div>
  ${SEATS_TABLE}
  ${MASKED}

  <h2>1. Créer la licence (vendeur)</h2>
  ${PRO_PLAN}
  ${fig('license-type-concurrent.png', 'Generate License, étape License Type avec la carte Concurrent repérée', "Étape 1 — License Type : choisissez Concurrent. (Le texte de la carte dit qu’un siège est libéré à la fermeture de l’app ; en pratique, c’est le vendeur qui le libère.)")}
  ${ACTIVATION_STEP}
  ${BASIC_INFO_STEP('Pour Concurrent, le client est obligatoire.')}
  ${fig('vendor-details-concurrent.png', 'Generate License, étape Details pour Concurrent avec Max Users repéré 1', 'Étape 4 — Details : (1) Max Users — le nombre de PC.')}
  ${CREATED_STEP}

  <h2>2. Ce que voit le client</h2>
  ${fig('example-portal-concurrent-revoked.png', 'License Details du portail client pour une licence Concurrent révoquée : statut 1 et type 2 ; clé masquée', 'Portail client : (2) type Concurrent. Cette licence de test a été révoquée ; (1) indique donc Revoked.')}
  ${CUSTOMER_LINK}

  <h2>3. Ce qui se passe ensuite (un siège, deux PC)</h2>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>Ce qu’affiche l’app</th></tr></thead>
    <tbody>
      <tr><td>PC 1 valide</td><td>${status('VALID', 'ok')} ; PC 1 est activé et occupe le siège (1/1).</td></tr>
      <tr><td>PC 2 valide</td><td>${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td></tr>
      <tr><td>PC 1 ferme l’app</td><td>Rien ne change : PC 1 garde le siège.</td></tr>
      <tr><td>Le vendeur désactive PC 1</td><td>PC 2 valide → ${status('VALID', 'ok')}.</td></tr>
      <tr><td>Le vendeur clique sur <strong>Disconnect</strong> sur une session en cours</td><td>${status('SESSION ENDED', 'warn')} ${said('This session was ended from the LicenPro dashboard. Validate the license again to reconnect.')} Le PC garde son siège.</td></tr>
      <tr><td>Concurrent Offline sur un nouveau PC sans internet</td><td>${status('INVALID', 'bad')} ${said('Unable to reach the licensing server. Please check your internet connection and try again.')} — connectez-vous pour activer. Pour les démarrages suivants sans internet, voir <a class="doc-inline-link" href="/concurrent-license#offline">Concurrent Offline</a>.</td></tr>
    </tbody>
  </table>
  ${fig('example-app-revoked.png', "BillCraft Desktop affichant REVOKED sur une licence Concurrent en cours d’exécution ; clé masquée", "Une révocation atteint une app Concurrent en cours d’exécution en une minute environ : REVOKED (repère 4).")}
  ${RUNNING_SHARED}

  <h2>4. La gérer (vendeur)</h2>
  ${fig('vendor-activations-tab.png', 'Onglet Activations de la licence du vendeur avec le bouton Deactivate repéré 2 ; appareil, utilisateur et IP masqués', "Licenses → la licence → Activations : (2) Deactivate le PC qui n’a plus besoin du siège.")}
  <div id="offline" class="help-callout warning">
    <i class="ki-outline ki-wifi-square"></i>
    <div>
      <span class="callout-title">Concurrent Offline : démarrer sans internet</span>
      <p>Chaque PC a besoin d’internet la première fois. Ensuite, pour ce type, <code>ValidateAsync</code> <strong>contacte quand même le serveur à chaque démarrage</strong>, et sans internet il répond ${status('INVALID', 'bad')}. Pour démarrer sans internet, votre app doit appeler <code>ValidateOfflineAsync</code> quand le serveur est injoignable. BillCraft Desktop ne le fait pas : il a donc besoin d’internet à chaque démarrage. Perpetual, Trial, Subscription et Node-Locked n’ont pas cette limite.</p>
    </div>
  </div>
  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Concurrent Offline compte quand même les sièges</span>
      <p>Une licence Concurrent Offline réserve un siège dès sa première activation, comme la version Online. La liste des licences peut afficher son mode <em>Online</em>, car cette activation se fait en ligne ; le fichier de licence et l’app indiquent <em>Offline</em>. Le tableau de l’étape Activation indique « Device limit : Not enforced » pour Offline — pour Concurrent, elle est appliquée.</p>
    </div>
  </div>

  <h3>Questions fréquentes des clients</h3>
  <ul>
    <li><strong>« J’ai fermé l’app sur mon ancien PC, mais le nouveau est toujours refusé. »</strong> Un siège Concurrent appartient au PC, pas à l’app ouverte. Demandez à votre vendeur de désactiver l’ancien PC.</li>
    <li><strong>« Mon app affiche SESSION ENDED. »</strong> Le vendeur a terminé la session ; votre PC garde son siège. Cliquez de nouveau sur <strong>Validate License</strong>.</li>
    <li><strong>« Puis-je travailler hors ligne ? »</strong> Pendant que l’app est ouverte, oui. Pour démarrer l’app sans internet, la licence doit être Offline et l’app doit le permettre : demandez à votre vendeur.</li>
    <li><strong>« Ma deuxième application affiche Invalid session token. »</strong> La licence est Online : elle permet une seule application en cours par PC. Demandez à votre éditeur une licence adaptée à une suite (<a class="doc-inline-link" href="/concurrent-license#suites">Concurrent, Offline</a>).</li>
  </ul>

  <h2 id="suites">5. Suites : plusieurs applications d’un produit sur un même PC</h2>
  <p>Une suite, ce sont deux applications ou plus du même produit qu’un client utilise en même temps sur un PC, avec une seule licence.</p>
  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Une licence Online ne convient pas à une suite</span>
      <p>Une licence Online garde une seule session par PC. Tant que la première application tourne, la deuxième sur ce PC est refusée : ${said('Invalid session token. Reconnect to start a new session.')} (<code>InvalidSessionToken</code>).</p>
    </div>
  </div>
  <p>Utilisez une licence <strong>Concurrent</strong> en mode <strong>Offline</strong>, avec l’<strong>Offline check-in</strong> du produit activé :</p>
  <ol>
    <li><strong>Generate License</strong> : type <strong>Concurrent</strong>, Activation <strong>Offline</strong>, <strong>Max Users</strong> = le nombre de PC.</li>
    <li><strong>Products → your product → Settings → Working without internet</strong> : activez <strong>Require offline devices to check in</strong>, puis réglez <strong>Check in every</strong> et <strong>Grace period after a missed check-in</strong>. Un PC qui reste hors ligne plus longtemps s’arrête avec <code>CheckInRequired</code> jusqu’à ce qu’il se connecte une fois (<a class="doc-inline-link" href="/sdk/offline-grace">Hors ligne et délais de grâce</a>).</li>
    <li>Dans chaque application de la suite, validez avec <code>ValidateAsync</code> quand le serveur est joignable, et repliez-vous sur <code>ValidateOfflineAsync</code> quand il ne l’est pas, sur un PC déjà validé en ligne :</li>
  </ol>
  <pre><code>// At start-up, in every app of the suite
LicenseValidationResult result;
if (await ServerReachableAsync())                  // your own short check, for example an 8-second request
{
    result = await client.ValidateAsync();         // activates this PC once, gets renewals and suspensions
    if (result.IsValid) File.WriteAllText(activatedFlagPath, DateTime.UtcNow.ToString("O"));
}
else if (File.Exists(activatedFlagPath))           // this PC validated online before
{
    result = await client.ValidateOfflineAsync();  // no internet: checks the license file on this PC
}
else
{
    return;                                        // first start on this PC: it needs internet once
}</code></pre>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>Résultat</th></tr></thead>
    <tbody>
      <tr><td>Un PC de plus que Max Users</td><td>Refusé : les sièges sont comptés.</td></tr>
      <tr><td>Deux applications de la suite sur un PC</td><td>Les deux tournent en même temps sur le siège unique du PC.</td></tr>
      <tr><td>Redémarrage sans internet</td><td>${status('VALID', 'ok')} grâce à <code>ValidateOfflineAsync</code>.</td></tr>
      <tr><td>L’éditeur renouvelle la licence</td><td>Les applications reçoivent la nouvelle date de fin à leur prochaine vérification en ligne, sans nouveau fichier de licence.</td></tr>
      <tr><td>L’éditeur suspend puis réactive la licence</td><td>${status('INVALID', 'bad')} à la prochaine vérification en ligne, puis de nouveau ${status('VALID', 'ok')}.</td></tr>
    </tbody>
  </table>
  <p>Testé sur le service en production le 2026-12-16 avec deux applications .NET : limite de sièges, deux applications sur un PC, redémarrage sans internet, renouvellement, suspension et réactivation.</p>
  ${DEV_LINKS('<a href="/floating-license" class="integration-card"><i class="ki-outline ki-people"></i><h4>Floating</h4><p>Le siège suit une app ouverte</p></a>')}
`;

/* ---------------------------------------------------------------- Node-Locked */

export const NODE_LOCKED = `<header class="help-page-header">
    <h1>Licence Node-Locked</h1>
    <p class="lead">La licence fonctionne sur <strong>un seul PC</strong>. La première fois que l’app valide, LicenPro enregistre l’empreinte matérielle de ce PC et y lie la licence. La même clé et le même fichier sont refusés sur tout autre PC. Choisissez <strong>Auto-bind</strong> (le premier PC est lié immédiatement) ou <strong>Product owner approval</strong> (vous approuvez chaque PC).</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-lock"></i><h4>Un seul PC</h4><p>Un fichier copié affiche WRONG DEVICE.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>Auto-bind ou approbation</h4><p>Choisi à la création.</p></div>
    <div class="integration-card"><i class="ki-outline ki-wifi"></i><h4>Offline</h4><p>Internet une fois, pour lier le PC.</p></div>
  </div>
  ${MASKED}

  <h2>1. Créer la licence (vendeur)</h2>
  ${PRO_PLAN}
  ${fig('license-type-node-locked.png', 'Generate License, étape License Type avec la carte Node-Locked repérée', 'Étape 1 — License Type : choisissez Node-Locked.')}
  ${ACTIVATION_STEP}
  <p><strong>Étape 3 — Basic Info :</strong> comme pour les autres types, mais vous choisissez le client dans la liste <strong>Enduser Customer</strong>. Elle affiche les utilisateurs du produit qui ont accès à cette release, et les clients qui ont déjà une licence pour cette release. Si elle indique <strong>No users assigned to this Software Release.</strong>, le client n’est pas encore dans la liste. Demandez-lui de créer un compte gratuit sur licenpro.tech avec son e-mail, puis créez une licence <strong>Trial</strong> pour cet e-mail et la même release : il apparaît alors comme <strong>License holder</strong>. Si le client est membre de votre institution, vous pouvez aussi l’ajouter sous <strong>Product → Users</strong> et lui donner la release dans <strong>Access Matrix</strong>.</p>
  ${fig('platform-create-license-step-details-binding.png', 'Generate License, étape Details avec Device binding mode : Auto-bind ou Product owner approval', "Étape 4 — Details : Device binding mode — Auto-bind ou Product owner approval.")}
  ${CREATED_STEP}

  <h2>2. Auto-bind</h2>
  <ol>
    <li><strong>PC 1</strong> valide → ${status('VALID', 'ok')}. La licence est maintenant liée à PC 1 ; Active Devices du portail l’affiche.</li>
    <li><strong>Le même fichier et la même clé sur PC 2</strong> → ${status('WRONG DEVICE', 'bad')} ${said('This license is bound to a different device.')}</li>
  </ol>
  ${fig('example-app-wrong-device.png', 'BillCraft Desktop sur un deuxième PC affichant WRONG DEVICE ; clé masquée', 'PC 2 avec une licence liée à un autre PC : WRONG DEVICE (repère 4).')}
  <p>Le vendeur voit tout de suite le PC refusé :</p>
  ${fig('vendor-nl-sharing-banner.png', 'Page de licence du vendeur avec la bannière Possible license sharing detected repérée 1', '(1) Possible license sharing detected — avec Review attempts.')}
  ${fig('vendor-nl-access-attempts.png', 'Onglet Access Attempts de la licence du vendeur avec un PC refusé repéré 1 ; appareil, hardware ID, e-mail et IP masqués', 'Onglet Access Attempts : (1) le PC refusé, combien de fois il a essayé et quand. Mark reviewed une fois traité.')}

  <p>Un nouveau PC pour le client ? Voir <a class="doc-inline-link" href="/node-locked-license#move">5. Déplacer la licence vers un autre PC</a>.</p>

  <h2>3. Product owner approval</h2>
  ${fig('walkthrough-nl-awaiting-first-activation.png', 'Onglet Device Binding : Pending Activation, Awaiting First Activation', "Avant qu’un PC ne valide : Awaiting First Activation.")}
  <ol>
    <li><strong>PC 1</strong> valide → ${status('PENDING APPROVAL', 'warn')} ${said('This device is pending approval by the vendor of this license. Validate again after the vendor approves it.')}</li>
    <li><strong>Vendeur :</strong> Device Binding affiche <strong>Device Awaiting Approval</strong> avec <strong>Approve Device</strong> et <strong>Reject</strong>.</li>
  </ol>
  ${fig('walkthrough-nl-awaiting-approval.png', 'Onglet Device Binding : Device Awaiting Approval avec les boutons Approve Device et Reject ; données personnelles masquées', 'Un PC demande à être lié.')}
  <ol start="3">
    <li><strong>Approve</strong> → le client valide de nouveau → ${status('VALID', 'ok')}.</li>
    <li><strong>Reject</strong> → le PC affiche ${status('REJECTED', 'bad')} ${said('The vendor rejected this device for this license. Contact the vendor if you need to use it here.')}</li>
  </ol>
  ${fig('walkthrough-nl-device-rejected.png', 'Onglet Device Binding : A device was rejected, bouton Allow requests again', 'Après un refus. Allow requests again permet à un PC de faire une nouvelle demande.')}
  <p>Un refus ne concerne que ce PC. Pendant qu’un PC attend, un autre PC qui essaie reçoit aussi l’indication d’attendre ; seul le premier figure dans votre liste.</p>

  <h2>4. Offline (internet une fois)</h2>
  <ol>
    <li>Créez-la avec l’Activation <strong>Offline</strong>.</li>
    <li><strong>PC 1, avec internet une fois :</strong> il valide → ${status('VALID', 'ok')}. Cela lie le PC et enregistre une copie protégée à côté de l’app.</li>
    <li><strong>Sans internet :</strong> l’app s’ouvre avec ${status('VALID (AUTO)', 'ok')} ; Validate from Cache et une nouvelle validation du fichier fonctionnent aussi.</li>
    <li><strong>Un autre PC</strong> avec le même fichier → ${status('WRONG DEVICE', 'bad')} ; un dossier d’app copié ne fonctionne pas non plus. Si ce PC n’a pas internet, il affiche ${status('INVALID', 'bad')} ${said('Unable to reach the licensing server. Please check your internet connection and try again.')}</li>
  </ol>
  <p>Une révocation ou un blocage atteint un PC Offline la prochaine fois que l’app démarre ou valide avec internet. Utilisez Online si vous devez pouvoir arrêter l’app ; avec 0 <strong>days without internet</strong>, elle ne s’ouvre jamais sans le serveur.</p>

  <h2 id="move">5. Déplacer la licence vers un autre PC</h2>
  <p>Quand le client remplace un PC, la licence peut le suivre. Il y a deux façons : le client lance le déplacement depuis l’app et vous l’approuvez, ou vous déliez vous-même l’ancien PC.</p>

  <h3>Le client la déplace depuis l’app (vous approuvez)</h3>
  ${fig('move-window.png', "Fenêtre Move license de BillCraft : partie 1 sur l’ancien appareil 1, partie 2 sur le nouvel appareil 2, encadré Important 3", 'La fenêtre Move license dans BillCraft Desktop : (1) sur le PC où se trouve la licence maintenant, (2) sur le nouveau PC, (3) ce que le client doit savoir.')}
  <ol>
    <li><strong>Ancien PC</strong> (la licence y est liée) : le client ouvre <strong>Move license to another device…</strong>, saisit un motif (facultatif) et clique sur <strong>Get transfer code</strong>. Le code fonctionne pendant <strong>24 heures</strong>. Seul le PC auquel la licence est liée peut le demander, et uniquement pour une licence Node-Locked.</li>
    <li><strong>Nouveau PC :</strong> le client saisit le code dans <strong>Transfer code from the old device</strong> et clique sur <strong>Move license here</strong>. L’app répond ${said("Waiting for the product owner's approval. Try again after they approve moving the license to this device.")} La licence fonctionne toujours sur l’ancien PC.</li>
    <li><strong>Vous</strong> recevez une notification, et la page de la licence affiche <strong>Device move requests</strong> avec From, To, l’heure et le motif. Cliquez sur <strong>Approve move</strong>, ou sur <strong>Decline</strong> avec un motif facultatif que le client voit. Une demande attend jusqu’à <strong>7 jours</strong>.</li>
  </ol>
  ${fig('move-requests-card.png', "Page de licence avec la carte Device move requests : la demande 1 et Approve move et Decline 2 ; clé, e-mail et noms d’appareils masqués", "Licenses → la licence : (1) la demande de déplacement ouverte, (2) Approve move ou Decline.")}
  <ol start="4">
    <li><strong>Nouveau PC :</strong> le client clique de nouveau sur le bouton (<strong>Check again</strong>). La licence se déplace : l’app reçoit <strong>un fichier de licence pour ce PC</strong> (SDK 1.16.1 et plus récent), l’enregistre et valide avec lui → ${status('VALID', 'ok')}.</li>
    <li><strong>Ancien PC :</strong> une app Online ouverte affiche ${status('DEACTIVATED', 'bad')} en une minute environ. Au démarrage suivant, elle affiche ${status('WRONG DEVICE', 'bad')} ${said('This license is bound to a different device.')}</li>
  </ol>
  ${fig('move-old-device-after.png', "BillCraft sur l’ancien PC après le déplacement : WRONG DEVICE 1 et le bouton Move license 2 ; clé et utilisateur Windows masqués", "L’ancien PC après le déplacement : (1) WRONG DEVICE, (2) le bouton qui lance un déplacement.")}

  <h4>Limites</h4>
  <ul>
    <li><strong>3 déplacements</strong> par licence et par an, et <strong>30 jours</strong> entre deux déplacements.</li>
    <li>Un seul déplacement ouvert à la fois ; pour le fermer, utilisez <strong>Decline</strong> sur la page de la licence, ou votre app l’annule avec <code>CancelTransferAsync</code> (BillCraft n’a pas de bouton pour cela).</li>
    <li>Si la licence change de PC entre-temps (par exemple si vous la déliez), la demande ne peut plus être approuvée.</li>
  </ul>

  <h4>Ce que le client peut voir pendant un déplacement</h4>
  <table class="doc-table">
    <thead><tr><th>Message</th><th>Signification</th></tr></thead>
    <tbody>
      <tr><td>${said('Code ready. This device keeps the license until the product owner approves the move.')}</td><td>L’ancien PC a reçu un code (affiché avec son heure d’expiration).</td></tr>
      <tr><td>${said("Waiting for the product owner's approval. Try again after they approve moving the license to this device.")}</td><td>Le code est valide ; vous n’avez pas encore décidé.</td></tr>
      <tr><td>${said('The license moved to this device. Close this window to validate it here.')}</td><td>Approuvé : le nouveau PC a la licence et son fichier.</td></tr>
      <tr><td>${said('The product owner declined moving this license to this device.')}</td><td>Vous avez refusé ; votre motif est ajouté après « Reason: ».</td></tr>
      <tr><td>${said('A move can only be requested from the device this license is bound to.')}</td><td>Le code a été demandé sur un PC qui n’a pas la licence.</td></tr>
      <tr><td>${said('Only Node-Locked licenses can be moved to another device.')}</td><td>Les autres types n’utilisent pas les déplacements.</td></tr>
      <tr><td>${said("A move of this license to another device is already waiting for the product owner's approval.")}</td><td>Approuvez, refusez ou annulez d’abord la demande ouverte.</td></tr>
      <tr><td>${said('This transfer code is waiting for approval for another device.')}</td><td>Le code a déjà été saisi sur un autre PC.</td></tr>
      <tr><td>${said('Transfer is not pending. Status: Expired')}</td><td>Plus de 7 jours se sont écoulés. Demandez un nouveau code sur l’ancien PC. (Vous voyez ${said('This request waited too long for approval. Ask the customer to request the move again.')})</td></tr>
      <tr><td>${said('Maximum transfers (3) reached for this year')} / ${said('Transfer cooldown period active. Next transfer available after 2026-12-21')}</td><td>La limite annuelle ou le délai de 30 jours s’applique.</td></tr>
    </tbody>
  </table>

  <h3>Vous déliez l’ancien PC</h3>
  <ol>
    <li>Page de la licence → <strong>Unbind device</strong> → <strong>Device unbound</strong>. L’ancien PC perd l’accès : une app Online ouverte affiche ${status('DEACTIVATED', 'bad')} à sa prochaine vérification. Une app Offline qui reste sans internet continue de fonctionner.</li>
    <li><strong>Nouveau PC :</strong> il valide avec la clé de licence et un fichier de licence téléchargé <strong>maintenant</strong> depuis le portail → ${status('VALID', 'ok')}. Il est maintenant le PC lié.</li>
  </ol>
  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Délier avant que le nouveau PC valide</span>
      <p>Avec Auto-bind, le premier PC qui valide après un unbind prend la licence. Demandez d’abord au client de fermer l’app sur l’ancien PC.</p>
    </div>
  </div>
  <p>Pour les développeurs : <a class="doc-inline-link" href="/sdk/move-license">Ajouter « Move license » à votre app</a>.</p>

  <h2>6. La gérer (vendeur)</h2>
  ${fig('platform-node-locked-device-binding.png', "Onglet Device Binding avec l’appareil lié et son historique d’activation ; données personnelles masquées", "Onglet Device Binding : le PC lié, son système d’exploitation et son historique. Pour délier ou déplacer la licence, utilisez la carte <strong>Transfer</strong> dans <strong>Overview</strong>.")}
  <table class="doc-table">
    <thead><tr><th>Action du vendeur</th><th>Une app Online ouverte (en une minute environ)</th><th>Annuler</th></tr></thead>
    <tbody>
      <tr><td><strong>Revoke License</strong> (saisir le nom de la licence pour confirmer)</td><td>${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')}</td><td>Impossible : émettez une nouvelle licence.</td></tr>
      <tr><td>Barre latérale <strong>Activations</strong> → <strong>View Details</strong> (icône en forme de flèche) → <strong>Block Device</strong> (arrête toutes les licences sur ce PC)</td><td>${status('BLOCKED', 'bad')}</td><td><strong>Remove Block</strong> ; validez de nouveau → ${status('VALID', 'ok')}</td></tr>
      <tr><td><strong>Unbind device</strong></td><td>${status('DEACTIVATED', 'bad')}</td><td>Le prochain PC qui valide se lie (ou demande l’approbation).</td></tr>
    </tbody>
  </table>
  ${DEV_LINKS('<a href="/perpetual-license" class="integration-card"><i class="ki-outline ki-key"></i><h4>Perpetual</h4><p>Un paiement, tout PC jusqu’à la limite</p></a>')}
`;
