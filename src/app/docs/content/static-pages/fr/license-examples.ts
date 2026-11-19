import { fig, said, status } from '../examples-helpers';

/**
 * Exemples pas à pas avec de vraies captures d’écran (BillCraft Desktop, l’app d’exemple de LicenPro), ajoutés aux pages de licence
 * et à la page Première licence (voir static-pages.registry.ts). Les numéros du texte correspondent aux repères sur les images.
 */

const INTRO = `<p>Les images ci-dessous sont de vrais écrans du portail client LicenPro et de <strong>BillCraft Desktop</strong>, l’app d’exemple de LicenPro, pris pendant un test de ce type de licence sur le service en production. Les clés, les e-mails, les noms d’appareil et les adresses IP sont masqués. La façon dont le client trouve la clé et le fichier, puis les saisit dans l’app, est expliquée pas à pas sous <a class="doc-inline-link" href="/first-license#customer-guide">Première licence</a>.</p>`;

const SHARED = `
  <h3>Ce qui se passe sur une app en cours d’exécution (tous les types)</h3>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>Ce qu’affiche l’app</th></tr></thead>
    <tbody>
      <tr><td>Internet coupe pendant que l’app est ouverte (licence Online)</td><td>${status('VALID — offline, retrying', 'warn')} : l’app continue de fonctionner et réessaie. Quand le serveur répond de nouveau : ${status('VALID — back online', 'ok')}, sans aucun clic.</td></tr>
      <tr><td>Le vendeur <strong>suspend</strong> la licence</td><td>${status('INVALID', 'bad')} ${said('This license is not active and cannot be used right now.')}</td></tr>
      <tr><td>Le vendeur <strong>révoque</strong> la licence</td><td>${status('REVOKED', 'bad')} à la prochaine vérification ; les fonctionnalités sous licence sont retirées.</td></tr>
      <tr><td>Deux licences sur un PC, le vendeur en désactive une</td><td>Seule cette licence s’arrête ; l’autre continue de fonctionner.</td></tr>
    </tbody>
  </table>
`;

const SEATS_TABLE = `
  <p>Floating et Concurrent permettent tous deux à une seule clé de licence de servir plusieurs PC, jusqu’à un nombre de <strong>sièges</strong>. La différence est ce qui occupe un siège :
    avec <strong>Floating</strong>, un siège est occupé tant que l’app est <em>ouverte</em> ; avec <strong>Concurrent</strong>, un siège est occupé par un
    <em>PC activé</em> jusqu’à ce que le vendeur le libère.</p>
  <table class="doc-table">
    <thead><tr><th></th><th>Floating</th><th>Concurrent</th></tr></thead>
    <tbody>
      <tr><td><strong>Un siège, c’est…</strong></td><td>une app ouverte (une session active)</td><td>un PC activé</td></tr>
      <tr><td><strong>Siège libéré quand…</strong></td><td>l’app est fermée (immédiatement), ou environ 3 minutes après un plantage ou une perte de connexion</td><td>le vendeur désactive ce PC dans le tableau de bord</td></tr>
      <tr><td><strong>Idéal pour</strong></td><td>beaucoup d’employés, peu en même temps, n’importe quel PC</td><td>un ensemble fixe de PC</td></tr>
      <tr><td><strong>Mode d’activation</strong></td><td>toujours Online</td><td>Online ou Offline (l’activation elle-même a toujours besoin du serveur)</td></tr>
      <tr><td><strong>Refus quand c’est plein</strong></td><td>${status('INVALID', 'bad')} ${said('All seats of this license are in use. Close the app on another device and try again.')}</td><td>${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td></tr>
    </tbody>
  </table>
`;

const SEATS_FAQ = `
  <h3>Questions fréquentes des clients</h3>
  <ul>
    <li><strong>« Il est indiqué que tous les sièges sont utilisés, mais personne ne travaille. »</strong> Floating : un PC qui a planté garde son siège environ 3 minutes ; attendez et réessayez, ou demandez au vendeur de faire <strong>Disconnect</strong> sur la session restée ouverte. Concurrent : un siège appartient à un PC activé, même quand l’app est fermée ; le vendeur doit en désactiver un.</li>
    <li><strong>« Mon app affiche soudain SESSION ENDED. »</strong> Le vendeur a terminé la session depuis le tableau de bord. Cliquez de nouveau sur <strong>Validate License</strong>.</li>
    <li><strong>« Puis-je utiliser Floating sans internet ? »</strong> Non. Un siège Floating est une connexion active ; il n’existe pas de Floating hors ligne.</li>
  </ul>
`;

