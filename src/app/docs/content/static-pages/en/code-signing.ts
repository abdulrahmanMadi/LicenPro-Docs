/** Windows code signing for vendors: LicenPro checks licenses, not who made the .exe. */
export const HTML = `<header class="help-page-header">
    <h1>Sign your app (Windows)</h1>
    <p class="lead">
      LicenPro checks licenses, not who made your <code>.exe</code>. Windows decides that from a code signing signature, which you add yourself.
      Without it, your customers see a warning, or a block, the first time they run your app.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">LicenPro does not sign your app</span>
      <p>A code signing signature tells Windows that the app comes from you and was not changed. The certificate must be in your name or your company's name, so LicenPro cannot sign for you.</p>
    </div>
  </div>

  <h2>1. Why Windows warns</h2>
  <ul>
    <li><strong>SmartScreen</strong> (Microsoft Defender): an unsigned or new <code>.exe</code> downloaded from the internet shows <em>Windows protected your PC</em>. A signature gives your app a known publisher, and the warning stops as the app builds reputation, that is, as more people run it safely. Since 2024 an EV certificate no longer skips this: OV and EV build reputation the same way.</li>
    <li><strong>Smart App Control</strong> (Windows 11): blocks unknown apps that are not signed. A blocked app has no <em>Run anyway</em> button. A signature from a trusted certificate authority lets the app run even when Windows knows nothing about it yet.</li>
  </ul>

  <h2>2. Get a certificate</h2>
  <table class="doc-table">
    <thead><tr><th>Option</th><th>For whom</th><th>Good to know</th></tr></thead>
    <tbody>
      <tr><td><strong>OV</strong> code signing certificate</td><td>Companies and individual developers, from a certificate authority (for example DigiCert, Sectigo or GlobalSign)</td><td>The authority checks who you are. The private key is kept on a hardware token or in a cloud key service.</td></tr>
      <tr><td><strong>EV</strong> code signing certificate</td><td>Companies</td><td>A stricter identity check. It no longer skips SmartScreen reputation.</td></tr>
      <tr><td><strong>Microsoft Artifact Signing</strong> (formerly Trusted Signing)</td><td>Organizations in the USA, Canada, the EU and the UK; individual developers in the USA and Canada</td><td>A monthly Azure service, with no token to keep. Check Microsoft's current list of countries before you choose it.</td></tr>
    </tbody>
  </table>

  <h2>3. Sign the .exe</h2>
  <p>Sign after you build and <strong>before</strong> you zip the release package, so the files in the zip are the signed ones. Sign your own DLLs too.</p>
  <pre><code>signtool sign /fd sha256 /tr http://timestamp.digicert.com /td sha256 /n "Your Company" YourApp.exe
signtool verify /pa /v YourApp.exe</code></pre>
  <ul>
    <li><code>/fd sha256</code> — the file is hashed with SHA-256.</li>
    <li><code>/tr</code> and <code>/td sha256</code> — a timestamp from your certificate provider's server (each provider gives its own address; the one above is DigiCert's). With a timestamp, the signature stays valid after the certificate expires.</li>
    <li><code>/n</code> — the name on your certificate. <code>signtool</code> comes with the Windows SDK.</li>
    <li>With Artifact Signing, <code>signtool</code> signs through the files from Microsoft's Artifact Signing quickstart (<code>/dlib</code> and a metadata file) instead of <code>/n</code>.</li>
  </ul>
  <p>Then zip the folder and publish it as in <a href="/sdk/auto-updates" class="doc-inline-link">Add one-click updates → Step 2</a>.</p>

  <h2>4. What your customers can do meanwhile</h2>
  <ul>
    <li><strong>SmartScreen</strong> (<em>Windows protected your PC</em>): click <strong>More info</strong>, check the app name and publisher, then click <strong>Run anyway</strong>. Only for an app they got from you.</li>
    <li><strong>Smart App Control</strong> blocks the app: there is no button to allow one app. The fix is a signed app; until then, the app cannot run on that PC. Do not ask customers to turn off Windows security.</li>
  </ul>

  <h2>5. One-click updates are checked separately</h2>
  <div class="help-callout success">
    <i class="ki-outline ki-shield-tick"></i>
    <div>
      <span class="callout-title">The SDK checks every update package</span>
      <p>Before it installs an update, the LicenPro SDK checks the package's size, SHA-256 and your product's signature (<a href="/sdk/auto-updates" class="doc-inline-link">one-click updates</a>). That protects the update from being changed on the way. It is not Windows code signing: Windows still judges the new <code>.exe</code> by its own signature, so sign every version before you zip it.</p>
    </div>
  </div>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>See also</h2>
    <div class="integration-grid">
      <a href="/sdk/auto-updates" class="integration-card"><i class="ki-outline ki-cloud-download"></i><h4>One-click updates</h4><p>Publish a new version</p></a>
      <a href="/sdk/dotnet" class="integration-card"><i class="ki-outline ki-microsoft"></i><h4>.NET SDK</h4><p>Add licensing to your app</p></a>
      <a href="/sdk/downloads" class="integration-card"><i class="ki-outline ki-folder-down"></i><h4>C++ &amp; downloads</h4><p>The native SDK</p></a>
    </div>
  </section>
`;
