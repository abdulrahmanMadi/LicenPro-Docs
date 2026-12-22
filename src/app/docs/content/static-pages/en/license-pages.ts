import { fig, said, status } from '../examples-helpers';

/**
 * The six license-type pages (Perpetual, Trial, Subscription, Floating, Concurrent, Node-Locked), written as one
 * explanation each with real, masked screenshots from the live service (BillCraft Desktop 1.5.0, SDK 1.14).
 * Orange numbers on a picture match the numbered points next to it.
 */

const MASKED = `<p class="doc-figure-hint">All pictures are real screens. License keys, e-mails, device names, hardware IDs and IP addresses are hidden.</p>`;

const ACTIVATION_STEP = `
  ${fig('walkthrough-activation-mode.png', 'Generate License, Activation step: Offline and Online cards with the comparison table', 'Step 2 — Activation. Online: the app checks the server and you can stop it at its next check. Offline: each PC needs internet once, at first activation; after that it works without internet (Concurrent has a limit: see its page).')}`;

const BASIC_INFO_STEP = (note: string) => `
  ${fig('vendor-basic-info.png', 'Generate License, Basic Info step with Product, Software Release, Customer and License Name marked 1 to 4', 'Step 3 — Basic Info.')}
  <ol>
    <li><strong>Product</strong> — the app this license is for.</li>
    <li><strong>Software Release</strong> — the version the license starts with. Keep <strong>Receives new releases of this product</strong> ticked so newer versions are offered as updates.</li>
    <li><strong>Customer</strong> — the customer's e-mail. The field is called <strong>Customer email</strong> for Perpetual and <strong>Customer / Institution</strong> for the other types. With it, the customer sees the license under <strong>My licenses</strong> and you can use <strong>Send to customer</strong>. ${note}</li>
    <li><strong>License Name</strong> — shown in lists and in the name of the license file. The customer sees it too.</li>
  </ol>`;

const CREATED_STEP = `
  ${fig('walkthrough-license-created.png', 'License Generated Successfully dialog with Copy, Send to customer and Download license file', 'After Generate License: copy the key, Send to customer, or Download license file. (Shown for a Floating license; it looks the same for every type.)')}
  <p>The customer needs two things from the <strong>same</strong> license: the <strong>license key</strong> and the <strong>license file</strong> (a <code>.bin</code> file named after the license). <strong>Send to customer</strong> e-mails a link: the customer signs in with that e-mail (a free account is enough), copies the key and downloads the file. The e-mail does not contain the key or the file, and the button shows only when the license has a customer e-mail.</p>`;

const CUSTOMER_LINK = `<p>How the customer finds the key and the file, installs the app and enters them, step by step with pictures: <a class="doc-inline-link" href="/first-license#customer-guide">First license → customer steps</a>.</p>`;

const RUNNING_SHARED = `
  <h3>On every running app</h3>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>What the app shows</th></tr></thead>
    <tbody>
      <tr><td>Internet drops while the app is open (Online license)</td><td>${status('VALID — offline, retrying', 'warn')}: the app keeps working and retries. The message shows after about 3 minutes. When the server answers again: ${status('VALID — back online', 'ok')}, with no click.</td></tr>
      <tr><td>The vendor <strong>suspends</strong> the license (Edit License → License Status → Invalid)</td><td>${status('INVALID', 'bad')} ${said('This license is not valid. Contact your product owner or support.')} On a new validation: ${said('License is not valid (server status: Invalid).')}</td></tr>
      <tr><td>The vendor <strong>revokes</strong> the license (type the license name to confirm)</td><td>${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')} within about a minute on an Online app; the licensed features are cleared.</td></tr>
      <tr><td>The app is opened again later</td><td>${status('VALID (AUTO)', 'ok')} — it checks its saved copy by itself; no key or file to enter again. An <strong>Online</strong> license asks the server; without internet, Perpetual, Trial, Subscription and Node-Locked still open for <a class="doc-inline-link" href="/sdk/offline-grace#online-days">the days the vendor allows</a> (7 at first). An <strong>Offline</strong> license does not need internet, except Offline Concurrent (<a class="doc-inline-link" href="/concurrent-license#offline">why</a>).</td></tr>
    </tbody>
  </table>
  <p>Every status and what to do about it: <a class="doc-inline-link" href="/first-license#app-messages">App messages &amp; fixes</a>.</p>`;

const DEV_LINKS = (extra: string) => `
  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>See also</h2>
    <div class="integration-grid">
      <a href="/first-license#customer-guide" class="integration-card"><i class="ki-outline ki-user"></i><h4>Customer steps</h4><p>Find the key and file, run the app</p></a>
      <a href="/first-license#app-messages" class="integration-card"><i class="ki-outline ki-information"></i><h4>App messages</h4><p>Every status and the fix</p></a>
      <a href="/sdk/license-client" class="integration-card"><i class="ki-outline ki-code"></i><h4>For developers</h4><p>LicenseClient and the SDK</p></a>
      ${extra}
    </div>
  </section>`;

const SEATS_TABLE = `
  <table class="doc-table">
    <thead><tr><th></th><th>Floating</th><th>Concurrent</th></tr></thead>
    <tbody>
      <tr><td><strong>A seat is…</strong></td><td>an open app (a live session)</td><td>an activated PC</td></tr>
      <tr><td><strong>Seat freed when…</strong></td><td>the app is closed (at once), or about 3 minutes after a crash or lost connection</td><td>the vendor clicks <strong>Deactivate</strong> on that PC</td></tr>
      <tr><td><strong>Best for</strong></td><td>many staff, a few at the same time, any PC</td><td>a fixed set of PCs</td></tr>
      <tr><td><strong>Activation</strong></td><td>always Online</td><td>Online or Offline (but see <a class="doc-inline-link" href="/concurrent-license#offline">Offline Concurrent</a>)</td></tr>
    </tbody>
  </table>`;

