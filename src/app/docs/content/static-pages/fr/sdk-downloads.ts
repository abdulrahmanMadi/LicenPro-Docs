import { NATIVE_VERSION, nativeDownloadsTable } from '../downloads-data';

/** Downloads of the native SDK (Python, C++, Java); the files are served by this site. */
export const HTML = `<header class="help-page-header">
    <h1>SDK natif (C++, Java) : téléchargements</h1>
    <p class="lead">
      Le SDK LicenPro compilé en bibliothèque native, avec des liaisons prêtes pour Python, C++ et Java. C’est le même code de licence que le
      SDK .NET : les fichiers de licence, les clés et les identifiants d’appareil se comportent de la même façon. Vos clients n’ont besoin d’aucun runtime .NET.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">C#, VB.NET ou Python ?</span>
      <p>Vous n’avez pas besoin de ces fichiers : installez le package NuGet <code>LicenPro.SDK</code> (voir <a href="/sdk/dotnet" class="doc-inline-link">SDK .NET</a>). En Python, on utilise normalement <code>pip install licenpro</code> (voir le <a href="/sdk/python" class="doc-inline-link">guide Python</a>) ; le zip sert aux installations sans internet ou à garder une copie dans votre projet.</p>
    </div>
  </div>

  <h2>1. Télécharger</h2>
  <p>Version <strong>${NATIVE_VERSION}</strong>. Choisissez le fichier de l’ordinateur sur lequel votre application tourne.</p>
  ${nativeDownloadsTable({ platform: 'Plateforme', file: 'Fichier', size: 'Taille', sha: 'SHA-256' })}

  <h2>2. Vérifier le téléchargement</h2>
  <p>Comparez le SHA-256 du fichier avec le tableau ci-dessus :</p>
  <pre><code># Windows (PowerShell)
Get-FileHash .\\licenpro-native-${NATIVE_VERSION}-win-x64.zip -Algorithm SHA256

# Linux
sha256sum licenpro-native-${NATIVE_VERSION}-linux-x64.zip

# macOS
shasum -a 256 licenpro-native-${NATIVE_VERSION}-osx-arm64.zip</code></pre>
  <p>Puis décompressez-le. Le dossier contient un fichier <code>SHA256SUMS</code> avec le SHA-256 de chaque fichier. Sous Linux ou macOS, ou dans Git Bash sous Windows, vérifiez-les tous d’un coup :</p>
  <pre><code>cd licenpro-native-${NATIVE_VERSION}-linux-x64
sha256sum -c SHA256SUMS</code></pre>

  <h2>3. Contenu</h2>
  <table class="doc-table">
    <thead><tr><th>Dossier</th><th>Contenu</th></tr></thead>
    <tbody>
      <tr><td><code>lib/</code></td><td>La bibliothèque native (<code>licenpro.dll</code>, <code>licenpro.so</code> ou <code>licenpro.dylib</code>) et le pont Java (<code>licenpro_jni.dll</code>, <code>liblicenpro_jni.so</code> ou <code>liblicenpro_jni.dylib</code>).</td></tr>
      <tr><td><code>python/licenpro/</code></td><td>Le package Python, avec la bibliothèque native déjà dans <code>python/licenpro/native/</code>.</td></tr>
      <tr><td><code>java/licenpro.jar</code></td><td>La liaison Java (Java 8 et plus récent). Elle a besoin des deux fichiers de <code>lib/</code>.</td></tr>
      <tr><td><code>cpp/licenpro.hpp</code>, <code>cpp/licenpro.h</code></td><td>La liaison C++17 (un seul en-tête), et l’API C simple.</td></tr>
      <tr><td><code>README.md</code>, <code>LICENSE.md</code>, <code>SHA256SUMS</code></td><td>De courtes instructions, les conditions de licence et le SHA-256 de chaque fichier.</td></tr>
    </tbody>
  </table>

  <h2>4. Avant de commencer</h2>
  <ol>
    <li><strong>La clé publique de votre produit.</strong> Dans le tableau de bord : <strong>Products → your product → Settings → License signing keys (RSA) → Build into your app</strong>. La clé y est fournie dans un fichier pour Python, C++ ou Java (<code>LicenProProduct.py</code>, <code>.h</code>, <code>.java</code>). Intégrez-la à votre application ; vos clients ne la saisissent jamais.</li>
    <li><strong>Votre clé API.</strong> <strong>Settings → API keys</strong> (<a href="/quick-start#api-key" class="doc-inline-link">comment la créer</a>). Passez-la dans les options du client : <code>api_key=</code> en Python, <code>apiKey</code> en C++ et en Java. Un <code>licenpro.settings.json</code> à côté de <code>python.exe</code> ou de <code>java.exe</code> n’appartient pas à votre application. Gardez la clé dans les réglages de votre application, pas dans du code que vous publiez.</li>
  </ol>

  <h2>5. Utilisation</h2>
  <ul>
    <li><strong>Python</strong> — normalement <code>pip install licenpro</code>. Sans internet, copiez <code>python/licenpro</code> dans votre projet (ou sur le <code>PYTHONPATH</code>). Suivez ensuite le <a href="/sdk/python" class="doc-inline-link">guide Python</a>.</li>
    <li><strong>C++</strong> — ajoutez <code>cpp/</code> à vos chemins d’inclusion et livrez <code>lib/licenpro.dll</code> (<code>.so</code>, <code>.dylib</code>) à côté de votre programme. Un court exemple se trouve dans le <code>README.md</code> du zip.</li>
    <li><strong>Java</strong> — mettez <code>java/licenpro.jar</code> sur le class path et livrez les deux fichiers de <code>lib/</code> dans un même dossier ; chargez-les avec <code>LicenseClient.loadLibraries(new File("lib"))</code>. Voir la <a href="/sdk/java" class="doc-inline-link">page Java</a>.</li>
  </ul>

  <h2 id="calls">6. Les appels disponibles</h2>
  <p>Les trois liaisons ont les mêmes appels, une fois le client créé comme dans son exemple :</p>
  <table class="doc-table">
    <thead><tr><th>Ce qu’il fait</th><th>C++ et Java</th><th>Python</th></tr></thead>
    <tbody>
      <tr><td>Vérification complète : fichier de licence, serveur, activation et session</td><td><code>validate()</code></td><td><code>validate()</code></td></tr>
      <tr><td>Signature et vérifications locales seulement</td><td><code>validateOffline()</code></td><td><code>validate_offline()</code></td></tr>
      <tr><td>Fonctionnalités de la licence validée</td><td><code>features()</code></td><td><code>features()</code></td></tr>
      <tr><td>Déclarer les jetons d’une requête IA</td><td><code>reportAiUsage(model, input, output)</code></td><td><code>report_ai_usage(model, input, output)</code></td></tr>
      <tr><td>La consommation de cette licence ce mois-ci</td><td><code>usage()</code></td><td><code>usage()</code></td></tr>
      <tr><td>Solde de crédits et forfait (1.19.1)</td><td><code>meterBalance()</code></td><td><code>meter_balance()</code></td></tr>
      <tr><td>Dépenser des crédits pour une opération (1.19.1)</td><td><code>meterConsume(feature, operationId, quantity)</code></td><td><code>meter_consume(feature, operation_id, quantity)</code></td></tr>
      <tr><td>Jusqu’à quand une licence Online fonctionne sans internet (1.20.1)</td><td><code>result.offlineGraceEndsUtc</code></td><td><code>result.offline_grace_ends_utc</code></td></tr>
      <tr><td>Terminer la session, pour libérer un siège Concurrent ou Floating</td><td><code>disconnect()</code></td><td><code>disconnect()</code></td></tr>
    </tbody>
  </table>
  <p>En C, <code>cpp/licenpro.h</code> a les mêmes appels sous les noms <code>lp_client_validate</code>, <code>lp_client_meter_balance</code>, <code>lp_client_meter_consume</code>, etc. ; chacun renvoie un texte JSON à libérer avec <code>lp_free</code>.</p>

  <h3 id="credits">Crédits (version 1.19.1)</h3>
  <p>Une licence Credit-Based ou Usage-Based peut lire son solde et dépenser des crédits après <code>validate()</code>. En C++ et en Java, l’<code>operationId</code> est obligatoire : créez-en un par opération et gardez-le, car le même identifiant n’est jamais facturé deux fois ; une nouvelle tentative après une coupure est donc sans risque. Python en crée un si vous l’omettez (voir le <a href="/sdk/python" class="doc-inline-link">guide Python</a>).</p>
  <p><strong>C++</strong></p>
  <pre><code>licenpro::MeterBalance balance = client.meterBalance();
if (balance.success &amp;&amp; balance.isLowBalance) {
    // ask the customer to top up
}

std::string operationId = "export-" + jobId;   // one id per operation: keep it to retry
licenpro::MeterConsumeResult result = client.meterConsume("ExportPdf", operationId, 1);
if (result.success) {
    std::cout &lt;&lt; "Cost: " &lt;&lt; result.costApplied &lt;&lt; ", left: " &lt;&lt; result.balance &lt;&lt; std::endl;
} else if (result.isInsufficientBalance) {
    std::cout &lt;&lt; result.message &lt;&lt; std::endl;   // not enough credits: nothing was charged
} else {
    std::cout &lt;&lt; result.message &lt;&lt; std::endl;   // try again later with the SAME operationId
}</code></pre>
  <p><strong>Java</strong></p>
  <pre><code>LicenseClient.MeterBalance balance = client.meterBalance();
if (balance.success &amp;&amp; balance.isLowBalance) {
    // ask the customer to top up
}

String operationId = "export-" + java.util.UUID.randomUUID();   // one id per operation: keep it to retry
LicenseClient.MeterConsumeResult result = client.meterConsume("ExportPdf", operationId, 1);
if (result.success) {
    System.out.println("Cost: " + result.costApplied + ", left: " + result.balance);
} else if (result.isInsufficientBalance) {
    System.out.println(result.message);   // not enough credits: nothing was charged
} else {
    System.out.println(result.message);   // try again later with the SAME operationId
}</code></pre>
  <p>Un solde insuffisant n’est pas une erreur : <code>success</code> vaut false et <code>message</code> en donne la raison. Un appel incorrect, comme un <code>operationId</code> vide, lève <code>LicenProError</code> en C++ et <code>LicenProException</code> en Java.</p>
  <p>En savoir plus sur les crédits, les prix et les forfaits : licences <a href="/credit-based-license" class="doc-inline-link">Credit-Based</a> et <a href="/usage-based-license" class="doc-inline-link">Usage-Based</a>.</p>

  <h2>7. Limites</h2>
  <ul>
    <li><strong>64 bits uniquement.</strong> Il n’existe pas de bibliothèque native 32 bits : un programme Python, Java ou C++ 32 bits ne peut pas la charger.</li>
    <li><strong>macOS sur Intel</strong> n’est pas encore construit ; seulement Apple Silicon (arm64).</li>
    <li>La mise à jour en un clic (<code>SdkUpdateManager</code>) est réservée aux applications .NET.</li>
  </ul>

  <h2>8. Comment il a été testé</h2>
  <p>Chaque zip est construit et vérifié automatiquement sur son propre système : les tests de la liaison Python, un programme C++ et un programme Java. La version ${NATIVE_VERSION} a passé ces tests sur les trois systèmes. Une licence a été validée en ligne auprès de LicenPro avec Python sous Windows et sous Linux (version 1.19.0). macOS n’a été vérifié que par ces tests automatiques.</p>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>Voir aussi</h2>
    <div class="integration-grid">
      <a href="/sdk/python" class="integration-card"><i class="ki-outline ki-python"></i><h4>Python</h4><p>Valider une licence depuis Python</p></a>
      <a href="/sdk/java" class="integration-card"><i class="ki-outline ki-coffee"></i><h4>Java</h4><p>La liaison Java</p></a>
      <a href="/sdk/dotnet#frameworks" class="integration-card"><i class="ki-outline ki-microsoft"></i><h4>.NET</h4><p>Versions, 32 et 64 bits</p></a>
    </div>
  </section>
`;
