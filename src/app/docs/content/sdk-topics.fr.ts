import type { DocTopic } from '../doc-topic.types';

const L = (path: string, label: string) => `<a class="doc-inline-link" href="${path}">${label}</a>`;

/** Screenshot with lightbox (full-resolution asset, no compression). */
const screenshot = (file: string, alt: string) =>
  `<figure class="doc-figure doc-figure-card">
    <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/${file}" data-doc-image-alt="${alt}" aria-label="Afficher la capture en taille réelle">
      <img src="assets/docs/${file}" alt="${alt}" loading="lazy" decoding="async" />
    </button>
    <figcaption class="doc-figure-caption">Cliquez sur l'image pour ouvrir l'aperçu en pleine résolution.</figcaption>
  </figure>`;

const HOST = 'https://licenpro.runasp.net';

export const SDK_TOPICS_FR: Record<string, DocTopic> = {
  overview: {
    title: 'Vue d’ensemble du .NET SDK',
    lead: 'Structure du package NuGet, rôle à l’exécution et liens vers les pages détaillées.',
    body: `
      <p>La bibliothèque <code>LicenPro.SDK</code> valide les licences signées hors ligne avec la <strong>clé publique</strong> de votre produit, et communique avec <code>${HOST}/api</code> pour la première activation, les contrôles en ligne, les sessions, l’utilisation des fonctionnalités et les mises à jour.</p>
      <h2>Domaines principaux (source : <code>LicenPro.SDK.lib</code>)</h2>
      <ul>
        <li><strong>Core</strong> — <code>LicenseClient</code>, <code>LicenseBuilder</code>, sérialisation du contenu des licences.</li>
        <li><strong>Managers</strong> — <code>ActivationManager</code>, <code>SessionManager</code>, <code>OfflineCacheManager</code>, <code>LicenseTransferManager</code>, <code>TrialExtensionManager</code>, <code>GracePeriodManager</code>, <code>NodeLockedDeviceManager</code>.</li>
        <li><strong>Features</strong> — <code>FeatureManager</code> ; pour les mises à jour, utilisez <code>SdkUpdateManager</code> (ne facturez pas avec <code>FeatureUsageTracker</code> ; la facturation à l’usage passe par <code>MeterManager</code>).</li>
        <li><strong>Updates</strong> — <code>SdkUpdateManager</code> appelle les ${L('/api/sdk-host', 'API HTTP hôte SDK')}.</li>
        <li><strong>AppHosting</strong> — <code>SdkBootstrap</code>, aides pour afficher l’expiration dans les applications de bureau.</li>
      </ul>
      <p>Un seul package NuGet de .NET Framework 4.6.2 à .NET 10, en 32 et 64 bits (depuis 1.19.0) : ${L('/sdk/dotnet#frameworks', 'quelles versions de .NET')}.</p>
      <p>Poursuivez avec ${L('/sdk/configuration', 'Configuration')} → ${L('/sdk/license-client', 'LicenseClient')} → ${L('/sdk/dotnet', 'Exemple d’intégration .NET')}.</p>
    `,
  },
  configuration: {
    title: 'Configuration et initialisation',
    lead: 'SdkConfiguration, paramètres JSON et hooks de démarrage.',
    body: `
      <h2>Le fichier de paramètres</h2>
      <p>Mettez <code>licenpro.settings.json</code> à côté de votre exe. La clé API est la seule partie obligatoire :</p>
      <pre><code>{
  "LicensingSecrets": {
    "ApiKey": "paste your API key here"
  }
}</code></pre>
      <p>Comment créer la clé et copier le fichier dans le dossier de sortie : ${L('/quick-start#api-key', 'Démarrage rapide, étape 4')}. La même partie fonctionne dans <code>appsettings.json</code>. Une clé publique placée dans ces fichiers est ignorée : intégrez-la à l’application (${L('/quick-start#public-key', 'étape 3')}).</p>
      <p>Vous pouvez aussi donner la clé API dans le code, par exemple depuis votre propre stockage protégé : <code>LicenseUtils.LoadLicensingSecrets(new LicensingSecrets { ApiKey = key })</code> (espaces de noms <code>LicenPro.Utilities</code> et <code>LicenPro.Models.Utils</code>). Une clé présente dans le fichier est utilisée en premier.</p>
      <h2>Paramètres facultatifs</h2>
      <p>Ajoutez-les au premier niveau du même fichier, ou appelez <code>SdkConfiguration.Initialize</code> :</p>
      <ul>
        <li><code>ServerBaseEndpoint</code> — le serveur ; par défaut <code>${HOST}/api</code>.</li>
        <li><code>GracePeriodDays</code> — nombre de jours pendant lesquels une licence <strong>Offline</strong> expirée continue de fonctionner ; 0 par défaut. Les licences Online et Concurrent s’arrêtent à leur date de fin.</li>
        <li><code>AutoCheckProductUpdates</code> — une valeur que votre application peut lire avant d’appeler <code>EnableAutoUpdates</code> ; <code>true</code> par défaut. Cette valeur seule n’arrête pas les vérifications.</li>
      </ul>
      <h2>Au démarrage</h2>
      <p>Les applications desktop appellent <code>SdkBootstrap.OnApplicationStartup()</code> une fois, avant la première fenêtre : les paramètres sont chargés et une mise à jour obligatoire déjà téléchargée est installée.</p>
      <p>${L('/sdk/dotnet', 'Page intégration .NET')} · ${L('/api/licenses', 'Contrat HTTP Validate')}</p>
    `,
  },
  'license-client': {
    title: 'Cycle de vie LicenseClient',
    lead: 'Validation, cache, validation automatique et affichage des erreurs.',
    body: `
      <p><code>LicenseClient</code> est l’API principale : le fichier de licence, la clé de licence, la clé publique (ou celle intégrée à l’application), le type de licence attendu (facultatif), l’id du produit pour les vérifications de mise à jour, et le réglage des avertissements d’expiration.</p>
      <p>Pour garder la licence au prochain démarrage, validez avec <code>LicenseClient.ValidateAndCacheAsync</code> : cette méthode enregistre aussi une copie protégée à côté de votre exe (<code>ValidateAsync</code> ne le fait pas). Installez donc votre application dans ${L('/quick-start#install-folder', 'un dossier où le client peut écrire')}. Au démarrage suivant, appelez <code>LicenseClient.TryAutoValidateAsync</code>. Une licence Online interroge le serveur ; sans internet, elle s’ouvre encore pendant ${L('/sdk/offline-grace#online-days', 'les jours que vous autorisez')}. Une licence Offline n’a pas besoin d’internet (sauf ${L('/concurrent-license#offline', 'Concurrent hors ligne')}).</p>
      <p>La validation en ligne appelle <code>POST /api/Licenses/validate</code> avec votre clé API (<code>X-API-KEY</code>) — voir ${L('/api/licenses', 'Licenses REST')} et ${L('/sdk/dotnet', 'article .NET complet')}.</p>
      <p>Rien ne reste sous licence après un rejet. Lorsque <code>ValidateAsync</code> rejette une licence après l’avoir chargée (mauvais type de licence, mauvaise clé de licence, échec d’activation ou de session), le SDK déconnecte la session et efface <code>LicenseManager.Current</code> ainsi que les fonctionnalités. Une validation ultérieure échouée de la même clé, un heartbeat qui signale la licence comme invalide et <code>LicenseManager.CloseAsync</code> les effacent également.</p>
    `,
  },
  'activation-session': {
    title: 'Activation et sessions dans le SDK',
    lead: 'Gestionnaires qui parlent aux API Activations et Sessions.',
    body: `
      <p><code>ActivationManager</code> gère la liaison à l’appareil et la prise de sièges avec les ${L('/api/activations-sessions', 'routes d’activation')} sur <code>${HOST}/api</code>.</p>
      <p><code>SessionManager</code> envoie les heartbeats à intervalles réguliers aux ${L('/api/activations-sessions', 'routes de session')} quand votre licence demande un contrôle du nombre d’utilisateurs en même temps ou un contrôle en ligne. La cadence provient de la réponse de connexion du serveur, pas du fichier de licence.</p>
      <p><code>SessionDisconnected</code> se déclenche lorsqu’un heartbeat signale que cet appareil ne peut plus utiliser la licence (révoquée, suspendue, expirée, appareil bloqué ou désactivé, siège Floating terminé depuis le tableau de bord — les fonctionnalités de la licence sont désactivées), lorsque le serveur refuse une reconnexion (raison <code>SessionRefused</code> : la licence est déchargée et les tentatives s’arrêtent), lorsque l’éditeur termine la session d’une licence liée aux appareils (raison <code>SessionReconnectRequired</code> : validez de nouveau pour vous reconnecter), et une fois avec la raison <code>Unreachable</code> après 3 heartbeats sans réponse (la licence reste chargée et les tentatives continuent). Une session expirée pendant une coupure réseau se reconnecte d’elle-même. Gérez-le pour indiquer à l’utilisateur ce qui s’est passé. <code>LicenseClient.SessionDisconnected</code> ne donne que le texte du message ; pour le code de la raison, utilisez <code>SessionManager.SessionDisconnected</code> (<code>e.Reason</code>, <code>e.Message</code>).</p>
      <p>${L('/sessions-activations', 'Explication côté tableau de bord')} · ${L('/guides/platform/activations', 'Guide plateforme Activations')}</p>
    `,
  },
  'features-usage': {
    title: 'Fonctionnalités et usage facturé',
    lead: 'FeatureManager pour les droits, MeterManager pour l’usage facturé.',
    body: `
      <p><code>FeatureManager</code> évalue les droits désérialisés depuis la licence signée. Les fonctionnalités sont effacées dès que le SDK juge que la licence n’est plus valable, donc <code>IsFeatureEnabled</code> renvoie <code>false</code> une fois qu’une révocation atteint l’app.</p>
      <p><strong>L’usage facturé passe par <code>MeterManager</code>, pas par <code>FeatureUsageTracker</code>.</strong> <code>FeatureUsageTracker</code> n’envoie rien au serveur : une facturation bâtie dessus ne facture jamais, et le compilateur ne vous avertit pas. Appelez <code>LicenseClient.ConsumeMeterAsync</code> (ou <code>ConsumeMeterWithRetryAsync</code>) avec un identifiant d’opération créé via <code>MeterManager.CreateOperationId</code> et enregistré avant l’appel — voir ${L('/credit-based-license', 'Credit-Based')} et ${L('/usage-based-license', 'Usage-Based')} pour le schéma complet, et ${L('/api/metering', 'API Metering')} pour les routes.</p>
      <p>Les définitions de fonctionnalités sont créées dans le tableau de bord et exposées via REST (routes catalogue sur <code>${HOST}/api</code>) — voir ${L('/api/catalog', 'Sujet API Catalogue')}.</p>
    `,
  },
  'offline-grace': {
    title: 'Cache hors ligne et périodes de grâce',
    lead: 'Ce qui se passe quand le serveur est injoignable : licences Online, licences Offline, check-in et délai de grâce après la date de fin.',
    body: `
      <h3 id="online-days">Licences Online sans internet</h3>
      <p>Une licence Online de type <strong>Perpetual, Trial, Subscription ou Node-Locked</strong> continue de fonctionner quand le serveur est injoignable, pendant le nombre de jours que vous choisissez : <strong>Products → your product → Settings → Working without internet → Online licenses: days without internet</strong>, de 0 à 30 (7 au départ). Avec 0, l’app a besoin d’internet à chaque démarrage.</p>
      <ul>
        <li><strong>La première fois demande internet.</strong> L’appareil a besoin d’une vérification en ligne réussie avec une app compilée avec le SDK 1.20.1 ou plus récent. Les apps sur un SDK plus ancien ont toujours besoin d’internet à chaque démarrage.</li>
        <li><strong>Les jours comptent à partir de la dernière vérification réussie</strong> sur cet appareil : une validation ou un heartbeat (pour un essai, une validation seulement).</li>
        <li><strong>Seulement quand le serveur ne répond pas</strong> : pas de réseau, ou une erreur du serveur. Si le serveur répond et refuse (licence révoquée, suspendue, expirée, appareil bloqué), l’app s’arrête aussitôt.</li>
        <li><strong>Le client ne peut pas ajouter de jours.</strong> Le serveur signe la fin de ces jours avec la clé de votre produit, et reculer l’horloge ne change rien.</li>
        <li><strong>Floating, Concurrent, Credit-Based et Usage-Based ont toujours besoin du serveur</strong> : leurs sièges ou leur solde y sont.</li>
      </ul>
      <p>Tant que l’app est hors ligne, le SDK réessaie de joindre le serveur toutes les 5 minutes. Quand le serveur revient et que la licence est en règle, la session démarre toute seule. Si le serveur refuse, ou si les jours sont écoulés, le SDK décharge la licence et déclenche <code>SessionDisconnected</code>. Une fois les jours écoulés, un démarrage renvoie <code>CheckInRequired</code> jusqu’à ce que l’appareil se connecte une fois.</p>
      <p>Montrez au client combien de temps l’app peut rester hors ligne :</p>
      <pre><code>var result = await client.ValidateAsync();
if (result.IsValid &amp;&amp; result.OfflineGraceEndsUtc is { } ends)  // null when the server answered
    statusLabel.Text = $"Working offline until {ends.ToLocalTime():g}";</code></pre>
      <p><code>client.OfflineGraceEndsUtc</code> donne la même date plus tard. En Python, c’est <code>result.offline_grace_ends_utc</code> ; en Java et C++, <code>result.offlineGraceEndsUtc</code>.</p>
      <p>Une révocation n’atteint un appareil que lorsqu’il se connecte. Choisissez moins de jours, ou 0, si vous devez pouvoir arrêter l’app rapidement.</p>
      <p>Quand le serveur cesse de répondre alors que l’app est ouverte, 3 heartbeats sans réponse déclenchent <code>SessionDisconnected</code> avec la raison <code>Unreachable</code> ; l’app garde sa licence et le SDK continue de réessayer.</p>
      <h3>Licences Offline, horloge et délai de grâce</h3>
      <p><code>GracePeriodManager</code> permet à une licence <strong>Offline expirée</strong> (sauf Concurrent) de continuer à fonctionner pendant <code>GracePeriodDays</code> (0 par défaut, désactivé). La période de grâce ne couvre que l’expiration réelle — une licence sur le mauvais appareil ou avec la mauvaise clé n’est jamais acceptée — et son heure de début est stockée sur l’appareil, donc redémarrer l’app ne lance pas une nouvelle période de grâce.</p>
      <p><strong>Heure de l’appareil (SDK 1.11).</strong> Chaque décision d’expiration, d’essai et de grâce utilise une horloge qui ne recule jamais : la plus récente entre l’horloge système et la dernière heure vue par l’appareil, conservée chiffrée et avancée par le serveur. Reculer l’horloge ne sert à rien ; une horloge qui était <strong>en retard</strong> peut être corrigée sans problème. Si l’horloge était <strong>en avance</strong>, le SDK garde l’heure la plus tardive : une licence avec une date de fin peut donc rester expirée après la correction. Un essai se termine à la date signée dans son fichier de licence ; quand vous prolongez ou terminez un essai sur le serveur, l’appareil l’apprend à sa prochaine vérification en ligne grâce à un bail signé par le serveur avec la clé du produit.</p>
      <p><strong>Les renouvellements atteignent l’application (SDK 1.13).</strong> Chaque réponse de validation et de heartbeat contient la date de fin actuelle de la licence, signée par le serveur avec la clé du produit pour cette licence et cet appareil. Quand vous renouvelez ou prolongez un abonnement, ou modifiez la date de fin d’une licence, l’application utilise la nouvelle date à sa prochaine validation ou à son prochain heartbeat (pour un essai prolongé, à sa prochaine validation) : <code>License.ExpirationDate</code> et l’alerte d’abonnement la suivent, et le client n’a besoin d’aucun nouveau fichier de licence. Une date de fin plus proche s’applique de la même façon. Une date de fin signée avec une autre clé, ou pour une autre licence ou un autre appareil, est ignorée. Un fichier de licence d’essai se termine toujours à la fin de la licence, quel que soit le moment où il est téléchargé.</p>
      <p>Les licences hors ligne (fichier) contactent le serveur lors du premier lancement sur chaque machine. Depuis le SDK 1.13, <code>ValidateAsync</code> et la validation depuis le cache (<code>TryAutoValidateAsync</code>) interrogent aussi le serveur chaque fois qu’il est joignable : une révocation, une suspension ou un renouvellement atteint ainsi l’appareil. Sans réseau, l’application attend le serveur 4 secondes au plus, puis valide depuis son fichier et son cache ; après une tentative sans réponse, elle ne réessaie pas avant 5 minutes. Quand une vérification obligatoire (check-in) est due, elle attend 10 secondes et réessaie après 1 heure. Pour une licence Offline, <code>ValidateOfflineAsync</code> vérifie le fichier sans le serveur (une licence Node-Locked a encore besoin du serveur une fois sur chaque appareil) ; pour une licence Online, voir ${L('/sdk/offline-grace#online-days', 'Licences Online sans internet')}.</p>
      <h3>Vérification hors ligne</h3>
      <p>Dans <strong>Products → your product → Settings → Working without internet</strong>, activez <strong>Require offline devices to check in</strong> : vous pouvez exiger que les appareils hors ligne contactent le serveur tous les N jours (désactivé par défaut). Après une vérification manquée, l’app continue pendant la période de grâce que vous fixez, puis la validation renvoie <code>CheckInRequired</code> (« Connect to the internet to keep using this app ») jusqu’à ce que l’appareil se connecte une fois. Une licence révoquée ou un appareil bloqué s’arrête à cette vérification. Nécessite des apps compilées avec le SDK 1.11 ou plus récent, à partir de la prochaine vérification en ligne de chaque appareil ; <code>ValidateOfflineAsync</code> s’arrête aussi une fois la période de grâce écoulée.</p>
      <h3 id="suites">Suites (plusieurs applications sur un PC)</h3>
      <p>Une licence Online garde une seule session par appareil : une deuxième application du même produit sur ce PC reçoit <code>InvalidSessionToken</code> tant que la première tourne. Pour une suite, utilisez Concurrent en mode Offline avec l’Offline check-in activé, et repliez-vous sur <code>ValidateOfflineAsync</code> quand le serveur est injoignable : ${L('/concurrent-license#suites', 'Concurrent → Suites')}.</p>
      <p>À lire avec la section hors ligne du ${L('/sdk/dotnet', 'guide .NET SDK')}.</p>
    `,
  },
  'updates-logging': {
    title: 'Mise à jour automatique et journalisation',
    lead: 'Publiez une nouvelle version et vos clients l’installent en un clic : « Update & restart » la télécharge, la vérifie, l’installe et rouvre l’application. Sans désinstaller ni réinstaller.',
    body: `
      <h3>Ce que voient vos clients</h3>
      <p>Quand une version plus récente est disponible pour leur licence, votre application affiche son numéro, sa taille et ses notes de version. <strong>Update &amp; restart</strong> l'installe tout de suite, <strong>Later</strong> redemande au prochain démarrage de l'application et <strong>Skip this version</strong> ne la propose plus. Une mise à jour obligatoire n'offre que <strong>Update &amp; restart</strong>.</p>
      ${screenshot('sdk-update-prompt.png', "Fenêtre de mise à jour de l'exemple WinForms : version, taille, notes, Skip this version, Later et Update &amp; restart")}
      <p>La fenêtre est la vôtre (l'${L('/sdk/winforms', 'exemple WinForms')} en contient une à copier) ; le SDK fournit les données et fait le travail.</p>
      <h3>Fonctionnement</h3>
      <ol>
        <li><strong>Publiez</strong> une version dans le tableau de bord avec un <strong>zip des fichiers contenus dans le dossier de votre application</strong> comme fichier (le <code>.exe</code> au premier niveau, avec la même version que la release). La publication calcule le SHA-256 du zip et le signe avec la clé RSA du produit ; la carte <strong>Update package</strong> de la release affiche « Ready for one-click update ». Les nouvelles licences reçoivent chaque nouvelle version par défaut (option <strong>Receives new releases</strong> de la licence) ; la page de la version indique à combien de licences elle est proposée.</li>
        <li><code>SdkUpdateManager.CheckForUpdateAsync</code> demande à <code>/api/updates/check</code> quelle version cette licence peut installer. La réponse dépend du type de licence, des versions associées et du canal ; sans canal, seules les versions Stable sont proposées. <code>UpdateAvailable</code> est déclenché une fois par version.</li>
        <li><code>DownloadUpdateAsync(update, progress)</code> télécharge depuis <code>/api/updates/download/{releaseId}</code> avec votre clé API et la clé de licence, puis vérifie la taille, le SHA-256 et la signature du produit avant toute extraction. Les entrées du zip qui sortiraient du dossier de préparation sont refusées.</li>
        <li><code>ApplyUpdateAndRestart()</code> lance la nouvelle version comme installateur et ferme votre application. L’installateur sauvegarde le dossier d’installation, copie les nouveaux fichiers, conserve <code>licenpro.cache</code> et <code>licenpro.settings.json</code>, puis relance l’application. En cas d’échec, il restaure la sauvegarde. Pour une application dans Program Files, Windows affiche une invite UAC ; installez-la plutôt dans ${L('/quick-start#install-folder', 'un dossier où le client peut écrire')}.</li>
      </ol>
      <h3>Intégration</h3>
      <pre><code>// Program.Main — first line: installs a downloaded mandatory update and reports restarts
SdkBootstrap.OnApplicationStartup(onRestarted: info =&gt; { /* info.Succeeded, info.FromVersion, info.Error */ });

// After the license validated
// Reports the running build (SdkUpdateManager.RunningVersion); pass currentAppVersion only to override it
client.EnableAutoUpdates(onUpdateAvailable: e =&gt; BeginInvoke(() =&gt; ShowPrompt(e.Update!)));

// In your prompt's "Update &amp; restart" button
if (await SdkUpdateManager.DownloadUpdateAsync(update, progress) != null)
    SdkUpdateManager.ApplyUpdateAndRestart(() =&gt; Application.Exit());</code></pre>
      <h3>Qui reçoit une mise à jour</h3>
      <ul>
        <li>La version est <strong>publiée</strong> avec un paquet de mise à jour vérifié, et <strong>Offer product updates to clients</strong> est activé (Product → Settings → Client product updates).</li>
        <li>La licence est active et <strong>Receives new releases</strong> est activé (par défaut pour les nouvelles licences), ou la version est attribuée à la licence, ou son titulaire a <strong>Grant to all versions</strong> dans Manage Access du produit.</li>
        <li>Le niveau de la version correspond au canal de l'application : les applications reçoivent les versions Stable ; une application qui passe <code>releaseChannel: "Beta"</code> reçoit les versions Beta à la place.</li>
      </ul>
      <p>La page de la version affiche le résultat : « Offered as an update to N active license(s) ». Réglages du paquet : ${L('/guides/platform/releases', 'Versions')}.</p>
      <h3>Mises à jour obligatoires</h3>
      <ul>
        <li>Cochez <strong>Mandatory update</strong> sur la version, ou définissez une <strong>Minimum supported version</strong> : les clients plus anciens doivent installer cette mise à jour.</li>
        <li>Le SDK lance le téléchargement en arrière-plan dès qu'il trouve la mise à jour et l'installe au prochain démarrage, même si l'utilisateur a fermé l'application.</li>
        <li>Votre fenêtre n'offre que « Update &amp; restart ». Dans l'exemple WinForms, le client ne peut pas fermer cette fenêtre.</li>
      </ul>
      ${screenshot('sdk-update-prompt-mandatory.png', "Mise à jour obligatoire dans l'exemple WinForms : seulement Update &amp; restart")}
      <h3>Sécurité</h3>
      <ul>
        <li>Avant toute extraction, la taille, le SHA-256 et la signature de la clé produit du paquet sont vérifiés, et les entrées du zip qui sortiraient du dossier de préparation sont refusées.</li>
        <li>Intégrez la <strong>clé publique</strong> du produit à votre application (${L('/quick-start#public-key', 'comment faire')}). Une clé publique placée dans un fichier de paramètres est ignorée. Sans elle, <code>UpdateInfo.CanInstall</code> vaut false et rien n'est téléchargé.</li>
        <li>L'installeur sauvegarde le dossier d'installation et le restaure en cas d'échec. <code>RollbackAndRestart()</code> revient à la version précédente (une sauvegarde est conservée).</li>
        <li><code>licenpro.cache</code> et <code>licenpro.settings.json</code> sont conservés : l'application reste activée après la mise à jour.</li>
      </ul>
      <h3>Autres options</h3>
      <ul>
        <li><code>SkipVersion(version)</code> ne propose plus une version.</li>
        <li><code>StageUpdateFromFile(zip, version)</code> prépare un paquet livré hors ligne, par exemple sur une clé USB pour une machine isolée. Il n'est pas vérifié auprès du serveur.</li>
        <li>L'état des mises à jour est dans <code>%LocalAppData%\\LicenPro\\{app}\\updates</code>.</li>
      </ul>
      <h3>Dépannage</h3>
      <ul>
        <li><strong>Aucune mise à jour proposée</strong> : la version est encore un brouillon, la licence ne la reçoit pas (voir « Offered as an update to… » sur la page de la version), ou le niveau de la version n'est pas le canal de l'application.</li>
        <li><strong>« Update &amp; restart » indisponible</strong> : l'application n'a pas la clé publique du produit, ou le fichier de la version n'est pas un paquet zip vérifié (page de la version → Update package → Verify package).</li>
        <li><strong>L'application affiche l'ancienne version après la mise à jour</strong> : définissez la version dans le fichier projet avant de construire le zip, et laissez le SDK indiquer la version en cours au lieu de passer un <code>currentAppVersion</code> fixe.</li>
      </ul>
      <h3>Journalisation</h3>
      <p>Par défaut, le SDK écrit un dossier <code>Logs</code> à côté de votre exe et envoie ses erreurs au serveur. Pour changer cela, définissez votre propre <code>Logger</code>.</p>
      <p>Implémentez <code>ILicenseLogger</code> pour des journaux structurés (fichier, HTTP vers <code>/api/sdk/logs</code> ou plusieurs destinations) selon vos exigences.</p>
      <p>${L('/api/sdk-host', 'API hôte du SDK')} · ${L('/api/telemetry', 'Télémétrie')} · ${L('/sdk/winforms', 'Exemple WinForms')}</p>
    `,
  },
};

export function getSdkTopicFr(slug: string): DocTopic | null {
  return SDK_TOPICS_FR[slug] ?? null;
}

