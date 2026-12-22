export const HTML = `<header class="help-page-header">
    <h1>SDK Java (préversion)</h1>
    <p class="lead">Une liaison Java en préversion existe pour Java 8 et plus récent. Téléchargez-la depuis la page <a href="/sdk/downloads" class="doc-inline-link">Téléchargements</a> : <code>java/licenpro.jar</code> et les deux fichiers de <code>lib/</code>.</p>
  </header>

  <h2>1. Fonctionnement</h2>
  <p>
    Comme le <a href="/sdk/python" class="doc-inline-link">package Python</a>, la liaison Java est une fine couche au-dessus du SDK LicenPro compilé en bibliothèque native (<code>licenpro.dll</code>), atteinte par un petit pont JNI.
    La logique de licence n’est pas réécrite pour chaque langage : les licences, activations et sessions se comportent exactement comme en .NET et en Python. Aucun runtime .NET n’est nécessaire.
  </p>
  <ul>
    <li>Windows x64, Linux x64 et macOS Apple Silicon. 64 bits uniquement : un Java 32 bits ne peut pas charger la bibliothèque native.</li>
    <li>Mettez <code>licenpro.jar</code> sur le class path, livrez les deux fichiers de <code>lib/</code> dans un même dossier et chargez-les avec <code>LicenseClient.loadLibraries(new File("lib"))</code>.</li>
    <li>Passez votre clé API dans les options du client : un <code>licenpro.settings.json</code> à côté de <code>java.exe</code> n’appartient pas à votre app.</li>
    <li>Le tableau de bord fournit l’ID et la clé publique de votre produit dans <code>LicenProProduct.java</code> : <strong>Products → your product → Settings → License signing keys (RSA) → Build into your app</strong>.</li>
    <li>Crédits (version 1.19.1) : <code>meterBalance()</code> et <code>meterConsume(feature, operationId, quantity)</code>. La liste des appels et un exemple de crédits sont sur la page <a href="/sdk/downloads#calls" class="doc-inline-link">C++ et téléchargements</a>.</li>
    <li>Sans internet (version 1.20.1) : <code>result.offlineGraceEndsUtc</code> indique jusqu’à quand une licence Online continue de fonctionner ; voir <a href="/sdk/offline-grace#online-days" class="doc-inline-link">Licences Online sans internet</a>.</li>
  </ul>

  <h2>2. Disponible aujourd’hui</h2>
  <div class="integration-grid">
    <a href="/sdk/dotnet" class="integration-card">
      <i class="ki-outline ki-microsoft"></i>
      <h4>.NET (C#)</h4>
      <p>Le package NuGet LicenPro.SDK</p>
    </a>
    <a href="/sdk/vbnet" class="integration-card">
      <i class="ki-outline ki-code"></i>
      <h4>VB.NET</h4>
      <p>Le même package, syntaxe VB</p>
    </a>
    <a href="/sdk/python" class="integration-card">
      <i class="ki-outline ki-python"></i>
      <h4>Python</h4>
      <p>pip install licenpro</p>
    </a>
  </div>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Vous utilisez Java ?</span>
      <p>Indiquez au <a href="https://www.licenpro.tech/dashboard/support" class="doc-inline-link">support</a> la version de Java que vous utilisez. Suivez le <a href="/changelog" class="doc-inline-link">journal des modifications</a> pour les versions du SDK.</p>
    </div>
  </div>` as const;
