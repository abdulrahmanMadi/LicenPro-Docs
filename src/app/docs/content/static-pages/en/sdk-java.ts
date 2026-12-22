export const HTML = `<header class="help-page-header">
    <h1>Java SDK (preview)</h1>
    <p class="lead">A preview Java binding exists for Java 8 and later. Download it from <a href="/sdk/downloads" class="doc-inline-link">Downloads</a>: <code>java/licenpro.jar</code> and the two files of <code>lib/</code>.</p>
  </header>

  <h2>1. How it works</h2>
  <p>
    Like the <a href="/sdk/python" class="doc-inline-link">Python package</a>, the Java binding is a thin wrapper over the LicenPro SDK compiled into a native library (<code>licenpro.dll</code>), reached through a small JNI bridge.
    The licensing logic is not rewritten for each language, so licenses, activations and sessions behave exactly as they do in .NET and Python. No .NET runtime is needed.
  </p>
  <ul>
    <li>Windows x64, Linux x64 and macOS Apple Silicon. 64-bit only: a 32-bit Java cannot load the native library.</li>
    <li>Put <code>licenpro.jar</code> on the class path, ship both files of <code>lib/</code> in one folder, and load them with <code>LicenseClient.loadLibraries(new File("lib"))</code>.</li>
    <li>Pass your API key in the client options: a <code>licenpro.settings.json</code> beside <code>java.exe</code> does not belong to your app.</li>
    <li>The dashboard gives your product ID and public key as <code>LicenProProduct.java</code>: <strong>Products → your product → Settings → License signing keys (RSA) → Build into your app</strong>.</li>
    <li>Credits (version 1.19.1): <code>meterBalance()</code> and <code>meterConsume(feature, operationId, quantity)</code>. The list of calls and a credits example are on <a href="/sdk/downloads#calls" class="doc-inline-link">C++ &amp; downloads</a>.</li>
    <li>Without internet (version 1.20.1): <code>result.offlineGraceEndsUtc</code> says until when an Online license keeps working; see <a href="/sdk/offline-grace#online-days" class="doc-inline-link">Online licenses without internet</a>.</li>
  </ul>

  <h2>2. Available today</h2>
  <div class="integration-grid">
    <a href="/sdk/dotnet" class="integration-card">
      <i class="ki-outline ki-microsoft"></i>
      <h4>.NET (C#)</h4>
      <p>The LicenPro.SDK NuGet package</p>
    </a>
    <a href="/sdk/vbnet" class="integration-card">
      <i class="ki-outline ki-code"></i>
      <h4>VB.NET</h4>
      <p>The same package, VB syntax</p>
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
      <span class="callout-title">Using Java?</span>
      <p>Tell <a href="https://www.licenpro.tech/dashboard/support" class="doc-inline-link">support</a> which Java version you use. Follow the <a href="/changelog" class="doc-inline-link">changelog</a> for SDK releases.</p>
    </div>
  </div>` as const;
