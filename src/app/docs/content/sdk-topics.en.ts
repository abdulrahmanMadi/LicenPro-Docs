import type { DocTopic } from '../doc-topic.types';

const L = (path: string, label: string) => `<a class="doc-inline-link" href="${path}">${label}</a>`;

/** Screenshot with lightbox (full-resolution asset, no compression). */
const screenshot = (file: string, alt: string) =>
  `<figure class="doc-figure doc-figure-card">
    <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/${file}" data-doc-image-alt="${alt}" aria-label="View screenshot full size">
      <img src="assets/docs/${file}" alt="${alt}" loading="lazy" decoding="async" />
    </button>
    <figcaption class="doc-figure-caption">Click image to open full-resolution preview.</figcaption>
  </figure>`;

const HOST = 'https://licenpro.runasp.net';

export const SDK_TOPICS_EN: Record<string, DocTopic> = {
  overview: {
    title: '.NET SDK overview',
    lead: 'NuGet package layout, runtime responsibilities, and links to deep dives.',
    body: `
      <p>The <code>LicenPro.SDK</code> library validates signed licenses offline using your product <strong>public key</strong>, and talks to <code>${HOST}/api</code> for the first activation, online checks, sessions, feature usage, and updates.</p>
      <h2>Major areas (source: <code>LicenPro.SDK.lib</code>)</h2>
      <ul>
        <li><strong>Core</strong> — <code>LicenseClient</code>, <code>LicenseBuilder</code>, serialization of license payloads.</li>
        <li><strong>Managers</strong> — <code>ActivationManager</code>, <code>SessionManager</code>, <code>OfflineCacheManager</code>, <code>LicenseTransferManager</code>, <code>TrialExtensionManager</code>, <code>GracePeriodManager</code>, <code>NodeLockedDeviceManager</code>.</li>
        <li><strong>Features</strong> — <code>FeatureManager</code>; for updates use <code>SdkUpdateManager</code> (do not bill with <code>FeatureUsageTracker</code>; metered billing uses <code>MeterManager</code>).</li>
        <li><strong>Updates</strong> — <code>SdkUpdateManager</code> calling ${L('/api/sdk-host', 'SDK host HTTP APIs')}.</li>
        <li><strong>AppHosting</strong> — <code>SdkBootstrap</code>, expiry UX helpers for desktop shells.</li>
      </ul>
      <p>One NuGet package for .NET Framework 4.6.2 to .NET 10, 32-bit and 64-bit (from 1.19.0): ${L('/sdk/dotnet#frameworks', 'which .NET versions')}.</p>
      <p>Continue with ${L('/sdk/configuration', 'Configuration')} → ${L('/sdk/license-client', 'LicenseClient')} → ${L('/sdk/dotnet', '.NET integration sample')}.</p>
    `,
  },
  configuration: {
    title: 'Configuration & bootstrap',
    lead: 'SdkConfiguration, JSON settings, and startup hooks.',
    body: `
      <h2>The settings file</h2>
      <p>Put <code>licenpro.settings.json</code> beside your exe. The API key is the only part you must have:</p>
      <pre><code>{
  "LicensingSecrets": {
    "ApiKey": "paste your API key here"
  }
}</code></pre>
      <p>How to create the key and copy the file to the output folder: ${L('/quick-start#api-key', 'Quick start, step 4')}. The same part works in <code>appsettings.json</code>. A public key in these files is ignored: build it into the app (${L('/quick-start#public-key', 'step 3')}).</p>
      <p>You can also give the API key in code, for example from your own protected storage: <code>LicenseUtils.LoadLicensingSecrets(new LicensingSecrets { ApiKey = key })</code> (namespaces <code>LicenPro.Utilities</code> and <code>LicenPro.Models.Utils</code>). A key in the file is used first.</p>
      <h2>Optional settings</h2>
      <p>Add these at the top level of the same file, or call <code>SdkConfiguration.Initialize</code>:</p>
      <ul>
        <li><code>ServerBaseEndpoint</code> — the server; default <code>${HOST}/api</code>.</li>
        <li><code>GracePeriodDays</code> — days an expired <strong>Offline</strong> license keeps working; default 0. Online and Concurrent licenses stop at their end date.</li>
        <li><code>AutoCheckProductUpdates</code> — a value your app can read before it calls <code>EnableAutoUpdates</code>; default <code>true</code>. This value alone does not switch the checks off.</li>
      </ul>
      <h2>At start-up</h2>
      <p>Desktop apps call <code>SdkBootstrap.OnApplicationStartup()</code> once, before the first window: the settings load, and a downloaded mandatory update is installed.</p>
      <p>${L('/sdk/dotnet', '.NET integration page')} · ${L('/api/licenses', 'Validate HTTP contract')}</p>
    `,
  },
  'license-client': {
    title: 'LicenseClient lifecycle',
    lead: 'Validation, caching, auto-validation, and error surfaces.',
    body: `
      <p><code>LicenseClient</code> is the primary API: the license file, the license key, the public key (or the embedded one), optional expected license type, product id for update checks, and tuning for expiry warnings.</p>
      <p>To keep the license for the next start, validate with <code>LicenseClient.ValidateAndCacheAsync</code>: it also saves a protected copy beside your exe (<code>ValidateAsync</code> does not), so install your app in ${L('/quick-start#install-folder', 'a folder the customer can write to')}. At the next start call <code>LicenseClient.TryAutoValidateAsync</code>. An Online license asks the server; without internet it still opens for ${L('/sdk/offline-grace#online-days', 'the days you allow')}. An Offline license does not need internet (except ${L('/concurrent-license#offline', 'Offline Concurrent')}).</p>
      <p>Online validation hits <code>POST /api/Licenses/validate</code> with your API key (<code>X-API-KEY</code>) — see ${L('/api/licenses', 'Licenses REST')} and ${L('/sdk/dotnet', 'full .NET article')}.</p>
      <p>Nothing stays licensed after a rejection. When <code>ValidateAsync</code> rejects a license after loading it (wrong license type, wrong license key, failed activation or session), the SDK disconnects the session and clears <code>LicenseManager.Current</code> and the features. A later failed validation of the same key, a heartbeat that reports the license invalid, and <code>LicenseManager.CloseAsync</code> clear them too.</p>
    `,
  },
  'activation-session': {
    title: 'Activation & sessions in the SDK',
    lead: 'Managers that talk to Activations and Sessions APIs.',
    body: `
      <p><code>ActivationManager</code> coordinates device binding and seat consumption against ${L('/api/activations-sessions', 'activation routes')} on <code>${HOST}/api</code>.</p>
      <p><code>SessionManager</code> maintains heartbeat intervals against ${L('/api/activations-sessions', 'session routes')} when your license policy requires concurrent or online enforcement. The cadence comes from the server's connect response, not from the license file.</p>
      <p><code>SessionDisconnected</code> fires when a heartbeat reports that this device may no longer use the license (revoked, suspended, expired, device blocked or deactivated, Floating seat ended from the dashboard — the license's features are disabled), when the server refuses a reconnect (reason <code>SessionRefused</code>: the license is unloaded and retries stop), when the vendor ends the session of a license that is tied to devices (reason <code>SessionReconnectRequired</code>: validate again to connect), and once with reason <code>Unreachable</code> after 3 unanswered heartbeats (the license stays loaded and retries continue). A session that timed out during an outage reconnects by itself. Handle it to tell the user what happened. <code>LicenseClient.SessionDisconnected</code> gives only the message text; for the reason code use <code>SessionManager.SessionDisconnected</code> (<code>e.Reason</code>, <code>e.Message</code>).</p>
      <p>${L('/sessions-activations', 'Dashboard narrative')} · ${L('/guides/platform/activations', 'Activations platform guide')}</p>
    `,
  },
  'features-usage': {
    title: 'Features & metered usage',
    lead: 'FeatureManager for entitlements, MeterManager for billable usage.',
    body: `
      <p><code>FeatureManager</code> evaluates entitlements deserialized from the signed license. Features are cleared as soon as the SDK decides the license is no longer good, so <code>IsFeatureEnabled</code> returns <code>false</code> after a revoke reaches the app.</p>
      <p><strong>Billable usage goes through <code>MeterManager</code>, not <code>FeatureUsageTracker</code>.</strong> <code>FeatureUsageTracker</code> sends nothing to the server, so metering built on it never bills, and the compiler does not warn you. Call <code>LicenseClient.ConsumeMeterAsync</code> (or <code>ConsumeMeterWithRetryAsync</code>) with an operation id you create with <code>MeterManager.CreateOperationId</code> and persist before the call — see ${L('/credit-based-license', 'Credit-Based')} and ${L('/usage-based-license', 'Usage-Based')} for the full pattern, and ${L('/api/metering', 'Metering API')} for the routes.</p>
      <p>Feature definitions are authored in the dashboard and exposed over REST (catalog routes on <code>${HOST}/api</code>) — see ${L('/api/catalog', 'Catalog API topic')}.</p>
    `,
  },
  'offline-grace': {
    title: 'Offline cache & grace periods',
    lead: 'What happens when the server cannot be reached: Online licenses, Offline licenses, check-in, and grace after the end date.',
    body: `
      <h3 id="online-days">Online licenses without internet</h3>
      <p>An Online license of type <strong>Perpetual, Trial, Subscription or Node-Locked</strong> keeps working when the server cannot be reached, for a number of days you choose: <strong>Products → your product → Settings → Working without internet → Online licenses: days without internet</strong>, from 0 to 30 (7 at first). With 0, the app needs internet at every start.</p>
      <ul>
        <li><strong>The first time needs internet.</strong> The device needs one successful online check with an app built with SDK 1.20.1 or later. Apps on older SDKs still need internet at every start.</li>
        <li><strong>The days count from the last successful check</strong> on that device: a validation or a heartbeat (for a trial, a validation only).</li>
        <li><strong>Only when the server gives no answer</strong>: no network, or a server error. If the server answers and refuses (revoked, suspended, expired, blocked), the app stops at once.</li>
        <li><strong>The customer cannot add days.</strong> The server signs the end of the days with your product key, and setting the clock back does not help.</li>
        <li><strong>Floating, Concurrent, Credit-Based and Usage-Based always need the server</strong>: their seats or balance are there.</li>
      </ul>
      <p>While the app is offline, the SDK tries the server again every 5 minutes. When the server is back and the license is fine, the session starts by itself. If the server refuses, or the days are over, the SDK unloads the license and raises <code>SessionDisconnected</code>. After the days are over, a start returns <code>CheckInRequired</code> until the device connects once.</p>
      <p>Show the customer how long the app can stay offline:</p>
      <pre><code>var result = await client.ValidateAsync();
if (result.IsValid &amp;&amp; result.OfflineGraceEndsUtc is { } ends)  // null when the server answered
    statusLabel.Text = $"Working offline until {ends.ToLocalTime():g}";</code></pre>
      <p><code>client.OfflineGraceEndsUtc</code> gives the same time later. In Python it is <code>result.offline_grace_ends_utc</code>; in Java and C++, <code>result.offlineGraceEndsUtc</code>.</p>
      <p>A revoke reaches a device only when it connects. Choose fewer days, or 0, if you must be able to stop the app quickly.</p>
      <p>When the server stops answering while the app is open, 3 unanswered heartbeats raise <code>SessionDisconnected</code> with reason <code>Unreachable</code>; the app keeps its license and the SDK keeps retrying.</p>
      <h3>Offline licenses, clock and grace</h3>
      <p><code>GracePeriodManager</code> lets an <strong>expired Offline</strong> license (not Concurrent) keep running for <code>GracePeriodDays</code> (default 0, off). It covers genuine expiry only — a license on the wrong device or with the wrong key is never accepted — and its start time is stored on the device, so restarting the app does not begin a new grace period.</p>
      <p><strong>Device time (SDK 1.11).</strong> Every expiry, trial and grace decision uses a clock that never runs backwards: the later of the system clock and the latest time the device has seen, kept encrypted and moved forward by the server. Setting the clock back gains nothing; a clock that was <strong>behind</strong> can be corrected without a problem. If the clock was <strong>ahead</strong>, the SDK keeps the later time, so a license with an end date can stay expired after the correction. A trial ends at the date signed in its license file; when you extend or end a trial on the server, the device learns it at its next online check through a lease the server signs with the product key.</p>
      <p><strong>Renewals reach the app (SDK 1.13).</strong> Every validation and heartbeat answer carries the license's current end date, signed by the server with the product key for that license and device. When you renew or extend a subscription, or change a license's end date, the app uses the new date at its next validation or heartbeat (an extended trial at its next validation): <code>License.ExpirationDate</code> and the subscription warning follow it, and the customer needs no new license file. An earlier end date applies the same way. An end date signed with another key, or for another license or device, is ignored. A trial license file always ends when the license ends, whenever it is downloaded.</p>
      <p>Offline (file) licenses check in with the server the first time they run on each machine. From SDK 1.13, <code>ValidateAsync</code> and the cached validation (<code>TryAutoValidateAsync</code>) also ask the server whenever it can be reached, so a revoke, a suspension or a renewal reaches the device. Without a network the app waits at most 4 seconds for the server, then validates from its file and cache; after a try with no answer it does not ask again for 5 minutes. When a required check-in is due, it waits 10 seconds and asks again after 1 hour. For an Offline license, <code>ValidateOfflineAsync</code> checks the file without the server (Node-Locked still needs the server once on each device); for an Online license see ${L('/sdk/offline-grace#online-days', 'Online licenses without internet')}.</p>
      <h3>Offline check-in</h3>
      <p>In <strong>Products → your product → Settings → Working without internet</strong>, turn on <strong>Require offline devices to check in</strong>: you can require offline devices to reach the server every N days (off by default). After a missed check-in the app keeps working for the grace period you set, then validation returns <code>CheckInRequired</code> ("Connect to the internet to keep using this app") until the device connects once. A revoked license or a blocked device stops at that check. It needs apps built with SDK 1.11 or later and starts from each device's next online check; <code>ValidateOfflineAsync</code> stops too once the grace period is over.</p>
      <h3 id="suites">Suites (several apps on one PC)</h3>
      <p>An Online license keeps one session per device, so a second app of the same product on that PC gets <code>InvalidSessionToken</code> while the first runs. For a suite, use Concurrent in Offline mode with Offline check-in on, and fall back to <code>ValidateOfflineAsync</code> when the server cannot be reached: ${L('/concurrent-license#suites', 'Concurrent → Suites')}.</p>
      <p>Pair with the offline section in ${L('/sdk/dotnet', '.NET SDK guide')}.</p>
    `,
  },
  'updates-logging': {
    title: 'Auto updater & logging',
    lead: 'Publish a new build and your customers install it with one click: "Update & restart" downloads it, verifies it, installs it and reopens the app. No uninstall, no reinstall.',
    body: `
      <h3>What your customers see</h3>
      <p>When a newer build is available for their license, your app shows its version, size and release notes. <strong>Update &amp; restart</strong> installs it now, <strong>Later</strong> asks again the next time the app starts, and <strong>Skip this version</strong> stops prompts for that version. A mandatory update offers only <strong>Update &amp; restart</strong>.</p>
      ${screenshot('sdk-update-prompt.png', 'Update prompt in the WinForms sample: version, size, release notes, Skip this version, Later and Update &amp; restart')}
      <p>The window is yours (the ${L('/sdk/winforms', 'WinForms sample')} has one to copy); the SDK supplies the data and does the work.</p>
      <h3>How it works</h3>
      <ol>
        <li><strong>Publish</strong> a release in the dashboard with a <strong>zip of the files inside your app folder</strong> as its file (the <code>.exe</code> at the top level, with the same version as the release). Publishing hashes the zip (SHA-256) and signs it with the product's RSA key. The release's <strong>Update package</strong> card shows "Ready for one-click update". New licenses receive every new release by default (the license's <strong>Receives new releases</strong> option); the release page shows how many licenses it is offered to.</li>
        <li><code>SdkUpdateManager.CheckForUpdateAsync</code> asks <code>/api/updates/check</code> which build this license may install. The answer depends on the license type, release pins and channel; with no channel, only Stable builds are offered. <code>UpdateAvailable</code> fires once per version.</li>
        <li><code>DownloadUpdateAsync(update, progress)</code> downloads from <code>/api/updates/download/{releaseId}</code> with your API key and the license key, then checks the size, SHA-256 and product-key signature before extracting anything. It refuses zip entries that would land outside the staging folder.</li>
        <li><code>ApplyUpdateAndRestart()</code> starts the new version as the installer and exits your app. The installer backs up the install folder, copies the new files, keeps <code>licenpro.cache</code> and <code>licenpro.settings.json</code>, and starts your app again. If anything fails it restores the backup. For an app in Program Files, Windows shows one UAC prompt; better install in ${L('/quick-start#install-folder', 'a folder the customer can write to')}.</li>
      </ol>
      <h3>Integrate</h3>
      <pre><code>// Program.Main — first line: installs a downloaded mandatory update and reports restarts
SdkBootstrap.OnApplicationStartup(onRestarted: info =&gt; { /* info.Succeeded, info.FromVersion, info.Error */ });

// After the license validated
// Reports the running build (SdkUpdateManager.RunningVersion); pass currentAppVersion only to override it
client.EnableAutoUpdates(onUpdateAvailable: e =&gt; BeginInvoke(() =&gt; ShowPrompt(e.Update!)));

// In your prompt's "Update &amp; restart" button
if (await SdkUpdateManager.DownloadUpdateAsync(update, progress) != null)
    SdkUpdateManager.ApplyUpdateAndRestart(() =&gt; Application.Exit());</code></pre>
      <h3>Who receives an update</h3>
      <ul>
        <li>The release is <strong>published</strong> with a verified update package, and <strong>Offer product updates to clients</strong> is on (Product → Settings → Client product updates).</li>
        <li>The license is active and has <strong>Receives new releases</strong> on (the default for new licenses), or the release is assigned to the license, or its owner has <strong>Grant to all versions</strong> in the product's Manage Access.</li>
        <li>The release level matches the app's channel. Apps get Stable releases; an app that passes <code>releaseChannel: "Beta"</code> gets Beta releases instead.</li>
      </ul>
      <p>The release page shows the result: "Offered as an update to N active license(s)". See ${L('/guides/platform/releases', 'Releases')} for the update package settings.</p>
      <h3>Mandatory updates</h3>
      <ul>
        <li>Tick <strong>Mandatory update</strong> on the release, or set a <strong>Minimum supported version</strong>: clients older than it must install this update.</li>
        <li>The SDK starts the download in the background as soon as it finds the update and installs it at the next start, even if the user closed the app.</li>
        <li>Your prompt offers only "Update &amp; restart". In the WinForms sample the customer cannot close this window.</li>
      </ul>
      ${screenshot('sdk-update-prompt-mandatory.png', 'Mandatory update in the WinForms sample: only Update &amp; restart')}
      <h3>Safety</h3>
      <ul>
        <li>Before anything is extracted, the package's size, SHA-256 and product-key signature are checked, and zip entries that would land outside the staging folder are refused.</li>
        <li>Build the product <strong>public key</strong> into your app (${L('/quick-start#public-key', 'how')}). A public key in a settings file is ignored. Without it <code>UpdateInfo.CanInstall</code> is false and nothing is downloaded.</li>
        <li>The installer backs up the install folder and restores it if anything fails. <code>RollbackAndRestart()</code> returns to the previous version (one backup is kept).</li>
        <li><code>licenpro.cache</code> and <code>licenpro.settings.json</code> are kept, so the app stays activated after the update.</li>
      </ul>
      <h3>More options</h3>
      <ul>
        <li><code>SkipVersion(version)</code> stops prompts for a version.</li>
        <li><code>StageUpdateFromFile(zip, version)</code> stages a package delivered offline, for example on a USB stick to an air-gapped machine. It is not checked against the server.</li>
        <li>Update state lives in <code>%LocalAppData%\\LicenPro\\{app}\\updates</code>.</li>
      </ul>
      <h3>Troubleshooting</h3>
      <ul>
        <li><strong>No update is offered</strong>: the release is still a draft, the license does not receive it (check "Offered as an update to…" on the release page), or the release level is not the app's channel.</li>
        <li><strong>"Update &amp; restart" is unavailable</strong>: the app has no product public key, or the release file is not a verified zip package (release page → Update package → Verify package).</li>
        <li><strong>The app shows the old version after updating</strong>: set the version in your project file before you build the zip, and let the SDK report the running build instead of passing a fixed <code>currentAppVersion</code>.</li>
      </ul>
      <h3>Logging</h3>
      <p>By default the SDK writes a <code>Logs</code> folder beside your exe and sends its errors to the server. To change that, set your own <code>Logger</code>.</p>
      <p>Implement <code>ILicenseLogger</code> for structured logs (file, HTTP to <code>/api/sdk/logs</code>, or composite sinks), depending on your compliance needs.</p>
      <p>${L('/api/sdk-host', 'SDK host APIs')} · ${L('/api/telemetry', 'Telemetry topic')} · ${L('/sdk/winforms', 'WinForms sample')}</p>
    `,
  },
};

export function getSdkTopicEn(slug: string): DocTopic | null {
  return SDK_TOPICS_EN[slug] ?? null;
}
