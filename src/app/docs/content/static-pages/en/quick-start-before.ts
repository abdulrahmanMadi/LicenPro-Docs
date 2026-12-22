import { fig } from '../examples-helpers';
import { CSPROJ_PUBLIC_KEY, CSPROJ_SETTINGS, DESKTOP_STARTUP, GITIGNORE_SETTINGS, INSTALL_SDK, NEW_TEST_APP, SETTINGS_JSON, VALIDATE_PROGRAM } from '../setup-code';

/** Quick start: from an empty account to a validated license. Every step was checked against the dashboard and SDK 1.18.0. */
export const HTML = `<header class="help-page-header">
    <h1>Quick start</h1>
    <p class="lead">
      Follow these steps in order, from a new account to an app that checks its license: create a <strong>product</strong> in the
      <strong>dashboard</strong>, put two keys in your project, create a <strong>license</strong>, and validate it with the <strong>.NET SDK</strong>.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-abstract-26"></i>
    <div>
      <span class="callout-title">The four things your app needs</span>
      <p>
        <strong>Public key</strong> — built into your app. It proves that a license file came from you.<br />
        <strong>API key</strong> — in <code>licenpro.settings.json</code> beside your exe. It lets your app talk to the LicenPro server.<br />
        <strong>License file</strong> (<code>.bin</code>) and <strong>license key</strong> — you send both to each customer.
      </p>
    </div>
  </div>

  <h2>Before you start</h2>
  <ul style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>A LicenPro account: <a href="https://www.licenpro.tech" class="doc-inline-link" target="_blank" rel="noopener noreferrer">www.licenpro.tech</a>. The Free plan is enough for this page.</li>
    <li>A Windows app on .NET Framework 4.6.2 or later, .NET Core 3.1, or .NET 6 to 10, 32-bit or 64-bit (<code>LicenPro.SDK</code> 1.19.0 or later; older versions need .NET 8). See <a href="/sdk/dotnet#frameworks" class="doc-inline-link">which .NET versions, 32-bit and 64-bit</a>.</li>
  </ul>

  <h2>1. Create your account</h2>
  <p>
    Sign up at <a href="https://www.licenpro.tech" class="doc-inline-link" target="_blank" rel="noopener noreferrer">www.licenpro.tech</a> with your email, Google or Microsoft. The <strong>Institution</strong> box in the form is optional and only saves a company name. If you use an email and a password, open the confirmation email
    and click its link: until then, sign-in is refused. The link also signs you in.
  </p>
  <p><strong>Do you work with a team?</strong> Then also create an <strong>institution</strong>: <a href="/first-organization" class="doc-inline-link">Create your first institution</a>. It is optional, and you can do it later. Products, licenses and your app work without one.</p>

  <h2>2. Create your product</h2>
  <p>A <strong>product</strong> is the app you license. In the sidebar open <strong>Products</strong> and click <strong>Create</strong>.</p>
  <ul style="margin: 0.5rem 0 1rem 1.25rem;">
    <li><strong>Product Name</strong> — the name of your app. It must be unique in LicenPro: if it is taken, add your company name.</li>
    <li><strong>Initial Version</strong> — your first release, for example <code>1.0.0</code>, and its <strong>Release Level</strong> (Stable for a normal version).</li>
    <li>If you have an institution, the form also shows <strong>Add to institution</strong> (optional).</li>
  </ul>
  <p>Click <strong>Create Product</strong>: the product shows in the list. Its signing keys (RSA) are created with it. You do not have to generate anything.</p>
  <p>Full walkthrough: <a href="/first-product" class="doc-inline-link">Create your first product</a>.</p>

  <h2 id="public-key">3. Put the public key in your app</h2>
  <p>Try it first in a small test app. Open a terminal and make one:</p>
  ${NEW_TEST_APP}
  <p>Do steps 3, 4 and 6 in this folder. Later you do the same in your real app.</p>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Open your product, then <strong>Settings</strong>, and go to <strong>License signing keys (RSA)</strong>.</li>
    <li>Under <strong>Build into your app</strong>, copy <strong>Public key (Base64)</strong>.</li>
    <li>In the project folder, beside the <code>.csproj</code>, create a text file named <code>LicenPro.PublicKey.txt</code> and paste the key in it.</li>
    <li>Add the file to the <code>.csproj</code> as an embedded resource:</li>
  </ol>
  ${CSPROJ_PUBLIC_KEY}
  ${fig('product-keys-build-into-app.png', 'Product Settings, License signing keys (RSA): the Build into your app part with the Public key and its Copy button', '(1) The public key and its <strong>Copy</strong> button. The key in the picture is only an example.')}
  <p>You can also set the key in code with <code>LicenseClientOptions.PublicKey</code>. The same panel has a ready file for C#, VB.NET, Python, C++ and Java.</p>
  <div class="help-callout warning">
    <i class="ki-outline ki-shield"></i>
    <div>
      <span class="callout-title">Good to know</span>
      <p>
        Do not put the public key in <code>licenpro.settings.json</code> or in a text file beside the exe: the SDK ignores it there, and your app says <strong>Public Key Not Configured</strong>.
        The keys are made once and the dashboard has no Regenerate: apps built with an old key would refuse new license files. If they ever must be replaced, LicenPro support does it with you. The public key is not a secret; the private key stays on the server.
      </p>
    </div>
  </div>

  <h2 id="api-key">4. Create an API key and put it beside your app</h2>
  <p>Your app needs an API key to activate a license. Without it, the first activation is refused.</p>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>In the sidebar open <strong>Settings</strong>, then <strong>API keys</strong>, and click <strong>Generate API Key</strong>.</li>
    <li>Give it a <strong>Name</strong>, for example the name of your app. Leave <strong>Expiration Date</strong> empty: when a key expires, every app that uses it is refused at its next online check.</li>
    <li>Click <strong>Generate Key</strong> and copy the key. It is shown only once.</li>
    <li>Beside the <code>.csproj</code>, create a file named <code>licenpro.settings.json</code> with your key:</li>
  </ol>
  ${SETTINGS_JSON}
  <ol start="5" style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Copy the file to the output folder, so it sits beside your exe:</li>
  </ol>
  ${CSPROJ_SETTINGS}
  <ol start="6" style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Keep the file out of git. Add this line to <code>.gitignore</code>:</li>
  </ol>
  ${GITIGNORE_SETTINGS}
  ${fig('account-generate-api-key.png', 'Generate API Key window: name, description and expiration date', 'The <strong>Generate API Key</strong> window: (1) the name, (2) leave the date empty, (3) <strong>Generate Key</strong>.')}
  <p>One API key works for all the products your account manages. Put the file in your installer too: the app on your customer's computer needs it.
  A customer can open this file; that is expected: with the key alone nobody can sign in to your dashboard or create licenses (the only exception: if you turn on <strong>Self-service trials</strong>, the app can start a trial with it).
  If you already have an <code>appsettings.json</code>, you can put the same <code>LicensingSecrets</code> part there instead.</p>

  <h3 id="api-key-messages">If the app refuses the API key</h3>
  <table class="doc-table">
    <thead><tr><th>Message</th><th>Reason</th><th>What to do</th></tr></thead>
    <tbody>
      <tr><td><code>Missing API key</code></td><td>The app found no key: <code>licenpro.settings.json</code> is not beside the exe, <code>ApiKey</code> is empty or outside <code>LicensingSecrets</code> (a <code>LicenPro</code> section does not work for the key), or the JSON is broken.</td><td>Look in the folder of the exe (for example <code>bin\\Debug\\net8.0</code>), open the file and compare it with the example above.</td></tr>
      <tr><td><code>Invalid API key</code></td><td>The key is wrong or was revoked, or the example text is still in the file.</td><td>Create a new key and paste it again.</td></tr>
      <tr><td><code>API key expired</code></td><td>The key had an expiration date.</td><td>Create a key with no date and send the new file to your customers.</td></tr>
      <tr><td><code>This API key does not belong to the product of this license.</code></td><td>The key was created by an account that does not manage this product.</td><td>Create the key with the account that owns the product.</td></tr>
    </tbody>
  </table>

  <h2>5. Create a license and download its file</h2>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Open your product, then <strong>Licenses</strong>, and click <strong>New License</strong>.</li>
    <li>Choose the license type. <strong>Perpetual</strong> or <strong>Trial</strong> is good for a first test, and the Free plan includes both. The other types need the Pro plan. Click <strong>Next</strong>.</li>
    <li>Keep <strong>Online</strong> and click <strong>Next</strong>.</li>
    <li>Choose the <strong>Software Release</strong>, type a <strong>License Name</strong>, and click <strong>Next</strong>.</li>
    <li>Click <strong>Generate License</strong>.</li>
    <li>Click <strong>Copy</strong> beside the license key, and <strong>Download license file</strong>. You get a file that ends with <code>_license.bin</code>. Both are also on the license page later.</li>
  </ol>
  <p>Send the file and the license key to your customer. Customers never need the public key or the API key.</p>
  <p>Step by step: <a href="/first-license" class="doc-inline-link">Generate your first license</a>. Which type to choose: <a href="/perpetual-license" class="doc-inline-link">License models</a> in the sidebar.</p>

  <h2 id="validate">6. Validate the license in your app</h2>
  <p>In the folder of the test app, install the SDK:</p>
  ${INSTALL_SDK}
  <p>Replace everything in <code>Program.cs</code> with this, put in your own file path and license key, and start it with <code>dotnet run</code>:</p>
  ${VALIDATE_PROGRAM}
  <p>
    Run it with the internet on. The SDK writes a few log lines first; the last line should be <code>Licensed: Perpetual</code> (or the type you chose). The computer appears in the dashboard under <strong>Activations</strong>.
    If it is refused, the message says why: see the table in step 4, or <a href="/first-license#problems" class="doc-inline-link">Problems while testing</a>.
  </p>

  <h2>7. Add it to a desktop app</h2>
  <p>
    Call <code>SdkBootstrap.OnApplicationStartup()</code> once, before the first window opens. It reads the settings file and finishes a pending
    <a href="/sdk/auto-updates" class="doc-inline-link">update</a>. This is <code>Program.cs</code> of a WinForms app; for WPF see the <a href="/sdk/wpf" class="doc-inline-link">WPF page</a>.
  </p>
  ${DESKTOP_STARTUP}
  <p>
    Then create one <code>LicenseClient</code>, let the customer choose the license file and type the license key, and call <code>ValidateAsync</code>.
    To save the customer from typing the key at every start, validate with <code>LicenseClient.ValidateAndCacheAsync</code>, which also keeps a copy on the computer, and call
    <code>LicenseClient.TryAutoValidateAsync</code> at the next start.
  </p>
  <div id="install-folder" class="help-callout info">
    <i class="ki-outline ki-folder"></i>
    <div>
      <span class="callout-title">Where to install your app</span>
      <p>Best: a folder the customer can write to, for example <code>%LocalAppData%\\Programs\\MyApp</code>. Updates then need no administrator permission. The SDK keeps its <code>Logs</code> folder and its copy of the license beside the exe.</p>
      <p><code>Program Files</code> works too (SDK 1.18.1 or later): the SDK keeps those files in <code>%LocalAppData%\\LicenPro\\MyApp</code>. With SDK 1.20.1 or earlier, never run the app as administrator there, for example at the end of your installer. The license would be saved beside the exe, and a normal user could not open it later.</p>
    </div>
  </div>
  <p>
    Next: <a href="/sdk/winforms" class="doc-inline-link">WinForms</a> · <a href="/sdk/wpf" class="doc-inline-link">WPF</a> · <a href="/sdk/dotnet" class="doc-inline-link">.NET SDK</a> ·
    <a href="/sdk/configuration" class="doc-inline-link">Configuration</a> · <a href="/sdk/license-client" class="doc-inline-link">LicenseClient lifecycle</a> · <a href="/sdk/vbnet" class="doc-inline-link">VB.NET</a> · <a href="/sdk/python" class="doc-inline-link">Python</a>.
  </p>
  <p>What happens when your app validates an <strong>Online</strong> license:</p>`;
