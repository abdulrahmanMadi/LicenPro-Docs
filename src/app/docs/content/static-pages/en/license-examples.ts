import { fig, said, status } from '../examples-helpers';

/**
 * Worked examples with real screenshots (BillCraft Desktop, the LicenPro sample app), appended to the license pages
 * and the First license page (see static-pages.registry.ts). The numbers in the text match the marks on the pictures.
 */

const INTRO = `<p>The pictures below are real screens from the LicenPro customer portal and from <strong>BillCraft Desktop</strong>, the LicenPro sample app, taken while testing this license type on the live service. Keys, e-mails, device names and IP addresses are hidden. How the customer finds the key and the file and enters them in the app is shown step by step under <a class="doc-inline-link" href="/first-license#customer-guide">First license</a>.</p>`;

const SHARED = `
  <h3>What happens on a running app (all types)</h3>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>What the app shows</th></tr></thead>
    <tbody>
      <tr><td>Internet drops while the app is open (Online license)</td><td>${status('VALID — offline, retrying', 'warn')}: the app keeps working and retries. When the server answers again: ${status('VALID — back online', 'ok')}, with no click.</td></tr>
      <tr><td>The vendor <strong>suspends</strong> the license</td><td>${status('INVALID', 'bad')} ${said('This license is not active and cannot be used right now.')}</td></tr>
      <tr><td>The vendor <strong>revokes</strong> the license</td><td>${status('REVOKED', 'bad')} at the next check; the licensed features are cleared.</td></tr>
      <tr><td>Two licenses on one PC, the vendor deactivates one</td><td>Only that license stops; the other keeps running.</td></tr>
    </tbody>
  </table>
`;

const SEATS_TABLE = `
  <p>Floating and Concurrent both let one license key serve several PCs up to a number of <strong>seats</strong>. The difference is what holds a seat:
    with <strong>Floating</strong> a seat is held while the app is <em>open</em>; with <strong>Concurrent</strong> a seat is held by an
    <em>activated PC</em> until the vendor frees it.</p>
  <table class="doc-table">
    <thead><tr><th></th><th>Floating</th><th>Concurrent</th></tr></thead>
    <tbody>
      <tr><td><strong>A seat is…</strong></td><td>an open app (a live session)</td><td>an activated PC</td></tr>
      <tr><td><strong>Seat freed when…</strong></td><td>the app is closed (at once), or about 3 minutes after a crash or lost connection</td><td>the vendor deactivates that PC in the dashboard</td></tr>
      <tr><td><strong>Best for</strong></td><td>many staff, few at the same time, any PC</td><td>a fixed set of PCs</td></tr>
      <tr><td><strong>Activation mode</strong></td><td>always Online</td><td>Online or Offline (the activation itself always needs the server)</td></tr>
      <tr><td><strong>Refused when full</strong></td><td>${status('INVALID', 'bad')} ${said('All seats of this license are in use. Close the app on another device and try again.')}</td><td>${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td></tr>
    </tbody>
  </table>
`;

const SEATS_FAQ = `
  <h3>Questions customers ask</h3>
  <ul>
    <li><strong>"It says all seats are in use, but nobody is working."</strong> Floating: a PC that crashed holds its seat for about 3 minutes; wait and try again, or ask the vendor to <strong>Disconnect</strong> the stale session. Concurrent: a seat belongs to an activated PC even when the app is closed; the vendor must deactivate one.</li>
    <li><strong>"My app suddenly says SESSION ENDED."</strong> The vendor ended the session from the dashboard. Click <strong>Validate License</strong> again.</li>
    <li><strong>"Can I use Floating without internet?"</strong> No. A Floating seat is a live connection; there is no offline Floating.</li>
  </ul>
`;

