import { fig, said, status } from '../examples-helpers';

/** SDK guide: let customers move a Node-Locked license to another device, with the product owner's approval (SDK 1.16.1). */
export const HTML = `<header class="help-page-header">
    <h1>Add "Move license" to your app</h1>
    <p class="lead">
      A Node-Locked license works on one PC. When your customer gets a new PC, your app can move the license there by itself:
      the old PC asks for a transfer code, the new PC enters it, the product owner approves on the license page, and the new PC
      receives its own license file. This page shows the code, using the window of the sample app BillCraft Desktop.
    </p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>Two calls</h4><p>RequestTransferAsync on the old PC, CompleteTransferAsync on the new one.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>Owner approval</h4><p>The license stays on the old PC until the product owner approves.</p></div>
    <div class="integration-card"><i class="ki-outline ki-document"></i><h4>New license file</h4><p>SDK 1.16.1 hands the new PC its license file.</p></div>
  </div>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">What you need</span>
      <p><code>LicenPro.SDK</code> <strong>1.16.1</strong> or later, a Node-Locked license, and your API key in <code>licenpro.settings.json</code> next to the app. The key must belong to an account that manages the product (Settings → API keys).</p>
    </div>
  </div>
  <pre><code>{
  "ServerBaseEndpoint": "https://licenpro.runasp.net/api",
  "LicensingSecrets": {
    "ApiKey": "paste your API key here"
  }
}</code></pre>

  <h2>The window</h2>
  ${fig('move-window.png', 'BillCraft Move license window: part 1 on the old device 1, part 2 on the new device 2, Important box 3', 'The Move license window in BillCraft Desktop (<code>MoveLicenseForm.cs</code> in the WinForms sample): (1) on the PC the license is on now, (2) on the new PC, (3) the rules for the customer.')}
  <p>One window serves both PCs: on the old PC the customer uses part 1, on the new PC part 2. Open it from a button in your app, for example <strong>Move license to another device…</strong>, and pass the license key that is loaded (null on a new PC).</p>

  <h2>Step 1 — Old PC: get a transfer code</h2>
  <pre><code>using LicenPro.SDK;

var result = await NodeLockedDeviceManager.RequestTransferAsync(licenseKey, reason);
if (!result.IsSuccess)
{
    lblStatus.Text = result.ErrorMessage ?? "The transfer code could not be created.";
    return;
}

txtCode.Text = result.TransferCode;                     // e.g. XXXX-XXXX-XXXX
lblHint.Text = $"Enter this code on the new device before {result.ExpiresAt.ToLocalTime():g} (local time).";
// result.TransfersRemaining / result.MaxTransfers: moves left this year (show them only when MaxTransfers &gt; 0)
lblStatus.Text = "Code ready. This device keeps the license until the product owner approves the move.";</code></pre>
  <ul>
    <li>Call it on the PC the license is bound to; another PC gets ${said('A move can only be requested from the device this license is bound to.')}</li>
    <li>The code works for 24 hours. Only one move can be open per license.</li>
  </ul>

  <h2>Step 2 — New PC: enter the code (and again after approval)</h2>
  <pre><code>var result = await NodeLockedDeviceManager.CompleteTransferAsync(code);

if (result.IsSuccess)
{
    // SDK 1.16.1: the license file for THIS PC. Save it and validate with it.
    var file = SaveLicenseFile(result.LicenseKey, result.NewLicenseData);
    lblStatus.Text = "The license moved to this device. Close this window to validate it here.";
    return;
}

if (result.AwaitingApproval)
{
    // "Waiting for the product owner's approval. Try again after they approve moving the license to this device."
    lblStatus.Text = result.ErrorMessage;
    btnComplete.Text = "Check again";                   // same code, call CompleteTransferAsync again later
    return;
}

lblStatus.Text = result.ErrorMessage ?? "The license could not be moved.";</code></pre>
  <pre><code>static string? SaveLicenseFile(string? licenseKey, byte[]? data)
{
    if (data == null || data.Length == 0) return null;
    var folder = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "YourApp", "licenses");
    Directory.CreateDirectory(folder);
    var path = Path.Combine(folder, "license.bin");
    File.WriteAllBytes(path, data);
    return path;
}</code></pre>
  <p>Then validate as usual with the saved file and <code>result.LicenseKey</code> (for example <code>LicenseClient.ValidateAndCacheAsync(file, null, licenseKey)</code>; <code>null</code> works when the public key is embedded as <code>LicenPro.PublicKey.txt</code>, otherwise pass your key). Use this new file: a license file downloaded before the move may name the old PC and is refused as ${status('WRONG DEVICE', 'bad')}.</p>

  <h2>Step 3 — The product owner approves</h2>
  ${fig('move-requests-card.png', 'License page with the Device move requests card: the request 1 and Approve move and Decline 2; personal data hidden', 'Licenses → the license → Device move requests: (1) From, To, Requested and Reason, (2) Approve move or Decline (with an optional reason the customer sees).')}
  <p>The product owner is notified. After <strong>Approve move</strong>, the next <code>CompleteTransferAsync</code> with the same code succeeds. A request waits up to 7 days for a decision. If it is too late, the owner sees ${said('This request waited too long for approval. Ask the customer to request the move again.')}; if the license changed PC meanwhile, ${said('The license changed devices after this request, so the move cannot be approved.')}</p>

  <h2>After the move</h2>
  ${fig('move-old-device-after.png', 'BillCraft on the old PC after the move: WRONG DEVICE 1 and the Move license button 2; key and Windows user hidden', 'The old PC: (1) WRONG DEVICE at its next check, (2) the button that opens the window.')}

  <h2>Cancel an open move</h2>
  <pre><code>bool cancelled = await LicenseTransferManager.CancelTransferAsync(code);</code></pre>
  <p>Works with your app's API key (SDK 1.16.1 and a server from 21 November 2026); after the new PC enters the code, the product owner can also <strong>Decline</strong> the move on the license page.</p>

  <h2>Results and messages</h2>
  <table class="doc-table">
    <thead><tr><th>Result</th><th>Message (<code>ErrorMessage</code>)</th></tr></thead>
    <tbody>
      <tr><td><code>AwaitingApproval = true</code></td><td>${said("Waiting for the product owner's approval. Try again after they approve moving the license to this device.")}</td></tr>
      <tr><td>Declined</td><td>${said('The product owner declined moving this license to this device.')} plus "Reason: …" when one was given</td></tr>
      <tr><td>Not the bound PC</td><td>${said('A move can only be requested from the device this license is bound to.')}</td></tr>
      <tr><td>Not Node-Locked</td><td>${said('Only Node-Locked licenses can be moved to another device.')}</td></tr>
      <tr><td>A move is already open and the new PC has entered the code (before that, you get the same code again)</td><td>${said("A move of this license to another device is already waiting for the product owner's approval.")}</td></tr>
      <tr><td>Code used on another PC</td><td>${said('This transfer code is waiting for approval for another device.')}</td></tr>
      <tr><td>The code is older than 24 hours</td><td>${said('Transfer code has expired')}</td></tr>
      <tr><td>Wrong code</td><td>${said('Transfer code not found')}</td></tr>
      <tr><td>Limits</td><td>${said('Maximum transfers (3) reached for this year')}, ${said('Transfer cooldown period active. Next transfer available after …')} (30 days between moves)</td></tr>
    </tbody>
  </table>
  <p>Since SDK 1.16.0 these are the server's own sentences; older versions showed the raw response.</p>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>See also</h2>
    <div class="integration-grid">
      <a href="/node-locked-license#move" class="integration-card"><i class="ki-outline ki-lock"></i><h4>Node-Locked license</h4><p>The move for customers and vendors</p></a>
      <a href="/sdk/winforms" class="integration-card"><i class="ki-outline ki-mouse"></i><h4>WinForms sample</h4><p>MoveLicenseForm.cs</p></a>
      <a href="/changelog" class="integration-card"><i class="ki-outline ki-notepad-edit"></i><h4>Changelog</h4><p>SDK 1.16.0 and 1.16.1</p></a>
    </div>
  </section>
`;
