import { fig, said, status } from '../examples-helpers';

/** Guide SDK : laisser les clients déplacer une licence Node-Locked vers un autre appareil, avec l’approbation du propriétaire du produit (SDK 1.16.1). */
export const HTML = `<header class="help-page-header">
    <h1>Ajouter « Move license » à votre app</h1>
    <p class="lead">
      Une licence Node-Locked fonctionne sur un seul PC. Quand votre client change de PC, votre app peut y déplacer la licence toute seule :
      l’ancien PC demande un code de transfert, le nouveau PC le saisit, le propriétaire du produit approuve sur la page de la licence, et le nouveau PC
      reçoit son propre fichier de licence. Cette page montre le code, avec la fenêtre de l’app d’exemple BillCraft Desktop.
    </p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>Deux appels</h4><p>RequestTransferAsync sur l’ancien PC, CompleteTransferAsync sur le nouveau.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>Approbation du propriétaire</h4><p>La licence reste sur l’ancien PC tant que le propriétaire du produit n’a pas approuvé.</p></div>
    <div class="integration-card"><i class="ki-outline ki-document"></i><h4>Nouveau fichier de licence</h4><p>Le SDK 1.16.1 remet son fichier de licence au nouveau PC.</p></div>
  </div>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Ce qu’il vous faut</span>
      <p><code>LicenPro.SDK</code> <strong>1.16.1</strong> ou plus récent, une licence Node-Locked, et votre clé API dans <code>licenpro.settings.json</code> à côté de l’app. La clé doit appartenir à un compte qui gère le produit (Settings → API keys).</p>
    </div>
  </div>
  <pre><code>{
  "ServerBaseEndpoint": "https://licenpro.runasp.net/api",
  "LicensingSecrets": {
    "ApiKey": "paste your API key here"
  }
}</code></pre>

  <h2>La fenêtre</h2>
  ${fig('move-window.png', "Fenêtre Move license de BillCraft : partie 1 sur l’ancien appareil 1, partie 2 sur le nouvel appareil 2, encadré Important 3", "La fenêtre Move license dans BillCraft Desktop (<code>MoveLicenseForm.cs</code> dans l’exemple WinForms) : (1) sur le PC où se trouve la licence maintenant, (2) sur le nouveau PC, (3) les règles pour le client.")}
  <p>Une seule fenêtre sert les deux PC : sur l’ancien PC, le client utilise la partie 1 ; sur le nouveau PC, la partie 2. Ouvrez-la depuis un bouton de votre app, par exemple <strong>Move license to another device…</strong>, et passez-lui la clé de licence chargée (null sur un nouveau PC).</p>

  <h2>Étape 1 — Ancien PC : obtenir un code de transfert</h2>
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
    <li>Appelez-le sur le PC auquel la licence est liée ; un autre PC reçoit ${said('A move can only be requested from the device this license is bound to.')}</li>
    <li>Le code fonctionne pendant 24 heures. Un seul déplacement peut être ouvert par licence.</li>
  </ul>

  <h2>Étape 2 — Nouveau PC : saisir le code (et de nouveau après l’approbation)</h2>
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
  <p>Validez ensuite comme d’habitude avec le fichier enregistré et <code>result.LicenseKey</code> (par exemple <code>LicenseClient.ValidateAndCacheAsync(file, null, licenseKey)</code> ; <code>null</code> fonctionne quand la clé publique est intégrée sous le nom <code>LicenPro.PublicKey.txt</code>, sinon passez votre clé). Utilisez ce nouveau fichier : un fichier de licence téléchargé avant le déplacement peut désigner l’ancien PC et est refusé avec ${status('WRONG DEVICE', 'bad')}.</p>

  <h2>Étape 3 — Le propriétaire du produit approuve</h2>
  ${fig('move-requests-card.png', 'Page de licence avec la carte Device move requests : la demande 1 et Approve move et Decline 2 ; données personnelles masquées', "Licenses → la licence → Device move requests : (1) From, To, Requested et Reason, (2) Approve move ou Decline (avec un motif facultatif que le client voit).")}
  <p>Le propriétaire du produit est averti. Après <strong>Approve move</strong>, le prochain <code>CompleteTransferAsync</code> avec le même code réussit. Une demande attend une décision pendant 7 jours au maximum. S’il est trop tard, le propriétaire voit ${said('This request waited too long for approval. Ask the customer to request the move again.')} ; si la licence a changé de PC entre-temps, ${said('The license changed devices after this request, so the move cannot be approved.')}</p>

  <h2>Après le déplacement</h2>
  ${fig('move-old-device-after.png', "BillCraft sur l’ancien PC après le déplacement : WRONG DEVICE 1 et le bouton Move license 2 ; clé et utilisateur Windows masqués", "L’ancien PC : (1) WRONG DEVICE à sa prochaine vérification, (2) le bouton qui ouvre la fenêtre.")}

  <h2>Annuler un déplacement ouvert</h2>
  <pre><code>bool cancelled = await LicenseTransferManager.CancelTransferAsync(code);</code></pre>
  <p>Fonctionne avec la clé API de votre app (SDK 1.16.1 et un serveur à partir du 21 novembre 2026) ; une fois que le nouveau PC a saisi le code, le propriétaire du produit peut aussi refuser le déplacement avec <strong>Decline</strong> sur la page de la licence.</p>

  <h2>Résultats et messages</h2>
  <table class="doc-table">
    <thead><tr><th>Résultat</th><th>Message (<code>ErrorMessage</code>)</th></tr></thead>
    <tbody>
      <tr><td><code>AwaitingApproval = true</code></td><td>${said("Waiting for the product owner's approval. Try again after they approve moving the license to this device.")}</td></tr>
      <tr><td>Refusé</td><td>${said('The product owner declined moving this license to this device.')} plus « Reason: … » quand un motif a été donné</td></tr>
      <tr><td>Pas le PC lié</td><td>${said('A move can only be requested from the device this license is bound to.')}</td></tr>
      <tr><td>Pas Node-Locked</td><td>${said('Only Node-Locked licenses can be moved to another device.')}</td></tr>
      <tr><td>Un déplacement est déjà ouvert et le nouveau PC a saisi le code (avant cela, vous recevez de nouveau le même code)</td><td>${said("A move of this license to another device is already waiting for the product owner's approval.")}</td></tr>
      <tr><td>Code utilisé sur un autre PC</td><td>${said('This transfer code is waiting for approval for another device.')}</td></tr>
      <tr><td>Le code a plus de 24 heures</td><td>${said('Transfer code has expired')}</td></tr>
      <tr><td>Code incorrect</td><td>${said('Transfer code not found')}</td></tr>
      <tr><td>Limites</td><td>${said('Maximum transfers (3) reached for this year')}, ${said('Transfer cooldown period active. Next transfer available after …')} (30 jours entre deux déplacements)</td></tr>
    </tbody>
  </table>
  <p>Depuis le SDK 1.16.0, ce sont les phrases du serveur lui-même ; les versions plus anciennes affichaient la réponse brute.</p>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>Voir aussi</h2>
    <div class="integration-grid">
      <a href="/node-locked-license#move" class="integration-card"><i class="ki-outline ki-lock"></i><h4>Licence Node-Locked</h4><p>Le déplacement pour les clients et les éditeurs</p></a>
      <a href="/sdk/winforms" class="integration-card"><i class="ki-outline ki-mouse"></i><h4>Exemple WinForms</h4><p>MoveLicenseForm.cs</p></a>
      <a href="/changelog" class="integration-card"><i class="ki-outline ki-notepad-edit"></i><h4>Changelog</h4><p>SDK 1.16.0 et 1.16.1</p></a>
    </div>
  </section>
`;