export const EX_FIRST_LICENSE = `
  <h2 id="customer-guide">Example: how the customer finds the license and runs the app</h2>
  <p>Real screens, step by step. The numbers in the text match the orange marks on each picture. Keys, e-mails, device names and IP addresses are hidden.</p>

  <h3>The vendor sends the license</h3>
  <p>After <strong>Licenses → Generate License</strong>, the dialog shows the <strong>License Key</strong>, a <strong>Send to customer</strong> button (the customer gets an e-mail and finds the license in the portal) and <strong>Download license file</strong> (a <code>.bin</code> file to send yourself).</p>
  ${fig('walkthrough-license-created.png', 'License Generated Successfully dialog with the key, Send to customer and Download license file', 'License Generated Successfully — key and customer e-mail hidden.')}
  <p>On the wizard's <strong>Activation</strong> step you choose Online or Offline; the table on that step explains the difference.</p>
  ${fig('walkthrough-activation-mode.png', 'Generate License, Activation step: Offline and Online cards with the comparison table', 'Activation step — Online needs internet and lets you stop the app at its next check; Offline works without internet.')}

  <h3>The customer finds the key and the license file</h3>
  <p>The customer signs in to the LicenPro customer portal with the e-mail the license was issued to.</p>
  ${fig('example-portal-home.png', 'Customer dashboard with the My licenses button marked 1', '<strong>1</strong> — on the customer dashboard, click <strong>My licenses</strong>.')}
  ${fig('example-portal-my-licenses.png', 'My Licenses list with one license row marked 2; keys hidden', '<strong>2</strong> — click the license (its name, type and status are listed; only the end of each key is shown).')}
  ${fig('example-portal-license-key.png', 'License Details page with the License Key box marked 3; key hidden', '<strong>3</strong> — <strong>License Key</strong>: the eye button shows the full key, the copy button copies it.')}
  ${fig('example-portal-actions.png', 'Actions box with Copy License Key marked 4 and Download License File marked 5', '<strong>4</strong> — <strong>Copy License Key</strong>. <strong>5</strong> — <strong>Download License File</strong> saves <code>&lt;license name&gt;_license.bin</code> to Downloads.')}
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
    <li>It validates from its saved copy by itself: ${status('VALID (AUTO)', 'ok')}. No file or key to enter again.</li>
    <li>A subscription close to its end shows ${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}.</li>
    <li><strong>Validate from Cache</strong> does the same check on demand. <strong>Clear All</strong> ends the session and empties the form; <strong>Clear Cached License</strong> deletes the saved copy (the downloaded file is kept).</li>
  </ul>

  <h3>Updating the app (one click)</h3>
  <ol>
    <li>The app checks every 24 hours, or the customer clicks <strong>Check for updates</strong>.</li>
    <li>The update window shows the new version and the vendor's changelog and downloads it in the background.</li>
    <li><strong>Update &amp; restart</strong>: the app closes, replaces its files and opens again with <strong>Updated from version 1.4.0 to 1.5.0.</strong> and ${status('VALID (AUTO)', 'ok')}.</li>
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
      <tr><td><a class="doc-inline-link" href="/perpetual-license#worked-example">Perpetual</a></td><td>The customer buys once and keeps the app.</td><td>One PC, no end date.</td></tr>
      <tr><td><a class="doc-inline-link" href="/trial-license#worked-example">Trial</a></td><td>The customer tries the full app for a few days.</td><td>7 days, one trial per PC.</td></tr>
      <tr><td><a class="doc-inline-link" href="/subscription-license#worked-example">Subscription</a></td><td>The customer pays every month or year.</td><td>The app stops at the end date unless renewed.</td></tr>
      <tr><td><a class="doc-inline-link" href="/node-locked-license#worked-example">Node-Locked</a></td><td>The license must work on <strong>one machine only</strong>.</td><td>A copied file on another PC shows WRONG DEVICE.</td></tr>
      <tr><td><a class="doc-inline-link" href="/floating-license#worked-example">Floating</a></td><td>A team shares a few seats; whoever opens the app first gets one.</td><td>Five staff, two seats.</td></tr>
      <tr><td><a class="doc-inline-link" href="/concurrent-license#worked-example">Concurrent</a></td><td>A fixed number of <strong>PCs</strong> may use the license.</td><td>Two seats = two activated PCs, until the vendor frees one.</td></tr>
    </tbody>
  </table>

  <h2 id="app-messages">App messages &amp; fixes</h2>
  <p>Every status BillCraft Desktop shows under <strong>Validation Status</strong>, what it means and who has to act. Your own app may word things differently, but the SDK returns the same statuses and the same LicenPro sentences. Green = fine, orange = attention, red = the license is not usable on this PC.</p>
  ${fig('example-app-wrong-device.png', 'BillCraft Desktop showing WRONG DEVICE, This license is bound to a different device; key hidden', 'A red status (mark 4): a Node-Locked license tried on a PC it is not bound to.')}

  <h3>Green and orange: the app works</h3>
  <table class="doc-table">
    <thead><tr><th>Status</th><th>When</th><th>What to do</th></tr></thead>
    <tbody>
      <tr><td>${status('VALID', 'ok')}</td><td>The file, key and server check passed. A <strong>License Valid!</strong> window lists the type and dates.</td><td>Nothing.</td></tr>
      <tr><td>${status('VALID (AUTO)', 'ok')}</td><td>At start-up the app validated its saved copy by itself.</td><td>Nothing.</td></tr>
      <tr><td>${status('VALID (CACHED)', 'ok')}</td><td>The customer clicked <strong>Validate from Cache</strong>.</td><td>Nothing.</td></tr>
      <tr><td>${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}</td><td>A subscription or trial ends soon. A <strong>Subscription ending soon</strong> window may also appear.</td><td>Customer: renew. Vendor: extend the end date; the app picks it up online.</td></tr>
      <tr><td>${status('VALID — offline, retrying', 'warn')}</td><td>The app lost the server while open (no internet, firewall, server down), for example ${said('Cannot reach the licensing server: No such host is known. … Retrying automatically.')}</td><td>Keep working; check the connection. It changes to ${status('VALID — back online', 'ok')} by itself.</td></tr>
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
      <tr><td>${status('BLOCKED', 'bad')} ${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>The vendor blocked this PC (Activations, or <strong>Block floating device</strong>).</td><td>Vendor: <strong>Remove Block</strong> / <strong>Unblock</strong>; the customer validates again.</td></tr>
      <tr><td>${status('DEACTIVATED', 'bad')}</td><td>The vendor deactivated or unbound this PC.</td><td>Contact the vendor; they can let the PC activate again.</td></tr>
      <tr><td>${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')}</td><td>The vendor revoked the license. This cannot be undone.</td><td>Vendor: issue a new license.</td></tr>
      <tr><td>${status('EXPIRED', 'bad')}</td><td>The end date passed, or the vendor ended the trial or converted it to a paid license (the sentence says which).</td><td>Renew, extend, or enter the new key from the paid license.</td></tr>
    </tbody>
  </table>
  ${fig('example-app-revoked.png', 'BillCraft Desktop showing REVOKED, This license has been revoked; key hidden', 'REVOKED on a running app, seconds after the vendor revoked the license.')}

  <h4>${status('INVALID', 'bad')} — read the sentence</h4>
  <table class="doc-table">
    <thead><tr><th>Sentence under INVALID</th><th>Meaning</th><th>What to do</th></tr></thead>
    <tbody>
      <tr><td>${said('License file is valid but the provided License Key does not match.')} (plus a Support Code)</td><td>The key belongs to another license than the file.</td><td>Use the key and the file of the <strong>same</strong> license. See <a class="doc-inline-link" href="/first-license#key-file">below</a>.</td></tr>
      <tr><td>${said('All seats of this license are in use. Close the app on another device and try again.')}</td><td>Floating: every seat is held by an open app (or a crashed one, for about 3 minutes).</td><td>Close the app on another PC, wait, or ask the vendor to Disconnect a session or add seats.</td></tr>
      <tr><td>${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td><td>Perpetual, Trial, Subscription or Concurrent: the device limit is used up.</td><td>Vendor: deactivate an old PC in Activations, or raise the limit.</td></tr>
      <tr><td>${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>A blocked PC validated again.</td><td>Vendor: unblock it first.</td></tr>
      <tr><td>${said('This license is not active and cannot be used right now.')}</td><td>The license is suspended.</td><td>Vendor: reactivate it.</td></tr>
      <tr><td>${said('A trial has already been used on this device for this product. Contact the product owner to purchase a license.')}</td><td>One trial per PC and product.</td><td>Sell a license, or extend the first trial.</td></tr>
      <tr><td>${said('No license was found for this license key. Check the key and try again.')}</td><td>Typo, or the license was deleted.</td><td>Copy the key again from the portal (step 4 above).</td></tr>
      <tr><td>${said('An error occurred while sending the request.')}</td><td>The PC could not reach the server for a check that needs it (for example the first activation of a Concurrent Offline license).</td><td>Connect to the internet once and validate again.</td></tr>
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
  <p><strong>Fix:</strong> open the license in <strong>My Licenses</strong> (or on the vendor dashboard), copy its key and download its file again; the file is named after the license (<code>&lt;license name&gt;_license.bin</code>).</p>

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
  <p><strong>Seen:</strong> a Floating PC lost internet for more than 3 minutes; its seat went to another PC. After the connection came back, the first PC still showed ${status('VALID — offline, retrying', 'warn')} instead of saying the seat was gone. <strong>Workaround:</strong> close and reopen the app; it then shows the real state. A fix is planned.</p>

  <h3>8. The license works on one PC, not on the other (Node-Locked)</h3>
  <p>That is Node-Locked doing its job: ${status('WRONG DEVICE', 'bad')}. To move the license, the vendor clicks <strong>Unbind device</strong>; the next PC that validates becomes the bound one. See <a class="doc-inline-link" href="/node-locked-license#worked-example">Node-Locked</a>.</p>
`;

