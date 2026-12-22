export const HTML = `<header class="help-page-header">
    <h1>Python SDK</h1>
    <p class="lead">
      The <code>licenpro</code> package brings LicenPro licensing to Python. It is not a rewrite: the licensing logic is the LicenPro .NET SDK itself, compiled into a native library, with a small Python API on top.
      Licenses, activations and sessions therefore behave exactly as in .NET. No .NET runtime and no other Python packages are needed.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">On PyPI</span>
      <p>Install it with <code>pip install licenpro</code> (version 1.20.1 or later). The native library is inside the package: no other packages and no .NET runtime are needed.
      It runs on <strong>Windows x64, Linux x64 and macOS Apple Silicon</strong>. 32-bit Python cannot load it: the native library is 64-bit only.</p>
    </div>
  </div>

  <h2>1. Requirements and install</h2>
  <ul>
    <li>64-bit Python 3.8 or later on Windows x64, Linux x64 with glibc 2.34 or later (Ubuntu 22.04+, Debian 12+, RHEL 9+), or macOS 12 or later on Apple Silicon.</li>
    <li>The customer's license file (<code>.bin</code>), their license key, and your product public key (see <a href="/rsa-keys" class="doc-inline-link">RSA keys</a>).</li>
    <li>Your <strong>API key</strong> (<a href="/quick-start#api-key" class="doc-inline-link">how to create it</a>).</li>
  </ul>
  <p>Install it, and later upgrade it, from PyPI:</p>

  <pre><code>pip install licenpro
pip install -U licenpro</code></pre>
  <p>No internet on the build machine? The zip on <a href="/sdk/downloads" class="doc-inline-link">Downloads</a> has the same package in <code>python/licenpro</code> (version 1.20.1, the same as on PyPI).</p>

  <h3>Where to put the API key</h3>
  <p>
    Pass it to the client with <code>api_key=</code> (SDK 1.18.2 or later), read from your app's own settings: see part 3. Without the key, <code>validate()</code> is refused.
    Older versions read only a <code>licenpro.settings.json</code> <strong>in the folder of the program that runs your code</strong>: beside <code>python.exe</code> while you develop, or beside your own <code>.exe</code> if you package the app. A file beside your script is not read.
  </p>
  <pre><code>{
  "LicensingSecrets": {
    "ApiKey": "paste your API key here"
  }
}</code></pre>
  <p>To see which folder it is: <code>python -c "import sys, os; print(os.path.dirname(getattr(sys, '_base_executable', sys.executable)))"</code>. In a virtual environment this is the folder of the main Python installation, not <code>venv\\Scripts</code>.</p>

  <h2>2. Validate a license</h2>
  <p>Use the client in a <code>with</code> block. Leaving the block ends the license session, like <code>Using</code> in VB.NET or <code>using</code> in C#.</p>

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
    <code>validate()</code> runs the full check: the signed file, the server, the activation and the session when the license needs them.
    A refused license is a result with <code>is_valid</code> set to <code>False</code>, not an exception. <code>result.status</code> is one of <code>Valid</code>, <code>MissingInput</code>, <code>WrongFileType</code>, <code>InvalidFormat</code>, <code>SignatureMismatch</code>, <code>ValidationFailed</code>, <code>Expired</code>, <code>Revoked</code>, <code>DeviceBlocked</code>, <code>WrongLicenseType</code>, <code>CredentialsMismatch</code>, <code>PublicKeyNotConfigured</code>, <code>CheckInRequired</code>, <code>HardwareMismatch</code>, <code>BindingPending</code> or <code>BindingRejected</code>, and <code>result.license</code> is <code>None</code> when validation fails.
  </p>
  <p>When the server cannot be reached, an Online license of type Perpetual, Trial, Subscription or Node-Locked stays <code>Valid</code> for <a href="/sdk/offline-grace#online-days" class="doc-inline-link">the days you allow</a>. <code>result.offline_grace_ends_utc</code> then holds the end of those days; otherwise it is <code>None</code>.</p>
  <p>For an Offline license, <code>validate_offline()</code> checks the signature and the local rules without the server (a Node-Locked license still needs the server once on each device):</p>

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
    <code>expected_license_type</code> takes <code>Perpetual</code>, <code>Trial</code>, <code>Subscription</code>, <code>NodeLocked</code>, <code>Floating</code>, <code>Concurrent</code>, <code>MeteredToken</code> (Credit-Based) or <code>MeteredCount</code> (Usage-Based).
    With <code>enable_logging=True</code> the SDK writes log files to a <code>Logs</code> folder in the same folder as your settings file (part 1 of this page) and sends errors to the server.
  </p>

  <h2>4. Long-running apps</h2>
  <p>
    A desktop or server app keeps one client for its whole life and closes it when it exits. Use one client at a time per process, as in .NET.
    <code>validate()</code> waits until the SDK is done, network included: in a GUI app, call it from a worker thread.
  </p>

  <pre><code>client = LicenseClient("license.bin", public_key=PUBLIC_KEY, license_key=LICENSE_KEY, api_key=API_KEY)
try:
    result = client.validate()
    ...  # run your application
finally:
    client.close()  # ends the license session; safe to call more than once</code></pre>

  <h3>PyQt5 example</h3>
  <p>Run <code>validate()</code> on a <code>QThread</code> and send the result back to the UI with a signal; only touch Qt widgets on the GUI thread.</p>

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

  <h2>5. Features and license details</h2>

  <pre><code>features = client.features        # empty until a validation succeeds
features.is_enabled("Premium")    # False when the feature is missing
features.get("MaxUsers", 1)       # numbers, strings, ISO 8601 dates, Base64 for bytes
"Edition" in features
features.as_dict()</code></pre>

  <p><code>result.license</code> also has <code>type</code>, <code>license_key</code>, <code>issuer</code>, <code>issued_on</code>, <code>expiration_date</code> (a <code>datetime</code>, or <code>None</code> when the license does not expire), <code>assigned_release_version</code>, <code>requires_online_validation</code> and <code>features</code>.</p>

  <h2>6. Errors</h2>
  <p><code>LicenProError</code> is raised only for misuse or unexpected failures: a closed client (<code>Closed</code>), invalid options (<code>InvalidArgument</code>), a missing native library (<code>NativeLibraryMissing</code>), an unexpected error inside the SDK (<code>Exception</code>), or a usage report that could not be sent (section 8). It has <code>code</code> and <code>message</code>.</p>

  <pre><code>from licenpro import LicenseClient, LicenProError

try:
    with LicenseClient("license.bin", public_key=PUBLIC_KEY, license_key=LICENSE_KEY, api_key=API_KEY) as client:
        result = client.validate()
except LicenProError as error:
    print(error.code, error.message)   # for example NativeLibraryMissing or InvalidArgument</code></pre>

  <h2>7. Device id and SDK version</h2>

  <pre><code>import licenpro

print(licenpro.sdk_version())   # version of the LicenPro SDK inside the package
print(licenpro.hardware_id())   # the device id LicenPro reports for this machine</code></pre>

  <h2>8. Report AI usage</h2>
  <p>If the <a href="/sdk/usage-counter" class="doc-inline-link">usage counter</a> is on for your product, and <strong>Let the app report usage</strong> is on too, report the tokens of each AI request after a successful <code>validate()</code>:</p>
  <pre><code>try:
    client.report_ai_usage("gpt-4o-mini", 1200, 350)   # model, input tokens, output tokens
    print(client.usage().total["totalTokens"])         # this month
except LicenProError as error:
    print(error.code, error.message)                   # offline, or app reporting is off</code></pre>

<h2>9. Credits (Credit-Based and Usage-Based)</h2>
  <p>From version 1.19.1, a Credit-Based or Usage-Based license can read its balance and spend credits after <code>validate()</code>. Use one operation id per operation and keep it: if you send the same id again, for example after a lost connection, it is never charged twice.</p>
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
  <p>More about credits, prices and plans: <a href="/credit-based-license" class="doc-inline-link">Credit-Based</a> and <a href="/usage-based-license" class="doc-inline-link">Usage-Based</a> licenses.</p>

  <h2>10. Python and .NET side by side</h2>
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

  <h2>11. Not available from Python yet</h2>
  <p>
    These need the .NET package for now: trials and trial extensions, license transfers, node-locked device management, saving the license for the next start (keep the file and the key yourself), events (session lost, license expiring), and custom loggers and hardware identifiers.
    One-click updates (<code>SdkUpdateManager</code>) are for .NET apps only, by design.
  </p>

  <h2>12. Related reading</h2>
  <div class="integration-grid">
    <a href="/quick-start" class="integration-card">
      <i class="ki-outline ki-flag"></i>
      <h4>Quick start</h4>
      <p>Product, keys and license file: the same for every language</p>
    </a>
    <a href="/rsa-keys" class="integration-card">
      <i class="ki-outline ki-shield-tick"></i>
      <h4>RSA keys</h4>
      <p>Where the public key comes from</p>
    </a>
    <a href="/perpetual-license" class="integration-card">
      <i class="ki-outline ki-key"></i>
      <h4>License models</h4>
      <p>What each license type checks</p>
    </a>
  </div>` as const;