/** The Free plan has only Perpetual and Trial. */
const PRO_PLAN = `<p>This type needs the <strong>Pro</strong> plan of the product owner. The Free plan has Perpetual and Trial.</p>`;

/* ------------------------------------------------------------------ Perpetual */

export const PERPETUAL = `<header class="help-page-header">
    <h1>Perpetual license</h1>
    <p class="lead">The customer buys once and keeps using the app. The license never expires. An Online license works on a fixed number of PCs, one by default. Choose it for desktop software sold with a one-time payment.</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-key"></i><h4>Buy once</h4><p>No end date, no renewals.</p></div>
    <div class="integration-card"><i class="ki-outline ki-screen"></i><h4>Device limit</h4><p>1 PC by default; raise it for more.</p></div>
    <div class="integration-card"><i class="ki-outline ki-wifi"></i><h4>Online or Offline</h4><p>Offline needs internet once per PC, at first activation; then it works without it.</p></div>
  </div>
  ${MASKED}

  <h2>1. Create the license (vendor)</h2>
  <p>Open <strong>Licenses → Generate License</strong>. The wizard has four steps.</p>
  ${fig('license-type-perpetual.png', 'Generate License, License Type step with the Perpetual License card marked', 'Step 1 — License Type: choose Perpetual License.')}
  ${ACTIVATION_STEP}
  ${BASIC_INFO_STEP('For Perpetual the e-mail is optional; without it the license is not linked to a customer account.')}
  ${fig('vendor-details-perpetual.png', 'Generate License, Details step with Device limit marked 1', 'Step 4 — Details: (1) Device limit, required, 1 by default. Enter a higher number for more PCs.')}
  ${CREATED_STEP}

  <h2>2. What the customer sees</h2>
  ${fig('example-portal-perpetual.png', 'Customer portal License Details for a Perpetual license: type marked 1, Expires On N/A marked 2; key hidden', 'Customer portal → My licenses → the license: (1) type Perpetual, (2) Expires On N/A — it never ends.')}
  ${fig('example-portal-perpetual-devices.png', 'Customer portal Active Devices and Activation Status: 1 of 1 used', '(3) Active Devices: the PC that uses the license. (4) Activation Status: 1 of 1 used, 0 slots left.')}
  ${fig('example-app-valid.png', 'BillCraft Desktop with a Perpetual license validated: VALID, License Details Type Perpetual; key hidden', 'The app after a successful check: (4) VALID, (5) License Details with Type Perpetual and no end date, (6) the features this license unlocks.')}
  ${CUSTOMER_LINK}

  <h2>3. What happens next</h2>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>What the app shows</th><th>What to do</th></tr></thead>
    <tbody>
      <tr><td>The first PC validates</td><td>${status('VALID', 'ok')}</td><td>Nothing. With an Online license the PC appears under Active Devices (1/1).</td></tr>
      <tr><td>Online: a second PC uses the same key while the limit is 1</td><td>${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td><td>Vendor: free the old PC (below) or raise the Device limit.</td></tr>
      <tr><td>Offline: more PCs than the Device limit</td><td>${status('VALID', 'ok')} — LicenPro does not count the PCs of an Offline license.</td><td>Choose Online if the limit matters.</td></tr>
      <tr><td>The vendor deactivates a PC</td><td>If its app is open, it shows ${status('DEACTIVATED', 'bad')} at its next check.</td><td>Validate on the new PC before the old one is opened again: the old PC would take the free place back.</td></tr>
      <tr><td>An Offline license on a new PC with no internet (first run)</td><td>${status('INVALID', 'bad')} ${said('Unable to reach the licensing server. Please check your internet connection and try again.')}</td><td>Connect once: the first activation on each PC sets the license up. After that it works without internet.</td></tr>
      <tr><td>Offline Perpetual, no internet</td><td>${status('VALID (AUTO)', 'ok')} — the app keeps working; a revoke reaches it the next time the app starts or validates with internet.</td><td>Choose Online if you must be able to stop the app; with 0 <strong>days without internet</strong> it never opens without the server.</td></tr>
    </tbody>
  </table>
  ${RUNNING_SHARED}

  <h2>4. Manage it (vendor)</h2>
  ${fig('vendor-license-overview.png', 'Vendor license page Overview with the License Key box marked 1 and Usage Statistics marked 2; key and e-mail hidden', 'Licenses → the license → Overview: (1) the key with Copy, (2) devices in use against the limit.')}
  ${fig('vendor-activations-tab.png', 'Vendor license Activations tab: Status Active marked 1, the view and Deactivate buttons marked 2; device, user and IP hidden', 'Activations tab: (1) status of each PC, (2) view details or Deactivate. Deactivating frees the slot for another PC.')}
  ${DEV_LINKS('<a href="/trial-license" class="integration-card"><i class="ki-outline ki-timer"></i><h4>Trial</h4><p>Let customers try first</p></a>')}
`;

/* ---------------------------------------------------------------------- Trial */