export const EX_NODE_LOCKED = `
  <h2 id="worked-example">Example with real screens</h2>
  <p>A Node-Locked license works on <strong>one machine</strong>. The first time the app validates, LicenPro records that PC's hardware fingerprint and binds the license to it. The same key and file on any other PC are refused.</p>
  ${INTRO}

  <h3>Auto-bind (Online)</h3>
  <ol>
    <li><strong>Vendor:</strong> Generate License → <strong>Node-Locked</strong> → <strong>Online</strong> → product, release, <strong>License holder</strong> (the customer) → binding mode <strong>Auto-bind</strong> → Generate. Send the customer the key and the file.</li>
    <li><strong>PC 1:</strong> the customer chooses the file, pastes the key and clicks <strong>Validate License</strong> → ${status('VALID', 'ok')}. The license is now bound to PC 1; the portal's <strong>Active Devices</strong> lists it.</li>
    <li><strong>The same file and key on PC 2</strong> → ${status('WRONG DEVICE', 'bad')} ${said('This license is bound to a different device.')} The vendor sees the try under <strong>Access Attempts</strong> and gets a sharing notice.</li>
  </ol>
  ${fig('example-app-wrong-device.png', 'BillCraft Desktop on a second PC showing WRONG DEVICE; key hidden', 'PC 2 with a license bound to PC 1: WRONG DEVICE (mark 4).')}
  <ol start="4">
    <li><strong>Next start on PC 1:</strong> ${status('VALID (AUTO)', 'ok')}.</li>
  </ol>

  <h4>Moving the license to a new PC</h4>
  <ol>
    <li><strong>Vendor:</strong> license page → <strong>Unbind device</strong> (optional reason) → <strong>Device Unbound!</strong> The old PC loses access at once.</li>
    <li>If the old PC still runs the app, it shows ${status('DEACTIVATED', 'bad')} at its next check.</li>
    <li><strong>New PC:</strong> validates with the same file and key → ${status('VALID', 'ok')}. It is now the bound PC.</li>
  </ol>
  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Unbind before the new PC validates</span>
      <p>With Auto-bind, whichever PC validates first after an unbind takes the license. If the old PC validates again before the new one, it binds again. Ask the customer to close the app on the old PC first.</p>
    </div>
  </div>

  <h3>Owner approval</h3>
  <p>The vendor sees each machine before it may run the app.</p>
  <ol>
    <li><strong>Vendor:</strong> Generate License → Node-Locked → Online → binding mode <strong>Product owner approval</strong>. Until a PC asks, the Device Binding tab reads <strong>Awaiting First Activation</strong>.</li>
  </ol>
  ${fig('walkthrough-nl-awaiting-first-activation.png', 'Device Binding tab: Pending Activation, Awaiting First Activation', 'Before any PC validates.')}
  <ol start="2">
    <li><strong>PC 1</strong> validates → ${status('PENDING APPROVAL', 'warn')} ${said('This device is pending approval by the vendor of this license. Validate again after the vendor approves it.')}</li>
    <li><strong>Vendor:</strong> Device Binding shows <strong>Device Awaiting Approval</strong> with <strong>Approve Device</strong> and <strong>Reject</strong>.</li>
  </ol>
  ${fig('walkthrough-nl-awaiting-approval.png', 'Device Binding tab: Device Awaiting Approval with Approve Device and Reject buttons; key, e-mail and hardware ID hidden', 'A PC asks to bind.')}
  <ol start="4">
    <li><strong>Approve:</strong> <strong>Approve Device</strong> → <strong>Device Approved</strong>. The customer clicks <strong>Validate License</strong> again → ${status('VALID', 'ok')}.</li>
    <li><strong>Or reject:</strong> <strong>Reject</strong> and confirm. The PC shows ${status('REJECTED', 'bad')} ${said('The vendor rejected this device for this license. Contact the vendor if you need to use it here.')}</li>
  </ol>
  ${fig('walkthrough-nl-device-rejected.png', 'Device Binding tab: Device rejected, A device was rejected, Allow requests again button', 'After a rejection. Allow requests again lets a PC ask once more.')}
  <p>A rejection refuses only that PC. While one PC is waiting, another PC that tries sees ${said("Another device's request for this license is pending approval by the vendor. Only one device can use it.")}</p>

  <h3>Offline (no internet after the first run)</h3>
  <ol>
    <li><strong>Vendor:</strong> Generate License → Node-Locked → <strong>Offline</strong> → Auto-bind.</li>
    <li><strong>PC 1, with internet once:</strong> validates the file → ${status('VALID', 'ok')}. This first check binds the PC and saves a protected copy next to the app.</li>
    <li><strong>Without internet:</strong> the app opens with ${status('VALID (AUTO)', 'ok')}; <strong>Validate from Cache</strong> and validating the file again also work offline.</li>
    <li><strong>Another PC</strong> with the same file → ${status('WRONG DEVICE', 'bad')}; a copied app folder does not work either.</li>
  </ol>
  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Revoking an Offline license</span>
      <p>An Offline app asks the server whenever it can reach it. A revoke or block reaches a PC the next time it is online; a PC that never goes online keeps working until then. Use Online if you must be able to stop the app at once.</p>
    </div>
  </div>

  <h3>What the vendor can do on a running app</h3>
  <table class="doc-table">
    <thead><tr><th>Vendor action</th><th>The app (within about a minute)</th><th>Undo</th></tr></thead>
    <tbody>
      <tr><td>Licenses → <strong>Revoke License</strong> (type the license name to confirm)</td><td>${status('REVOKED', 'bad')} ${said('This license has been revoked.')} Features are cleared.</td><td>None: issue a new license.</td></tr>
      <tr><td>Activations → <strong>Block Device</strong></td><td>${status('BLOCKED', 'bad')} with a sentence saying this device was blocked.</td><td><strong>Remove Block</strong> → <strong>Unblocked!</strong>; validate again → ${status('VALID', 'ok')}</td></tr>
      <tr><td>License page → <strong>Unbind device</strong></td><td>${status('DEACTIVATED', 'bad')} — the PC is no longer bound.</td><td>The next PC that validates binds (or asks for approval).</td></tr>
    </tbody>
  </table>
`;

