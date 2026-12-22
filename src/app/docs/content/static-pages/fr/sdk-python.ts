export const HTML = `<header class="help-page-header">
    <h1>Python SDK</h1>
    <p class="lead">
      Le package <code>licenpro</code> apporte les licences LicenPro à Python. Ce n’est pas une réécriture : la logique de licence est le SDK .NET de LicenPro lui-même, compilé en bibliothèque native, avec une petite API Python par-dessus.
      Les licences, activations et sessions se comportent donc exactement comme en .NET. Aucun runtime .NET ni autre package Python n’est nécessaire.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Sur PyPI</span>
      <p>Installez-le avec <code>pip install licenpro</code> (version 1.20.1 ou plus récente). La bibliothèque native est dans le package : aucun autre package ni runtime .NET n’est nécessaire.
      Il fonctionne sous <strong>Windows x64, Linux x64 et macOS Apple Silicon</strong>. Un Python 32 bits ne peut pas le charger : la bibliothèque native est uniquement en 64 bits.</p>
    </div>
  </div>

  <h2>1. Prérequis et installation</h2>
  <ul>
    <li>Python 64 bits 3.8 ou plus récent sous Windows x64, Linux x64 avec glibc 2.34 ou plus récent (Ubuntu 22.04+, Debian 12+, RHEL 9+), ou macOS 12 ou plus récent sur Apple Silicon.</li>
    <li>Le fichier de licence du client (<code>.bin</code>), sa clé de licence et la clé publique de votre produit (voir <a href="/rsa-keys" class="doc-inline-link">Clés RSA</a>).</li>
    <li>Votre <strong>clé API</strong> (<a href="/quick-start#api-key" class="doc-inline-link">comment la créer</a>).</li>
  </ul>
  <p>Installez-le, puis mettez-le à jour, depuis PyPI :</p>

  <pre><code>pip install licenpro
pip install -U licenpro</code></pre>
  <p>Pas d’internet sur la machine de build ? Le zip de la page <a href="/sdk/downloads" class="doc-inline-link">Téléchargements</a> contient le même package dans <code>python/licenpro</code> (version 1.20.1, la même que sur PyPI).</p>

  <h3>Où mettre la clé API</h3>
  <p>
    Passez-la au client avec <code>api_key=</code> (SDK 1.18.2 ou plus récent), en la lisant dans les réglages de votre propre app : voir la partie 3. Sans la clé, <code>validate()</code> est refusé.
    Les versions plus anciennes lisent seulement un <code>licenpro.settings.json</code> <strong>dans le dossier du programme qui exécute votre code</strong> : à côté de <code>python.exe</code> pendant le développement, ou à côté de votre propre <code>.exe</code> si vous empaquetez l’application. Un fichier placé à côté de votre script n’est pas lu.
  </p>
  <pre><code>{
  "LicensingSecrets": {
    "ApiKey": "paste your API key here"
  }
}</code></pre>
  <p>Pour savoir de quel dossier il s’agit : <code>python -c "import sys, os; print(os.path.dirname(getattr(sys, '_base_executable', sys.executable)))"</code>. Dans un environnement virtuel, c’est le dossier de l’installation principale de Python, pas <code>venv\\Scripts</code>.</p>

  <h2>2. Valider une licence</h2>
  <p>Utilisez le client dans un bloc <code>with</code>. Quitter le bloc termine la session de licence, comme <code>Using</code> en VB.NET ou <code>using</code> en C#.</p>

  <pre><code>from licenpro import LicenseClient

PUBLIC_KEY = "MIIBCgKCAQEA..."       # your product public key (Base64, without PEM headers)
LICENSE_KEY = "PASTE-THE-LICENSE-KEY"
API_KEY = "..."                       # your account API key: read it from your app's own settings

with LicenseClient("license.bin", public_key=PUBLIC_KEY, license_key=LICENSE_KEY, api_key=API_KEY) as client:
    result = client.validate()
    if not result.is_valid:
        print(result.status, result.error_title, result.error_message)
    else:
        print("Licensed:", result.license.type, result.license.expiration_date)
        if client.features.is_enabled("Premium"):
            ...  # unlock the premium part of your app</code></pre>

  <p>
    <code>validate()</code> exécute la vérification complète : le fichier signé, le serveur, l’activation et la session quand la licence les exige.
    Une licence refusée est un résultat dont <code>is_valid</code> vaut <code>False</code>, pas une exception. <code>result.status</code> vaut <code>Valid</code>, <code>MissingInput</code>, <code>WrongFileType</code>, <code>InvalidFormat</code>, <code>SignatureMismatch</code>, <code>ValidationFailed</code>, <code>Expired</code>, <code>Revoked</code>, <code>DeviceBlocked</code>, <code>WrongLicenseType</code>, <code>CredentialsMismatch</code>, <code>PublicKeyNotConfigured</code>, <code>CheckInRequired</code>, <code>HardwareMismatch</code>, <code>BindingPending</code> ou <code>BindingRejected</code>, et <code>result.license</code> vaut <code>None</code> en cas d’échec.
  </p>
  <p>Quand le serveur est injoignable, une licence Online de type Perpetual, Trial, Subscription ou Node-Locked reste <code>Valid</code> pendant <a href="/sdk/offline-grace#online-days" class="doc-inline-link">les jours que vous autorisez</a>. <code>result.offline_grace_ends_utc</code> contient alors la fin de ces jours ; sinon, il vaut <code>None</code>.</p>
  <p>Pour une licence Offline, <code>validate_offline()</code> vérifie la signature et les règles locales sans le serveur (une licence Node-Locked a encore besoin du serveur une fois sur chaque appareil) :</p>

  <pre><code>result = client.validate_offline()</code></pre>

  <h2>3. Options</h2>

  <pre><code>client = LicenseClient(
    "license.bin",
    public_key=PUBLIC_KEY,
    license_key=LICENSE_KEY,
    api_key=API_KEY,                                    # your account API key (SDK 1.18.2 or later)
    server_endpoint="https://licenpro.runasp.net/api",   # the default
    product_id="00000000-0000-0000-0000-000000000000",   # optional
    expected_license_type="Subscription",               # optional: refuse other license types
    enable_logging=False,                               # True: log files, and errors sent to the server
)</code></pre>

  <p>
    <code>expected_license_type</code> accepte <code>Perpetual</code>, <code>Trial</code>, <code>Subscription</code>, <code>NodeLocked</code>, <code>Floating</code>, <code>Concurrent</code>, <code>MeteredToken</code> (Credit-Based) ou <code>MeteredCount</code> (Usage-Based).
    Avec <code>enable_logging=True</code>, le SDK écrit des fichiers de log dans un dossier <code>Logs</code> dans le même dossier que votre fichier de paramètres (partie 1 de cette page) et envoie les erreurs au serveur.
  </p>

  <h2>4. Applications de longue durée</h2>
  <p>
    Une application desktop ou serveur garde un seul client pendant toute sa vie et le ferme en quittant. Utilisez un seul client à la fois par processus, comme en .NET.
    <code>validate()</code> attend que le SDK ait fini, réseau compris : dans une application graphique, appelez-la depuis un thread de travail.
  </p>

  <pre><code>client = LicenseClient("license.bin", public_key=PUBLIC_KEY, license_key=LICENSE_KEY, api_key=API_KEY)
try:
    result = client.validate()
    ...  # run your application
finally:
    client.close()  # ends the license session; safe to call more than once</code></pre>

  <h3>Exemple PyQt5</h3>
  <p>Exécutez <code>validate()</code> dans un <code>QThread</code> et renvoyez le résultat à l’interface avec un signal ; ne touchez les widgets Qt que depuis le thread de l’interface.</p>

  <pre><code>import sys

from PyQt5.QtCore import QObject, QThread, pyqtSignal, pyqtSlot
from PyQt5.QtWidgets import QApplication, QLabel

from licenpro import LicenseClient

PUBLIC_KEY = "MIIBCgKCAQEA..."       # your product public key (Base64, without PEM headers)
LICENSE_KEY = "PASTE-THE-LICENSE-KEY"
API_KEY = "..."                       # your account API key: read it from your app's own settings


class LicenseWorker(QObject):
    done = pyqtSignal(object)

    def __init__(self, client):
        super().__init__()
        self.client = client

    def run(self):
        self.done.emit(self.client.validate())  # runs on the worker thread


app = QApplication(sys.argv)
label = QLabel("Checking license...")
label.show()

client = LicenseClient("license.bin", public_key=PUBLIC_KEY, license_key=LICENSE_KEY, api_key=API_KEY)
thread = QThread()
worker = LicenseWorker(client)
worker.moveToThread(thread)
thread.started.connect(worker.run)


class ResultView(QObject):  # created on the GUI thread, so its slot runs there
    @pyqtSlot(object)
    def show(self, result):
        if result.is_valid:
            label.setText(f"Licensed: {result.license.type}")
        else:
            label.setText(f"{result.error_title}: {result.error_message}")

view = ResultView()
worker.done.connect(view.show)
worker.done.connect(thread.quit)
app.aboutToQuit.connect(thread.wait)
app.aboutToQuit.connect(client.close)  # ends the license session
thread.start()
sys.exit(app.exec_())</code></pre>

  <h2>5. Fonctionnalités et détails de la licence</h2>

  <pre><code>features = client.features        # empty until a validation succeeds
features.is_enabled("Premium")    # False when the feature is missing
features.get("MaxUsers", 1)       # numbers, strings, ISO 8601 dates, Base64 for bytes
"Edition" in features
features.as_dict()</code></pre>

  <p><code>result.license</code> contient aussi <code>type</code>, <code>license_key</code>, <code>issuer</code>, <code>issued_on</code>, <code>expiration_date</code> (un <code>datetime</code>, ou <code>None</code> si la licence n’expire pas), <code>assigned_release_version</code>, <code>requires_online_validation</code> et <code>features</code>.</p>

  <h2>6. Erreurs</h2>
  <p><code>LicenProError</code> n’est levée qu’en cas de mauvaise utilisation ou d’échec inattendu : client fermé (<code>Closed</code>), options invalides (<code>InvalidArgument</code>), bibliothèque native absente (<code>NativeLibraryMissing</code>), erreur inattendue dans le SDK (<code>Exception</code>) ou rapport d’usage qui n’a pas pu être envoyé (section 8). Elle contient <code>code</code> et <code>message</code>.</p>

  <pre><code>from licenpro import LicenseClient, LicenProError

try:
    with LicenseClient("license.bin", public_key=PUBLIC_KEY, license_key=LICENSE_KEY, api_key=API_KEY) as client:
        result = client.validate()
except LicenProError as error:
    print(error.code, error.message)   # for example NativeLibraryMissing or InvalidArgument</code></pre>

  <h2>7. Identifiant de l’appareil et version du SDK</h2>

  <pre><code>import licenpro

print(licenpro.sdk_version())   # version of the LicenPro SDK inside the package
print(licenpro.hardware_id())   # the device id LicenPro reports for this machine</code></pre>

  <h2>8. Signaler l’usage IA</h2>
  <p>Si le <a href="/sdk/usage-counter" class="doc-inline-link">compteur d’usage</a> est activé pour votre produit, et que <strong>Let the app report usage</strong> l’est aussi, signalez les jetons de chaque requête IA après un <code>validate()</code> réussi :</p>
  <pre><code>try:
    client.report_ai_usage("gpt-4o-mini", 1200, 350)   # model, input tokens, output tokens
    print(client.usage().total["totalTokens"])         # this month
except LicenProError as error:
    print(error.code, error.message)                   # offline, or app reporting is off</code></pre>

<h2>9. Crédits (Credit-Based et Usage-Based)</h2>
  <p>Depuis la version 1.19.1, une licence Credit-Based ou Usage-Based peut lire son solde et dépenser des crédits après <code>validate()</code>. Utilisez un identifiant par opération et gardez-le : si vous renvoyez le même identifiant, par exemple après une coupure, il n’est jamais facturé deux fois.</p>
  <pre><code>from licenpro import new_event_id

balance = client.meter_balance()
if balance:
    print(balance.balance, balance.unit_label, balance.plan_name)
    if balance.is_low_balance:
        ...  # ask the customer to top up

operation_id = new_event_id("op")   # one id per operation: keep it to retry
result = client.meter_consume("ExportPdf", operation_id, quantity=1)
if result:
    print("Cost:", result.cost_applied, "left:", result.balance)
elif result.is_insufficient_balance:
    print(result.message)           # not enough credits: nothing was charged
else:
    print(result.message)           # try again later with the SAME operation_id</code></pre>
  <p>Pour en savoir plus sur les crédits, les prix et les plans : licences <a href="/credit-based-license" class="doc-inline-link">Credit-Based</a> et <a href="/usage-based-license" class="doc-inline-link">Usage-Based</a>.</p>

  <h2>10. Python et .NET côte à côte</h2>
  <table class="doc-table">
    <thead>
      <tr><th>Python</th><th>.NET</th></tr>
    </thead>
    <tbody>
      <tr><td><code>LicenseClient(license_file, public_key, license_key, ...)</code></td><td><code>new LicenseClient(new LicenseClientOptions { ... })</code></td></tr>
      <tr><td><code>client.validate()</code>, <code>client.validate_offline()</code></td><td><code>Validate()</code>, <code>ValidateOffline()</code></td></tr>
      <tr><td><code>result.is_valid</code>, <code>status</code>, <code>error_title</code>, <code>error_message</code>, <code>license</code></td><td><code>IsValid</code>, <code>Status</code>, <code>ErrorTitle</code>, <code>ErrorMessage</code>, <code>License</code></td></tr>
      <tr><td><code>client.features.is_enabled("X")</code>, <code>client.features["X"]</code></td><td><code>FeatureManager.IsFeatureEnabled("X")</code>, <code>FeatureManager.GetFeatureInt("X")</code> …</td></tr>
      <tr><td><code>client.disconnect()</code>, <code>client.close()</code></td><td><code>DisconnectAsync()</code>, <code>DisposeAsync()</code></td></tr>
      <tr><td><code>client.report_ai_usage(...)</code>, <code>client.usage()</code></td><td><code>ReportAiUsageAsync(...)</code>, <code>GetUsageAsync()</code></td></tr>
      <tr><td><code>client.meter_balance()</code></td><td><code>client.GetBalanceAsync()</code></td></tr>
      <tr><td><code>client.meter_consume(feature, operation_id, quantity)</code></td><td><code>client.ConsumeMeterAsync(...)</code></td></tr>
      <tr><td><code>licenpro.hardware_id()</code></td><td><code>new PersistedHardwareIdentifier().GetHardwareIdentifier()</code></td></tr>
    </tbody>
  </table>

  <h2>11. Pas encore disponible en Python</h2>
  <p>
    Ces fonctions demandent pour l’instant le package .NET : les essais et leurs prolongations, les transferts de licence, la gestion des appareils node-locked, l’enregistrement de la licence pour le prochain démarrage (gardez vous-même le fichier et la clé), les événements (session perdue, licence bientôt expirée), ainsi que les loggers et identifiants matériels personnalisés.
    Les mises à jour en un clic (<code>SdkUpdateManager</code>) sont réservées aux applications .NET, par conception.
  </p>

  <h2>12. Pour aller plus loin</h2>
  <div class="integration-grid">
    <a href="/quick-start" class="integration-card">
      <i class="ki-outline ki-flag"></i>
      <h4>Démarrage rapide</h4>
      <p>Produit, clés et fichier de licence : les mêmes pour chaque langage</p>
    </a>
    <a href="/rsa-keys" class="integration-card">
      <i class="ki-outline ki-shield-tick"></i>
      <h4>Clés RSA</h4>
      <p>D’où vient la clé publique</p>
    </a>
    <a href="/perpetual-license" class="integration-card">
      <i class="ki-outline ki-key"></i>
      <h4>Modèles de licence</h4>
      <p>Ce que vérifie chaque type de licence</p>
    </a>
  </div>` as const;