export const EX_FIRST_LICENSE = `
  <h2 id="customer-guide">Exemple : comment le client trouve la licence et lance l’app</h2>
  <p>De vrais écrans, pas à pas. Les numéros du texte correspondent aux repères orange sur chaque image. Les clés, les e-mails, les noms d’appareil et les adresses IP sont masqués.</p>

  <h3>Le vendeur envoie la licence</h3>
  <p>Après <strong>Licenses → Generate License</strong>, la fenêtre affiche la <strong>License Key</strong>, un bouton <strong>Send to customer</strong> (le client reçoit un e-mail et retrouve la licence dans le portail) et <strong>Download license file</strong> (un fichier <code>.bin</code> que vous envoyez vous-même).</p>
  ${fig('walkthrough-license-created.png', 'Fenêtre License Generated Successfully avec la clé, Send to customer et Download license file', 'License Generated Successfully — la clé et l’e-mail du client sont masqués.')}
  <p>À l’étape <strong>Activation</strong> de l’assistant, vous choisissez Online ou Offline ; le tableau de cette étape explique la différence.</p>
  ${fig('walkthrough-activation-mode.png', 'Generate License, étape Activation : cartes Offline et Online avec le tableau comparatif', 'Étape Activation — Online a besoin d’internet et vous permet d’arrêter l’app à sa prochaine vérification ; Offline fonctionne sans internet.')}

  <h3>Le client trouve la clé et le fichier de licence</h3>
  <p>Le client se connecte au portail client LicenPro avec l’e-mail auquel la licence a été émise.</p>
  ${fig('example-portal-home.png', 'Tableau de bord client avec le bouton My licenses repéré 1', '<strong>1</strong> — sur le tableau de bord client, cliquez sur <strong>My licenses</strong>.')}
  ${fig('example-portal-my-licenses.png', 'Liste My Licenses avec une ligne de licence repérée 2 ; clés masquées', '<strong>2</strong> — cliquez sur la licence (son nom, son type et son statut sont affichés ; seule la fin de chaque clé est visible).')}
  ${fig('example-portal-license-key.png', 'Page License Details avec le cadre License Key repéré 3 ; clé masquée', '<strong>3</strong> — <strong>License Key</strong> : le bouton en forme d’œil affiche la clé complète, le bouton de copie la copie.')}
  ${fig('example-portal-actions.png', 'Cadre Actions avec Copy License Key repéré 4 et Download License File repéré 5', '<strong>4</strong> — <strong>Copy License Key</strong>. <strong>5</strong> — <strong>Download License File</strong> enregistre <code>&lt;license name&gt;_license.bin</code> dans Téléchargements.')}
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
    <li>Elle valide toute seule à partir de sa copie enregistrée : ${status('VALID (AUTO)', 'ok')}. Pas de fichier ni de clé à saisir de nouveau.</li>
    <li>Un abonnement proche de sa fin affiche ${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}.</li>
    <li><strong>Validate from Cache</strong> fait la même vérification à la demande. <strong>Clear All</strong> termine la session et vide le formulaire ; <strong>Clear Cached License</strong> supprime la copie enregistrée (le fichier téléchargé est conservé).</li>
  </ul>

  <h3>Mettre à jour l’app (en un clic)</h3>
  <ol>
    <li>L’app vérifie toutes les 24 heures, ou le client clique sur <strong>Check for updates</strong>.</li>
    <li>La fenêtre de mise à jour affiche la nouvelle version et le journal des modifications du vendeur, et télécharge la mise à jour en arrière-plan.</li>
    <li><strong>Update &amp; restart</strong> : l’app se ferme, remplace ses fichiers et se rouvre avec <strong>Updated from version 1.4.0 to 1.5.0.</strong> et ${status('VALID (AUTO)', 'ok')}.</li>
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
      <tr><td><a class="doc-inline-link" href="/perpetual-license#worked-example">Perpetual</a></td><td>Le client achète une fois et garde l’app.</td><td>Un PC, pas de date de fin.</td></tr>
      <tr><td><a class="doc-inline-link" href="/trial-license#worked-example">Trial</a></td><td>Le client essaie l’app complète pendant quelques jours.</td><td>7 jours, un essai par PC.</td></tr>
      <tr><td><a class="doc-inline-link" href="/subscription-license#worked-example">Subscription</a></td><td>Le client paie chaque mois ou chaque année.</td><td>L’app s’arrête à la date de fin si elle n’est pas renouvelée.</td></tr>
      <tr><td><a class="doc-inline-link" href="/node-locked-license#worked-example">Node-Locked</a></td><td>La licence doit fonctionner sur <strong>une seule machine</strong>.</td><td>Un fichier copié sur un autre PC affiche WRONG DEVICE.</td></tr>
      <tr><td><a class="doc-inline-link" href="/floating-license#worked-example">Floating</a></td><td>Une équipe partage quelques sièges ; le premier qui ouvre l’app en prend un.</td><td>Cinq employés, deux sièges.</td></tr>
      <tr><td><a class="doc-inline-link" href="/concurrent-license#worked-example">Concurrent</a></td><td>Un nombre fixe de <strong>PC</strong> peut utiliser la licence.</td><td>Deux sièges = deux PC activés, jusqu’à ce que le vendeur en libère un.</td></tr>
    </tbody>
  </table>

  <h2 id="app-messages">Messages de l’app et solutions</h2>
  <p>Tous les statuts qu’affiche BillCraft Desktop sous <strong>Validation Status</strong>, ce qu’ils signifient et qui doit agir. Votre propre app peut formuler les choses autrement, mais le SDK renvoie les mêmes statuts et les mêmes phrases LicenPro. Vert = tout va bien, orange = attention, rouge = la licence n’est pas utilisable sur ce PC.</p>
  ${fig('example-app-wrong-device.png', 'BillCraft Desktop affichant WRONG DEVICE, This license is bound to a different device ; clé masquée', 'Un statut rouge (repère 4) : une licence Node-Locked essayée sur un PC auquel elle n’est pas liée.')}

  <h3>Vert et orange : l’app fonctionne</h3>
  <table class="doc-table">
    <thead><tr><th>Statut</th><th>Quand</th><th>Que faire</th></tr></thead>
    <tbody>
      <tr><td>${status('VALID', 'ok')}</td><td>Le fichier, la clé et la vérification serveur sont validés. Une fenêtre <strong>License Valid!</strong> indique le type et les dates.</td><td>Rien.</td></tr>
      <tr><td>${status('VALID (AUTO)', 'ok')}</td><td>Au démarrage, l’app a validé toute seule sa copie enregistrée.</td><td>Rien.</td></tr>
      <tr><td>${status('VALID (CACHED)', 'ok')}</td><td>Le client a cliqué sur <strong>Validate from Cache</strong>.</td><td>Rien.</td></tr>
      <tr><td>${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}</td><td>Un abonnement ou un essai se termine bientôt. Une fenêtre <strong>Subscription ending soon</strong> peut aussi apparaître.</td><td>Client : renouveler. Vendeur : repousser la date de fin ; l’app la récupère en ligne.</td></tr>
      <tr><td>${status('VALID — offline, retrying', 'warn')}</td><td>L’app a perdu le serveur alors qu’elle était ouverte (pas d’internet, pare-feu, serveur indisponible), par exemple ${said('Cannot reach the licensing server: No such host is known. … Retrying automatically.')}</td><td>Continuez à travailler ; vérifiez la connexion. Le statut passe tout seul à ${status('VALID — back online', 'ok')}.</td></tr>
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
      <tr><td>${status('BLOCKED', 'bad')} ${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>Le vendeur a bloqué ce PC (Activations, ou <strong>Block floating device</strong>).</td><td>Vendeur : <strong>Remove Block</strong> / <strong>Unblock</strong> ; le client valide de nouveau.</td></tr>
      <tr><td>${status('DEACTIVATED', 'bad')}</td><td>Le vendeur a désactivé ou délié ce PC.</td><td>Contactez le vendeur ; il peut permettre au PC de s’activer à nouveau.</td></tr>
      <tr><td>${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')}</td><td>Le vendeur a révoqué la licence. C’est irréversible.</td><td>Vendeur : émettre une nouvelle licence.</td></tr>
      <tr><td>${status('EXPIRED', 'bad')}</td><td>La date de fin est passée, ou le vendeur a terminé l’essai ou l’a converti en licence payante (la phrase précise lequel).</td><td>Renouvelez, prolongez, ou saisissez la nouvelle clé de la licence payante.</td></tr>
    </tbody>
  </table>
  ${fig('example-app-revoked.png', 'BillCraft Desktop affichant REVOKED, This license has been revoked ; clé masquée', 'REVOKED sur une app en cours d’exécution, quelques secondes après que le vendeur a révoqué la licence.')}

  <h4>${status('INVALID', 'bad')} — lisez la phrase</h4>
  <table class="doc-table">
    <thead><tr><th>Phrase sous INVALID</th><th>Signification</th><th>Que faire</th></tr></thead>
    <tbody>
      <tr><td>${said('License file is valid but the provided License Key does not match.')} (avec un Support Code)</td><td>La clé appartient à une autre licence que le fichier.</td><td>Utilisez la clé et le fichier de la <strong>même</strong> licence. Voir <a class="doc-inline-link" href="/first-license#key-file">ci-dessous</a>.</td></tr>
      <tr><td>${said('All seats of this license are in use. Close the app on another device and try again.')}</td><td>Floating : chaque siège est occupé par une app ouverte (ou par une app qui a planté, pendant environ 3 minutes).</td><td>Fermez l’app sur un autre PC, patientez, ou demandez au vendeur de faire Disconnect sur une session ou d’ajouter des sièges.</td></tr>
      <tr><td>${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td><td>Perpetual, Trial, Subscription ou Concurrent : la limite d’appareils est atteinte.</td><td>Vendeur : désactivez un ancien PC dans Activations, ou augmentez la limite.</td></tr>
      <tr><td>${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>Un PC bloqué a validé de nouveau.</td><td>Vendeur : débloquez-le d’abord.</td></tr>
      <tr><td>${said('This license is not active and cannot be used right now.')}</td><td>La licence est suspendue.</td><td>Vendeur : réactivez-la.</td></tr>
      <tr><td>${said('A trial has already been used on this device for this product. Contact the product owner to purchase a license.')}</td><td>Un seul essai par PC et par produit.</td><td>Vendez une licence, ou prolongez le premier essai.</td></tr>
      <tr><td>${said('No license was found for this license key. Check the key and try again.')}</td><td>Faute de frappe, ou la licence a été supprimée.</td><td>Copiez de nouveau la clé depuis le portail (étape 4 ci-dessus).</td></tr>
      <tr><td>${said('An error occurred while sending the request.')}</td><td>Le PC n’a pas pu joindre le serveur pour une vérification qui en a besoin (par exemple la première activation d’une licence Concurrent Offline).</td><td>Connectez-vous une fois à internet et validez de nouveau.</td></tr>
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
  <p><strong>Solution :</strong> ouvrez la licence dans <strong>My Licenses</strong> (ou dans le tableau de bord du vendeur), copiez sa clé et téléchargez de nouveau son fichier ; le fichier porte le nom de la licence (<code>&lt;license name&gt;_license.bin</code>).</p>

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
  <p><strong>Constat :</strong> un PC Floating a perdu internet pendant plus de 3 minutes ; son siège est passé à un autre PC. Après le retour de la connexion, le premier PC affichait encore ${status('VALID — offline, retrying', 'warn')} au lieu d’indiquer que le siège était perdu. <strong>Contournement :</strong> fermez et rouvrez l’app ; elle affiche alors l’état réel. Une correction est prévue.</p>

  <h3>8. La licence fonctionne sur un PC, pas sur l’autre (Node-Locked)</h3>
  <p>C’est Node-Locked qui fait son travail : ${status('WRONG DEVICE', 'bad')}. Pour déplacer la licence, le vendeur clique sur <strong>Unbind device</strong> ; le prochain PC qui valide devient le PC lié. Voir <a class="doc-inline-link" href="/node-locked-license#worked-example">Node-Locked</a>.</p>
`;