export const EX_PERPETUAL = `
  <h2 id="worked-example">Example with real screens</h2>
  ${INTRO}
  ${fig('example-app-valid.png', 'BillCraft Desktop with a Perpetual license validated: VALID, License Details Type Perpetual; key hidden', 'A Perpetual license validated on a PC: Type <strong>Perpetual</strong>, no end date, features listed (marks 4–6).')}
  <ol>
    <li><strong>Vendor:</strong> Generate License → <strong>Perpetual License</strong> → <strong>Online</strong> → product and release, customer → Details: <strong>Max activations 1</strong>, no end date.</li>
    <li><strong>PC 1:</strong> validates → ${status('VALID', 'ok')}. The portal's <strong>Active Devices</strong> now lists PC 1 (1/1).</li>
    <li><strong>PC 2 with the same key</strong> → ${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</li>
    <li><strong>To move it:</strong> the vendor opens <strong>Activations</strong> and deactivates PC 1 (if the app is open there it shows ${status('DEACTIVATED', 'bad')}). PC 2 can then validate → ${status('VALID', 'ok')}.</li>
  </ol>
  <p><strong>Offline Perpetual:</strong> after the first run the app no longer talks to the server. It keeps working without internet; a revoke does not reach a PC that never goes online.</p>
  ${SHARED}
`;

