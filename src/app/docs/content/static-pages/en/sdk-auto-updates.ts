import { fig, said, status } from '../examples-helpers';

/** Step-by-step guide: add one-click updates to a .NET desktop app with LicenPro.SDK (real screens, BillCraft 1.5.0 → 1.6.0). */
export const HTML = `<header class="help-page-header">
    <h1>Add one-click updates to your app</h1>
    <p class="lead">
      Publish a new version in the dashboard and your customers install it from inside your app: they see the new version, its size
      and your changelog, click <strong>Update &amp; restart</strong>, watch the download progress, and the app reopens on the new version
      — no uninstall, no reinstall, still activated. This page builds it step by step, with the real screens of the sample app
      BillCraft Desktop updating from 1.5.0 to 1.6.0.
    </p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-cloud-download"></i><h4>One click</h4><p>Download, verify, install and restart.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>Verified</h4><p>Size, SHA-256 and your product's signature are checked first.</p></div>
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>Safe</h4><p>If anything fails, the previous version keeps running.</p></div>
  </div>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">What you need</span>
      <p>A Windows desktop app using <code>LicenPro.SDK</code> (the BillCraft example below is a .NET 8 app; <a href="/sdk/dotnet#frameworks" class="doc-inline-link">which .NET versions, 32-bit and 64-bit</a>), with your product's public key built in (see <a class="doc-inline-link" href="/rsa-keys">RSA keys</a>), and a license that validates. The update is a zip of the files in your app folder. A release holds <strong>one</strong> update file: if you ship separate 32-bit and 64-bit builds, publish one Any CPU build instead, or use a separate product for each. The app also needs your <a class="doc-inline-link" href="/quick-start#api-key">API key</a>.</p>
    </div>
  </div>

  <h2>What your customer sees</h2>
  ${fig('update-available.png', 'Update window: version 1, total size 2, changelog 3, Update and restart 4', 'The update window: (1) the new version, (2) the release level and the <strong>total download size</strong>, (3) your changelog, (4) <strong>Update &amp; restart</strong>. <strong>Later</strong> asks again next time; <strong>Skip this version</strong> stops asking for this version.')}
  ${fig('update-progress.png', 'Update window while downloading: progress bar 1 and downloaded of total in MB 2', 'During the download: (1) the progress bar and (2) <strong>how much is downloaded out of the total</strong>, for example 54.1 / 67.1 MB.')}
  ${fig('update-installed.png', 'Update installed window: Updated from version 1.5.0 to 1.6.0', 'After the restart: (1) the app says which version it came from and which it runs now.')}
  ${fig('update-after.png', 'BillCraft Desktop after the update: version 1.6.0 1 and 2, status VALID (AUTO) 3; key hidden', 'The app after the update: (1, 2) it now reports version 1.6.0, (3) the license is still valid — no new key, no new activation.')}

  <h2>Step 1 — Turn on updates for the product</h2>
  <p>In the dashboard open <strong>Products → your product → Settings → Client product updates</strong> and tick <strong>Offer product updates to clients</strong>, then <strong>Confirm and save</strong>. When it is off, update checks never offer a new version.</p>
  ${fig('vendor-client-updates.png', 'Product Settings, Client product updates with Offer product updates to clients ticked', '(1) Offer product updates to clients.')}

  <h2>Step 2 — Publish the new version with an update package</h2>
  <ol>
    <li>Set the version in your project file to the number of the new release (for example <code>&lt;Version&gt;1.6.0&lt;/Version&gt;</code>) and build. LicenPro refuses a package whose <code>.exe</code> has another version.</li>
    <li>Sign the <code>.exe</code> (and your own DLLs) so Windows does not warn your customers: <a href="/code-signing" class="doc-inline-link">Sign your app (Windows)</a>.</li>
    <li>Open the app folder, select <strong>all files inside it</strong> and zip them, for example to <code>BillCraft-Desktop-1.6.0.zip</code>. The <code>.exe</code> must be at the top level of the zip. Do not zip the folder itself: that package is refused.</li>
    <li>Open <strong>Releases → Create Release</strong>: product, version number (for example <code>1.6.0</code>), release level <strong>Stable</strong>, entitlement sets, then on <strong>Files</strong> upload the zip (Google Drive, OneDrive, S3 or your own server).</li>
    <li>In the <strong>Update package (one-click update)</strong> part of the Files step:
      <ul>
        <li><strong>Main executable</strong> — leave empty when the <code>.exe</code> keeps its name; set it when the new version starts from a different file.</li>
        <li><strong>Minimum supported version</strong> — apps older than this must install this update.</li>
        <li><strong>Mandatory update</strong> — every app must install it (see below).</li>
      </ul>
    </li>
    <li>Add the changelog on <strong>Notes</strong> (customers see it in the update window), create the release and <strong>Publish</strong> it.</li>
  </ol>
  ${fig('vendor-release-update-package.png', 'Release page: Ready for one-click update 1, Offered as an update to 7 active licenses 2, Main executable, Minimum supported version and Mandatory update 3', 'The published release: (1) <strong>Ready for one-click update</strong> with the verified zip and its SHA-256, (2) how many licenses are offered this update, (3) the update package settings.')}
  <p>Publishing checks the zip and signs it with your product's RSA key. Licenses with <strong>Receives new releases of this product</strong> (the default) are offered the new version; so are licenses assigned to that release.</p>

  <h2>Step 3 — Add the code</h2>
  <h3>3.1 Start-up, in <code>Program.cs</code></h3>
  <p>This installs a downloaded update when the app is started as the installer, applies a pending mandatory update, and tells you how the last update went.</p>
  <pre><code>// Program.cs
using LicenPro.SDK.AppHosting;

internal static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        // Must run before any window is shown.
        SdkBootstrap.OnApplicationStartup(onRestarted: info =&gt; Form1.UpdateRestartInfo = info);
        Application.Run(new Form1());
    }
}</code></pre>

  <p>Add this to <code>Form1</code>; the next steps use it:</p>
  <pre><code>// Form1.cs
using LicenPro.SDK;
using LicenPro.SDK.Updates;

public partial class Form1 : Form
{
    /// What happened to the last update; Program.cs sets it.
    public static UpdateRestartInfo? UpdateRestartInfo { get; set; }
}</code></pre>

  <h3>3.2 Check for updates after the license is valid</h3>
  <p>The license key and the PC's ID decide which version this customer may install, so turn the check on after validation. The SDK checks at start and then every <code>checkIntervalHours</code>, and raises the event once per new version.</p>
  <pre><code>// After LicenseClient.ValidateAndCacheAsync / TryAutoValidateAsync succeeded:
client.EnableAutoUpdates(
    checkIntervalHours: 24,
    onUpdateAvailable: e =&gt; BeginInvoke(() =&gt; ShowUpdatePrompt(e.Update!)));</code></pre>
  <p>For a <strong>Check for updates</strong> button, ask now:</p>
  <pre><code>var update = await SdkUpdateManager.CheckForUpdateAsync();
if (update == null)
    MessageBox.Show(SdkUpdateManager.LastUpdateCheckMessage ?? "You have the latest version.");
else
    ShowUpdatePrompt(update);</code></pre>
  <p>The version you report is the running build (<code>SdkUpdateManager.RunningVersion</code>), so after an update the same offer is not shown again.</p>

  <h3>3.3 The update window</h3>
  <p>The window is yours; <code>UpdateInfo</code> gives you everything to show:</p>
  <table class="doc-table">
    <thead><tr><th>Show</th><th>From</th></tr></thead>
    <tbody>
      <tr><td>New version</td><td><code>update.Version</code></td></tr>
      <tr><td>Total download size</td><td><code>update.DownloadSize</code> (bytes) → <code>update.DownloadSize / 1024d / 1024d</code> MB</td></tr>
      <tr><td>Release level</td><td><code>update.ReleaseType</code> (Stable, Beta…)</td></tr>
      <tr><td>Changelog</td><td><code>update.ReleaseNotes</code>, or <code>update.Changelog</code></td></tr>
      <tr><td>Must install?</td><td><code>update.IsMandatory</code> — then show only <strong>Update &amp; restart</strong></td></tr>
      <tr><td>Can it be installed?</td><td><code>update.CanInstall</code> — false when the release has no verified package or the app has no product public key</td></tr>
    </tbody>
  </table>
  <pre><code>var size = update.DownloadSize &gt; 0 ? $" · {update.DownloadSize / 1024d / 1024d:0.0} MB" : "";
lblTitle.Text = $"Version {update.Version} is available" + (update.IsMandatory ? " (required)" : "");
lblMeta.Text  = $"{update.ReleaseType}{size}";          // "Stable · 67.1 MB"
txtNotes.Text = string.IsNullOrWhiteSpace(update.ReleaseNotes) ? update.Changelog : update.ReleaseNotes;
btnUpdate.Enabled = update.CanInstall;
btnLater.Visible = btnSkip.Visible = !update.IsMandatory;
btnSkip.Click += (_, _) =&gt; { SdkUpdateManager.SkipVersion(update.Version); Close(); };</code></pre>

  <h3 id="progress">3.4 Download progress: downloaded and total size</h3>
  <p><code>DownloadUpdateAsync</code> reports a <code>DownloadProgress</code> while it downloads: <code>BytesDownloaded</code> (how much is done), <code>TotalBytes</code> (the full size) and <code>Percentage</code>. Show all three: a progress bar plus a line such as <strong>Downloading… 54.1 / 67.1 MB</strong>. A mandatory update is already downloading in the background, so it gives no progress reports: show a moving bar instead.</p>
  <pre><code>private async Task UpdateAndRestartAsync(UpdateInfo update)
{
    btnUpdate.Enabled = btnLater.Enabled = btnSkip.Enabled = false;
    progressBar.Visible = true;
    progressBar.Style = ProgressBarStyle.Marquee;   // until the first report arrives
    lblStatus.Text = "Downloading…";

    var progress = new Progress&lt;DownloadProgress&gt;(p =&gt;
    {
        progressBar.Style = ProgressBarStyle.Continuous;
        progressBar.Value = (int)Math.Clamp(p.Percentage, 0, 100);
        lblStatus.Text = $"Downloading… {p.BytesDownloaded / 1024d / 1024d:0.0} / {p.TotalBytes / 1024d / 1024d:0.0} MB";
    });

    // Downloads, then checks size, SHA-256 and your product signature before anything is extracted.
    var package = await SdkUpdateManager.DownloadUpdateAsync(update, progress);
    if (package == null)
    {
        lblStatus.Text = SdkUpdateManager.LastUpdateCheckMessage ?? "The update could not be downloaded.";
        btnUpdate.Enabled = btnLater.Enabled = btnSkip.Enabled = true;
        return;
    }

    lblStatus.Text = "Verified. Installing and restarting…";
    // Starts the installer and closes the app; the installer reopens it on the new version.
    if (!SdkUpdateManager.ApplyUpdateAndRestart(() =&gt; BeginInvoke(Application.Exit)))
        lblStatus.Text = SdkUpdateManager.LastUpdateCheckMessage ?? "The update could not be installed.";
}</code></pre>
  ${fig('update-progress-start.png', 'Update window at the start of the download: moving bar and Downloading without sizes 1', 'Before the first progress report the bar moves and the line reads only Downloading… (1). In our test the sizes appeared after about 40 seconds of a 67 MB download; keep the marquee until then.')}
  <p>Tip: show the total size (<code>update.DownloadSize</code>) already in the window before the customer clicks, so they know how long it may take.</p>

  <h3>3.5 Say it worked</h3>
  <pre><code>protected override void OnShown(EventArgs e)
{
    base.OnShown(e);
    if (UpdateRestartInfo is { } restart)
    {
        UpdateRestartInfo = null;
        if (restart.Succeeded)
            MessageBox.Show($"Updated from version {restart.FromVersion} to {SdkUpdateManager.RunningVersion}.", "Update installed");
        else
            MessageBox.Show($"The update was not installed; the previous version is running.\\n\\n{restart.Error}", "Update failed");
    }
}</code></pre>
  <p>The full working window is in the WinForms sample (<code>UpdatePromptForm.cs</code>); see <a class="doc-inline-link" href="/sdk/winforms">WinForms</a>.</p>

  <h2>Mandatory updates</h2>
  <p>Tick <strong>Mandatory update</strong> on the release, or set a <strong>Minimum supported version</strong> that older apps fall below. The SDK starts the download in the background as soon as it finds the update; your window offers only <strong>Update &amp; restart</strong>. If the customer quits after the download finished, the update installs at the next start.</p>
  ${fig('sdk-update-prompt-mandatory.png', 'Mandatory update window with only Update and restart', 'A mandatory update: no Later, no Skip, no close button.')}

  <h2 id="why-no-update">Why no update? The exact reason (SDK 1.16)</h2>
  <p>Since <code>LicenPro.SDK</code> 1.16.0 the update check and the licensed download send your app's API key (from <code>licenpro.settings.json</code>, see <a class="doc-inline-link" href="/sdk/move-license">the settings example</a>). The server then says exactly why a license gets no update, and the SDK puts that sentence in <code>SdkUpdateManager.LastUpdateCheckMessage</code> — show it to the customer.</p>
  <ul>
    <li><strong>Without an API key</strong> (older SDK, or no key in the settings) every refusal about the license reads the same: ${said('This license cannot receive updates. Check the license key or contact the product owner.')}</li>
    <li><strong>Node-Locked:</strong> a bound license gets updates only on the PC it is bound to.</li>
  </ul>

  <h2>Checklist when no update is offered</h2>
  <table class="doc-table">
    <thead><tr><th>Check</th><th>Where</th></tr></thead>
    <tbody>
      <tr><td><strong>Offer product updates to clients</strong> is ticked</td><td>Product → Settings → Client product updates</td></tr>
      <tr><td>The release is <strong>Published</strong> and shows <strong>Ready for one-click update</strong></td><td>Releases → the release</td></tr>
      <tr><td>"Offered as an update to N active license(s)" includes the customer's license</td><td>Release page; the license has <strong>Receives new releases of this product</strong></td></tr>
      <tr><td>The release level matches: apps get Stable unless they ask for a channel (Beta…)</td><td>Release → Release level</td></tr>
      <tr><td>The license validated in this run (the check needs its key)</td><td>The app shows ${status('VALID', 'ok')} or ${status('VALID (AUTO)', 'ok')}</td></tr>
      <tr><td>The app was built with the product public key; otherwise <code>CanInstall</code> is false</td><td><a class="doc-inline-link" href="/rsa-keys">RSA keys</a></td></tr>
    </tbody>
  </table>
  <ul>
    <li><strong>Update failed:</strong> the installer restores the backup and the previous version keeps running; the message says why.</li>
    <li><strong>Program Files:</strong> Windows asks for administrator permission (UAC) during the install, and a normal user cannot save the license there. Install in <a class="doc-inline-link" href="/quick-start#install-folder">a folder the customer can write to</a> instead.</li>
    <li><strong>Kept across updates:</strong> <code>licenpro.cache</code> and <code>licenpro.settings.json</code>, so the app stays activated.</li>
    <li><strong>Going back:</strong> <code>SdkUpdateManager.RollbackAndRestart()</code> returns to the previous version (one backup is kept).</li>
  </ul>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>See also</h2>
    <div class="integration-grid">
      <a href="/sdk/updates-logging" class="integration-card"><i class="ki-outline ki-cloud-download"></i><h4>Auto updater reference</h4><p>How it works, safety, offline packages</p></a>
      <a href="/guides/platform/releases" class="integration-card"><i class="ki-outline ki-cloud-add"></i><h4>Releases</h4><p>Create and publish versions</p></a>
      <a href="/sdk/winforms" class="integration-card"><i class="ki-outline ki-mouse"></i><h4>WinForms sample</h4><p>The full update window</p></a>
    </div>
  </section>
`;