export const TRIAL = `<header class="help-page-header">
    <h1>Trial license</h1>
    <p class="lead">The customer uses the full app for a short time, for example 14 days. At the end time the app stops (an open Online app within about a minute, an Offline app at its next start); you can extend the trial, end it early or turn it into a paid license. The trial works on one PC: the first one that validates it (<a class="doc-inline-link" href="/trial-license#one-trial">the rule and its limit</a>).</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-timer"></i><h4>Exact end</h4><p>Days and hours, shown to the customer in local time.</p></div>
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>Extend or convert</h4><p>From the Trials page; reaches the app online.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>One per PC</h4><p>A second trial of the same release is refused on that PC.</p></div>
  </div>
  ${MASKED}

  <h2>1. Create the license (vendor)</h2>
  <p>Open <strong>Licenses → Generate License</strong> (or <strong>Trials → Create trial license</strong>).</p>
  ${fig('license-type-trial.png', 'Generate License, License Type step with the Trial card marked', 'Step 1 — License Type: choose Trial.')}
  ${ACTIVATION_STEP}
  ${BASIC_INFO_STEP('For a trial the customer is required.')}
  ${fig('vendor-details-trial.png', 'Generate License, Details step for a Trial: Optional Expiration 1, Trial Period 2, Device limit 3', 'Step 4 — Details: (2) Trial Period in days and hours; (1) the end date it gives (or pick a date yourself); (3) Device limit: leave it at 1, because a trial works only on the first PC that validates it.')}
  ${CREATED_STEP}

  <h2>2. What the customer sees</h2>
  ${fig('example-portal-trial.png', 'Customer portal License Details for a Trial: type Trial 1, Expires On with days remaining 2, Activate License 3; key hidden', 'Customer portal: (1) type Trial, (2) Expires On with the days left, (3) Activate License.')}
  <p>When the app validates, the <strong>License Valid!</strong> window shows <strong>Expires: … (local time)</strong> — the exact end in the PC's own clock.</p>
  ${fig('example-portal-trial-expired.png', 'Customer portal License Details for an expired Trial: status Expired 1 and Expires On (Expired) 2; key hidden', 'After the end: (1) status Expired, (2) Expires On marked (Expired).')}
  ${CUSTOMER_LINK}

  <h2>3. What happens next</h2>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>What the app shows</th></tr></thead>
    <tbody>
      <tr><td>During the trial</td><td>${status('VALID', 'ok')}; the portal shows the days left.</td></tr>
      <tr><td>The end time passes</td><td>${status('EXPIRED', 'bad')} within about a minute on a running app; at start-up if it was closed.</td></tr>
      <tr><td>The vendor <strong>extends</strong> the trial</td><td>The new end reaches the app at its next online check; no new file.</td></tr>
      <tr><td>The vendor <strong>ends</strong> the trial now</td><td>${status('EXPIRED', 'bad')} ${said('This license has expired. Contact your product owner to renew or receive a new license.')} At the next start: ${said('License has expired.')}</td></tr>
      <tr><td>The vendor <strong>converts</strong> it to a paid license (new key)</td><td>${status('EXPIRED', 'bad')} ${said('This trial has expired: it was converted to a paid license. Enter your new license key (sent to your e-mail).')} At the next start: ${said('License has expired.')} The paid license is a new license: the customer downloads <strong>its own file</strong> from My licenses, chooses it in the app and pastes the new key.</td></tr>
      <tr><td>A second trial key for the same release on the same PC</td><td>${status('INVALID', 'bad')} ${said('A trial has already been used on this device for this product. Contact the product owner to purchase a license.')}</td></tr>
    </tbody>
  </table>
  ${RUNNING_SHARED}

  <div id="one-trial" class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">One running trial per release</span>
      <p>LicenPro follows <strong>one running trial for each release</strong>: the one on the <strong>Trials</strong> page. Only that trial has the one-PC rule, Extend, End and Convert. You can create more Trial licenses for the same release in <strong>Licenses</strong>, and they work until their end date, but they are not on the Trials page and only their <strong>Device limit</strong> stops a second PC.</p>
    </div>
  </div>

  <h2>4. Manage it (vendor)</h2>
  ${fig('vendor-trials-menu.png', 'Trials page with a trial row menu open: Extend trial 1, End trial and Convert to paid 2', 'Trials page → the row menu: (1) Extend trial, (2) End trial or Convert to paid. Extension requests (SDK) lists requests sent from apps.')}
  ${DEV_LINKS('<a href="/subscription-license" class="integration-card"><i class="ki-outline ki-calendar-tick"></i><h4>Subscription</h4><p>After the trial</p></a>')}
`;

/* --------------------------------------------------------------- Subscription */