export const EX_NODE_LOCKED = `
  <h2 id="worked-example">Exemple avec de vrais écrans</h2>
  <p>Une licence Node-Locked fonctionne sur <strong>une seule machine</strong>. La première fois que l’app valide, LicenPro enregistre l’empreinte matérielle de ce PC et y lie la licence. La même clé et le même fichier sont refusés sur tout autre PC.</p>
  ${INTRO}

  <h3>Auto-bind (Online)</h3>
  <ol>
    <li><strong>Vendeur :</strong> Generate License → <strong>Node-Locked</strong> → <strong>Online</strong> → produit, version, <strong>License holder</strong> (le client) → mode de liaison <strong>Auto-bind</strong> → Generate. Envoyez au client la clé et le fichier.</li>
    <li><strong>PC 1 :</strong> le client choisit le fichier, colle la clé et clique sur <strong>Validate License</strong> → ${status('VALID', 'ok')}. La licence est maintenant liée à PC 1 ; <strong>Active Devices</strong> du portail l’affiche.</li>
    <li><strong>Le même fichier et la même clé sur PC 2</strong> → ${status('WRONG DEVICE', 'bad')} ${said('This license is bound to a different device.')} Le vendeur voit la tentative sous <strong>Access Attempts</strong> et reçoit une alerte de partage.</li>
  </ol>
  ${fig('example-app-wrong-device.png', 'BillCraft Desktop sur un deuxième PC affichant WRONG DEVICE ; clé masquée', 'PC 2 avec une licence liée à PC 1 : WRONG DEVICE (repère 4).')}
  <ol start="4">
    <li><strong>Au prochain démarrage sur PC 1 :</strong> ${status('VALID (AUTO)', 'ok')}.</li>
  </ol>

  <h4>Déplacer la licence vers un nouveau PC</h4>
  <ol>
    <li><strong>Vendeur :</strong> page de la licence → <strong>Unbind device</strong> (motif facultatif) → <strong>Device Unbound!</strong> L’ancien PC perd l’accès immédiatement.</li>
    <li>Si l’ancien PC exécute encore l’app, elle affiche ${status('DEACTIVATED', 'bad')} à sa prochaine vérification.</li>
    <li><strong>Nouveau PC :</strong> il valide avec le même fichier et la même clé → ${status('VALID', 'ok')}. Il est maintenant le PC lié.</li>
  </ol>
  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Délier avant que le nouveau PC valide</span>
      <p>Avec Auto-bind, le premier PC qui valide après un unbind prend la licence. Si l’ancien PC valide de nouveau avant le nouveau, il se lie à nouveau. Demandez au client de fermer d’abord l’app sur l’ancien PC.</p>
    </div>
  </div>

  <h3>Approbation du propriétaire</h3>
  <p>Le vendeur voit chaque machine avant qu’elle puisse exécuter l’app.</p>
  <ol>
    <li><strong>Vendeur :</strong> Generate License → Node-Locked → Online → mode de liaison <strong>Product owner approval</strong>. Tant qu’aucun PC n’a fait de demande, l’onglet Device Binding indique <strong>Awaiting First Activation</strong>.</li>
  </ol>
  ${fig('walkthrough-nl-awaiting-first-activation.png', 'Onglet Device Binding : Pending Activation, Awaiting First Activation', 'Avant qu’un PC ne valide.')}
  <ol start="2">
    <li><strong>PC 1</strong> valide → ${status('PENDING APPROVAL', 'warn')} ${said('This device is pending approval by the vendor of this license. Validate again after the vendor approves it.')}</li>
    <li><strong>Vendeur :</strong> Device Binding affiche <strong>Device Awaiting Approval</strong> avec <strong>Approve Device</strong> et <strong>Reject</strong>.</li>
  </ol>
  ${fig('walkthrough-nl-awaiting-approval.png', 'Onglet Device Binding : Device Awaiting Approval avec les boutons Approve Device et Reject ; clé, e-mail et hardware ID masqués', 'Un PC demande à être lié.')}
  <ol start="4">
    <li><strong>Approuver :</strong> <strong>Approve Device</strong> → <strong>Device Approved</strong>. Le client clique de nouveau sur <strong>Validate License</strong> → ${status('VALID', 'ok')}.</li>
    <li><strong>Ou refuser :</strong> <strong>Reject</strong> et confirmez. Le PC affiche ${status('REJECTED', 'bad')} ${said('The vendor rejected this device for this license. Contact the vendor if you need to use it here.')}</li>
  </ol>
  ${fig('walkthrough-nl-device-rejected.png', 'Onglet Device Binding : Device rejected, A device was rejected, bouton Allow requests again', 'Après un refus. Allow requests again permet à un PC de faire une nouvelle demande.')}
  <p>Un refus ne bloque que ce PC. Pendant qu’un PC attend, un autre PC qui essaie voit ${said("Another device's request for this license is pending approval by the vendor. Only one device can use it.")}</p>

  <h3>Offline (sans internet après le premier lancement)</h3>
  <ol>
    <li><strong>Vendeur :</strong> Generate License → Node-Locked → <strong>Offline</strong> → Auto-bind.</li>
    <li><strong>PC 1, avec internet une fois :</strong> il valide le fichier → ${status('VALID', 'ok')}. Cette première vérification lie le PC et enregistre une copie protégée à côté de l’app.</li>
    <li><strong>Sans internet :</strong> l’app s’ouvre avec ${status('VALID (AUTO)', 'ok')} ; <strong>Validate from Cache</strong> et une nouvelle validation du fichier fonctionnent aussi hors ligne.</li>
    <li><strong>Un autre PC</strong> avec le même fichier → ${status('WRONG DEVICE', 'bad')} ; un dossier d’app copié ne fonctionne pas non plus.</li>
  </ol>
  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Révoquer une licence Offline</span>
      <p>Une app Offline interroge le serveur chaque fois qu’elle peut le joindre. Une révocation ou un blocage atteint un PC la prochaine fois qu’il est en ligne ; un PC qui ne se connecte jamais continue de fonctionner jusque-là. Utilisez Online si vous devez pouvoir arrêter l’app immédiatement.</p>
    </div>
  </div>

  <h3>Ce que le vendeur peut faire sur une app en cours d’exécution</h3>
  <table class="doc-table">
    <thead><tr><th>Action du vendeur</th><th>L’app (en une minute environ)</th><th>Annuler</th></tr></thead>
    <tbody>
      <tr><td>Licenses → <strong>Revoke License</strong> (saisir le nom de la licence pour confirmer)</td><td>${status('REVOKED', 'bad')} ${said('This license has been revoked.')} Les fonctionnalités sont retirées.</td><td>Impossible : émettez une nouvelle licence.</td></tr>
      <tr><td>Activations → <strong>Block Device</strong></td><td>${status('BLOCKED', 'bad')} avec une phrase indiquant que cet appareil a été bloqué.</td><td><strong>Remove Block</strong> → <strong>Unblocked!</strong> ; validez de nouveau → ${status('VALID', 'ok')}</td></tr>
      <tr><td>Page de la licence → <strong>Unbind device</strong></td><td>${status('DEACTIVATED', 'bad')} — le PC n’est plus lié.</td><td>Le prochain PC qui valide se lie (ou demande l’approbation).</td></tr>
    </tbody>
  </table>
`;

