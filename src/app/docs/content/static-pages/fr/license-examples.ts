import { fig, said, status } from '../examples-helpers';

/** Customer steps, app messages and testing problems, appended to the First license page (see static-pages.registry.ts). */

export const EX_FIRST_LICENSE = `
  <h2 id="customer-guide">Exemple : comment le client trouve la licence et lance l’app</h2>
  <p>De vrais écrans, pas à pas. Les numéros du texte correspondent aux repères orange sur chaque image. Les clés, les e-mails, les noms d’appareil et les adresses IP sont masqués.</p>

  <h3>Le vendeur envoie la licence</h3>
  <p>Après <strong>Licenses → Generate License</strong>, la fenêtre affiche la <strong>License Key</strong>, un bouton <strong>Send to customer</strong> (affiché quand la licence a un e-mail ; le client reçoit un lien vers la licence, sans la clé ni le fichier) et <strong>Download license file</strong> (un fichier <code>.bin</code> que vous envoyez au client).</p>
  ${fig('walkthrough-license-created.png', 'Fenêtre License Generated Successfully avec la clé, Send to customer et Download license file', 'License Generated Successfully — la clé et l’e-mail du client sont masqués.')}
  <p>À l’étape <strong>Activation</strong> de l’assistant, vous choisissez Online ou Offline ; le tableau de cette étape explique la différence.</p>
  ${fig('walkthrough-activation-mode.png', 'Generate License, étape Activation : cartes Offline et Online avec le tableau comparatif', 'Étape Activation — Online interroge le serveur et vous permet d’arrêter l’app à sa prochaine vérification ; Offline a besoin d’internet une fois par appareil, à la première activation, puis fonctionne sans.')}

  <h3>Le client trouve la clé et le fichier de licence</h3>
  <p>Le client se connecte sur <a class="doc-inline-link" href="https://www.licenpro.tech" target="_blank" rel="noopener noreferrer">www.licenpro.tech</a> avec l’e-mail auquel la licence a été émise. S’il n’a pas de compte, il en crée d’abord un, gratuit, avec le même e-mail.</p>
  ${fig('example-portal-home.png', 'Tableau de bord client avec le bouton My licenses repéré 1', '<strong>1</strong> — sur le tableau de bord client, cliquez sur <strong>My licenses</strong>.')}
  ${fig('example-portal-my-licenses.png', 'Liste My Licenses avec une ligne de licence repérée 2 ; clés masquées', '<strong>2</strong> — cliquez sur la licence (son nom, son type et son statut sont affichés ; seule la fin de chaque clé est visible).')}
  ${fig('example-portal-license-key.png', 'Page License Details avec le cadre License Key repéré 3 ; clé masquée', '<strong>3</strong> — <strong>License Key</strong> : le bouton en forme d’œil affiche la clé complète, le bouton de copie la copie.')}
  ${fig('example-portal-actions.png', 'Cadre Actions avec Copy License Key repéré 4 et Download License File repéré 5', '<strong>4</strong> — <strong>Copy License Key</strong>. <strong>5</strong> — <strong>Download License File</strong> enregistre <code>&lt;license name&gt;.bin</code> dans Téléchargements.')}
  ${fig('example-portal-devices.png', 'Tableau Active Devices repéré 6 ; nom de l’appareil et IP masqués', '<strong>6</strong> — <strong>Active Devices</strong> : quels PC utilisent cette licence, et combien d’activations restent.')}
  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">La clé et le fichier vont ensemble</span>
      <p>Chaque licence a sa propre clé <em>et</em> son propre fichier. Copiez la clé et téléchargez le fichier depuis la <strong>même</strong> licence ; l’app refuse la clé d’une licence avec le fichier d’une autre.</p>
    </div>
  </div>

  <h3>Le client les saisit dans l’app</h3>
  <p>Décompressez l’app (par exemple <code>BillCraft-Desktop-1.5.0.zip</code>) dans un dossier à vous et lancez son <code>.exe</code>. Si Windows le bloque, voir <a class="doc-inline-link" href="/first-license#problems">Smart App Control</a>. Ensuite :</p>
  ${fig('example-app-valid.png', 'BillCraft Desktop après une validation réussie, avec les repères 1 à 6 ; clé et nom d’utilisateur Windows masqués', 'BillCraft Desktop après une validation réussie.')}
  <ol>
    <li><strong>License File</strong> → <strong>Browse…</strong> → choisissez le fichier <code>.bin</code> de l’étape 5.</li>
    <li><strong>License Key</strong> → collez la clé de l’étape 4.</li>
    <li>Cliquez sur <strong>✓ Validate License</strong>.</li>
    <li><strong>Validation Status</strong> affiche le résultat : ${status('VALID', 'ok')} ${said('License validated successfully.')} Tout autre libellé est expliqué sous <a class="doc-inline-link" href="/first-license#app-messages">Messages de l’app et solutions</a>.</li>
    <li><strong>License Details</strong> : nom de la licence, <strong>Created (UTC)</strong>, émetteur (le vendeur), mode (Online/Offline) et type.</li>
    <li><strong>Assigned Features</strong> : les fonctionnalités que cette licence débloque.</li>
  </ol>
  ${fig('example-app-valid-popup.png', 'Fenêtre License Valid! avec le type, la clé (masquée) et la date d’émission', 'La fenêtre <strong>License Valid!</strong>. Quand la licence a une date de fin, elle affiche aussi <strong>Expires: … (local time)</strong>.')}
  <p>La clé publique du produit est intégrée à l’app ; le client ne la saisit jamais.</p>

  <h3>La prochaine fois que l’app démarre</h3>
  <ul>
    <li>Elle vérifie toute seule sa copie enregistrée : ${status('VALID (AUTO)', 'ok')}. Pas de fichier ni de clé à saisir de nouveau. Une licence <strong>Online</strong> interroge le serveur à ce moment-là ; sans internet, Perpetual, Trial, Subscription et Node-Locked s’ouvrent encore pendant <a class="doc-inline-link" href="/sdk/offline-grace#online-days">les jours autorisés par le vendeur</a> (7 au départ). Une licence <strong>Offline</strong> n’a pas besoin d’internet, sauf Concurrent Offline (voir <a class="doc-inline-link" href="/concurrent-license#offline">Concurrent</a>).</li>
    <li>Un abonnement proche de sa fin affiche ${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}.</li>
    <li><strong>Validate from Cache</strong> fait la même vérification à la demande. <strong>Clear All</strong> termine la session et vide le formulaire ; <strong>Clear Cached License</strong> supprime la copie enregistrée (le fichier téléchargé est conservé).</li>
  </ul>

  <h3>Mettre à jour l’app (en un clic)</h3>
  <ol>
    <li>L’app vérifie toutes les 24 heures, ou le client clique sur <strong>Check for updates</strong>.</li>
    <li>La fenêtre de mise à jour affiche la nouvelle version et le journal des modifications du vendeur.</li>
    <li><strong>Update &amp; restart</strong> : l’app télécharge la nouvelle version, se ferme, remplace ses fichiers et se rouvre avec <strong>Updated from version 1.4.0 to 1.5.0.</strong> et ${status('VALID (AUTO)', 'ok')}.</li>
  </ol>
  ${fig('sdk-update-prompt.png', 'Fenêtre Update available avec le journal des modifications et le bouton Update and restart', 'La fenêtre de mise à jour. Une mise à jour obligatoire n’a pas de bouton de fermeture : elle s’installe maintenant ou au prochain démarrage.')}
  <ul>
    <li><strong>No update</strong> : l’app utilise déjà la version la plus récente que la licence autorise.</li>
    <li><strong>Update failed</strong> : la fenêtre l’indique et la version précédente continue de fonctionner.</li>
  </ul>

  <h3>Quel type de licence choisir ?</h3>
  <table class="doc-table">
    <thead><tr><th>Type</th><th>À utiliser quand…</th><th>Exemple</th></tr></thead>
    <tbody>
      <tr><td><a class="doc-inline-link" href="/perpetual-license">Perpetual</a></td><td>Le client achète une fois et garde l’app.</td><td>Un PC, pas de date de fin.</td></tr>
      <tr><td><a class="doc-inline-link" href="/trial-license">Trial</a></td><td>Le client essaie l’app complète pendant quelques jours.</td><td>7 jours, sur un seul PC.</td></tr>
      <tr><td><a class="doc-inline-link" href="/subscription-license">Subscription</a></td><td>Le client paie chaque mois ou chaque année.</td><td>L’app s’arrête à la date de fin, sauf si la licence est renouvelée.</td></tr>
      <tr><td><a class="doc-inline-link" href="/node-locked-license">Node-Locked</a></td><td>La licence doit fonctionner sur <strong>une seule machine</strong>.</td><td>Un fichier copié sur un autre PC affiche WRONG DEVICE.</td></tr>
      <tr><td><a class="doc-inline-link" href="/floating-license">Floating</a></td><td>Une équipe partage quelques sièges ; le premier qui ouvre l’app en prend un.</td><td>Cinq employés, deux sièges.</td></tr>
      <tr><td><a class="doc-inline-link" href="/concurrent-license">Concurrent</a></td><td>Un nombre fixe de <strong>PC</strong> peut utiliser la licence.</td><td>Deux sièges = deux PC activés, jusqu’à ce que le vendeur en libère un.</td></tr>
      <tr><td><a class="doc-inline-link" href="/credit-based-license">Credit-Based</a></td><td>Le client paie avec des crédits, et les fonctionnalités ont des prix différents.</td><td>1 000 crédits ; un export PDF en coûte 5.</td></tr>
      <tr><td><a class="doc-inline-link" href="/usage-based-license">Usage-Based</a></td><td>Le client achète un nombre d’utilisations.</td><td>500 exports.</td></tr>
    </tbody>
  </table>

  <h2 id="app-messages">Messages de l’app et solutions</h2>
  <p>Les statuts que vos clients verront le plus souvent sous <strong>Validation Status</strong> dans BillCraft Desktop, ce qu’ils signifient et qui doit agir. La plupart des phrases viennent de LicenPro, et votre app reçoit les mêmes du SDK. Quand tous les appareils ou tous les sièges sont utilisés, le SDK donne le code <code>MaxActivationsReached</code> ou <code>MaxConcurrentSessionsReached</code> : affichez votre propre phrase pour ces deux codes, comme le fait BillCraft. Vert = tout va bien, orange = attention, rouge = la licence n’est pas utilisable sur ce PC.</p>
  ${fig('example-app-wrong-device.png', 'BillCraft Desktop affichant WRONG DEVICE, This license is bound to a different device ; clé masquée', 'Un statut rouge (repère 4) : une licence Node-Locked essayée sur un PC auquel elle n’est pas liée.')}

  <h3>Vert et orange : l’app fonctionne</h3>
  <table class="doc-table">
    <thead><tr><th>Statut</th><th>Quand</th><th>Que faire</th></tr></thead>
    <tbody>
      <tr><td>${status('VALID', 'ok')}</td><td>Le fichier, la clé et la vérification serveur sont validés. Une fenêtre <strong>License Valid!</strong> indique le type et les dates.</td><td>Rien.</td></tr>
      <tr><td>${status('VALID (AUTO)', 'ok')}</td><td>Au démarrage, l’app a validé toute seule sa copie enregistrée.</td><td>Rien.</td></tr>
      <tr><td>${status('VALID (CACHED)', 'ok')}</td><td>Le client a cliqué sur <strong>Validate from Cache</strong>.</td><td>Rien.</td></tr>
      <tr><td>${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}</td><td>Un abonnement se termine dans les 7 jours. (Pour un essai, l’avertissement n’apparaît que si l’app active <code>IncludeTrialInExpiryWarnings</code>.) Une fenêtre <strong>Subscription ending soon</strong> peut aussi apparaître.</td><td>Client : renouveler. Vendeur : repousser la date de fin ; l’app la récupère en ligne.</td></tr>
      <tr><td>${status('VALID — offline, retrying', 'warn')}</td><td>L’app a perdu le serveur alors qu’elle était ouverte et 3 vérifications sont restées sans réponse, soit environ 3 minutes (pas d’internet, pare-feu, serveur indisponible), par exemple ${said('Cannot reach the licensing server: No such host is known. … Retrying automatically.')}</td><td>Continuez à travailler ; vérifiez la connexion. Le statut passe tout seul à ${status('VALID — back online', 'ok')}.</td></tr>
      <tr><td>${status('VALID — session not connected', 'warn')}</td><td>La licence est valide, mais la session active n’a pas pu démarrer, pour une raison autre que la licence (en général le réseau).</td><td>Vérifiez internet, puis validez de nouveau.</td></tr>
      <tr><td>${status('SESSION ENDED', 'warn')}</td><td>${said('This session was ended from the LicenPro dashboard and its seat was released. Validate the license again to take a free seat.')} Le vendeur a cliqué sur <strong>Disconnect</strong>.</td><td>Client : <strong>Validate License</strong> de nouveau. Vendeur : utilisez plutôt <strong>Block</strong> si le PC doit rester à l’écart.</td></tr>
    </tbody>
  </table>

  <h3>Rouge : l’app cesse d’utiliser la licence</h3>
  <table class="doc-table">
    <thead><tr><th>Statut et phrase</th><th>Pourquoi</th><th>Que faire</th></tr></thead>
    <tbody>
      <tr><td>${status('PENDING APPROVAL', 'warn')} ${said('This device is pending approval by the vendor of this license. Validate again after the vendor approves it.')}</td><td>Node-Locked avec approbation du propriétaire : ce PC a demandé à être lié.</td><td>Vendeur : Device Binding → <strong>Approve Device</strong>. Client : validez de nouveau.</td></tr>
      <tr><td>${status('REJECTED', 'bad')} ${said('The vendor rejected this device for this license. Contact the vendor if you need to use it here.')}</td><td>Le vendeur a refusé ce PC.</td><td>Vendeur : <strong>Allow requests again</strong> si le PC doit pouvoir redemander.</td></tr>
      <tr><td>${status('WRONG DEVICE', 'bad')} ${said('This license is bound to a different device.')}</td><td>Licence Node-Locked utilisée sur un autre PC que le PC lié (fichier copié, nouveau PC).</td><td>Vendeur : <strong>Unbind device</strong> sur la licence, puis le nouveau PC valide.</td></tr>
      <tr><td>${status('BLOCKED', 'bad')} ${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>Le vendeur a bloqué ce PC (barre latérale <strong>Activations</strong> → <strong>View Details</strong> (icône en forme de flèche) → <strong>Block Device</strong>, ou <strong>Block floating device</strong> pour une licence Floating).</td><td>Vendeur : <strong>Remove Block</strong> / <strong>Unblock</strong> ; le client valide de nouveau.</td></tr>
      <tr><td>${status('DEACTIVATED', 'bad')}</td><td>Le vendeur a désactivé ou délié ce PC.</td><td>Contactez le vendeur ; il peut permettre au PC de s’activer à nouveau.</td></tr>
      <tr><td>${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')}</td><td>Le vendeur a révoqué la licence. C’est irréversible.</td><td>Vendeur : émettre une nouvelle licence.</td></tr>
      <tr><td>${status('EXPIRED', 'bad')}</td><td>La date de fin est passée, ou le vendeur a terminé l’essai ou l’a converti en licence payante (la phrase précise lequel).</td><td>Renouvelez, prolongez, ou saisissez la nouvelle clé de la licence payante.</td></tr>
    </tbody>
  </table>
  ${fig('example-app-revoked.png', 'BillCraft Desktop affichant REVOKED, This license has been revoked ; clé masquée', 'REVOKED sur une app en cours d’exécution, environ une minute après que le vendeur a révoqué la licence.')}

  <h4>${status('INVALID', 'bad')} — lisez la phrase</h4>
  <table class="doc-table">
    <thead><tr><th>Phrase sous INVALID</th><th>Signification</th><th>Que faire</th></tr></thead>
    <tbody>
      <tr><td>${said('License file is valid but the provided License Key does not match.')} (avec un Support Code)</td><td>La clé appartient à une autre licence que le fichier.</td><td>Utilisez la clé et le fichier de la <strong>même</strong> licence. Voir <a class="doc-inline-link" href="/first-license#key-file">ci-dessous</a>.</td></tr>
      <tr><td>${said('All seats of this license are in use. Close the app on another device and try again.')}</td><td>Floating : chaque siège est occupé par une app ouverte (ou par une app qui a planté, pendant environ 3 minutes).</td><td>Fermez l’app sur un autre PC, patientez, ou demandez au vendeur de faire Disconnect sur une session ou d’ajouter des sièges.</td></tr>
      <tr><td>${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td><td>Perpetual, Trial ou Subscription en mode Online, ou Concurrent : la limite d’appareils est atteinte.</td><td>Vendeur : désactivez un ancien PC dans Activations, ou augmentez la limite.</td></tr>
      <tr><td>${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>Floating : un PC bloqué a validé de nouveau. Les autres types affichent ${status('BLOCKED', 'bad')} ${said('License is not valid (server status: DeviceBlocked).')}</td><td>Vendeur : débloquez-le d’abord.</td></tr>
      <tr><td>${said('This license is not valid. Contact your product owner or support.')} Lors d’une nouvelle validation : ${said('License is not valid (server status: Invalid).')}</td><td>La licence est suspendue.</td><td>Vendeur : Edit License → License Status → <strong>Valid</strong>.</td></tr>
      <tr><td>${said('A trial has already been used on this device for this product. Contact the product owner to purchase a license.')}</td><td>Un seul essai par PC et par release.</td><td>Vendez une licence, ou prolongez le premier essai.</td></tr>
      <tr><td>${said('License not found.')}</td><td>La licence a été supprimée.</td><td>Vendeur : créez une nouvelle licence.</td></tr>
      <tr><td>${said('Unable to reach the licensing server. Please check your internet connection and try again.')}</td><td>Le PC n’a pas pu joindre le serveur : le premier démarrage sur ce PC, une licence Floating ou Concurrent, ou une licence Online sans aucun jour sans internet.</td><td>Connectez-vous à internet et validez de nouveau.</td></tr>
      <tr><td>${said('Connect to the internet to keep using this app')}</td><td><code>CheckInRequired</code> : le PC est resté sans internet plus longtemps que le vendeur ne l’autorise.</td><td>Connectez-vous une fois à internet. Vendeur : les jours se règlent dans <a class="doc-inline-link" href="/sdk/offline-grace#online-days">Working without internet</a>.</td></tr>
    </tbody>
  </table>

  <h4>Fenêtres avant la validation</h4>
  <ul>
    <li><strong>Required</strong> — ${said('Please enter your License Key.')}</li>
    <li><strong>License file required</strong> — la première fois, choisissez le fichier <code>.bin</code> depuis <strong>My Licenses → Download License File</strong>. Ensuite, l’app utilise sa copie enregistrée.</li>
    <li><strong>Cache Not Found</strong> — ${said('No cached license. Validate online first.')}</li>
    <li>${status('Cache found - enter License Key to validate', 'warn')} — saisissez la clé une fois ; la copie enregistrée est protégée par elle.</li>
  </ul>

  <h2 id="problems">Problèmes rencontrés pendant les tests, et solutions</h2>

  <h3>1. Windows bloque l’app (« Smart App Control »)</h3>
  <p><strong>Constat :</strong> sur un PC Windows 11, l’app ne démarrait pas ; Windows indiquait que Smart App Control avait bloqué une app qu’il ne peut pas vérifier. Smart App Control peut s’activer tout seul et bloque tout programme qui n’est pas signé numériquement.</p>
  <p><strong>Solution pour les vendeurs :</strong> signez votre <code>.exe</code> (et vos DLL) avec un certificat de signature de code avant de publier la version. C’est la vraie solution pour tous les clients.</p>
  <p><strong>En attendant :</strong> le propriétaire du PC ou le service informatique peut désactiver Smart App Control (Sécurité Windows → Contrôle des applications et du navigateur → Smart App Control). Cela affaiblit une protection de Windows pour tout le PC : laissez le client décider.</p>

  <h3 id="key-file">2. « License file is valid but the provided License Key does not match »</h3>
  <p><strong>Constat :</strong> la clé d’une licence a été collée avec le fichier d’une autre. L’app affiche ${status('INVALID', 'bad')} et, par sécurité, ne dit pas quelle partie est incorrecte.</p>
  <p><strong>Solution :</strong> ouvrez la licence dans <strong>My Licenses</strong> (ou dans le tableau de bord du vendeur), copiez sa clé et téléchargez de nouveau son fichier ; le fichier porte le nom de la licence (<code>&lt;license name&gt;.bin</code> depuis le portail, <code>&lt;license name&gt;_license.bin</code> depuis le tableau de bord du vendeur ; c’est le même fichier).</p>

  <h3>3. « All seats are in use » juste après un plantage</h3>
  <p><strong>Constat :</strong> Floating, un siège. L’app a été arrêtée de force sur un PC ; l’autre PC a été refusé pendant environ 3 minutes, puis a obtenu le siège. Une fermeture normale libère le siège immédiatement.</p>
  <p><strong>Solution :</strong> attendez environ 3 minutes, ou le vendeur clique sur <strong>Disconnect</strong> pour la session restée ouverte dans <strong>Active Sessions</strong>.</p>

  <h3>4. Concurrent : fermer l’app ne libère pas le siège</h3>
  <p><strong>Constat :</strong> un siège Concurrent est un PC activé, pas une app ouverte. Un deuxième PC reste refusé après que le premier a fermé l’app.</p>
  <p><strong>Solution :</strong> le vendeur désactive le PC qui n’a plus besoin du siège (licence → Activations). Choisissez Floating si les sièges doivent suivre la personne qui a l’app ouverte.</p>

  <h3>5. « Created (UTC) » ne correspond pas à mon horloge</h3>
  <p><strong>Comportement voulu :</strong> License Details affiche <strong>Created (UTC)</strong> en UTC (Le Caire est à UTC+2, donc 06:02 en heure locale correspond à 04:02 UTC). La ligne <strong>Expires</strong> de la fenêtre License Valid! est en <strong>heure locale</strong> et l’indique.</p>
  <p><strong>Constat :</strong> BillCraft 1.4.0 et les versions antérieures affichaient l’heure locale sous le libellé UTC. <strong>Solution :</strong> mettez à jour vers 1.5.0 (Check for updates → Update &amp; restart).</p>

  <h3>6. Un renouvellement ou une prolongation d’essai n’apparaît pas dans l’app</h3>
  <p>L’app reçoit la nouvelle date de fin à sa prochaine vérification <strong>en ligne</strong> (SDK 1.13 et versions ultérieures), sans nouveau fichier. Si le PC est hors ligne, il affiche la nouvelle date dès qu’il se reconnecte. Pour les apps construites avec un SDK plus ancien, le client doit télécharger de nouveau le fichier de licence.</p>

  <h3>7. Floating : un PC est revenu en ligne mais affiche encore « offline, retrying »</h3>
  <p><strong>Constat :</strong> un PC Floating a perdu internet pendant plus de 3 minutes ; son siège est passé à un autre PC. Après le retour de la connexion, le premier PC affichait encore ${status('VALID — offline, retrying', 'warn')} au lieu d’indiquer que le siège était perdu. <strong>Contournement :</strong> fermez et rouvrez l’app ; elle affiche alors l’état réel. Corrigé dans <code>LicenPro.SDK</code> 1.15.0 (BillCraft Desktop 1.6.0) : l’application s’arrête et dit pourquoi.</p>

  <h3>8. La licence fonctionne sur un PC, pas sur l’autre (Node-Locked)</h3>
  <p>C’est Node-Locked qui fait son travail : ${status('WRONG DEVICE', 'bad')}. Pour déplacer la licence, le vendeur clique sur <strong>Unbind device</strong> ; le prochain PC qui valide devient le PC lié. Voir <a class="doc-inline-link" href="/node-locked-license">Node-Locked</a>.</p>
`;