export const EX_TRIAL = `
  <h2 id="worked-example">Example with real screens</h2>
  ${INTRO}
  <ol>
    <li><strong>Vendor:</strong> Generate License → <strong>Trial</strong> → set the trial end and the <strong>Device limit</strong> (1 is a good default).</li>
    <li><strong>Customer:</strong> validates → ${status('VALID', 'ok')}. The <strong>License Valid!</strong> window shows <strong>Expires: … (local time)</strong>, the exact end in the PC's own clock.</li>
    <li><strong>At the end time</strong> a running app turns ${status('EXPIRED', 'bad')} within about a minute; opened later, it starts as ${status('EXPIRED', 'bad')}.</li>
  </ol>
  <table class="doc-table">
    <thead><tr><th>What the vendor does (Trials page or license page)</th><th>What the app shows</th></tr></thead>
    <tbody>
      <tr><td><strong>Extend</strong> the trial</td><td>The new end reaches the app at its next online check; no new file.</td></tr>
      <tr><td><strong>End trial</strong> now</td><td>${status('EXPIRED', 'bad')} ${said('This trial has been ended by the product owner and can no longer be used.')}</td></tr>
      <tr><td><strong>Convert to paid</strong> (a new license with a new key)</td><td>${status('EXPIRED', 'bad')} ${said('This trial has expired: it was converted to a paid license. Enter your new license key (sent to your e-mail).')} The customer pastes the new key and validates.</td></tr>
      <tr><td>A <strong>second trial key</strong> for the same product on the same PC</td><td>${status('INVALID', 'bad')} ${said('A trial has already been used on this device for this product. Contact the product owner to purchase a license.')}</td></tr>
    </tbody>
  </table>
  ${SHARED}
`;