export const EX_PERPETUAL = `
  <h2 id="worked-example">Exemple avec de vrais écrans</h2>
  ${INTRO}
  ${fig('example-app-valid.png', 'BillCraft Desktop avec une licence Perpetual validée : VALID, License Details Type Perpetual ; clé masquée', 'Une licence Perpetual validée sur un PC : Type <strong>Perpetual</strong>, pas de date de fin, fonctionnalités listées (repères 4 à 6).')}
  <ol>
    <li><strong>Vendeur :</strong> Generate License → <strong>Perpetual License</strong> → <strong>Online</strong> → produit et version, client → Details : <strong>Max activations 1</strong>, pas de date de fin.</li>
    <li><strong>PC 1 :</strong> il valide → ${status('VALID', 'ok')}. <strong>Active Devices</strong> du portail affiche maintenant PC 1 (1/1).</li>
    <li><strong>PC 2 avec la même clé</strong> → ${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</li>
    <li><strong>Pour la déplacer :</strong> le vendeur ouvre <strong>Activations</strong> et désactive PC 1 (si l’app y est ouverte, elle affiche ${status('DEACTIVATED', 'bad')}). PC 2 peut alors valider → ${status('VALID', 'ok')}.</li>
  </ol>
  <p><strong>Perpetual Offline :</strong> après le premier lancement, l’app ne contacte plus le serveur. Elle continue de fonctionner sans internet ; une révocation n’atteint pas un PC qui ne se connecte jamais.</p>
  ${SHARED}
`;

