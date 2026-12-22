import { fig, said, status } from '../examples-helpers';

/** Guide pas à pas : ajouter la mise à jour en un clic à une app de bureau .NET avec LicenPro.SDK (vrais écrans, BillCraft 1.5.0 → 1.6.0). */
export const HTML = `<header class="help-page-header">
    <h1>Ajouter la mise à jour en un clic à votre app</h1>
    <p class="lead">
      Publiez une nouvelle version dans le tableau de bord et vos clients l’installent depuis votre app : ils voient la nouvelle version, sa taille
      et votre journal des modifications, cliquent sur <strong>Update &amp; restart</strong>, suivent la progression du téléchargement, et l’app se rouvre sur la nouvelle version
      — sans désinstaller, sans réinstaller, toujours activée. Cette page le construit pas à pas, avec les vrais écrans de l’app d’exemple
      BillCraft Desktop qui passe de la 1.5.0 à la 1.6.0.
    </p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-cloud-download"></i><h4>Un clic</h4><p>Télécharger, vérifier, installer et redémarrer.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>Vérifié</h4><p>La taille, le SHA-256 et la signature de votre produit sont contrôlés d’abord.</p></div>
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>Sûr</h4><p>Si quelque chose échoue, la version précédente continue de fonctionner.</p></div>
  </div>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Ce qu’il vous faut</span>
      <p>Une app de bureau Windows utilisant <code>LicenPro.SDK</code> (l’exemple BillCraft ci-dessous est une app .NET 8 ; <a href="/sdk/dotnet#frameworks" class="doc-inline-link">quelles versions de .NET, 32 et 64 bits</a>), avec la clé publique de votre produit intégrée (voir <a class="doc-inline-link" href="/rsa-keys">Clés RSA</a>), et une licence qui se valide. La mise à jour est un zip des fichiers du dossier de votre app. Une version contient <strong>un seul</strong> fichier de mise à jour : si vous livrez des builds 32 et 64 bits séparés, publiez plutôt un seul build Any CPU, ou utilisez un produit distinct pour chacun. L’app a aussi besoin de votre <a class="doc-inline-link" href="/quick-start#api-key">clé API</a>.</p>
    </div>
  </div>

  <h2>Ce que voit votre client</h2>
  ${fig('update-available.png', 'Fenêtre de mise à jour : version 1, taille totale 2, journal des modifications 3, Update and restart 4', 'La fenêtre de mise à jour : (1) la nouvelle version, (2) le niveau de version et la <strong>taille totale du téléchargement</strong>, (3) votre journal des modifications, (4) <strong>Update &amp; restart</strong>. <strong>Later</strong> redemande la prochaine fois ; <strong>Skip this version</strong> cesse de demander pour cette version.')}
  ${fig('update-progress.png', 'Fenêtre de mise à jour pendant le téléchargement : barre de progression 1 et téléchargé sur total en Mo 2', 'Pendant le téléchargement : (1) la barre de progression et (2) <strong>la quantité téléchargée sur le total</strong>, par exemple 54.1 / 67.1 MB.')}
  ${fig('update-installed.png', 'Fenêtre de mise à jour installée : Updated from version 1.5.0 to 1.6.0', 'Après le redémarrage : (1) l’app indique de quelle version elle vient et sur laquelle elle tourne maintenant.')}
  ${fig('update-after.png', 'BillCraft Desktop après la mise à jour : version 1.6.0 en 1 et 2, statut VALID (AUTO) en 3 ; clé masquée', 'L’app après la mise à jour : (1, 2) elle indique maintenant la version 1.6.0, (3) la licence est toujours valide — pas de nouvelle clé, pas de nouvelle activation.')}

  <h2>Étape 1 — Activer les mises à jour pour le produit</h2>
  <p>Dans le tableau de bord, ouvrez <strong>Products → votre produit → Settings → Client product updates</strong>, cochez <strong>Offer product updates to clients</strong>, puis <strong>Confirm and save</strong>. Quand l’option est désactivée, la vérification ne propose jamais de nouvelle version.</p>
  ${fig('vendor-client-updates.png', 'Product Settings, Client product updates, avec Offer product updates to clients coché', '(1) Offer product updates to clients.')}

  <h2>Étape 2 — Publier la nouvelle version avec un paquet de mise à jour</h2>
  <ol>
    <li>Dans votre fichier projet, mettez le numéro de la nouvelle version (par exemple <code>&lt;Version&gt;1.6.0&lt;/Version&gt;</code>) et compilez. LicenPro refuse un paquet dont le <code>.exe</code> a une autre version.</li>
    <li>Signez le <code>.exe</code> (et vos propres DLL) pour que Windows n’avertisse pas vos clients : <a href="/code-signing" class="doc-inline-link">Signer votre application (Windows)</a>.</li>
    <li>Ouvrez le dossier de l’app, sélectionnez <strong>tous les fichiers qu’il contient</strong> et zippez-les, par exemple dans <code>BillCraft-Desktop-1.6.0.zip</code>. Le <code>.exe</code> doit se trouver au premier niveau du zip. Ne zippez pas le dossier lui-même : ce paquet est refusé.</li>
    <li>Ouvrez <strong>Releases → Create Release</strong> : le produit, le numéro de version (par exemple <code>1.6.0</code>), le niveau <strong>Stable</strong>, les entitlement sets, puis sur <strong>Files</strong> envoyez le zip (Google Drive, OneDrive, S3 ou votre propre serveur).</li>
    <li>Dans la partie <strong>Update package (one-click update)</strong> de l’étape Files :
      <ul>
        <li><strong>Main executable</strong> — laissez vide si le <code>.exe</code> garde son nom ; renseignez-le si la nouvelle version démarre depuis un autre fichier.</li>
        <li><strong>Minimum supported version</strong> — les apps plus anciennes que cette version doivent installer cette mise à jour.</li>
        <li><strong>Mandatory update</strong> — toutes les apps doivent l’installer (voir plus bas).</li>
      </ul>
    </li>
    <li>Ajoutez le journal des modifications dans <strong>Notes</strong> (les clients le voient dans la fenêtre de mise à jour), créez la version et faites <strong>Publish</strong>.</li>
  </ol>
  ${fig('vendor-release-update-package.png', 'Page de la version : Ready for one-click update 1, Offered as an update to 7 active licenses 2, Main executable, Minimum supported version et Mandatory update 3', 'La version publiée : (1) <strong>Ready for one-click update</strong> avec le zip vérifié et son SHA-256, (2) le nombre de licences à qui cette mise à jour est proposée, (3) les réglages du paquet de mise à jour.')}
  <p>La publication contrôle le zip et le signe avec la clé RSA de votre produit. Les licences avec <strong>Receives new releases of this product</strong> (le réglage par défaut) se voient proposer la nouvelle version, tout comme les licences affectées à cette version.</p>

  <h2>Étape 3 — Ajouter le code</h2>
  <h3>3.1 Démarrage, dans <code>Program.cs</code></h3>
  <p>Ce code installe une mise à jour téléchargée quand l’app est lancée comme installateur, applique une mise à jour obligatoire en attente, et vous dit comment s’est passée la dernière mise à jour.</p>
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

  <p>Ajoutez ceci à <code>Form1</code> ; les étapes suivantes l’utilisent :</p>
  <pre><code>// Form1.cs
using LicenPro.SDK;
using LicenPro.SDK.Updates;

public partial class Form1 : Form
{
    /// What happened to the last update; Program.cs sets it.
    public static UpdateRestartInfo? UpdateRestartInfo { get; set; }
}</code></pre>

  <h3>3.2 Vérifier les mises à jour une fois la licence valide</h3>
  <p>La clé de licence et l’ID du PC déterminent quelle version ce client peut installer ; activez donc la vérification après la validation. Le SDK vérifie au démarrage puis toutes les <code>checkIntervalHours</code>, et déclenche l’événement une seule fois par nouvelle version.</p>
  <pre><code>// After LicenseClient.ValidateAndCacheAsync / TryAutoValidateAsync succeeded:
client.EnableAutoUpdates(
    checkIntervalHours: 24,
    onUpdateAvailable: e =&gt; BeginInvoke(() =&gt; ShowUpdatePrompt(e.Update!)));</code></pre>
  <p>Pour un bouton <strong>Check for updates</strong>, demandez tout de suite :</p>
  <pre><code>var update = await SdkUpdateManager.CheckForUpdateAsync();
if (update == null)
    MessageBox.Show(SdkUpdateManager.LastUpdateCheckMessage ?? "You have the latest version.");
else
    ShowUpdatePrompt(update);</code></pre>
  <p>La version que vous signalez est le build en cours d’exécution (<code>SdkUpdateManager.RunningVersion</code>) ; après une mise à jour, la même offre n’est donc plus affichée.</p>

  <h3>3.3 La fenêtre de mise à jour</h3>
  <p>La fenêtre est la vôtre ; <code>UpdateInfo</code> vous donne tout ce qu’il faut afficher :</p>
  <table class="doc-table">
    <thead><tr><th>Afficher</th><th>Depuis</th></tr></thead>
    <tbody>
      <tr><td>Nouvelle version</td><td><code>update.Version</code></td></tr>
      <tr><td>Taille totale du téléchargement</td><td><code>update.DownloadSize</code> (octets) → <code>update.DownloadSize / 1024d / 1024d</code> Mo</td></tr>
      <tr><td>Niveau de version</td><td><code>update.ReleaseType</code> (Stable, Beta…)</td></tr>
      <tr><td>Journal des modifications</td><td><code>update.ReleaseNotes</code>, ou <code>update.Changelog</code></td></tr>
      <tr><td>Installation obligatoire ?</td><td><code>update.IsMandatory</code> — affichez alors seulement <strong>Update &amp; restart</strong></td></tr>
      <tr><td>Peut-elle être installée ?</td><td><code>update.CanInstall</code> — false quand la version n’a pas de paquet vérifié ou que l’app n’a pas la clé publique du produit</td></tr>
    </tbody>
  </table>
  <pre><code>var size = update.DownloadSize &gt; 0 ? $" · {update.DownloadSize / 1024d / 1024d:0.0} MB" : "";
lblTitle.Text = $"Version {update.Version} is available" + (update.IsMandatory ? " (required)" : "");
lblMeta.Text  = $"{update.ReleaseType}{size}";          // "Stable · 67.1 MB"
txtNotes.Text = string.IsNullOrWhiteSpace(update.ReleaseNotes) ? update.Changelog : update.ReleaseNotes;
btnUpdate.Enabled = update.CanInstall;
btnLater.Visible = btnSkip.Visible = !update.IsMandatory;
btnSkip.Click += (_, _) =&gt; { SdkUpdateManager.SkipVersion(update.Version); Close(); };</code></pre>

  <h3 id="progress">3.4 Progression du téléchargement : quantité téléchargée et taille totale</h3>
  <p><code>DownloadUpdateAsync</code> signale un <code>DownloadProgress</code> pendant le téléchargement : <code>BytesDownloaded</code> (ce qui est fait), <code>TotalBytes</code> (la taille complète) et <code>Percentage</code>. Affichez les trois : une barre de progression et une ligne comme <strong>Downloading… 54.1 / 67.1 MB</strong>. Une mise à jour obligatoire se télécharge déjà en arrière-plan et ne signale donc pas sa progression : affichez une barre qui défile à la place.</p>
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
  ${fig('update-progress-start.png', 'Fenêtre de mise à jour au début du téléchargement : barre qui défile et Downloading sans les tailles 1', 'Avant le premier rapport de progression, la barre défile et la ligne indique seulement Downloading… (1). Dans notre test, les tailles sont apparues après environ 40 secondes d’un téléchargement de 67 Mo ; gardez le mode marquee jusque-là.')}
  <p>Astuce : affichez la taille totale (<code>update.DownloadSize</code>) dans la fenêtre dès avant le clic du client, pour qu’il sache combien de temps cela peut prendre.</p>

  <h3>3.5 Dire que ça a marché</h3>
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
  <p>La fenêtre complète et fonctionnelle se trouve dans l’exemple WinForms (<code>UpdatePromptForm.cs</code>) ; voir <a class="doc-inline-link" href="/sdk/winforms">WinForms</a>.</p>

  <h2>Mises à jour obligatoires</h2>
  <p>Cochez <strong>Mandatory update</strong> sur la version, ou définissez une <strong>Minimum supported version</strong> sous laquelle tombent les apps plus anciennes. Le SDK lance le téléchargement en arrière-plan dès qu’il trouve la mise à jour ; votre fenêtre ne propose que <strong>Update &amp; restart</strong>. Si le client quitte l’app après la fin du téléchargement, la mise à jour s’installe au démarrage suivant.</p>
  ${fig('sdk-update-prompt-mandatory.png', 'Fenêtre de mise à jour obligatoire avec seulement Update and restart', 'Une mise à jour obligatoire : pas de Later, pas de Skip, pas de bouton de fermeture.')}

  <h2 id="why-no-update">Pourquoi pas de mise à jour ? La raison exacte (SDK 1.16)</h2>
  <p>Depuis <code>LicenPro.SDK</code> 1.16.0, la vérification des mises à jour et le téléchargement sous licence envoient la clé API de votre app (celle de <code>licenpro.settings.json</code>, voir <a class="doc-inline-link" href="/sdk/move-license">l’exemple de réglages</a>). Le serveur dit alors exactement pourquoi une licence ne reçoit pas de mise à jour, et le SDK place cette phrase dans <code>SdkUpdateManager.LastUpdateCheckMessage</code> — montrez-la au client.</p>
  <ul>
    <li><strong>Sans clé API</strong> (ancien SDK, ou pas de clé dans les réglages), tous les refus liés à la licence affichent la même phrase : ${said('This license cannot receive updates. Check the license key or contact the product owner.')}</li>
    <li><strong>Node-Locked :</strong> une licence liée ne reçoit les mises à jour que sur le PC auquel elle est liée.</li>
  </ul>

  <h2>Liste de contrôle quand aucune mise à jour n’est proposée</h2>
  <table class="doc-table">
    <thead><tr><th>Contrôle</th><th>Où</th></tr></thead>
    <tbody>
      <tr><td><strong>Offer product updates to clients</strong> est coché</td><td>Product → Settings → Client product updates</td></tr>
      <tr><td>La version est <strong>Published</strong> et affiche <strong>Ready for one-click update</strong></td><td>Releases → la version</td></tr>
      <tr><td>« Offered as an update to N active license(s) » inclut la licence du client</td><td>Page de la version ; la licence a <strong>Receives new releases of this product</strong></td></tr>
      <tr><td>Le niveau de version correspond : les apps reçoivent Stable sauf si elles demandent un canal (Beta…)</td><td>Release → Release level</td></tr>
      <tr><td>La licence s’est validée pendant cette exécution (la vérification a besoin de sa clé)</td><td>L’app affiche ${status('VALID', 'ok')} ou ${status('VALID (AUTO)', 'ok')}</td></tr>
      <tr><td>L’app a été compilée avec la clé publique du produit ; sinon <code>CanInstall</code> vaut false</td><td><a class="doc-inline-link" href="/rsa-keys">Clés RSA</a></td></tr>
    </tbody>
  </table>
  <ul>
    <li><strong>Update failed :</strong> l’installateur restaure la sauvegarde et la version précédente continue de fonctionner ; le message en donne la raison.</li>
    <li><strong>Program Files :</strong> Windows demande l’autorisation de l’administrateur (UAC) pendant l’installation, et un utilisateur normal ne peut pas y enregistrer la licence. Installez plutôt l’app dans <a class="doc-inline-link" href="/quick-start#install-folder">un dossier où le client peut écrire</a>.</li>
    <li><strong>Conservés entre les mises à jour :</strong> <code>licenpro.cache</code> et <code>licenpro.settings.json</code>, pour que l’app reste activée.</li>
    <li><strong>Revenir en arrière :</strong> <code>SdkUpdateManager.RollbackAndRestart()</code> revient à la version précédente (une sauvegarde est conservée).</li>
  </ul>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>Voir aussi</h2>
    <div class="integration-grid">
      <a href="/sdk/updates-logging" class="integration-card"><i class="ki-outline ki-cloud-download"></i><h4>Référence du programme de mise à jour</h4><p>Fonctionnement, sécurité, paquets hors ligne</p></a>
      <a href="/guides/platform/releases" class="integration-card"><i class="ki-outline ki-cloud-add"></i><h4>Releases</h4><p>Créer et publier des versions</p></a>
      <a href="/sdk/winforms" class="integration-card"><i class="ki-outline ki-mouse"></i><h4>Exemple WinForms</h4><p>La fenêtre de mise à jour complète</p></a>
    </div>
  </section>
`;