export const EX_SUBSCRIPTION = `
  <h2 id="worked-example">Example with real screens</h2>
  ${INTRO}
  <ol>
    <li><strong>Vendor:</strong> Generate License → <strong>Subscription</strong> → end of the paid period (for example one month), <strong>Device limit</strong> 1.</li>
    <li><strong>Customer:</strong> validates → ${status('VALID', 'ok')}. The portal's license page shows <strong>Expires On</strong>.</li>
    <li><strong>A few days before the end</strong> a <strong>Subscription ending soon</strong> window appears (for example "ends on 2026-12-11 (3 day(s) left)"), and at start-up the status reads ${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}. The dashboard counts it under <strong>Expiring Soon</strong>.</li>
    <li><strong>Renewed:</strong> the vendor moves the end date (Edit License or Extend). The new date reaches the app at its next online check; no new file.</li>
    <li><strong>Not renewed:</strong> at the end time the running app turns ${status('EXPIRED', 'bad')} and asks the customer to contact the vendor. In our test the dashboard read <em>Expired</em> and the app turned red within the same second.</li>
  </ol>
  <p><strong>Offline Subscription:</strong> the app works without internet until the end date in its file. It asks the server whenever it can reach it, so a renewal or a revoke takes effect the next time the PC is online.</p>
  ${SHARED}
`;

