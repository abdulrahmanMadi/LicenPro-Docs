import { fig, said, status } from '../examples-helpers';

/** Customer steps, app messages and testing problems, appended to the First license page (see static-pages.registry.ts). */

export const EX_FIRST_LICENSE = `
  <h2 id="customer-guide">Example: how the customer finds the license and runs the app</h2>
  <p>Real screens, step by step. The numbers in the text match the orange marks on each picture. Keys, e-mails, device names and IP addresses are hidden.</p>

  <h3>The vendor sends the license</h3>
  <p>After <strong>Licenses → Generate License</strong>, the dialog shows the <strong>License Key</strong>, a <strong>Send to customer</strong> button (shown when the license has an e-mail; the customer gets a link to the license, without the key or the file) and <strong>Download license file</strong> (a <code>.bin</code> file that you send to the customer).</p>
  ${fig('walkthrough-license-created.png', 'License Generated Successfully dialog with the key, Send to customer and Download license file', 'License Generated Successfully — key and customer e-mail hidden.')}
  <p>On the wizard's <strong>Activation</strong> step you choose Online or Offline; the table on that step explains the difference.</p>
  ${fig('walkthrough-activation-mode.png', 'Generate License, Activation step: Offline and Online cards with the comparison table', 'Activation step — Online asks the server and lets you stop the app at its next check; Offline needs internet once per device, at first activation, then works without it.')}

  <h3>The customer finds the key and the license file</h3>
  <p>The customer signs in at <a class="doc-inline-link" href="https://www.licenpro.tech" target="_blank" rel="noopener noreferrer">www.licenpro.tech</a> with the e-mail the license was issued to. If they have no account, they create a free one with the same e-mail first.</p>
  ${fig('example-portal-home.png', 'Customer dashboard with the My licenses button marked 1', '<strong>1</strong> — on the customer dashboard, click <strong>My licenses</strong>.')}
  ${fig('example-portal-my-licenses.png', 'My Licenses list with one license row marked 2; keys hidden', '<strong>2</strong> — click the license (its name, type and status are listed; only the end of each key is shown).')}
  ${fig('example-portal-license-key.png', 'License Details page with the License Key box marked 3; key hidden', '<strong>3</strong> — <strong>License Key</strong>: the eye button shows the full key, the copy button copies it.')}
  ${fig('example-portal-actions.png', 'Actions box with Copy License Key marked 4 and Download License File marked 5', '<strong>4</strong> — <strong>Copy License Key</strong>. <strong>5</strong> — <strong>Download License File</strong> saves <code>&lt;license name&gt;.bin</code> to Downloads.')}
  ${fig('example-portal-devices.png', 'Active Devices table marked 6 with device name and IP hidden', '<strong>6</strong> — <strong>Active Devices</strong>: which PCs use this license, and how many activations are left.')}
  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Key and file belong together</span>
      <p>Each license has its own key <em>and</em> its own file. Copy the key and download the file from the <strong>same</strong> license; the app refuses a key from one license with the file of another.</p>
    </div>
  </div>

  <h3>The customer enters them in the app</h3>
  <p>Unzip the app (for example <code>BillCraft-Desktop-1.5.0.zip</code>) to a folder of your own and start its <code>.exe</code>. If Windows blocks it, see <a class="doc-inline-link" href="/first-license#problems">Smart App Control</a>. Then:</p>
  ${fig('example-app-valid.png', 'BillCraft Desktop after a successful validation with marks 1 to 6; key and Windows user name hidden', 'BillCraft Desktop after a successful validation.')}
  <ol>
    <li><strong>License File</strong> → <strong>Browse…</strong> → choose the <code>.bin</code> file from step 5.</li>
    <li><strong>License Key</strong> → paste the key from step 4.</li>
    <li>Click <strong>✓ Validate License</strong>.</li>
    <li><strong>Validation Status</strong> shows the result: ${status('VALID', 'ok')} ${said('License validated successfully.')} Any other label is explained under <a class="doc-inline-link" href="/first-license#app-messages">App messages &amp; fixes</a>.</li>
    <li><strong>License Details</strong>: license name, <strong>Created (UTC)</strong>, issuer (the vendor), mode (Online/Offline) and type.</li>
    <li><strong>Assigned Features</strong>: the features this license unlocks.</li>
  </ol>
  ${fig('example-app-valid-popup.png', 'License Valid! window with type, key (hidden) and issue date', 'The <strong>License Valid!</strong> window. When the license has an end date it also shows <strong>Expires: … (local time)</strong>.')}
  <p>The product's public key is built into the app; the customer never types it.</p>

  <h3>The next time the app starts</h3>
  <ul>
    <li>It checks its saved copy by itself: ${status('VALID (AUTO)', 'ok')}. No file or key to enter again. An <strong>Online</strong> license asks the server at this moment; without internet, Perpetual, Trial, Subscription and Node-Locked still open for <a class="doc-inline-link" href="/sdk/offline-grace#online-days">the days the vendor allows</a> (7 at first). An <strong>Offline</strong> license does not need internet, except Offline Concurrent (see <a class="doc-inline-link" href="/concurrent-license#offline">Concurrent</a>).</li>
    <li>A subscription close to its end shows ${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}.</li>
    <li><strong>Validate from Cache</strong> does the same check on demand. <strong>Clear All</strong> ends the session and empties the form; <strong>Clear Cached License</strong> deletes the saved copy (the downloaded file is kept).</li>
  </ul>

  <h3>Updating the app (one click)</h3>
  <ol>
    <li>The app checks every 24 hours, or the customer clicks <strong>Check for updates</strong>.</li>
    <li>The update window shows the new version and the vendor's changelog.</li>
    <li><strong>Update &amp; restart</strong>: the app downloads the new version, closes, replaces its files and opens again with <strong>Updated from version 1.4.0 to 1.5.0.</strong> and ${status('VALID (AUTO)', 'ok')}.</li>
  </ol>
  ${fig('sdk-update-prompt.png', 'Update available window with the changelog and the Update and restart button', 'The update window. A mandatory update has no close button: it installs now or at the next start.')}
  <ul>
    <li><strong>No update</strong>: the app already runs the newest release the license allows.</li>
    <li><strong>Update failed</strong>: the window says so and the previous version keeps running.</li>
  </ul>

  <h3>Which license type fits?</h3>
  <table class="doc-table">
    <thead><tr><th>Type</th><th>Use it when…</th><th>Example</th></tr></thead>
    <tbody>
      <tr><td><a class="doc-inline-link" href="/perpetual-license">Perpetual</a></td><td>The customer buys once and keeps the app.</td><td>One PC, no end date.</td></tr>
      <tr><td><a class="doc-inline-link" href="/trial-license">Trial</a></td><td>The customer tries the full app for a few days.</td><td>7 days, on one PC.</td></tr>
      <tr><td><a class="doc-inline-link" href="/subscription-license">Subscription</a></td><td>The customer pays every month or year.</td><td>The app stops at the end date unless renewed.</td></tr>
      <tr><td><a class="doc-inline-link" href="/node-locked-license">Node-Locked</a></td><td>The license must work on <strong>one machine only</strong>.</td><td>A copied file on another PC shows WRONG DEVICE.</td></tr>
      <tr><td><a class="doc-inline-link" href="/floating-license">Floating</a></td><td>A team shares a few seats; whoever opens the app first gets one.</td><td>Five staff, two seats.</td></tr>
      <tr><td><a class="doc-inline-link" href="/concurrent-license">Concurrent</a></td><td>A fixed number of <strong>PCs</strong> may use the license.</td><td>Two seats = two activated PCs, until the vendor frees one.</td></tr>
      <tr><td><a class="doc-inline-link" href="/credit-based-license">Credit-Based</a></td><td>The customer pays with credits, and features have different prices.</td><td>1,000 credits; one PDF export costs 5.</td></tr>
      <tr><td><a class="doc-inline-link" href="/usage-based-license">Usage-Based</a></td><td>The customer buys a number of uses.</td><td>500 exports.</td></tr>
    </tbody>
  </table>

  <h2 id="app-messages">App messages &amp; fixes</h2>
  <p>The statuses your customers will see most under <strong>Validation Status</strong> in BillCraft Desktop, what they mean and who has to act. Most sentences come from LicenPro, and your app gets the same ones from the SDK. When all devices or seats are used, the SDK gives the code <code>MaxActivationsReached</code> or <code>MaxConcurrentSessionsReached</code>: show your own sentence for these two, as BillCraft does. Green = fine, orange = attention, red = the license is not usable on this PC.</p>
  ${fig('example-app-wrong-device.png', 'BillCraft Desktop showing WRONG DEVICE, This license is bound to a different device; key hidden', 'A red status (mark 4): a Node-Locked license tried on a PC it is not bound to.')}

  <h3>Green and orange: the app works</h3>
  <table class="doc-table">
    <thead><tr><th>Status</th><th>When</th><th>What to do</th></tr></thead>
    <tbody>
      <tr><td>${status('VALID', 'ok')}</td><td>The file, key and server check passed. A <strong>License Valid!</strong> window lists the type and dates.</td><td>Nothing.</td></tr>
      <tr><td>${status('VALID (AUTO)', 'ok')}</td><td>At start-up the app validated its saved copy by itself.</td><td>Nothing.</td></tr>
      <tr><td>${status('VALID (CACHED)', 'ok')}</td><td>The customer clicked <strong>Validate from Cache</strong>.</td><td>Nothing.</td></tr>
      <tr><td>${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}</td><td>A subscription ends within 7 days. (Trials warn only when the app turns on <code>IncludeTrialInExpiryWarnings</code>.) A <strong>Subscription ending soon</strong> window may also appear.</td><td>Customer: renew. Vendor: extend the end date; the app picks it up online.</td></tr>
      <tr><td>${status('VALID — offline, retrying', 'warn')}</td><td>The app lost the server while open and 3 checks got no answer, about 3 minutes (no internet, firewall, server down), for example ${said('Cannot reach the licensing server: No such host is known. … Retrying automatically.')}</td><td>Keep working; check the connection. It changes to ${status('VALID — back online', 'ok')} by itself.</td></tr>
      <tr><td>${status('VALID — session not connected', 'warn')}</td><td>The license is valid but the live session could not start, for a reason other than the license (usually the network).</td><td>Check the internet, then validate again.</td></tr>
      <tr><td>${status('SESSION ENDED', 'warn')}</td><td>${said('This session was ended from the LicenPro dashboard and its seat was released. Validate the license again to take a free seat.')} The vendor clicked <strong>Disconnect</strong>.</td><td>Customer: <strong>Validate License</strong> again. Vendor: use <strong>Block</strong> instead if the PC must stay out.</td></tr>
    </tbody>
  </table>

  <h3>Red: the app stops using the license</h3>
  <table class="doc-table">
    <thead><tr><th>Status and sentence</th><th>Why</th><th>What to do</th></tr></thead>
    <tbody>
      <tr><td>${status('PENDING APPROVAL', 'warn')} ${said('This device is pending approval by the vendor of this license. Validate again after the vendor approves it.')}</td><td>Node-Locked with owner approval: this PC asked to bind.</td><td>Vendor: Device Binding → <strong>Approve Device</strong>. Customer: validate again.</td></tr>
      <tr><td>${status('REJECTED', 'bad')} ${said('The vendor rejected this device for this license. Contact the vendor if you need to use it here.')}</td><td>The vendor rejected this PC.</td><td>Vendor: <strong>Allow requests again</strong> if the PC should ask once more.</td></tr>
      <tr><td>${status('WRONG DEVICE', 'bad')} ${said('This license is bound to a different device.')}</td><td>Node-Locked license used on a PC other than the bound one (copied file, new PC).</td><td>Vendor: <strong>Unbind device</strong> on the license, then the new PC validates.</td></tr>
      <tr><td>${status('BLOCKED', 'bad')} ${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>The vendor blocked this PC (sidebar <strong>Activations</strong> → <strong>View Details</strong> (arrow icon) → <strong>Block Device</strong>, or <strong>Block floating device</strong> on a Floating license).</td><td>Vendor: <strong>Remove Block</strong> / <strong>Unblock</strong>; the customer validates again.</td></tr>
      <tr><td>${status('DEACTIVATED', 'bad')}</td><td>The vendor deactivated or unbound this PC.</td><td>Contact the vendor; they can let the PC activate again.</td></tr>
      <tr><td>${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')}</td><td>The vendor revoked the license. This cannot be undone.</td><td>Vendor: issue a new license.</td></tr>
      <tr><td>${status('EXPIRED', 'bad')}</td><td>The end date passed, or the vendor ended the trial or converted it to a paid license (the sentence says which).</td><td>Renew, extend, or enter the new key from the paid license.</td></tr>
    </tbody>
  </table>
  ${fig('example-app-revoked.png', 'BillCraft Desktop showing REVOKED, This license has been revoked; key hidden', 'REVOKED on a running app, about a minute after the vendor revoked the license.')}

  <h4>${status('INVALID', 'bad')} — read the sentence</h4>
  <table class="doc-table">
    <thead><tr><th>Sentence under INVALID</th><th>Meaning</th><th>What to do</th></tr></thead>
    <tbody>
      <tr><td>${said('License file is valid but the provided License Key does not match.')} (plus a Support Code)</td><td>The key belongs to another license than the file.</td><td>Use the key and the file of the <strong>same</strong> license. See <a class="doc-inline-link" href="/first-license#key-file">below</a>.</td></tr>
      <tr><td>${said('All seats of this license are in use. Close the app on another device and try again.')}</td><td>Floating: every seat is held by an open app (or a crashed one, for about 3 minutes).</td><td>Close the app on another PC, wait, or ask the vendor to Disconnect a session or add seats.</td></tr>
      <tr><td>${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td><td>Online Perpetual, Trial or Subscription, or Concurrent: the device limit is used up.</td><td>Vendor: deactivate an old PC in Activations, or raise the limit.</td></tr>
      <tr><td>${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>Floating: a blocked PC validated again. Other types show ${status('BLOCKED', 'bad')} ${said('License is not valid (server status: DeviceBlocked).')}</td><td>Vendor: unblock it first.</td></tr>
      <tr><td>${said('This license is not valid. Contact your product owner or support.')} On a new validation: ${said('License is not valid (server status: Invalid).')}</td><td>The license is suspended.</td><td>Vendor: Edit License → License Status → <strong>Valid</strong>.</td></tr>
      <tr><td>${said('A trial has already been used on this device for this product. Contact the product owner to purchase a license.')}</td><td>One trial per PC and release.</td><td>Sell a license, or extend the first trial.</td></tr>
      <tr><td>${said('License not found.')}</td><td>The license was deleted.</td><td>Vendor: create a new license.</td></tr>
      <tr><td>${said('Unable to reach the licensing server. Please check your internet connection and try again.')}</td><td>The PC could not reach the server: the first start on this PC, a Floating or Concurrent license, or an Online license with no days without internet.</td><td>Connect to the internet and validate again.</td></tr>
      <tr><td>${said('Connect to the internet to keep using this app')}</td><td><code>CheckInRequired</code>: the PC was without internet longer than the vendor allows.</td><td>Connect to the internet once. Vendor: the days are in <a class="doc-inline-link" href="/sdk/offline-grace#online-days">Working without internet</a>.</td></tr>
    </tbody>
  </table>

  <h4>Popups before validation</h4>
  <ul>
    <li><strong>Required</strong> — ${said('Please enter your License Key.')}</li>
    <li><strong>License file required</strong> — the first time, choose the <code>.bin</code> file from <strong>My Licenses → Download License File</strong>. After that the app uses its saved copy.</li>
    <li><strong>Cache Not Found</strong> — ${said('No cached license. Validate online first.')}</li>
    <li>${status('Cache found - enter License Key to validate', 'warn')} — type the key once; the saved copy is protected by it.</li>
  </ul>

  <h2 id="problems">Problems we met while testing, and the fixes</h2>

  <h3>1. Windows blocks the app ("Smart App Control")</h3>
  <p><strong>Seen:</strong> on a Windows 11 PC the app did not start; Windows said Smart App Control blocked an app it cannot verify. Smart App Control can switch itself on and blocks any program that is not code-signed.</p>
  <p><strong>Fix for vendors:</strong> sign your <code>.exe</code> (and DLLs) with a code-signing certificate before publishing the release. This is the real fix for every customer.</p>
  <p><strong>Until then:</strong> the PC's owner or IT can turn Smart App Control off (Windows Security → App &amp; browser control → Smart App Control). This weakens a Windows protection for the whole PC, so let the customer decide.</p>

  <h3 id="key-file">2. "License file is valid but the provided License Key does not match"</h3>
  <p><strong>Seen:</strong> the key of one license was pasted with the file of another. The app shows ${status('INVALID', 'bad')} and, for security, hides which part is wrong.</p>
  <p><strong>Fix:</strong> open the license in <strong>My Licenses</strong> (or on the vendor dashboard), copy its key and download its file again; the file is named after the license (<code>&lt;license name&gt;.bin</code> from the portal, <code>&lt;license name&gt;_license.bin</code> from the vendor dashboard; both are the same file).</p>

  <h3>3. "All seats are in use" right after a crash</h3>
  <p><strong>Seen:</strong> Floating, one seat. The app was killed on one PC; the other PC was refused for about 3 minutes, then got the seat. A normal close frees the seat at once.</p>
  <p><strong>Fix:</strong> wait about 3 minutes, or the vendor clicks <strong>Disconnect</strong> on the stale session in <strong>Active Sessions</strong>.</p>

  <h3>4. Concurrent: closing the app does not free the seat</h3>
  <p><strong>Seen:</strong> a Concurrent seat is an activated PC, not an open app. A second PC stays refused after the first one closes the app.</p>
  <p><strong>Fix:</strong> the vendor deactivates the PC that no longer needs the seat (license → Activations). Choose Floating if seats should follow whoever has the app open.</p>

  <h3>5. "Created (UTC)" does not match my clock</h3>
  <p><strong>By design:</strong> License Details shows <strong>Created (UTC)</strong> in UTC (Cairo is UTC+2, so 06:02 local is 04:02 UTC). The <strong>Expires</strong> line in the License Valid! window is in <strong>local time</strong> and says so.</p>
  <p><strong>Seen:</strong> BillCraft 1.4.0 and older showed local time under the UTC label. <strong>Fix:</strong> update to 1.5.0 (Check for updates → Update &amp; restart).</p>

  <h3>6. A renewal or trial extension does not show in the app</h3>
  <p>The app receives the new end date at its next <strong>online</strong> check (SDK 1.13 and later), with no new file. If the PC is offline, it shows the new date once it reconnects. Apps built on an older SDK need the customer to download the license file again.</p>

  <h3>7. Floating: a PC came back online but still says "offline, retrying"</h3>
  <p><strong>Seen:</strong> a Floating PC lost internet for more than 3 minutes; its seat went to another PC. After the connection came back, the first PC still showed ${status('VALID — offline, retrying', 'warn')} instead of saying the seat was gone. <strong>Workaround:</strong> close and reopen the app; it then shows the real state. Fixed in <code>LicenPro.SDK</code> 1.15.0 (BillCraft Desktop 1.6.0): the app now stops and says why.</p>

  <h3>8. The license works on one PC, not on the other (Node-Locked)</h3>
  <p>That is Node-Locked doing its job: ${status('WRONG DEVICE', 'bad')}. To move the license, the vendor clicks <strong>Unbind device</strong>; the next PC that validates becomes the bound one. See <a class="doc-inline-link" href="/node-locked-license">Node-Locked</a>.</p>
`;
