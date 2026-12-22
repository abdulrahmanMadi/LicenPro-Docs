import { fig } from '../examples-helpers';
import { CSPROJ_PUBLIC_KEY, CSPROJ_SETTINGS, DESKTOP_STARTUP, GITIGNORE_SETTINGS, INSTALL_SDK, NEW_TEST_APP, SETTINGS_JSON, VALIDATE_PROGRAM } from '../setup-code';

/** Démarrage rapide : d'un compte vide à une licence validée. Chaque étape a été vérifiée avec le tableau de bord et le SDK 1.18.0. */
export const HTML = `<header class="help-page-header">
    <h1>Démarrage rapide</h1>
    <p class="lead">
      Suivez ces étapes dans l'ordre, d'un nouveau compte à une application qui vérifie sa licence : créez un <strong>produit</strong> dans le
      <strong>tableau de bord</strong>, mettez deux clés dans votre projet, créez une <strong>licence</strong>, puis validez-la avec le <strong>.NET SDK</strong>.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-abstract-26"></i>
    <div>
      <span class="callout-title">Les quatre éléments dont votre application a besoin</span>
      <p>
        <strong>Clé publique (Public key)</strong> — intégrée à votre application. Elle prouve qu'un fichier de licence vient de vous.<br />
        <strong>Clé API</strong> — dans <code>licenpro.settings.json</code>, à côté de votre exe. Elle permet à votre application de parler au serveur LicenPro.<br />
        <strong>Fichier de licence</strong> (<code>.bin</code>) et <strong>clé de licence</strong> — vous envoyez les deux à chaque client.
      </p>
    </div>
  </div>

  <h2>Avant de commencer</h2>
  <ul style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Un compte LicenPro : <a href="https://www.licenpro.tech" class="doc-inline-link" target="_blank" rel="noopener noreferrer">www.licenpro.tech</a>. Le plan Free suffit pour cette page.</li>
    <li>Une application Windows en .NET Framework 4.6.2 ou plus récent, .NET Core 3.1, ou .NET 6 à 10, en 32 ou 64 bits (<code>LicenPro.SDK</code> 1.19.0 ou plus récent ; les versions plus anciennes demandent .NET 8). Voir <a href="/sdk/dotnet#frameworks" class="doc-inline-link">quelles versions de .NET, 32 et 64 bits</a>.</li>
  </ul>

  <h2>1. Créer votre compte</h2>
  <p>
    Inscrivez-vous sur <a href="https://www.licenpro.tech" class="doc-inline-link" target="_blank" rel="noopener noreferrer">www.licenpro.tech</a> avec votre e-mail, Google ou Microsoft. La case <strong>Institution</strong> du formulaire est facultative et enregistre seulement un nom d'entreprise. Si vous utilisez un e-mail et un mot de passe, ouvrez l'e-mail de confirmation
    et cliquez sur son lien : avant cela, la connexion est refusée. Le lien vous connecte aussi.
  </p>
  <p><strong>Vous travaillez en équipe ?</strong> Créez aussi une <strong>institution</strong> : <a href="/first-organization" class="doc-inline-link">Créer votre première institution</a>. C'est facultatif, et vous pouvez le faire plus tard. Les produits, les licences et votre application fonctionnent sans elle.</p>

  <h2>2. Créer votre produit</h2>
  <p>Un <strong>produit</strong> est l'application que vous licencez. Dans la barre latérale, ouvrez <strong>Products</strong> et cliquez sur <strong>Create</strong>.</p>
  <ul style="margin: 0.5rem 0 1rem 1.25rem;">
    <li><strong>Product Name</strong> — le nom de votre application. Il doit être unique dans LicenPro : s'il est déjà pris, ajoutez le nom de votre entreprise.</li>
    <li><strong>Initial Version</strong> — votre première version, par exemple <code>1.0.0</code>, et son <strong>Release Level</strong> (Stable pour une version normale).</li>
    <li>Si vous avez une institution, le formulaire affiche aussi <strong>Add to institution</strong> (facultatif).</li>
  </ul>
  <p>Cliquez sur <strong>Create Product</strong> : le produit apparaît dans la liste. Ses clés de signature (RSA) sont créées en même temps que lui. Vous n'avez rien à générer.</p>
  <p>Guide complet : <a href="/first-product" class="doc-inline-link">Créer votre premier produit</a>.</p>

  <h2 id="public-key">3. Mettre la clé publique dans votre application</h2>
  <p>Essayez d'abord dans une petite application de test. Ouvrez un terminal et créez-en une :</p>
  ${NEW_TEST_APP}
  <p>Faites les étapes 3, 4 et 6 dans ce dossier. Plus tard, vous ferez la même chose dans votre vraie application.</p>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Ouvrez votre produit, puis <strong>Settings</strong>, et allez à <strong>License signing keys (RSA)</strong>.</li>
    <li>Sous <strong>Build into your app</strong>, copiez <strong>Public key (Base64)</strong>.</li>
    <li>Dans le dossier du projet, à côté du <code>.csproj</code>, créez un fichier texte nommé <code>LicenPro.PublicKey.txt</code> et collez-y la clé.</li>
    <li>Ajoutez le fichier au <code>.csproj</code> comme ressource intégrée :</li>
  </ol>
  ${CSPROJ_PUBLIC_KEY}
  ${fig('product-keys-build-into-app.png', 'Product Settings, License signing keys (RSA) : la partie Build into your app avec la clé publique et son bouton Copy', "(1) La clé publique et son bouton <strong>Copy</strong>. La clé de l'image n'est qu'un exemple.")}
  <p>Vous pouvez aussi définir la clé dans le code avec <code>LicenseClientOptions.PublicKey</code>. Le même panneau contient un fichier prêt à l'emploi pour C#, VB.NET, Python, C++ et Java.</p>
  <div class="help-callout warning">
    <i class="ki-outline ki-shield"></i>
    <div>
      <span class="callout-title">Bon à savoir</span>
      <p>
        Ne mettez pas la clé publique dans <code>licenpro.settings.json</code> ni dans un fichier texte à côté de l'exe : le SDK l'ignore à cet endroit, et votre application affiche <strong>Public Key Not Configured</strong>.
        Les clés sont créées une seule fois et le tableau de bord n'a pas de Regenerate : les applications compilées avec une ancienne clé refuseraient les nouveaux fichiers de licence. S'il faut un jour les remplacer, le support LicenPro le fait avec vous. La clé publique n'est pas un secret ; la clé privée reste sur le serveur.
      </p>
    </div>
  </div>

  <h2 id="api-key">4. Créer une clé API et la mettre à côté de votre application</h2>
  <p>Votre application a besoin d'une clé API pour activer une licence. Sans elle, la première activation est refusée.</p>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Dans la barre latérale, ouvrez <strong>Settings</strong>, puis <strong>API keys</strong>, et cliquez sur <strong>Generate API Key</strong>.</li>
    <li>Donnez-lui un nom dans <strong>Name</strong>, par exemple celui de votre application. Laissez <strong>Expiration Date</strong> vide : quand une clé expire, chaque application qui l'utilise est refusée à sa prochaine vérification en ligne.</li>
    <li>Cliquez sur <strong>Generate Key</strong> et copiez la clé. Elle n'est affichée qu'une fois.</li>
    <li>À côté du <code>.csproj</code>, créez un fichier nommé <code>licenpro.settings.json</code> avec votre clé :</li>
  </ol>
  ${SETTINGS_JSON}
  <ol start="5" style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Faites copier le fichier dans le dossier de sortie, pour qu'il soit à côté de votre exe :</li>
  </ol>
  ${CSPROJ_SETTINGS}
  <ol start="6" style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Gardez le fichier hors de git. Ajoutez cette ligne à <code>.gitignore</code> :</li>
  </ol>
  ${GITIGNORE_SETTINGS}
  ${fig('account-generate-api-key.png', "Fenêtre Generate API Key : nom, description et date d'expiration", 'La fenêtre <strong>Generate API Key</strong> : (1) le nom, (2) laissez la date vide, (3) <strong>Generate Key</strong>.')}
  <p>Une seule clé API fonctionne pour tous les produits gérés par votre compte. Mettez aussi le fichier dans votre installeur : l'application en a besoin sur l'ordinateur de votre client.
  Un client peut ouvrir ce fichier, c'est normal : avec la clé seule, personne ne peut se connecter à votre tableau de bord ni créer de licences (seule exception : si vous activez <strong>Self-service trials</strong>, l'application peut démarrer un essai avec elle).
  Si vous avez déjà un <code>appsettings.json</code>, vous pouvez y mettre la même partie <code>LicensingSecrets</code> à la place.</p>

  <h3 id="api-key-messages">Si l'application refuse la clé API</h3>
  <table class="doc-table">
    <thead><tr><th>Message</th><th>Raison</th><th>Que faire</th></tr></thead>
    <tbody>
      <tr><td><code>Missing API key</code></td><td>L'application n'a trouvé aucune clé : <code>licenpro.settings.json</code> n'est pas à côté de l'exe, <code>ApiKey</code> est vide ou en dehors de <code>LicensingSecrets</code> (une section <code>LicenPro</code> ne fonctionne pas pour la clé), ou le JSON est invalide.</td><td>Regardez dans le dossier de l'exe (par exemple <code>bin\\Debug\\net8.0</code>), ouvrez le fichier et comparez-le à l'exemple ci-dessus.</td></tr>
      <tr><td><code>Invalid API key</code></td><td>La clé est fausse ou a été révoquée, ou le texte d'exemple est resté dans le fichier.</td><td>Créez une nouvelle clé et collez-la de nouveau.</td></tr>
      <tr><td><code>API key expired</code></td><td>La clé avait une date d'expiration.</td><td>Créez une clé sans date et envoyez le nouveau fichier à vos clients.</td></tr>
      <tr><td><code>This API key does not belong to the product of this license.</code></td><td>La clé a été créée par un compte qui ne gère pas ce produit.</td><td>Créez la clé avec le compte propriétaire du produit.</td></tr>
    </tbody>
  </table>

  <h2>5. Créer une licence et télécharger son fichier</h2>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Ouvrez votre produit, puis <strong>Licenses</strong>, et cliquez sur <strong>New License</strong>.</li>
    <li>Choisissez le type de licence. <strong>Perpetual</strong> ou <strong>Trial</strong> convient bien pour un premier test, et le plan Free contient les deux. Les autres types demandent le plan Pro. Cliquez sur <strong>Next</strong>.</li>
    <li>Gardez <strong>Online</strong> et cliquez sur <strong>Next</strong>.</li>
    <li>Choisissez la version dans <strong>Software Release</strong>, saisissez un nom dans <strong>License Name</strong>, puis cliquez sur <strong>Next</strong>.</li>
    <li>Cliquez sur <strong>Generate License</strong>.</li>
    <li>Cliquez sur <strong>Copy</strong> à côté de la clé de licence, puis sur <strong>Download license file</strong>. Vous obtenez un fichier dont le nom se termine par <code>_license.bin</code>. Les deux restent aussi disponibles plus tard sur la page de la licence.</li>
  </ol>
  <p>Envoyez le fichier et la clé de licence à votre client. Les clients n'ont jamais besoin de la clé publique ni de la clé API.</p>
  <p>Pas à pas : <a href="/first-license" class="doc-inline-link">Générer votre première licence</a>. Quel type choisir : <a href="/perpetual-license" class="doc-inline-link">Modèles de licence</a> dans la barre latérale.</p>

  <h2 id="validate">6. Valider la licence dans votre application</h2>
  <p>Dans le dossier de l'application de test, installez le SDK :</p>
  ${INSTALL_SDK}
  <p>Remplacez tout le contenu de <code>Program.cs</code> par ce code, mettez-y le chemin de votre fichier et votre clé de licence, puis lancez-le avec <code>dotnet run</code> :</p>
  ${VALIDATE_PROGRAM}
  <p>
    Lancez-le avec une connexion Internet. Le SDK écrit d'abord quelques lignes de journal ; la dernière ligne doit être <code>Licensed: Perpetual</code> (ou le type choisi). L'ordinateur apparaît dans le tableau de bord sous <strong>Activations</strong>.
    Si la licence est refusée, le message dit pourquoi : voyez le tableau de l'étape 4, ou <a href="/first-license#problems" class="doc-inline-link">Problèmes pendant les tests</a>.
  </p>

  <h2>7. L'ajouter à une application de bureau</h2>
  <p>
    Appelez <code>SdkBootstrap.OnApplicationStartup()</code> une seule fois, avant l'ouverture de la première fenêtre. Il lit le fichier de paramètres et termine une
    <a href="/sdk/auto-updates" class="doc-inline-link">mise à jour</a> en attente. Voici le <code>Program.cs</code> d'une application WinForms ; pour WPF, voyez la <a href="/sdk/wpf" class="doc-inline-link">page WPF</a>.
  </p>
  ${DESKTOP_STARTUP}
  <p>
    Créez ensuite un seul <code>LicenseClient</code>, laissez le client choisir le fichier de licence et saisir la clé de licence, puis appelez <code>ValidateAsync</code>.
    Pour que le client ne saisisse pas la clé à chaque démarrage, validez avec <code>LicenseClient.ValidateAndCacheAsync</code>, qui garde aussi une copie sur l'ordinateur, puis appelez
    <code>LicenseClient.TryAutoValidateAsync</code> au démarrage suivant.
  </p>
  <div id="install-folder" class="help-callout info">
    <i class="ki-outline ki-folder"></i>
    <div>
      <span class="callout-title">Où installer votre application</span>
      <p>Le mieux : un dossier où le client peut écrire, par exemple <code>%LocalAppData%\\Programs\\MyApp</code>. Les mises à jour ne demandent alors pas l'autorisation de l'administrateur. Le SDK garde son dossier <code>Logs</code> et sa copie de la licence à côté de l'exe.</p>
      <p><code>Program Files</code> fonctionne aussi (SDK 1.18.1 ou ultérieur) : le SDK garde ces fichiers dans <code>%LocalAppData%\\LicenPro\\MyApp</code>. Avec le SDK 1.20.1 ou antérieur, n'y lancez jamais l'app en tant qu'administrateur, par exemple à la fin de votre installateur. La licence serait enregistrée à côté de l'exe, et un utilisateur normal ne pourrait plus l'ouvrir ensuite.</p>
    </div>
  </div>
  <p>
    Ensuite : <a href="/sdk/winforms" class="doc-inline-link">WinForms</a> · <a href="/sdk/wpf" class="doc-inline-link">WPF</a> · <a href="/sdk/dotnet" class="doc-inline-link">.NET SDK</a> ·
    <a href="/sdk/configuration" class="doc-inline-link">Configuration</a> · <a href="/sdk/license-client" class="doc-inline-link">Cycle de vie de LicenseClient</a> · <a href="/sdk/vbnet" class="doc-inline-link">VB.NET</a> · <a href="/sdk/python" class="doc-inline-link">Python</a>.
  </p>
  <p>Ce qui se passe quand votre application valide une licence <strong>Online</strong> :</p>`;
