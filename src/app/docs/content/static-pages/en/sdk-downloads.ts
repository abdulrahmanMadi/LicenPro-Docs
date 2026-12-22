import { NATIVE_VERSION, nativeDownloadsTable } from '../downloads-data';

/** Downloads of the native SDK (Python, C++, Java); the files are served by this site. */
export const HTML = `<header class="help-page-header">
    <h1>Native SDK (C++, Java): downloads</h1>
    <p class="lead">
      The LicenPro SDK compiled into a native library, with ready bindings for Python, C++ and Java. It is the same licensing code as the
      .NET SDK, so license files, keys and device IDs behave the same. Your customers need no .NET runtime.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">C#, VB.NET or Python?</span>
      <p>You do not need these files: install the NuGet package <code>LicenPro.SDK</code> (see <a href="/sdk/dotnet" class="doc-inline-link">.NET SDK</a>). Python users normally run <code>pip install licenpro</code> (see the <a href="/sdk/python" class="doc-inline-link">Python guide</a>); the zip is for installs without internet or to keep a copy in your project.</p>
    </div>
  </div>

  <h2>1. Download</h2>
  <p>Version <strong>${NATIVE_VERSION}</strong>. Choose the file for the computer your app runs on.</p>
  ${nativeDownloadsTable({ platform: 'Platform', file: 'File', size: 'Size', sha: 'SHA-256' })}

  <h2>2. Check the download</h2>
  <p>Compare the SHA-256 of the file with the table above:</p>
  <pre><code># Windows (PowerShell)
Get-FileHash .\\licenpro-native-${NATIVE_VERSION}-win-x64.zip -Algorithm SHA256

# Linux
sha256sum licenpro-native-${NATIVE_VERSION}-linux-x64.zip

# macOS
shasum -a 256 licenpro-native-${NATIVE_VERSION}-osx-arm64.zip</code></pre>
  <p>Then unzip it. The folder has a <code>SHA256SUMS</code> file with the SHA-256 of every file inside. On Linux or macOS, or in Git Bash on Windows, check them all at once:</p>
  <pre><code>cd licenpro-native-${NATIVE_VERSION}-linux-x64
sha256sum -c SHA256SUMS</code></pre>

  <h2>3. What is inside</h2>
  <table class="doc-table">
    <thead><tr><th>Folder</th><th>What it is</th></tr></thead>
    <tbody>
      <tr><td><code>lib/</code></td><td>The native library (<code>licenpro.dll</code>, <code>licenpro.so</code> or <code>licenpro.dylib</code>) and the Java bridge (<code>licenpro_jni.dll</code>, <code>liblicenpro_jni.so</code> or <code>liblicenpro_jni.dylib</code>).</td></tr>
      <tr><td><code>python/licenpro/</code></td><td>The Python package, with the native library already inside <code>python/licenpro/native/</code>.</td></tr>
      <tr><td><code>java/licenpro.jar</code></td><td>The Java binding (Java 8 and later). It needs both files of <code>lib/</code>.</td></tr>
      <tr><td><code>cpp/licenpro.hpp</code>, <code>cpp/licenpro.h</code></td><td>The C++17 binding (header only), and the plain C API.</td></tr>
      <tr><td><code>README.md</code>, <code>LICENSE.md</code>, <code>SHA256SUMS</code></td><td>Short instructions, the license terms, and the SHA-256 of every file.</td></tr>
    </tbody>
  </table>

  <h2>4. Before you start</h2>
  <ol>
    <li><strong>Your product's public key.</strong> In the dashboard: <strong>Products → your product → Settings → License signing keys (RSA) → Build into your app</strong>. It gives the key as a file for Python, C++ or Java (<code>LicenProProduct.py</code>, <code>.h</code>, <code>.java</code>). Build it into your app; your customers never type it.</li>
    <li><strong>Your API key.</strong> <strong>Settings → API keys</strong> (<a href="/quick-start#api-key" class="doc-inline-link">how to create it</a>). Pass it in the client options: <code>api_key=</code> in Python, <code>apiKey</code> in C++ and Java. A <code>licenpro.settings.json</code> beside <code>python.exe</code> or <code>java.exe</code> does not belong to your app. Keep the key in your app's settings, not in code you publish.</li>
  </ol>

  <h2>5. Use it</h2>
  <ul>
    <li><strong>Python</strong> — normally <code>pip install licenpro</code>. Without internet, copy <code>python/licenpro</code> into your project (or onto <code>PYTHONPATH</code>). Then follow the <a href="/sdk/python" class="doc-inline-link">Python guide</a>.</li>
    <li><strong>C++</strong> — add <code>cpp/</code> to your include path and ship <code>lib/licenpro.dll</code> (<code>.so</code>, <code>.dylib</code>) next to your program. A short example is in the <code>README.md</code> of the zip.</li>
    <li><strong>Java</strong> — put <code>java/licenpro.jar</code> on the class path and ship both files of <code>lib/</code> in one folder; load them with <code>LicenseClient.loadLibraries(new File("lib"))</code>. See the <a href="/sdk/java" class="doc-inline-link">Java page</a>.</li>
  </ul>

  <h2 id="calls">6. What you can call</h2>
  <p>The three bindings have the same calls, after you create the client as in its example:</p>
  <table class="doc-table">
    <thead><tr><th>What it does</th><th>C++ and Java</th><th>Python</th></tr></thead>
    <tbody>
      <tr><td>Full check: license file, server, activation and session</td><td><code>validate()</code></td><td><code>validate()</code></td></tr>
      <tr><td>Signature and local checks only</td><td><code>validateOffline()</code></td><td><code>validate_offline()</code></td></tr>
      <tr><td>Features of the validated license</td><td><code>features()</code></td><td><code>features()</code></td></tr>
      <tr><td>Report the tokens of one AI request</td><td><code>reportAiUsage(model, input, output)</code></td><td><code>report_ai_usage(model, input, output)</code></td></tr>
      <tr><td>This license’s usage this month</td><td><code>usage()</code></td><td><code>usage()</code></td></tr>
      <tr><td>Credit balance and plan (1.19.1)</td><td><code>meterBalance()</code></td><td><code>meter_balance()</code></td></tr>
      <tr><td>Spend credits for one operation (1.19.1)</td><td><code>meterConsume(feature, operationId, quantity)</code></td><td><code>meter_consume(feature, operation_id, quantity)</code></td></tr>
      <tr><td>Until when an Online license works without internet (1.20.1)</td><td><code>result.offlineGraceEndsUtc</code></td><td><code>result.offline_grace_ends_utc</code></td></tr>
      <tr><td>End the session, so a Concurrent or Floating seat is free</td><td><code>disconnect()</code></td><td><code>disconnect()</code></td></tr>
    </tbody>
  </table>
  <p>In C, <code>cpp/licenpro.h</code> has the same calls as <code>lp_client_validate</code>, <code>lp_client_meter_balance</code>, <code>lp_client_meter_consume</code> and so on; each returns a JSON text you free with <code>lp_free</code>.</p>

  <h3 id="credits">Credits (version 1.19.1)</h3>
  <p>A Credit-Based or Usage-Based license can read its balance and spend credits after <code>validate()</code>. In C++ and Java the <code>operationId</code> is required: make one per operation and keep it, because the same id is never charged twice, so a retry after a lost connection is safe. Python makes one when you leave it out (see the <a href="/sdk/python" class="doc-inline-link">Python guide</a>).</p>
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
  <p>Not enough credits is not an error: <code>success</code> is false and <code>message</code> says why. A wrong call, such as an empty <code>operationId</code>, throws <code>LicenProError</code> in C++ and <code>LicenProException</code> in Java.</p>
  <p>More about credits, prices and plans: <a href="/credit-based-license" class="doc-inline-link">Credit-Based</a> and <a href="/usage-based-license" class="doc-inline-link">Usage-Based</a> licenses.</p>

  <h2>7. Limits</h2>
  <ul>
    <li><strong>64-bit only.</strong> There is no 32-bit native library: a 32-bit Python, Java or C++ program cannot load it.</li>
    <li><strong>macOS on Intel</strong> is not built yet; only Apple Silicon (arm64).</li>
    <li>One-click updates (<code>SdkUpdateManager</code>) are for .NET apps only.</li>
  </ul>

  <h2>8. How it was tested</h2>
  <p>Each zip is built and checked automatically on its own system: the Python binding tests, a C++ program and a Java program. Version ${NATIVE_VERSION} passed these tests on all three systems. A license was validated online against LicenPro with Python on Windows and on Linux (version 1.19.0). macOS was checked only by those automatic tests.</p>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>See also</h2>
    <div class="integration-grid">
      <a href="/sdk/python" class="integration-card"><i class="ki-outline ki-python"></i><h4>Python</h4><p>Validate a license from Python</p></a>
      <a href="/sdk/java" class="integration-card"><i class="ki-outline ki-coffee"></i><h4>Java</h4><p>The Java binding</p></a>
      <a href="/sdk/dotnet#frameworks" class="integration-card"><i class="ki-outline ki-microsoft"></i><h4>.NET</h4><p>Versions, 32-bit and 64-bit</p></a>
    </div>
  </section>
`;