export const EX_TRIAL = `
  <h2 id="worked-example">Exemple avec de vrais écrans</h2>
  ${INTRO}
  <ol>
    <li><strong>Vendeur :</strong> Generate License → <strong>Trial</strong> → définissez la fin de l’essai et la <strong>Device limit</strong> (1 est une bonne valeur par défaut).</li>
    <li><strong>Client :</strong> il valide → ${status('VALID', 'ok')}. La fenêtre <strong>License Valid!</strong> affiche <strong>Expires: … (local time)</strong>, la fin exacte selon l’horloge du PC.</li>
    <li><strong>À l’heure de fin</strong>, une app en cours d’exécution passe à ${status('EXPIRED', 'bad')} en une minute environ ; ouverte plus tard, elle démarre en ${status('EXPIRED', 'bad')}.</li>
  </ol>
  <table class="doc-table">
    <thead><tr><th>Ce que fait le vendeur (page Trials ou page de la licence)</th><th>Ce qu’affiche l’app</th></tr></thead>
    <tbody>
      <tr><td><strong>Extend</strong> : prolonger l’essai</td><td>La nouvelle fin arrive dans l’app à la prochaine vérification en ligne ; pas de nouveau fichier.</td></tr>
      <tr><td><strong>End trial</strong> : terminer l’essai maintenant</td><td>${status('EXPIRED', 'bad')} ${said('This trial has been ended by the product owner and can no longer be used.')}</td></tr>
      <tr><td><strong>Convert to paid</strong> (une nouvelle licence avec une nouvelle clé)</td><td>${status('EXPIRED', 'bad')} ${said('This trial has expired: it was converted to a paid license. Enter your new license key (sent to your e-mail).')} Le client colle la nouvelle clé et valide.</td></tr>
      <tr><td>Une <strong>deuxième clé d’essai</strong> pour le même produit sur le même PC</td><td>${status('INVALID', 'bad')} ${said('A trial has already been used on this device for this product. Contact the product owner to purchase a license.')}</td></tr>
    </tbody>
  </table>
  ${SHARED}
`;

