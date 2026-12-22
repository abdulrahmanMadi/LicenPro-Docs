/** Windows code signing for vendors: LicenPro checks licenses, not who made the .exe. */
export const HTML = `<header class="help-page-header">
    <h1>Signer votre application (Windows)</h1>
    <p class="lead">
      LicenPro vérifie les licences, pas l’auteur de votre <code>.exe</code>. C’est Windows qui en décide, à partir d’une signature de code que vous ajoutez vous-même.
      Sans elle, vos clients voient un avertissement, ou un blocage, au premier lancement de votre application.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">LicenPro ne signe pas votre application</span>
      <p>Une signature de code indique à Windows que l’application vient de vous et n’a pas été modifiée. Le certificat doit être à votre nom ou à celui de votre société : LicenPro ne peut donc pas signer à votre place.</p>
    </div>
  </div>

  <h2>1. Pourquoi Windows avertit</h2>
  <ul>
    <li><strong>SmartScreen</strong> (Microsoft Defender) : un <code>.exe</code> non signé ou nouveau, téléchargé depuis internet, affiche <em>Windows protected your PC</em> (Windows a protégé votre ordinateur). Une signature donne à votre application un éditeur connu, et l’avertissement disparaît à mesure que l’application gagne en réputation, c’est-à-dire que davantage de personnes l’exécutent sans problème. Depuis 2024, un certificat EV ne permet plus d’éviter cette étape : OV et EV gagnent leur réputation de la même façon.</li>
    <li><strong>Smart App Control</strong> (Windows 11) : bloque les applications inconnues non signées. Une application bloquée n’a pas de bouton <em>Run anyway</em> (Exécuter quand même). Une signature d’une autorité de certification reconnue permet à l’application de s’exécuter même quand Windows ne la connaît pas encore.</li>
  </ul>

  <h2>2. Obtenir un certificat</h2>
  <table class="doc-table">
    <thead><tr><th>Option</th><th>Pour qui</th><th>Bon à savoir</th></tr></thead>
    <tbody>
      <tr><td>Certificat de signature de code <strong>OV</strong></td><td>Les sociétés et les développeurs individuels, auprès d’une autorité de certification (par exemple DigiCert, Sectigo ou GlobalSign)</td><td>L’autorité vérifie votre identité. La clé privée est conservée sur un jeton matériel ou dans un service de clés en ligne.</td></tr>
      <tr><td>Certificat de signature de code <strong>EV</strong></td><td>Les sociétés</td><td>Une vérification d’identité plus stricte. Il ne permet plus d’éviter la réputation SmartScreen.</td></tr>
      <tr><td><strong>Microsoft Artifact Signing</strong> (anciennement Trusted Signing)</td><td>Les organisations aux États-Unis, au Canada, dans l’UE et au Royaume-Uni ; les développeurs individuels aux États-Unis et au Canada</td><td>Un service Azure mensuel, sans jeton à conserver. Vérifiez la liste actuelle des pays chez Microsoft avant de le choisir.</td></tr>
    </tbody>
  </table>

  <h2>3. Signer le .exe</h2>
  <p>Signez après la compilation et <strong>avant</strong> de zipper le paquet de la version, pour que les fichiers du zip soient bien les fichiers signés. Signez aussi vos propres DLL.</p>
  <pre><code>signtool sign /fd sha256 /tr http://timestamp.digicert.com /td sha256 /n "Your Company" YourApp.exe
signtool verify /pa /v YourApp.exe</code></pre>
  <ul>
    <li><code>/fd sha256</code> — le fichier est haché en SHA-256.</li>
    <li><code>/tr</code> et <code>/td sha256</code> — un horodatage du serveur de votre fournisseur de certificat (chaque fournisseur donne sa propre adresse ; celle ci-dessus est celle de DigiCert). Avec un horodatage, la signature reste valide après l’expiration du certificat.</li>
    <li><code>/n</code> — le nom inscrit sur votre certificat. <code>signtool</code> est fourni avec le Windows SDK.</li>
    <li>Avec Artifact Signing, <code>signtool</code> signe au moyen des fichiers du guide de démarrage rapide d’Artifact Signing de Microsoft (<code>/dlib</code> et un fichier de métadonnées) au lieu de <code>/n</code>.</li>
  </ul>
  <p>Zippez ensuite le dossier et publiez-le comme dans <a href="/sdk/auto-updates" class="doc-inline-link">Ajouter la mise à jour en un clic → Étape 2</a>.</p>

  <h2>4. Ce que vos clients peuvent faire en attendant</h2>
  <ul>
    <li><strong>SmartScreen</strong> (<em>Windows protected your PC</em>) : cliquez sur <strong>More info</strong> (Informations complémentaires), vérifiez le nom de l’application et l’éditeur, puis cliquez sur <strong>Run anyway</strong> (Exécuter quand même). Seulement pour une application reçue de vous.</li>
    <li>Si <strong>Smart App Control</strong> bloque l’application : aucun bouton ne permet d’autoriser une seule application. La solution est une application signée ; d’ici là, elle ne peut pas s’exécuter sur ce PC. Ne demandez pas à vos clients de désactiver la sécurité de Windows.</li>
  </ul>

  <h2>5. Les mises à jour en un clic sont vérifiées à part</h2>
  <div class="help-callout success">
    <i class="ki-outline ki-shield-tick"></i>
    <div>
      <span class="callout-title">Le SDK vérifie chaque paquet de mise à jour</span>
      <p>Avant d’installer une mise à jour, le SDK LicenPro vérifie la taille du paquet, son SHA-256 et la signature de votre produit (<a href="/sdk/auto-updates" class="doc-inline-link">mise à jour en un clic</a>). Cela protège la mise à jour contre toute modification en chemin. Ce n’est pas la signature de code Windows : Windows juge toujours le nouveau <code>.exe</code> sur sa propre signature, alors signez chaque version avant de la zipper.</p>
    </div>
  </div>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>Voir aussi</h2>
    <div class="integration-grid">
      <a href="/sdk/auto-updates" class="integration-card"><i class="ki-outline ki-cloud-download"></i><h4>Mise à jour en un clic</h4><p>Publier une nouvelle version</p></a>
      <a href="/sdk/dotnet" class="integration-card"><i class="ki-outline ki-microsoft"></i><h4>.NET SDK</h4><p>Ajouter les licences à votre application</p></a>
      <a href="/sdk/downloads" class="integration-card"><i class="ki-outline ki-folder-down"></i><h4>C++ et téléchargements</h4><p>Le SDK natif</p></a>
    </div>
  </section>
`;
