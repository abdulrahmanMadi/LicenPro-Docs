import type { DocTopic } from '../doc-topic.types';

const L = (path: string, label: string) => `<a class="doc-inline-link" href="${path}">${label}</a>`;

/** One route: method badge, path, and a short explanation. */
const EP = (method: 'GET' | 'POST' | 'PUT' | 'DELETE', path: string, html: string) =>
  `<div class="api-endpoint"><div class="endpoint-header"><span class="method ${method.toLowerCase()}">${method}</span><code class="path">${path}</code></div>
      ${html}</div>`;

const HOST = 'https://licenpro.runasp.net';
const API_BASE = `${HOST}/api`;

export const API_TOPICS_FR: Record<string, DocTopic> = {
  'auth-users': {
    title: 'Connexion et utilisateurs',
    lead: 'Comment se connecter aux routes de gestion, et qui peut appeler quoi.',
    body: `
      <p>URL de base : <code>${API_BASE}</code>. Les chemins ne tiennent pas compte des majuscules.</p>
      <h2>Deux façons d’appeler l’API</h2>
      <ul>
        <li><strong>Votre application</strong> envoie une <strong>clé API</strong> dans l’en-tête <code>X-API-KEY</code>. Elle fonctionne seulement sur les routes que le SDK utilise (validation, activation, sessions, crédits, essais, mises à jour, déplacements, journaux de l’application, utilisation de l’IA).</li>
        <li><strong>Une personne</strong> qui utilise le tableau de bord envoie un <strong>jeton de connexion</strong> : <code>Authorization: Bearer &lt;token&gt;</code>. Toutes les routes de gestion (produits, licences, institutions) le demandent. Une clé API n’y fonctionne pas.</li>
      </ul>
      <h2>Routes de connexion</h2>
      <ul>
        <li><code>POST /api/auth/login</code> — JSON <code>email</code>, <code>password</code>, <code>recaptchaToken</code>. La page de connexion contient un reCAPTCHA : un script ne peut donc pas se connecter avec seulement un e-mail et un mot de passe. Les jetons de connexion durent 1 heure et les refresh tokens 30 jours.</li>
        <li><code>POST /api/auth/refresh-token</code> — JSON <code>refreshToken</code>. Renvoie un nouveau jeton et un nouveau refresh token. Chaque refresh token ne sert qu’une fois : enregistrez toujours le nouveau.</li>
        <li><code>GET /api/auth/profile</code>, <code>PUT /api/auth/profile</code>, <code>POST /api/auth/change-password</code>, <code>POST /api/auth/logout</code>.</li>
      </ul>
      <h2>Utilisateurs</h2>
      <ul>
        <li><strong>Utilisateurs d’un produit</strong> — <code>GET</code> et <code>POST /api/Products/{id}/users</code>, <code>PUT .../users/{userId}/access</code>, <code>DELETE .../users/{userId}</code>.</li>
        <li><strong>Membres et invitations d’une institution</strong> — voir ${L('/api/organizations', 'API Institutions')}.</li>
        <li><strong>Préférences de notification</strong> — <code>GET</code> et <code>PUT /api/Notifications/preferences</code>.</li>
        <li><code>/api/Users</code> et <code>/api/roles</code> sont réservées à l’équipe LicenPro.</li>
      </ul>
      <h2>Limites</h2>
      <p>L’API accepte 100 requêtes par minute pour chaque adresse IP, et 6 appels par minute pour la connexion et <code>POST /api/Sessions/connect</code> ensemble. Au-delà, elle répond <code>429</code> avec un en-tête <code>Retry-After</code>.</p>
      <p>${L('/rsa-keys', 'Les clés : laquelle sert à quoi')} · ${L('/api/licenses', 'API Licences')}</p>
    `,
  },
  security: {
    title: 'Clés API et sécurité',
    lead: 'Créer et révoquer des clés API, voir vos propres connexions, et la route de clé que le SDK utilise.',
    body: `
      <p>Préfixe : <code>/api/security</code>.</p>
      <h2>Clés API (connexion requise)</h2>
      <ul>
        <li><code>GET /api/security/api-keys</code> — vos clés. La clé complète n’est plus jamais renvoyée.</li>
        <li><code>POST /api/security/api-keys</code> — <code>name</code>, et en option <code>description</code> et <code>expiresOn</code>. La nouvelle clé est dans <code>data.key</code>, cette seule fois.</li>
        <li><code>POST /api/security/api-keys/{id}/revoke</code> et <code>DELETE /api/security/api-keys/{id}</code> — la clé cesse de fonctionner immédiatement.</li>
      </ul>
      <h2>Vos propres connexions au tableau de bord (connexion requise)</h2>
      <p><code>GET /api/security/sessions</code>, <code>DELETE /api/security/sessions/{id}</code>, <code>DELETE /api/security/sessions</code> (ferme toutes les connexions sauf celle en cours ; ajoutez <code>?exceptCurrent=false</code> pour la fermer aussi). Les sessions des applications de vos clients sont sous <code>/api/Sessions</code>.</p>
      <h2>derive-key (sans connexion)</h2>
      <p><code>POST /api/security/derive-key</code> — JSON <code>licenseKey</code> et <code>saltBase64</code> (exactement 16 octets en Base64). Renvoie <code>data.derivedKey</code>. Le SDK l’utilise seulement pour ouvrir des fichiers protégés dans un ancien format ; vous l’appelez rarement vous-même.</p>
    `,
  },
  organizations: {
    title: 'API Institutions',
    lead: 'Les institutions, leurs membres, leurs invitations et leurs produits.',
    body: `
      <p>Préfixe : <code>/api/organizations</code>. Chaque route demande une connexion au tableau de bord.</p>
      <ul>
        <li><code>GET /api/organizations</code>, <code>GET /api/organizations/{id}</code> — les institutions dont vous faites partie.</li>
        <li><code>POST /api/organizations</code> — en créer une. <code>name</code> est obligatoire.</li>
        <li><code>POST /api/organizations/{id}/products</code> — assigner des produits. Corps : <code>{"productIds":["..."]}</code>. Vous devez être propriétaire du produit, et Owner, Admin ou Reseller Admin de l’institution. <code>DELETE .../products/{productId}</code> en retire un.</li>
        <li><code>POST /api/organizations/{id}/invitations</code> — inviter par e-mail (plan Pro). Corps : <code>email</code>, <code>role</code> (<code>Member</code>, <code>ProductOwner</code>, <code>Admin</code>, <code>ResellerAdmin</code> ; seul l’Owner peut donner les deux derniers, et un Product Owner peut donner seulement <code>Member</code>), et en option <code>customMessage</code>. Aussi <code>POST .../invitations/{invitationId}/resend</code> et <code>DELETE .../invitations/{invitationId}</code>.</li>
        <li>La personne invitée se connecte et appelle <code>GET /api/organizations/my-invitations</code>, puis <code>POST /api/organizations/my-invitations/{invitationId}/accept</code> ou <code>/decline</code>.</li>
        <li><code>GET /api/organizations/{id}/members</code>, <code>PUT .../members/{memberId}/role</code>, <code>DELETE .../members/{memberId}</code>.</li>
      </ul>
      <p>${L('/guides/platform/organizations', 'Guide Institutions')}</p>
    `,
  },
  catalog: {
    title: 'Produits, versions, fonctionnalités et droits',
    lead: 'Tout ce que vous définissez avant de créer une licence.',
    body: `
      <p>Chaque route demande une connexion au tableau de bord.</p>
      <h2>Produits et clés RSA</h2>
      <ul>
        <li><code>GET /api/Products</code> ; <code>POST /api/Products</code> en <code>multipart/form-data</code> (<code>name</code> obligatoire, <code>initialVersion</code>).</li>
        <li><code>GET /api/Products/{id}/keys/status</code> — <code>hasKeys</code> et <code>keysGeneratedOn</code>.</li>
        <li><code>GET /api/Products/{id}/keys/public</code> — JSON avec <code>publicKey</code> (PEM) et <code>publicKeyBase64</code> ; <code>.../public/download</code> donne un fichier. Seul le propriétaire du produit peut la lire. Intégrez la clé à votre application : l’application ne la télécharge pas.</li>
        <li><code>POST /api/Products/{id}/keys/generate</code> — crée la paire de clés (propriétaire du produit uniquement). Un nouveau produit en a déjà une, et un produit qui a déjà des clés reçoit <code>400</code> : pour les remplacer, ouvrez un ticket de support (${L('/rsa-keys#replace-keys', 'Remplacer les clés')}).</li>
      </ul>
      <h2>Versions</h2>
      <p><code>GET /api/software-releases/product/{productId}</code>, <code>POST /api/software-releases</code> (<code>productId</code>, <code>versionNumber</code>), <code>POST /api/software-releases/{id}/publish</code>.</p>
      <h2>Fonctionnalités et jeux de droits</h2>
      <p><code>GET /api/Features/product/{productId}</code>, <code>POST /api/Features</code> (<code>name</code>, <code>productId</code>), <code>PUT</code> et <code>DELETE /api/Features/{id}</code>.</p>
      <p><code>GET /api/entitlement-sets?productId=</code>, <code>POST /api/entitlement-sets</code> (<code>name</code>, <code>productId</code>, <code>featureIds</code>), <code>PUT</code> et <code>DELETE /api/entitlement-sets/{id}</code>.</p>
      <p>${L('/guides/platform/products', 'Guide Produits')} · ${L('/rsa-keys', 'Clés RSA')} · ${L('/guides/platform/features-entitlements', 'Fonctionnalités et droits')}</p>
    `,
  },
  licenses: {
    title: 'API Licences',
    lead: 'Valider une licence depuis une application avec une clé API, et gérer les licences avec une connexion au tableau de bord.',
    body: `
      <div class="help-callout info"><i class="ki-outline ki-key"></i><div>
        <span class="callout-title">Clé API</span>
        <p>Les routes de validation demandent <code>X-API-KEY: &lt;your API key&gt;</code> (l’ancienne forme <code>Authorization: X-API-KEY &lt;key&gt;</code> fonctionne aussi). Créez la clé dans Settings → API keys. Elle doit appartenir à un compte qui gère le produit de la licence ; sinon la réponse est <code>403 ApiKeyNotForProduct</code>.</p>
      </div></div>
      <p>Préfixe : <code>/api/Licenses</code>. Exemple : <code>${HOST}/api/Licenses/validate</code>. Le SDK appelle le premier groupe pour vous.</p>

      <h2>Depuis votre application</h2>
      ${EP('POST', '/api/Licenses/validate', `<p>Vérifie une licence en ligne. Demande <code>X-API-KEY</code>. <code>multipart/form-data</code> avec <code>licenseKey</code> et <code>validationParams</code>, un objet JSON envoyé comme texte. Ses noms tiennent compte des majuscules et chaque valeur est du texte : <code>{"HardwareId":"...","IssuedTo":"...","UserName":"...","DeviceName":"..."}</code>. Node-Locked demande <code>HardwareId</code> et <code>IssuedTo</code> ; une licence Perpetual en ligne avec un client demande <code>UserName</code>.</p>
      <p>En cas de succès : <code>200</code> avec <code>data.isValid</code>, <code>status</code>, <code>type</code> et <code>expiresOn</code>. Un refus contient un <code>errorCode</code> : <code>404 LicenseNotFound</code> ; <code>403 DeviceBlocked</code>, <code>HardwareMismatch</code>, <code>CredentialMismatch</code> ; <code>400 LicenseExpired</code>, <code>LicenseInvalid</code> (révoquée), <code>BindingPending</code>, <code>BindingRejected</code>, et d’autres.</p>
      <p>Cet appel ne prend pas de siège Floating ou Concurrent ; <code>POST /api/Activations</code> et <code>POST /api/Sessions/connect</code> en prennent un. Mais le premier appel pour une licence Node-Locked ou un essai <strong>lie la licence au <code>HardwareId</code> que vous envoyez</strong> : ne testez donc jamais avec un identifiant inventé.</p>`)}
      ${EP('GET', '/api/Licenses/validate/{licenseKey}', `<p>Vérification rapide avec <code>X-API-KEY</code>. Elle répond <code>200</code> même pour une licence refusée : lisez <code>data.isValid</code> et <code>data.message</code>. Elle ne peut vérifier ni un appareil ni un client ; ne l’utilisez donc pas pour les licences Node-Locked ni pour une licence Perpetual en ligne avec un client : elles sont toujours refusées.</p>`)}
      ${EP('GET', '/api/Licenses/status/{licenseKey}', `<p>Sans connexion et sans clé API : la clé de licence suffit. Toujours <code>200</code>. Lisez <code>data.isValid</code>, pas seulement <code>data.status</code>. Une clé inconnue donne <code>data: null</code> ; un appareil bloqué (<code>?hardwareId=</code> en option) donne <code>data.status: "DeviceBlocked"</code>.</p>`)}
      ${EP('POST', '/api/Licenses/refresh/{licenseKey}', `<p>La même réponse que la route de statut. Elle ne crée pas de nouveau fichier de licence et ne change pas la licence.</p>`)}
      ${EP('GET', '/api/Licenses/{licenseKey}/activations', `<p>Les appareils qui utilisent cette clé de licence. Sans connexion.</p>`)}

      <h2>Depuis le tableau de bord (connexion requise)</h2>
      ${EP('GET', '/api/Licenses', `<p>Les licences des produits que vous gérez, par pages. Requête : <code>pageNumber</code>, <code>pageSize</code>, <code>search</code>, <code>status</code> (0 Valid, 1 Revoked, 2 Expired, 3 Invalid) et <code>type</code> (0 Perpetual, 1 Concurrent, 2 Node-Locked, 3 Subscription, 4 Floating, 5 Trial, 6 Credit-Based, 7 Usage-Based). Utilisez les numéros.</p>`)}
      ${EP('GET', '/api/Licenses/{id}', `<p>Une licence, par son id.</p>`)}
      ${EP('POST', '/api/Licenses', `<p>Créer une licence. Corps JSON :</p>
      <ul>
        <li><code>name</code> et <code>type</code> : <code>Perpetual</code>, <code>Trial</code>, <code>Subscription</code>, <code>NodeLocked</code>, <code>Floating</code>, <code>Concurrent</code>, <code>MeteredToken</code> (Credit-Based) ou <code>MeteredCount</code> (Usage-Based). Tous les types sauf Perpetual et Trial demandent le plan Pro.</li>
        <li><code>issuedTo</code> — le client. Obligatoire, sauf pour Perpetual. Pour NodeLocked, ce doit être un utilisateur du produit ou une personne qui a déjà une licence pour ce produit, avec accès à une des versions choisies. Ce ne peut pas être le propriétaire du produit.</li>
        <li>Versions : <code>softwareReleaseId</code> ou <code>softwareReleaseIds</code>, ou bien <code>accessAllReleasedProductVersions: true</code> avec <code>productId</code>.</li>
        <li><code>maxActiveUsersCount</code> — obligatoire pour Floating et Concurrent. Pour Perpetual (1 si vous ne l’indiquez pas), Trial et Subscription, c’est la limite d’appareils.</li>
        <li><code>initialMeterBalance</code> ou <code>meterPlanId</code> — obligatoire pour les deux types mesurés.</li>
        <li>En option : <code>expirationDate</code>, <code>subscriptionDuration</code> ou <code>trialPeriod</code> (jours), <code>hardwareBindingMode</code> (<code>AutoBind</code> ou <code>AdminApproval</code>), <code>requiresOnlineValidation</code>, <code>entitlementSetIds</code>, <code>notes</code>.</li>
      </ul>
      <p>Les nouveaux <code>licenseId</code> et <code>licenseKey</code> sont dans <code>data</code>. <code>409 ProductKeysMissing</code> veut dire que le produit n’a pas encore de clés RSA.</p>`)}
      ${EP('PUT', '/api/Licenses/{id}', `<p>Modifier une licence. <code>DELETE</code> sur le même chemin la supprime.</p>`)}
      ${EP('POST', '/api/Licenses/{id}/extend', `<p>Renouveler une licence Subscription. Corps : <code>additionalDays</code> ou <code>newExpiryUtc</code>.</p>`)}
      ${EP('POST', '/api/Licenses/{id}/revoke', `<p>Révoquer une licence.</p>`)}
      ${EP('GET', '/api/Licenses/{id}/download', `<p>Le fichier de licence signé, en octets. Pour les personnes qui gèrent la licence et pour le client à qui elle est attribuée. <code>POST /api/Licenses/{id}/generate-file</code> donne le même fichier.</p>`)}
      ${EP('GET', '/api/Licenses/pending-bindings', `<p>Les appareils Node-Locked qui attendent votre accord. Ensuite <code>POST /api/Licenses/{id}/confirm-binding</code>, <code>/reject-binding</code> ou <code>/reset-binding</code>.</p>`)}
      ${EP('GET', '/api/Licenses/{id}/access-attempts', `<p>Pour les personnes qui gèrent la licence. Liste les appareils refusés parce que la licence appartient à un autre appareil (Node-Locked, et essais utilisés sur un autre appareil), avec les deux identifiants matériels, l’adresse IP et le nombre de tentatives. <code>POST .../access-attempts/{attemptId}/acknowledge</code> en marque une comme vue.</p>`)}
      ${EP('GET', '/api/Licenses/my-licenses', `<p>Les licences attribuées à l’e-mail de l’utilisateur connecté.</p>`)}
      <p>${L('/guides/platform/licenses', 'Guide licences éditeur')} · ${L('/sdk/license-client', 'SDK LicenseClient')}</p>
    `,
  },
  'activations-sessions': {
    title: 'Activations et sessions',
    lead: 'Quels appareils utilisent une licence, et quelles applications sont ouvertes maintenant.',
    body: `
      <ul>
        <li><strong>Activation</strong> — un appareil utilise la licence. Les activations comptent les sièges de tous les types, sauf Floating et les deux types mesurés. Les sièges <strong>Concurrent</strong> sont aussi des activations.</li>
        <li><strong>Session</strong> — l’application est ouverte maintenant. Les sessions comptent les sièges des licences <strong>Floating</strong>.</li>
      </ul>
      <h2>Depuis votre application (clé API)</h2>
      <p>Le SDK le fait pour vous.</p>
      <ul>
        <li><code>POST /api/Activations</code> — <code>licenseKey</code>, <code>deviceName</code> et <code>hardwareId</code> (tous obligatoires). Une licence Node-Locked demande aussi <code>userName</code> : le client à qui elle est attribuée. <code>201</code> quand c’est fait ; <code>403 MaxActivationsReached</code> quand aucun siège n’est libre. <code>DELETE /api/Activations/current?licenseKey=&amp;hardwareId=</code> libère le siège.</li>
        <li><code>POST /api/Sessions/connect</code> — <code>licenseKey</code>, <code>hardwareId</code>, <code>userName</code>, <code>deviceName</code>. Renvoie <code>accessToken</code>, <code>sessionToken</code> et <code>heartbeatIntervalSeconds</code>. <code>403 MaxConcurrentSessionsReached</code> quand tous les sièges sont pris. Enregistrez <code>sessionToken</code> et envoyez-le quand vous vous connectez de nouveau : après un plantage, l’ancienne session est encore ouverte, et une connexion sans son jeton donne <code>401</code>.</li>
        <li><code>POST /api/Sessions/heartbeat</code> et <code>POST /api/Sessions/disconnect</code> — <code>licenseKey</code>, <code>hardwareId</code>, <code>sessionToken</code>, avec <code>X-API-KEY</code> <strong>et</strong> <code>Authorization: Bearer &lt;accessToken&gt;</code>. Chaque heartbeat renvoie un nouveau <code>accessToken</code> ; utilisez-le la fois suivante. <code>404</code> veut dire : connectez-vous de nouveau. Lisez aussi <code>licenseValid</code> : quand il vaut <code>false</code>, arrêtez l’application, même si le statut est <code>200</code>.</li>
      </ul>
      <h2>Depuis le tableau de bord (connexion requise)</h2>
      <ul>
        <li><code>GET /api/Activations/license/{licenseId}</code>, <code>POST /api/Activations/{id}/deactivate</code>, <code>/block</code>, <code>/unblock</code>.</li>
        <li><code>GET /api/Sessions/license/{licenseId}</code>, <code>POST /api/Sessions/force-disconnect/{sessionId}</code>.</li>
      </ul>
      <p>${L('/guides/platform/activations', 'Guide Activations')} · ${L('/guides/platform/sessions', 'Guide Sessions')} · ${L('/sessions-activations', 'Sessions et activations')} · ${L('/sdk/activation-session', 'Gestionnaires du SDK')}</p>
    `,
  },
  metering: {
    title: 'Mesure (Credit-Based et Usage-Based)',
    lead: 'Consommation, solde, historique, ajouts de crédits et prix par fonctionnalité pour les licences mesurées.',
    body: `
      <p>Préfixe : <code>/api/meter</code>. Ces routes servent les deux types de licence mesurés — <strong>Credit-Based</strong> (<code>MeteredToken</code>) et <strong>Usage-Based</strong> (<code>MeteredCount</code>). Le solde est lu et débité <strong>seulement</strong> ici : la validation, l’activation et l’ouverture de session ne le regardent jamais. Une licence mesurée s’active donc même avec un solde à zéro.</p>

      <h2>Depuis votre application (clé API)</h2>
      <p>Appelées par le SDK sur l’ordinateur du client, avec <code>X-API-KEY</code>. Le compte de la clé API doit gérer le produit de la licence ; sinon la réponse est <code>403 ProductAccessDenied</code>.</p>
      ${EP('POST', '/api/meter/consume', `<p>Débite le solde. Corps : <code>licenseKey</code>, <code>featureName</code>, <code>idempotencyKey</code>, et en option <code>quantity</code> (1 par défaut), <code>hardwareId</code>, <code>activationId</code>. <code>hardwareId</code> est nécessaire quand le produit accepte seulement les appareils activés (sinon <code>403 DeviceNotActivated</code>). Credit-Based débite <code>TokenCost × quantity</code> ; Usage-Based débite <code>quantity</code>. <strong><code>idempotencyKey</code> est obligatoire</strong> : le serveur débite une même clé une seule fois au plus et répond à chaque appel suivant avec <code>idempotentReplay: true</code>. Vous pouvez donc réessayer sans risque après un délai dépassé. Réutiliser la clé pour une autre fonctionnalité, une autre quantité ou un autre appareil renvoie <code>IdempotencyConflict</code> (409).</p>`)}
      ${EP('GET', '/api/meter/balance', `<p>Le solde actuel d’une clé de licence, sans débit. La clé va dans l’en-tête <code>X-License-Key</code>, pour rester hors des URL et des journaux ; l’ancien paramètre <code>?licenseKey=</code> fonctionne encore. Renvoie <code>balance</code>, <code>meteringMode</code>, <code>lowBalanceThreshold</code> et <code>balanceUnitLabel</code>.</p>`)}

      <h2>Depuis le tableau de bord (connexion requise)</h2>
      <p>Chaque route vérifie que vous gérez le produit de la licence.</p>
      ${EP('GET', '/api/meter/balance/{licenseId}', `<p>Le solde d’une licence, par son id.</p>`)}
      ${EP('GET', '/api/meter/ledger/{licenseId}', `<p>L’historique par pages (<code>pageNumber</code>, <code>pageSize</code>). Types d’entrée : <strong>InitialGrant</strong>, <strong>Consume</strong> (négatif), <strong>AdminGrant</strong>, <strong>Adjust</strong>, <strong>AllowanceGrant</strong> (nouvelle période du plan), <strong>Rollover</strong> (reporté sur la période suivante) et <strong>Expire</strong> (crédits non utilisés arrivés à leur fin).</p>`)}
      ${EP('POST', '/api/meter/grant', `<p>Ajoute du solde. Demande <code>licenseId</code>, un <code>amount</code> positif et une <code>reason</code>. En option : <code>expiresAt</code>, et <code>externalReference</code> (facture, bon de commande), qui permet de répéter un ajout sans risque. Il n’y a pas de passerelle de paiement : vous ajoutez les crédits vous-même.</p>`)}
      ${EP('POST', '/api/meter/adjust', `<p>Correction ou remboursement. Un <code>amount</code> négatif retire des crédits, un montant positif en ajoute. Demande <code>licenseId</code> et <code>reason</code>. Le solde ne peut pas descendre sous zéro.</p>`)}
      ${EP('PUT', '/api/meter/balance/{licenseId}/threshold', `<p>Définit <code>lowBalanceThreshold</code>, utilisé pour <code>IsLowBalance</code> dans le SDK et pour les alertes du tableau de bord.</p>`)}
      ${EP('GET', '/api/meter/reconcile/{licenseId}', `<p>Refait le total de l’historique et dit s’il correspond au solde. Lecture seule.</p>`)}
      ${EP('GET', '/api/meter/products/{productId}/pricing', `<p>Le prix en crédits de chaque fonctionnalité d’un produit.</p>`)}
      ${EP('PUT', '/api/meter/features/{featureId}/pricing', `<p>Définit <code>TokenCost</code> pour une fonctionnalité (Credit-Based seulement ; plus que zéro). L’ancien prix reste dans l’historique. Usage-Based ignore les prix. La page <strong>Features</strong> du produit permet aussi de le modifier.</p>`)}

      <h2>Codes d’erreur</h2>
      <p>Une consommation refusée a son code dans <code>data.errorCode</code> (le <code>errorCode</code> du niveau supérieur est vide), avec le statut HTTP. <code>GET /api/meter/balance</code> donne seulement le statut HTTP et un message. Le tableau complet, avec les codes que vous pouvez réessayer sans risque, est sur les pages ${L('/credit-based-license', 'Credit-Based')} et ${L('/usage-based-license', 'Usage-Based')}.</p>
      <p>${L('/credit-based-license', 'Licences Credit-Based')} · ${L('/usage-based-license', 'Licences Usage-Based')} · ${L('/sdk/features-usage', 'Mesure avec le SDK')}</p>
    `,
  },
  'trials-transfers': {
    title: 'Essais et passage à un nouvel appareil',
    lead: 'Démarrer et prolonger des essais, et déplacer une licence Node-Locked vers un autre appareil.',
    body: `
      <h2>Essais</h2>
      <ul>
        <li>Depuis votre application (<code>X-API-KEY</code>) : <code>GET /api/Trials/eligibility/{releaseId}?hardwareId=</code> ; <code>POST /api/Trials/device-start</code> (<code>releaseId</code>, <code>hardwareId</code>) renvoie <code>licenseKey</code> et <code>licenseFileBase64</code>, une fois par appareil et par version, quand <strong>Self-service trials</strong> est activé pour le produit ; <code>POST /api/Trials/request-extension</code> (<code>hardwareId</code> et un de <code>trialId</code>, <code>releaseId</code> ou <code>licenseKey</code> ; <code>requestedDays</code> en option).</li>
        <li>Depuis le tableau de bord (connexion) : <code>GET /api/Trials</code>, <code>POST /api/Trials</code> (<code>name</code>, <code>softwareReleaseId</code>, <code>durationDays</code> 1–365), <code>POST /api/Trials/{id}/extend</code> (<code>additionalDays</code>), <code>/end</code>, <code>/convert</code>, et <code>POST /api/Trials/extension-requests/{requestId}/review</code>.</li>
      </ul>
      <h2>Déplacer une licence Node-Locked vers un nouvel appareil</h2>
      <ol style="margin-left:1.25rem;">
        <li>Ancien appareil : <code>POST /api/Transfers/request</code> (<code>licenseKey</code>, <code>currentHardwareId</code>) renvoie un <code>transferCode</code>, valable 24 heures.</li>
        <li>Nouvel appareil : <code>POST /api/Transfers/complete</code> (<code>transferCode</code>, <code>newHardwareId</code>) répond <code>409</code> avec <code>awaitingApproval: true</code>.</li>
        <li>Vous approuvez : <code>POST /api/Transfers/{transferId}/approve</code> (ou <code>/reject</code>) dans les 7 jours. <code>GET /api/Transfers/license/{licenseId}</code> liste les déplacements d’une licence avec leurs ids.</li>
        <li>Nouvel appareil : le même appel <code>complete</code> réussit maintenant et renvoie le nouveau fichier de licence dans <code>licenseData</code> (Base64).</li>
      </ol>
      <p>Les étapes 1, 2 et 4 utilisent <code>X-API-KEY</code> ; l’étape 3 demande une connexion. Chaque licence peut être déplacée jusqu’à 3 fois par an, avec 30 jours entre deux déplacements.</p>
      <p>${L('/guides/platform/trials', 'Guide Essais')} · ${L('/trial-license', 'Licence Trial')} · ${L('/sdk/move-license', 'Déplacer une licence avec le SDK')}</p>
    `,
  },
  telemetry: {
    title: 'Statistiques, journaux et notifications',
    lead: 'Les chiffres de vos produits, le journal d’audit, les journaux des applications et vos notifications.',
    body: `
      <ul>
        <li><code>/api/Statistics</code> — les chiffres des produits que vous gérez : <code>GET /dashboard</code>, <code>/licenses-by-status</code>, <code>/activations</code>, <code>/product/{productId}</code> (propriétaire du produit uniquement), <code>/meter-usage</code>, et <code>/export/{type}</code> (CSV ; <code>licenses</code>, <code>activations</code> ou <code>trials</code>).</li>
        <li><code>POST /api/Analytics/export</code> — télécharger un rapport : <code>reportType</code>, <code>format</code>, <code>dateRange</code>, <code>organizationId</code>. Les autres routes de chiffres sous <code>/api/Analytics</code> sont réservées à l’équipe LicenPro.</li>
        <li><code>GET /api/audit-logs</code> — qui a fait quoi. Filtres : <code>action</code>, <code>productId</code>, <code>startDate</code>, <code>endDate</code>. Plan Pro.</li>
        <li><code>POST /api/sdk/logs</code> avec <code>X-API-KEY</code> — votre application envoie une ligne de journal (<code>level</code>, <code>message</code>, <code>exception</code>, <code>app</code>, <code>device</code>). <code>GET /api/sdk/logs</code> avec une connexion — lire les journaux envoyés avec vos propres clés.</li>
        <li><code>GET /api/Notifications</code>, <code>GET /api/Notifications/unread/count</code>, <code>POST /api/Notifications/{id}/read</code>, <code>POST /api/Notifications/read-all</code> — vos notifications du tableau de bord.</li>
      </ul>
      <p>Toutes demandent une connexion au tableau de bord, sauf <code>POST /api/sdk/logs</code>.</p>
      <p>${L('/guides/platform/analytics', 'Guide Analytics')}</p>
    `,
  },
  storage: {
    title: 'API Stockage',
    lead: 'Où sont gardés les fichiers de vos versions.',
    body: `
      <p>Quatre groupes de routes, un pour chaque emplacement. Toutes demandent une connexion au tableau de bord.</p>
      <ul>
        <li><code>/api/storage/google-drive/...</code> — Google Drive avec l’application de LicenPro : <code>connect-url</code> (<code>returnUrl</code> en option, un chemin du tableau de bord) renvoie l’URL de consentement Google, <code>callback</code> reçoit <code>code</code> et le <code>state</code> signé ; puis <code>status</code>, <code>folders</code>, <code>files</code>, <code>upload</code>, <code>disconnect</code>. Autorisations : <code>drive.file</code> (uniquement les fichiers que LicenPro crée) et l’adresse e-mail du compte. Plan Pro.</li>
        <li><code>/api/storage/onedrive/...</code> — OneDrive avec l’application Microsoft de LicenPro (tout compte personnel, professionnel ou scolaire) : <code>connect-url</code> (<code>returnUrl</code> en option, un chemin du tableau de bord) renvoie l’URL de consentement Microsoft, <code>callback</code> reçoit <code>code</code> et le <code>state</code> signé et crée le dossier <code>LicenPro</code> ; puis <code>config</code>, <code>test</code>, <code>folders</code>, <code>files</code>, <code>upload</code>, <code>disconnect</code>. Autorisations <code>Files.ReadWrite User.Read offline_access</code>. Plan Pro.</li>
        <li><code>/api/storage/s3/...</code> — tout bucket compatible S3 (Amazon S3, Cloudflare R2, Backblaze B2, Wasabi, MinIO…) : <code>config</code>, <code>test</code>, <code>folders</code>, <code>files</code>, <code>upload</code>, <code>disconnect</code>. Plan Pro.</li>
        <li><code>/api/storage/custom-server/...</code> — votre propre serveur par SFTP, FTP, FTPS ou WebDAV (http/https) : <code>config</code>, <code>test</code>, <code>folders</code>, <code>files</code>, <code>upload</code>, <code>disconnect</code>. Tous les plans.</li>
      </ul>
      <p>Méthodes : <code>connect-url</code>, <code>status</code>, <code>config</code>, <code>test</code>, <code>folders</code> et <code>files</code> sont en <code>GET</code> ; <code>callback</code>, <code>upload</code> et <code>disconnect</code> sont en <code>POST</code>. Pour enregistrer <code>config</code>, utilisez <code>PUT</code> pour OneDrive et <code>POST</code> pour S3 et votre propre serveur.</p>
      <p>Les quatre listent les dossiers et les fichiers et acceptent des envois jusqu’à 500 Mo. Seul Google Drive a une route pour supprimer un fichier : <code>DELETE /api/storage/google-drive/files/{fileId}</code>.</p>
      <p>${L('/guides/platform/storage', 'Guide Stockage')}</p>
    `,
  },
  'sdk-host': {
    title: 'Routes de mise à jour pour les applications',
    lead: 'Comment l’application d’un client trouve et télécharge une nouvelle version.',
    body: `
      <p>Les applications des clients cherchent les mises à jour avec <code>/api/Updates</code>. Le SDK appelle ces routes pour vous.</p>
      <ul>
        <li><code>GET /api/Updates/check</code> — y a-t-il une version plus récente pour cette licence ? En-têtes <code>X-License-Key</code> et <code>X-Current-Version</code> (obligatoires), <code>X-Product-Id</code>, <code>X-Release-Channel</code> (en option). <code>X-Hardware-Id</code> est obligatoire pour une licence Node-Locked. Envoyez aussi <code>X-API-KEY</code> pour obtenir la raison exacte quand la licence est refusée.</li>
        <li><code>GET /api/Updates/entitled-download</code> — la version la plus récente que cette licence peut télécharger. En-tête <code>X-License-Key</code>.</li>
        <li><code>GET /api/Updates/download/{releaseId}</code> — le paquet de mise à jour (zip). Demande <code>X-API-KEY</code> et <code>X-License-Key</code>, et <code>X-Hardware-Id</code> pour une licence Node-Locked.</li>
      </ul>
      <p>Les paramètres du SDK sont dans votre application (<code>licenpro.settings.json</code> ou <code>SdkConfiguration.Initialize</code>). Aucune route de l’API n’envoie de paramètres à votre application.</p>
      <p>${L('/sdk/auto-updates', 'Ajouter les mises à jour en un clic')} · ${L('/sdk/updates-logging', 'Mise à jour automatique et journaux')} · ${L('/sdk/configuration', 'Configuration')}</p>
    `,
  },
  billing: {
    title: 'Votre plan LicenPro',
    lead: 'Les routes de votre propre abonnement LicenPro et de vos paiements.',
    body: `
      <p>Ces routes concernent <strong>votre propre plan LicenPro</strong>. Elles ne facturent pas vos clients. Toutes demandent votre connexion au tableau de bord et agissent seulement sur votre compte.</p>
      <ul>
        <li><code>GET /api/subscriptions</code> — votre plan, ses limites et votre utilisation. <code>GET /api/subscriptions/limits</code> — seulement les limites.</li>
        <li><code>POST /api/payments/checkout</code> — commencer le paiement du plan Pro. <code>GET /api/payments/history</code> — vos paiements.</li>
        <li><code>POST /api/subscriptions/cancel</code>, <code>POST /api/subscriptions/resume-cancel</code>, <code>PUT /api/subscriptions/auto-renew</code> (<code>enabled</code> : active ou désactive les rappels de renouvellement ; rien n’est débité automatiquement).</li>
      </ul>
    `,
  },
  admin: {
    title: 'Tickets de support',
    lead: 'Contacter le support LicenPro depuis vos propres outils.',
    body: `
      <p><code>/api/Tickets</code> est ouverte à tout utilisateur connecté. Elle sert à poser des questions au support LicenPro.</p>
      <ul>
        <li><code>GET /api/Tickets</code> — vos tickets.</li>
        <li><code>POST /api/Tickets</code> — <code>multipart/form-data</code> : <code>title</code>, <code>description</code>, <code>category</code> (<code>general</code>, <code>bug</code>, <code>billing</code>, <code>activation</code>, <code>license</code>, <code>feature-request</code>, <code>account</code>, <code>security</code> ou <code>other</code>), <code>priority</code> (<code>low</code>, <code>medium</code>, <code>high</code> ou <code>critical</code>).</li>
        <li><code>POST /api/Tickets/{id}/messages</code> — ajouter un message (<code>message</code>).</li>
      </ul>
      <p><code>/api/Admin</code>, <code>/api/Jobs</code>, <code>/api/Settings</code> et <code>/api/Email</code> sont réservées à l’équipe LicenPro. Un compte éditeur reçoit <code>403</code>.</p>
    `,
  },
};

export function getApiTopicFr(slug: string): DocTopic | null {
  return API_TOPICS_FR[slug] ?? null;
}