export const EX_SUBSCRIPTION = `
  <h2 id="worked-example">Exemple avec de vrais écrans</h2>
  ${INTRO}
  <ol>
    <li><strong>Vendeur :</strong> Generate License → <strong>Subscription</strong> → fin de la période payée (par exemple un mois), <strong>Device limit</strong> 1.</li>
    <li><strong>Client :</strong> il valide → ${status('VALID', 'ok')}. La page de la licence dans le portail affiche <strong>Expires On</strong>.</li>
    <li><strong>Quelques jours avant la fin</strong>, une fenêtre <strong>Subscription ending soon</strong> apparaît (par exemple « ends on 2026-12-11 (3 day(s) left) »), et au démarrage le statut indique ${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}. Le tableau de bord la compte sous <strong>Expiring Soon</strong>.</li>
    <li><strong>Renouvelée :</strong> le vendeur repousse la date de fin (Edit License ou Extend). La nouvelle date arrive dans l’app à la prochaine vérification en ligne ; pas de nouveau fichier.</li>
    <li><strong>Non renouvelée :</strong> à l’heure de fin, l’app en cours d’exécution passe à ${status('EXPIRED', 'bad')} et demande au client de contacter le vendeur. Lors de notre test, le tableau de bord affichait <em>Expired</em> et l’app est passée au rouge dans la même seconde.</li>
  </ol>
  <p><strong>Subscription Offline :</strong> l’app fonctionne sans internet jusqu’à la date de fin inscrite dans son fichier. Elle interroge le serveur chaque fois qu’elle peut le joindre, donc un renouvellement ou une révocation prend effet la prochaine fois que le PC est en ligne.</p>
  ${SHARED}
`;