export const SUBSCRIPTION = `<header class="help-page-header">
    <h1>Subscription license</h1>
    <p class="lead">The license works for a paid period, for example one month or one year. Before the end the customer is reminded; when you extend the end date the app picks it up by itself. If it is not renewed, the app stops at the end time.</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-calendar-tick"></i><h4>Paid period</h4><p>Days and hours from today.</p></div>
    <div class="integration-card"><i class="ki-outline ki-notification-on"></i><h4>Reminders</h4><p>"Ending soon" in the app and on the dashboard.</p></div>
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>Renewal</h4><p>Reaches the app online, no new file.</p></div>
  </div>
  ${MASKED}

  <h2>1. Create the license (vendor)</h2>
  ${PRO_PLAN}
  ${fig('license-type-subscription.png', 'Generate License, License Type step with the Subscription card marked', 'Step 1 — License Type: choose Subscription.')}
  ${ACTIVATION_STEP}
  ${BASIC_INFO_STEP('For a subscription the customer is required.')}
  ${fig('vendor-details-subscription.png', 'Generate License, Details step for a Subscription: Duration 1 and Device limit 2', 'Step 4 — Details: (1) Duration in days and hours, with the end date it gives; (2) Device limit, 1 by default; blank means unlimited.')}
  ${CREATED_STEP}

  <h2>2. What the customer sees</h2>
  ${fig('example-portal-subscription.png', 'Customer portal License Details for a Subscription: type 1, Expires On with days remaining 2, Activate License 3; key hidden', 'Customer portal: (1) type Subscription, (2) Expires On with the days left, (3) Activate License.')}
  ${fig('example-portal-subscription-expired.png', 'Customer portal License Details for an ended Subscription: status Expired 1 and Expires On (Expired) 2; key hidden', 'Not renewed: (1) status Expired, (2) Expires On marked (Expired).')}
  ${CUSTOMER_LINK}

  <h2>3. What happens next</h2>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>What the app shows</th></tr></thead>
    <tbody>
      <tr><td>During the period</td><td>${status('VALID', 'ok')} / ${status('VALID (AUTO)', 'ok')}</td></tr>
      <tr><td>A few days before the end</td><td>A <strong>Subscription ending soon</strong> window, and at start-up ${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}. The dashboard counts it under <strong>Expiring Soon</strong>.</td></tr>
      <tr><td>The vendor moves the end date (<strong>Extend subscription</strong>, or Duration in Edit License)</td><td>The new date reaches the app at its next online check; no new file.</td></tr>
      <tr><td>The end time passes without renewal</td><td>${status('EXPIRED', 'bad')} within about a minute on an open Online app; at start-up if it was closed.</td></tr>
      <tr><td>Online: a second PC while the Device limit is used up</td><td>${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td></tr>
      <tr><td>An Offline license on a new PC with no internet (first run)</td><td>${status('INVALID', 'bad')} ${said('Unable to reach the licensing server. Please check your internet connection and try again.')} — Connect once: the first activation on each PC sets the license up. After that it works without internet.</td></tr>
      <tr><td>Offline: more PCs than the Device limit</td><td>${status('VALID', 'ok')} — LicenPro does not count the PCs of an Offline license. Choose Online if the limit matters.</td></tr>
      <tr><td>Offline Subscription without internet</td><td>Works until the end date in its file; renewals and revokes take effect the next time the app starts or validates with internet.</td></tr>
    </tbody>
  </table>
  ${RUNNING_SHARED}

  <h2>4. Manage it (vendor)</h2>
  <p>The license page works like the Perpetual one: the key and devices on <strong>Overview</strong>, each PC on <strong>Activations</strong> with <strong>Deactivate</strong>. To renew, click <strong>Extend subscription</strong>: add days or choose the new end date. You can also change the <strong>Duration</strong> in <strong>Edit License</strong>.</p>
  ${fig('vendor-activations-tab.png', 'Vendor license Activations tab with Deactivate marked; device, user and IP hidden', 'Activations tab: (2) Deactivate a PC to free its slot.')}
  ${DEV_LINKS('<a href="/sdk/offline-grace" class="integration-card"><i class="ki-outline ki-wifi-square"></i><h4>Offline &amp; grace</h4><p>Renewals, check-in and grace days</p></a>')}
`;

/* ------------------------------------------------------------------- Floating */

export const FLOATING = `<header class="help-page-header">
    <h1>Floating license</h1>
    <p class="lead">A team shares a number of seats. Whoever opens the app takes a seat; closing the app gives it back at once. Any PC can use it, but only as many at the same time as there are seats. Floating is always Online.</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-people"></i><h4>Shared seats</h4><p>Max Users = how many at the same time.</p></div>
    <div class="integration-card"><i class="ki-outline ki-time"></i><h4>Seat follows the app</h4><p>Free on close; about 3 minutes after a crash.</p></div>
    <div class="integration-card"><i class="ki-outline ki-wifi"></i><h4>Always online</h4><p>There is no offline Floating.</p></div>
  </div>
  ${SEATS_TABLE}
  ${MASKED}

  <h2>1. Create the license (vendor)</h2>
  ${PRO_PLAN}
  ${fig('license-type-floating.png', 'Generate License, License Type step with the Floating card marked', 'Step 1 — License Type: choose Floating.')}
  <p><strong>Step 2 — Activation:</strong> keep <strong>Online</strong>. Floating has no offline mode.</p>
  ${BASIC_INFO_STEP('For Floating the customer is required.')}
  ${fig('vendor-details-floating.png', 'Generate License, Details step for Floating: Optional Expiration 1 and Max Users 2', 'Step 4 — Details: (1) optional end date, (2) Max Users — the number of seats.')}
  ${CREATED_STEP}

  <h2>2. What the customer sees</h2>
  ${fig('example-portal-floating.png', 'Customer portal License Details for a Floating license: type 1 and Expires On N/A 2; key hidden', 'Customer portal: (1) type Floating, (2) no end date.')}
  ${CUSTOMER_LINK}

  <h2>3. What happens next (one seat, two PCs)</h2>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>What the app shows</th></tr></thead>
    <tbody>
      <tr><td>PC 1 opens the app</td><td>${status('VALID', 'ok')}; the seat is taken (1/1).</td></tr>
      <tr><td>PC 2 opens the app while PC 1 has it open</td><td>${status('INVALID', 'bad')} ${said('All seats of this license are in use. Close the app on another device and try again.')}</td></tr>
      <tr><td>PC 1 closes the app normally</td><td>The seat is free at once; PC 2 validates → ${status('VALID', 'ok')}.</td></tr>
      <tr><td>PC 1 crashes (power cut, app killed)</td><td>The seat stays held for about 3 minutes, then frees.</td></tr>
      <tr><td>The vendor clicks <strong>Disconnect</strong></td><td>${status('SESSION ENDED', 'warn')} ${said('This session was ended from the LicenPro dashboard and its seat was released. Validate the license again to take a free seat.')}</td></tr>
      <tr><td>The vendor blocks the PC</td><td>${status('BLOCKED', 'bad')} ${said('This device has been blocked from using this license. Contact your product owner or support.')} Validating again shows ${status('INVALID', 'bad')} with the same sentence until it is unblocked.</td></tr>
    </tbody>
  </table>
  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">A PC that loses internet</span>
      <p>A PC that loses its connection shows ${status('VALID — offline, retrying', 'warn')}. After about 3 minutes the server frees its seat and another PC can take it. Apps built on <code>LicenPro.SDK</code> 1.15.0 or later (BillCraft Desktop 1.6.0 and later) then stop when the connection comes back and say why, for example ${said('All concurrent seats for this license are in use. Close the application on another device and try again.')} Older apps kept showing <em>offline, retrying</em> — update them.</p>
    </div>
  </div>
  ${RUNNING_SHARED}

  <h2>4. Manage it (vendor)</h2>
  ${fig('walkthrough-floating-active-sessions.png', 'Floating license page, Active Sessions tab with one live session; user, device, IP and key hidden', 'Licenses → the license → Active Sessions: who holds a seat right now.')}
  ${fig('walkthrough-floating-session-details.png', 'Session Details dialog with Block floating device and Disconnect buttons; personal data hidden', 'The eye icon on a row → Session Details: Disconnect frees the seat now (not a ban); Block floating device keeps this PC out.')}
  ${fig('walkthrough-floating-block-device.png', 'Block floating device dialog with reason and Block device and disconnect button; device name hidden', 'Block floating device. Blocked PCs are listed on the license page under Blocked floating devices, with Unblock.')}
  <p><strong>Seats:</strong> Edit License → raise <strong>Max Users</strong> and another PC can join at once. It cannot go below the seats in use: ${said("The license wasn't saved — Max active users cannot be lower than the current seat usage (2).")}</p>

  <h3>Questions customers ask</h3>
  <ul>
    <li><strong>"It says all seats are in use, but nobody is working."</strong> A PC that crashed holds its seat for about 3 minutes. Wait and try again, or ask the vendor to Disconnect the stale session.</li>
    <li><strong>"My app suddenly says SESSION ENDED."</strong> The vendor ended your session. Click <strong>Validate License</strong> to take a free seat.</li>
    <li><strong>"Can I use it without internet?"</strong> No. A Floating seat is a live connection.</li>
  </ul>
  ${DEV_LINKS('<a href="/concurrent-license" class="integration-card"><i class="ki-outline ki-users"></i><h4>Concurrent</h4><p>Seats held by PCs</p></a>')}
`;