export const EX_FLOATING = `
  <h2 id="worked-example">Example with real screens</h2>
  ${INTRO}
  ${SEATS_TABLE}
  <p>The example uses a license with <strong>one seat</strong> and two PCs.</p>
  <ol>
    <li><strong>Vendor:</strong> Generate License → <strong>Floating</strong> (always Online) → product and release, customer → <strong>Max Users 1</strong>.</li>
    <li><strong>PC 1</strong> validates → ${status('VALID', 'ok')}. The license page's <strong>Active Sessions</strong> tab shows one live session (1/1).</li>
  </ol>
  ${fig('walkthrough-floating-active-sessions.png', 'Floating license page, Active Sessions tab with one live session; user, device, IP and key hidden', 'Active Sessions — who holds the seat right now.')}
  <ol start="3">
    <li><strong>PC 2 while PC 1 is open:</strong> ${status('INVALID', 'bad')} ${said('All seats of this license are in use. Close the app on another device and try again.')}</li>
    <li><strong>PC 1 closes the app normally</strong> → the seat is free <em>at once</em>; PC 2 validates → ${status('VALID', 'ok')}.</li>
    <li><strong>A PC crashes</strong> (power cut, app killed): the seat stays held for about <strong>3 minutes</strong> while the server waits for the missing heartbeat; then the other PC gets it.</li>
  </ol>

  <h4>The vendor ends or blocks a session</h4>
  <p>License → <strong>Active Sessions</strong> → the eye icon on a row → <strong>Session Details</strong>.</p>
  ${fig('walkthrough-floating-session-details.png', 'Session Details dialog with Block floating device and Disconnect buttons; user, device, IP and hardware ID hidden', 'Session Details — Disconnect frees the seat now; Block floating device keeps this PC out.')}
  <table class="doc-table">
    <thead><tr><th>Vendor action</th><th>The app on that PC</th><th>Afterwards</th></tr></thead>
    <tbody>
      <tr><td><strong>Disconnect</strong> (confirm <strong>Disconnect Session</strong>)</td><td>${status('SESSION ENDED', 'warn')} ${said('This session was ended from the LicenPro dashboard and its seat was released. Validate the license again to take a free seat.')}</td><td>The seat is free. If that PC validates again while a seat is free, it gets one back: Disconnect is not a ban.</td></tr>
      <tr><td><strong>Block floating device</strong> → <strong>Block device &amp; disconnect</strong></td><td>${status('BLOCKED', 'bad')} ${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>Validating again shows ${status('INVALID', 'bad')} with the same sentence until the vendor clicks <strong>Unblock</strong> under <strong>Blocked floating devices</strong>.</td></tr>
    </tbody>
  </table>
  ${fig('walkthrough-floating-block-device.png', 'Block floating device dialog with reason and Block device and disconnect button; device name hidden', 'Block floating device — disconnects the PC and keeps it out until unblocked.')}

  <h4>Changing the number of seats</h4>
  <p>Edit the license and raise <strong>Max Users</strong> (1 → 2): a second PC can take a seat at once. It cannot go below the seats in use: ${said("The license wasn't saved — Max active users cannot be lower than the current seat usage (2).")}</p>

  <h4>Revoking</h4>
  <p><strong>Revoke License</strong> stops every open copy within seconds: ${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')}</p>

  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Known issue: a PC that loses internet (November 2026)</span>
      <p>A PC that loses its connection shows ${status('VALID — offline, retrying', 'warn')}. After about 3 minutes the server frees its seat and another PC can take it. In our test the disconnected PC kept showing <em>offline, retrying</em> after its connection came back, instead of saying its seat was gone. A fix is planned; until then, close and reopen the app after a long outage.</p>
    </div>
  </div>
  ${SEATS_FAQ}
`;

export const EX_CONCURRENT = `
  <h2 id="worked-example">Example with real screens</h2>
  ${INTRO}
  ${SEATS_TABLE}
  <p>The example uses a license with <strong>one seat</strong> and two PCs.</p>
  <ol>
    <li><strong>Vendor:</strong> Generate License → <strong>Concurrent</strong> → Online or Offline → <strong>Max Users 1</strong>.</li>
    <li><strong>PC 1</strong> validates → ${status('VALID', 'ok')}. The PC is <em>activated</em> and holds the seat; the portal's <strong>Active Devices</strong> shows 1/1.</li>
    <li><strong>PC 2</strong> validates → ${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</li>
    <li><strong>Closing the app on PC 1 does not free the seat.</strong> PC 1 stays activated.</li>
    <li><strong>To give the seat to PC 2</strong>, the vendor opens the license's <strong>Activations</strong> tab and clicks <strong>Deactivate</strong> on PC 1. PC 2 then validates → ${status('VALID', 'ok')}.</li>
  </ol>
  <table class="doc-table">
    <thead><tr><th>Vendor action</th><th>The app</th></tr></thead>
    <tbody>
      <tr><td><strong>Disconnect</strong> on a running session</td><td>${status('SESSION ENDED', 'warn')} ${said('This session was ended from the LicenPro dashboard. Validate the license again to reconnect.')} The PC keeps its activation, so the seat stays taken.</td></tr>
      <tr><td><strong>Revoke License</strong></td><td>${status('REVOKED', 'bad')} within seconds (Online, and Offline copies that are online).</td></tr>
    </tbody>
  </table>
  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Concurrent Offline still counts seats</span>
      <p>A Concurrent license created as <strong>Offline</strong> activates online the first time and reserves a seat like the Online one. After that the app runs from its file. A new PC <strong>without internet</strong> is refused after about 20 seconds with ${status('INVALID', 'bad')} ${said('An error occurred while sending the request.')}: each PC needs internet once to activate. The vendor's license list may show the mode as <em>Online</em> because the activation is online; the license file and the app say <em>Offline</em>.</p>
    </div>
  </div>
  ${SEATS_FAQ}
`;