export const EX_FLOATING = `
  <h2 id="worked-example">Exemple avec de vrais écrans</h2>
  ${INTRO}
  ${SEATS_TABLE}
  <p>L’exemple utilise une licence avec <strong>un siège</strong> et deux PC.</p>
  <ol>
    <li><strong>Vendeur :</strong> Generate License → <strong>Floating</strong> (toujours Online) → produit et version, client → <strong>Max Users 1</strong>.</li>
    <li><strong>PC 1</strong> valide → ${status('VALID', 'ok')}. L’onglet <strong>Active Sessions</strong> de la page de la licence affiche une session active (1/1).</li>
  </ol>
  ${fig('walkthrough-floating-active-sessions.png', 'Page d’une licence Floating, onglet Active Sessions avec une session active ; utilisateur, appareil, IP et clé masqués', 'Active Sessions — qui occupe le siège en ce moment.')}
  <ol start="3">
    <li><strong>PC 2, pendant que PC 1 est ouvert :</strong> ${status('INVALID', 'bad')} ${said('All seats of this license are in use. Close the app on another device and try again.')}</li>
    <li><strong>PC 1 ferme l’app normalement</strong> → le siège est libre <em>immédiatement</em> ; PC 2 valide → ${status('VALID', 'ok')}.</li>
    <li><strong>Un PC plante</strong> (coupure de courant, app arrêtée de force) : le siège reste occupé environ <strong>3 minutes</strong>, car le serveur attend le heartbeat manquant ; ensuite l’autre PC l’obtient.</li>
  </ol>

  <h4>Le vendeur termine ou bloque une session</h4>
  <p>Licence → <strong>Active Sessions</strong> → l’icône en forme d’œil sur une ligne → <strong>Session Details</strong>.</p>
  ${fig('walkthrough-floating-session-details.png', 'Fenêtre Session Details avec les boutons Block floating device et Disconnect ; utilisateur, appareil, IP et hardware ID masqués', 'Session Details — Disconnect libère le siège maintenant ; Block floating device tient ce PC à l’écart.')}
  <table class="doc-table">
    <thead><tr><th>Action du vendeur</th><th>L’app sur ce PC</th><th>Ensuite</th></tr></thead>
    <tbody>
      <tr><td><strong>Disconnect</strong> (confirmer avec <strong>Disconnect Session</strong>)</td><td>${status('SESSION ENDED', 'warn')} ${said('This session was ended from the LicenPro dashboard and its seat was released. Validate the license again to take a free seat.')}</td><td>Le siège est libre. Si ce PC valide de nouveau alors qu’un siège est libre, il en récupère un : Disconnect n’est pas une interdiction.</td></tr>
      <tr><td><strong>Block floating device</strong> → <strong>Block device &amp; disconnect</strong></td><td>${status('BLOCKED', 'bad')} ${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>Une nouvelle validation affiche ${status('INVALID', 'bad')} avec la même phrase jusqu’à ce que le vendeur clique sur <strong>Unblock</strong> sous <strong>Blocked floating devices</strong>.</td></tr>
    </tbody>
  </table>
  ${fig('walkthrough-floating-block-device.png', 'Fenêtre Block floating device avec le motif et le bouton Block device and disconnect ; nom de l’appareil masqué', 'Block floating device — déconnecte le PC et le tient à l’écart jusqu’au déblocage.')}

  <h4>Changer le nombre de sièges</h4>
  <p>Modifiez la licence et augmentez <strong>Max Users</strong> (de 1 à 2) : un deuxième PC peut prendre un siège immédiatement. Vous ne pouvez pas descendre en dessous du nombre de sièges utilisés : ${said("The license wasn't saved — Max active users cannot be lower than the current seat usage (2).")}</p>

  <h4>Révoquer</h4>
  <p><strong>Revoke License</strong> arrête toutes les copies ouvertes en quelques secondes : ${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')}</p>

  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Problème connu : un PC qui perd internet (novembre 2026)</span>
      <p>Un PC qui perd sa connexion affiche ${status('VALID — offline, retrying', 'warn')}. Après environ 3 minutes, le serveur libère son siège et un autre PC peut le prendre. Lors de notre test, le PC déconnecté affichait encore <em>offline, retrying</em> après le retour de sa connexion, au lieu d’indiquer que son siège était perdu. Une correction est prévue ; en attendant, fermez et rouvrez l’app après une longue coupure.</p>
    </div>
  </div>
  ${SEATS_FAQ}
`;