/* ----------------------------------------------------------------- Concurrent */

export const CONCURRENT = `<header class="help-page-header">
    <h1>Concurrent license</h1>
    <p class="lead">A fixed number of PCs may use the license. Each PC takes a seat the first time it validates and keeps it — <strong>closing the app does not give the seat back</strong>. To move a seat to another PC, the vendor deactivates the old one.</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-screen"></i><h4>Seat = PC</h4><p>Max Users = how many PCs.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-cross"></i><h4>Freed by the vendor</h4><p>Deactivate on the Activations tab.</p></div>
    <div class="integration-card"><i class="ki-outline ki-wifi"></i><h4>Best with Online</h4><p>Offline has a limit: see part 4.</p></div>
  </div>
  ${SEATS_TABLE}
  ${MASKED}

  <h2>1. Create the license (vendor)</h2>
  ${PRO_PLAN}
  ${fig('license-type-concurrent.png', 'Generate License, License Type step with the Concurrent card marked', 'Step 1 — License Type: choose Concurrent. (The card text says a seat frees when the app closes; in practice the vendor frees it.)')}
  ${ACTIVATION_STEP}
  ${BASIC_INFO_STEP('For Concurrent the customer is required.')}
  ${fig('vendor-details-concurrent.png', 'Generate License, Details step for Concurrent with Max Users marked 1', 'Step 4 — Details: (1) Max Users — the number of PCs.')}
  ${CREATED_STEP}

  <h2>2. What the customer sees</h2>
  ${fig('example-portal-concurrent-revoked.png', 'Customer portal License Details for a Concurrent license that was revoked: status 1 and type 2; key hidden', 'Customer portal: (2) type Concurrent. This test license was revoked, so (1) reads Revoked.')}
  ${CUSTOMER_LINK}

  <h2>3. What happens next (one seat, two PCs)</h2>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>What the app shows</th></tr></thead>
    <tbody>
      <tr><td>PC 1 validates</td><td>${status('VALID', 'ok')}; PC 1 is activated and holds the seat (1/1).</td></tr>
      <tr><td>PC 2 validates</td><td>${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td></tr>
      <tr><td>PC 1 closes the app</td><td>Nothing changes: PC 1 still holds the seat.</td></tr>
      <tr><td>The vendor deactivates PC 1</td><td>PC 2 validates → ${status('VALID', 'ok')}.</td></tr>
      <tr><td>The vendor clicks <strong>Disconnect</strong> on a running session</td><td>${status('SESSION ENDED', 'warn')} ${said('This session was ended from the LicenPro dashboard. Validate the license again to reconnect.')} The PC keeps its seat.</td></tr>
      <tr><td>Offline Concurrent on a new PC without internet</td><td>${status('INVALID', 'bad')} ${said('Unable to reach the licensing server. Please check your internet connection and try again.')} — connect to activate. For later starts without internet, see <a class="doc-inline-link" href="/concurrent-license#offline">Offline Concurrent</a>.</td></tr>
    </tbody>
  </table>
  ${fig('example-app-revoked.png', 'BillCraft Desktop showing REVOKED on a running Concurrent license; key hidden', 'Revoke reaches a running Concurrent app within about a minute: REVOKED (mark 4).')}
  ${RUNNING_SHARED}

  <h2>4. Manage it (vendor)</h2>
  ${fig('vendor-activations-tab.png', 'Vendor license Activations tab with the Deactivate button marked 2; device, user and IP hidden', 'Licenses → the license → Activations: (2) Deactivate the PC that no longer needs the seat.')}
  <div id="offline" class="help-callout warning">
    <i class="ki-outline ki-wifi-square"></i>
    <div>
      <span class="callout-title">Offline Concurrent: starting without internet</span>
      <p>Each PC needs internet the first time. After that, <code>ValidateAsync</code> <strong>still contacts the server at every start</strong> for this type, and without internet it answers ${status('INVALID', 'bad')}. To start without internet, your app must call <code>ValidateOfflineAsync</code> when the server cannot be reached. BillCraft Desktop does not do this, so it needs internet at every start. Perpetual, Trial, Subscription and Node-Locked do not have this limit.</p>
    </div>
  </div>
  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Offline Concurrent still counts seats</span>
      <p>An Offline Concurrent license reserves a seat on its first activation, like the Online one. The license list may show its mode as <em>Online</em> because that activation is online; the license file and the app say <em>Offline</em>. The Activation step's table says "Device limit: Not enforced" for Offline — for Concurrent it is enforced.</p>
    </div>
  </div>

  <h3>Questions customers ask</h3>
  <ul>
    <li><strong>"I closed the app on my old PC but the new one is still refused."</strong> A Concurrent seat belongs to the PC, not the open app. Ask your vendor to deactivate the old PC.</li>
    <li><strong>"My app says SESSION ENDED."</strong> The vendor ended the session; your PC keeps its seat. Click <strong>Validate License</strong> again.</li>
    <li><strong>"Can I work offline?"</strong> While the app is open, yes. To start the app without internet, the license must be Offline and the app must support it: ask your vendor.</li>
    <li><strong>"My second app says Invalid session token."</strong> The license is Online, which allows one running app per PC. Ask your vendor for a license that fits a suite (<a class="doc-inline-link" href="/concurrent-license#suites">Concurrent, Offline</a>).</li>
  </ul>

  <h2 id="suites">5. Suites: several apps of one product on one PC</h2>
  <p>A suite is two or more apps of the same product that a customer runs at the same time on one PC, with one license.</p>
  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">An Online license does not fit a suite</span>
      <p>An Online license keeps one session per PC. While the first app runs, the second app on that PC is refused: ${said('Invalid session token. Reconnect to start a new session.')} (<code>InvalidSessionToken</code>).</p>
    </div>
  </div>
  <p>Use a <strong>Concurrent</strong> license in <strong>Offline</strong> mode, with the product's <strong>Offline check-in</strong> on:</p>
  <ol>
    <li><strong>Generate License</strong>: type <strong>Concurrent</strong>, Activation <strong>Offline</strong>, <strong>Max Users</strong> = the number of PCs.</li>
    <li><strong>Products → your product → Settings → Working without internet</strong>: turn on <strong>Require offline devices to check in</strong>, then set <strong>Check in every</strong> and <strong>Grace period after a missed check-in</strong>. A PC that stays offline longer stops with <code>CheckInRequired</code> until it connects once (<a class="doc-inline-link" href="/sdk/offline-grace">Offline &amp; grace</a>).</li>
    <li>In every app of the suite, validate with <code>ValidateAsync</code> when the server can be reached, and fall back to <code>ValidateOfflineAsync</code> when it cannot, on a PC that validated online before:</li>
  </ol>
  <pre><code>// At start-up, in every app of the suite
LicenseValidationResult result;
if (await ServerReachableAsync())                  // your own short check, for example an 8-second request
{
    result = await client.ValidateAsync();         // activates this PC once, gets renewals and suspensions
    if (result.IsValid) File.WriteAllText(activatedFlagPath, DateTime.UtcNow.ToString("O"));
}
else if (File.Exists(activatedFlagPath))           // this PC validated online before
{
    result = await client.ValidateOfflineAsync();  // no internet: checks the license file on this PC
}
else
{
    return;                                        // first start on this PC: it needs internet once
}</code></pre>
  <table class="doc-table">
    <thead><tr><th>Situation</th><th>Result</th></tr></thead>
    <tbody>
      <tr><td>One PC more than Max Users</td><td>Refused: the seats are counted.</td></tr>
      <tr><td>Two apps of the suite on one PC</td><td>Both run at the same time on the PC's one seat.</td></tr>
      <tr><td>Restart with no internet</td><td>${status('VALID', 'ok')} through <code>ValidateOfflineAsync</code>.</td></tr>
      <tr><td>The vendor renews the license</td><td>The apps get the new end date at their next online check, with no new license file.</td></tr>
      <tr><td>The vendor suspends, then resumes it</td><td>${status('INVALID', 'bad')} at the next online check, then ${status('VALID', 'ok')} again.</td></tr>
    </tbody>
  </table>
  <p>Tested on the live service on 2026-12-16 with two .NET apps: seat limit, two apps on one PC, restart with no internet, renewal, suspend and resume.</p>
  ${DEV_LINKS('<a href="/floating-license" class="integration-card"><i class="ki-outline ki-people"></i><h4>Floating</h4><p>Seats follow the open app</p></a>')}
`;

/* ---------------------------------------------------------------- Node-Locked */

export const NODE_LOCKED = `<header class="help-page-header">
    <h1>Node-Locked license</h1>
    <p class="lead">The license works on <strong>one PC only</strong>. The first time the app validates, LicenPro records that PC's hardware fingerprint and binds the license to it. The same key and file on any other PC are refused. Choose <strong>Auto-bind</strong> (the first PC is bound at once) or <strong>Product owner approval</strong> (you approve each PC).</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-lock"></i><h4>One PC</h4><p>A copied file shows WRONG DEVICE.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>Auto-bind or approval</h4><p>Chosen when you create it.</p></div>
    <div class="integration-card"><i class="ki-outline ki-wifi"></i><h4>Offline</h4><p>Internet once, to bind the PC.</p></div>
  </div>
  ${MASKED}

  <h2>1. Create the license (vendor)</h2>
  ${PRO_PLAN}
  ${fig('license-type-node-locked.png', 'Generate License, License Type step with the Node-Locked card marked', 'Step 1 — License Type: choose Node-Locked.')}
  ${ACTIVATION_STEP}
  <p><strong>Step 3 — Basic Info:</strong> like the other types, but you choose the customer from the <strong>Enduser Customer</strong> list. It shows the product's users who have access to this release, and customers who already hold a license for this release. If it says <strong>No users assigned to this Software Release.</strong>, the customer is not in the list yet. Ask them to create a free account on licenpro.tech with their e-mail, then create a <strong>Trial</strong> license for that e-mail and the same release: they now show as <strong>License holder</strong>. If the customer is a member of your institution, you can instead add them under <strong>Product → Users</strong> and give them the release in <strong>Access Matrix</strong>.</p>
  ${fig('platform-create-license-step-details-binding.png', 'Generate License, Details step with Device binding mode: Auto-bind or Product owner approval', 'Step 4 — Details: Device binding mode — Auto-bind or Product owner approval.')}
  ${CREATED_STEP}

  <h2>2. Auto-bind</h2>
  <ol>
    <li><strong>PC 1</strong> validates → ${status('VALID', 'ok')}. The license is now bound to PC 1; the portal's Active Devices lists it.</li>
    <li><strong>The same file and key on PC 2</strong> → ${status('WRONG DEVICE', 'bad')} ${said('This license is bound to a different device.')}</li>
  </ol>
  ${fig('example-app-wrong-device.png', 'BillCraft Desktop on a second PC showing WRONG DEVICE; key hidden', 'PC 2 with a license bound to another PC: WRONG DEVICE (mark 4).')}
  <p>The vendor sees the refused PC at once:</p>
  ${fig('vendor-nl-sharing-banner.png', 'Vendor license page with the Possible license sharing detected banner marked 1', '(1) Possible license sharing detected — with Review attempts.')}
  ${fig('vendor-nl-access-attempts.png', 'Vendor license Access Attempts tab with one denied PC marked 1; device, hardware ID, e-mail and IP hidden', 'Access Attempts tab: (1) the denied PC, how often it tried and when. Mark reviewed when handled.')}

  <p>A new PC for the customer? See <a class="doc-inline-link" href="/node-locked-license#move">5. Move the license to another PC</a>.</p>

  <h2>3. Product owner approval</h2>
  ${fig('walkthrough-nl-awaiting-first-activation.png', 'Device Binding tab: Pending Activation, Awaiting First Activation', 'Before any PC validates: Awaiting First Activation.')}
  <ol>
    <li><strong>PC 1</strong> validates → ${status('PENDING APPROVAL', 'warn')} ${said('This device is pending approval by the vendor of this license. Validate again after the vendor approves it.')}</li>
    <li><strong>Vendor:</strong> Device Binding shows <strong>Device Awaiting Approval</strong> with <strong>Approve Device</strong> and <strong>Reject</strong>.</li>
  </ol>
  ${fig('walkthrough-nl-awaiting-approval.png', 'Device Binding tab: Device Awaiting Approval with Approve Device and Reject buttons; personal data hidden', 'A PC asks to bind.')}
  <ol start="3">
    <li><strong>Approve</strong> → the customer validates again → ${status('VALID', 'ok')}.</li>
    <li><strong>Reject</strong> → the PC shows ${status('REJECTED', 'bad')} ${said('The vendor rejected this device for this license. Contact the vendor if you need to use it here.')}</li>
  </ol>
  ${fig('walkthrough-nl-device-rejected.png', 'Device Binding tab: A device was rejected, Allow requests again button', 'After a rejection. Allow requests again lets a PC ask once more.')}
  <p>A rejection refuses only that PC. While one PC is waiting, another PC that tries is told to wait too; only the first one is in your list.</p>

  <h2>4. Offline (internet once)</h2>
  <ol>
    <li>Create it with Activation <strong>Offline</strong>.</li>
    <li><strong>PC 1, with internet once:</strong> validates → ${status('VALID', 'ok')}. This binds the PC and saves a protected copy next to the app.</li>
    <li><strong>Without internet:</strong> the app opens with ${status('VALID (AUTO)', 'ok')}; Validate from Cache and validating the file again also work.</li>
    <li><strong>Another PC</strong> with the same file → ${status('WRONG DEVICE', 'bad')}; a copied app folder does not work either. If that PC has no internet, it shows ${status('INVALID', 'bad')} ${said('Unable to reach the licensing server. Please check your internet connection and try again.')}</li>
  </ol>
  <p>A revoke or block reaches an Offline PC the next time the app starts or validates with internet. Use Online if you must be able to stop the app; with 0 <strong>days without internet</strong> it never opens without the server.</p>

  <h2 id="move">5. Move the license to another PC</h2>
  <p>When the customer replaces a PC, the license can move with them. There are two ways: the customer starts the move from the app and you approve it, or you unbind the old PC yourself.</p>

  <h3>The customer moves it from the app (you approve)</h3>
  ${fig('move-window.png', 'BillCraft Move license window: part 1 on the old device 1, part 2 on the new device 2, Important box 3', 'The Move license window in BillCraft Desktop: (1) on the PC the license is on now, (2) on the new PC, (3) what the customer should know.')}
  <ol>
    <li><strong>Old PC</strong> (the license is bound to it): the customer opens <strong>Move license to another device…</strong>, types a reason (optional) and clicks <strong>Get transfer code</strong>. The code works for <strong>24 hours</strong>. Only the PC the license is bound to can ask, and only for a Node-Locked license.</li>
    <li><strong>New PC:</strong> the customer types the code in <strong>Transfer code from the old device</strong> and clicks <strong>Move license here</strong>. The app answers ${said("Waiting for the product owner's approval. Try again after they approve moving the license to this device.")} The license still works on the old PC.</li>
    <li><strong>You</strong> get a notification, and the license page shows <strong>Device move requests</strong> with From, To, the time and the reason. Click <strong>Approve move</strong>, or <strong>Decline</strong> with an optional reason that the customer sees. A request waits up to <strong>7 days</strong>.</li>
  </ol>
  ${fig('move-requests-card.png', 'License page with the Device move requests card: the request 1 and Approve move and Decline 2; key, e-mail and device names hidden', 'Licenses → the license: (1) the open move request, (2) Approve move or Decline.')}
  <ol start="4">
    <li><strong>New PC:</strong> the customer clicks the button again (<strong>Check again</strong>). The license moves: the app receives <strong>a license file for this PC</strong> (SDK 1.16.1 and later), saves it and validates with it → ${status('VALID', 'ok')}.</li>
    <li><strong>Old PC:</strong> an open Online app shows ${status('DEACTIVATED', 'bad')} within about a minute. At the next start it shows ${status('WRONG DEVICE', 'bad')} ${said('This license is bound to a different device.')}</li>
  </ol>
  ${fig('move-old-device-after.png', 'BillCraft on the old PC after the move: WRONG DEVICE 1 and the Move license button 2; key and Windows user hidden', 'The old PC after the move: (1) WRONG DEVICE, (2) the button that starts a move.')}

  <h4>Limits</h4>
  <ul>
    <li><strong>3 moves</strong> per license per year, and <strong>30 days</strong> between two moves.</li>
    <li>One open move at a time; to close it, use <strong>Decline</strong> on the license page, or your app cancels it with <code>CancelTransferAsync</code> (BillCraft has no button for it).</li>
    <li>If the license changes PC in the meantime (for example you unbind it), the request can no longer be approved.</li>
  </ul>

  <h4>What the customer can see during a move</h4>
  <table class="doc-table">
    <thead><tr><th>Message</th><th>Meaning</th></tr></thead>
    <tbody>
      <tr><td>${said('Code ready. This device keeps the license until the product owner approves the move.')}</td><td>The old PC got a code (shown with the time it expires).</td></tr>
      <tr><td>${said("Waiting for the product owner's approval. Try again after they approve moving the license to this device.")}</td><td>The code is valid; you have not decided yet.</td></tr>
      <tr><td>${said('The license moved to this device. Close this window to validate it here.')}</td><td>Approved: the new PC has the license and its file.</td></tr>
      <tr><td>${said('The product owner declined moving this license to this device.')}</td><td>You declined; your reason is added after "Reason:".</td></tr>
      <tr><td>${said('A move can only be requested from the device this license is bound to.')}</td><td>The code was asked for on a PC that does not hold the license.</td></tr>
      <tr><td>${said('Only Node-Locked licenses can be moved to another device.')}</td><td>Other types do not use moves.</td></tr>
      <tr><td>${said("A move of this license to another device is already waiting for the product owner's approval.")}</td><td>Approve, decline or cancel the open request first.</td></tr>
      <tr><td>${said('This transfer code is waiting for approval for another device.')}</td><td>The code was already entered on a different PC.</td></tr>
      <tr><td>${said('Transfer is not pending. Status: Expired')}</td><td>More than 7 days passed. Ask for a new code on the old PC. (You see ${said('This request waited too long for approval. Ask the customer to request the move again.')})</td></tr>
      <tr><td>${said('Maximum transfers (3) reached for this year')} / ${said('Transfer cooldown period active. Next transfer available after 2026-12-21')}</td><td>The yearly limit or the 30-day wait applies.</td></tr>
    </tbody>
  </table>

  <h3>You unbind the old PC</h3>
  <ol>
    <li>License page → <strong>Unbind device</strong> → <strong>Device unbound</strong>. The old PC loses access: an open Online app shows ${status('DEACTIVATED', 'bad')} at its next check. An Offline app that stays without internet keeps working.</li>
    <li><strong>New PC:</strong> validates with the license key and a license file downloaded <strong>now</strong> from the portal → ${status('VALID', 'ok')}. It is now the bound PC.</li>
  </ol>
  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Unbind before the new PC validates</span>
      <p>With Auto-bind, whichever PC validates first after an unbind takes the license. Ask the customer to close the app on the old PC first.</p>
    </div>
  </div>
  <p>For developers: <a class="doc-inline-link" href="/sdk/move-license">Add "Move license" to your app</a>.</p>

  <h2>6. Manage it (vendor)</h2>
  ${fig('platform-node-locked-device-binding.png', 'Device Binding tab with the bound device and its activation history; personal data hidden', 'Device Binding tab: the bound PC, its operating system and history. To unbind or move the license, use the <strong>Transfer</strong> card on <strong>Overview</strong>.')}
  <table class="doc-table">
    <thead><tr><th>Vendor action</th><th>An open Online app (within about a minute)</th><th>Undo</th></tr></thead>
    <tbody>
      <tr><td><strong>Revoke License</strong> (type the license name to confirm)</td><td>${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')}</td><td>None: issue a new license.</td></tr>
      <tr><td>Sidebar <strong>Activations</strong> → <strong>View Details</strong> (arrow icon) → <strong>Block Device</strong> (stops every license on this PC)</td><td>${status('BLOCKED', 'bad')}</td><td><strong>Remove Block</strong>; validate again → ${status('VALID', 'ok')}</td></tr>
      <tr><td><strong>Unbind device</strong></td><td>${status('DEACTIVATED', 'bad')}</td><td>The next PC that validates binds (or asks for approval).</td></tr>
    </tbody>
  </table>
  ${DEV_LINKS('<a href="/perpetual-license" class="integration-card"><i class="ki-outline ki-key"></i><h4>Perpetual</h4><p>One payment, any PC up to a limit</p></a>')}
`;