export const EX_CONCURRENT = `
  <h2 id="worked-example">Exemple avec de vrais écrans</h2>
  ${INTRO}
  ${SEATS_TABLE}
  <p>L’exemple utilise une licence avec <strong>un siège</strong> et deux PC.</p>
  <ol>
    <li><strong>Vendeur :</strong> Generate License → <strong>Concurrent</strong> → Online ou Offline → <strong>Max Users 1</strong>.</li>
    <li><strong>PC 1</strong> valide → ${status('VALID', 'ok')}. Le PC est <em>activé</em> et occupe le siège ; <strong>Active Devices</strong> du portail affiche 1/1.</li>
    <li><strong>PC 2</strong> valide → ${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</li>
    <li><strong>Fermer l’app sur PC 1 ne libère pas le siège.</strong> PC 1 reste activé.</li>
    <li><strong>Pour donner le siège à PC 2</strong>, le vendeur ouvre l’onglet <strong>Activations</strong> de la licence et clique sur <strong>Deactivate</strong> pour PC 1. PC 2 peut alors valider → ${status('VALID', 'ok')}.</li>
  </ol>
  <table class="doc-table">
    <thead><tr><th>Action du vendeur</th><th>L’app</th></tr></thead>
    <tbody>
      <tr><td><strong>Disconnect</strong> sur une session en cours</td><td>${status('SESSION ENDED', 'warn')} ${said('This session was ended from the LicenPro dashboard. Validate the license again to reconnect.')} Le PC garde son activation, donc le siège reste pris.</td></tr>
      <tr><td><strong>Revoke License</strong></td><td>${status('REVOKED', 'bad')} en quelques secondes (Online, et copies Offline quand elles sont en ligne).</td></tr>
    </tbody>
  </table>
  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Concurrent Offline compte quand même les sièges</span>
      <p>Une licence Concurrent créée en <strong>Offline</strong> s’active en ligne la première fois et réserve un siège comme la version Online. Ensuite, l’app fonctionne à partir de son fichier. Un nouveau PC <strong>sans internet</strong> est refusé après environ 20 secondes avec ${status('INVALID', 'bad')} ${said('An error occurred while sending the request.')} : chaque PC a besoin d’internet une fois pour s’activer. La liste des licences du vendeur peut afficher le mode <em>Online</em>, car l’activation se fait en ligne ; le fichier de licence et l’app indiquent <em>Offline</em>.</p>
    </div>
  </div>
  ${SEATS_FAQ}
`;
