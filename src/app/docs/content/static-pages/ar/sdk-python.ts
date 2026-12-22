export const HTML = `<header class="help-page-header">
    <h1>Python SDK</h1>
    <p class="lead">
      تجلب حزمة <code>licenpro</code> ترخيص LicenPro إلى Python. وهي ليست إعادة كتابة: منطق الترخيص هو نفسه <bdi>.NET SDK</bdi> من LicenPro، مُترجَماً إلى مكتبة أصلية (native library) مع واجهة Python صغيرة فوقها.
      لذلك تعمل التراخيص والتفعيلات والجلسات تماماً كما في <bdi>.NET</bdi>. لا حاجة إلى <bdi>.NET runtime</bdi> ولا إلى أي حزم Python أخرى.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">متاحة على PyPI</span>
      <p>ثبّتها بالأمر <code>pip install licenpro</code> (الإصدار 1.20.1 أو أحدث). المكتبة الأصلية موجودة داخل الحزمة: لا تحتاج إلى حزم أخرى ولا إلى بيئة تشغيل .NET.
      تعمل الحزمة على <strong><bdi>Windows x64</bdi> و<bdi>Linux x64</bdi> و<bdi>macOS Apple Silicon</bdi></strong>. ولا يستطيع Python بنسخة <bdi>32-bit</bdi> تحميلها: المكتبة الأصلية <bdi>64-bit</bdi> فقط.</p>
    </div>
  </div>

  <h2>1. المتطلبات والتثبيت</h2>
  <ul>
    <li>Python بنسخة <bdi>64-bit</bdi>، الإصدار 3.8 أو أحدث، على <bdi>Windows x64</bdi>، أو <bdi>Linux x64</bdi> مع <bdi>glibc 2.34</bdi> أو أحدث (<bdi>Ubuntu 22.04+</bdi> و<bdi>Debian 12+</bdi> و<bdi>RHEL 9+</bdi>)، أو <bdi>macOS 12</bdi> أو أحدث على Apple Silicon.</li>
    <li>ملف ترخيص العميل (<code>.bin</code>)، ومفتاح ترخيصه، والمفتاح العام لمنتجك (راجع <a href="/rsa-keys" class="doc-inline-link">مفاتيح RSA</a>).</li>
    <li><strong>مفتاح API</strong> الخاص بك (<a href="/quick-start#api-key" class="doc-inline-link">كيف تنشئه</a>).</li>
  </ul>
  <p>ثبّتها من PyPI، وحدّثها لاحقاً:</p>

  <pre><code>pip install licenpro
pip install -U licenpro</code></pre>
  <p>لا يوجد إنترنت على جهاز البناء؟ الملف المضغوط في صفحة <a href="/sdk/downloads" class="doc-inline-link">التنزيلات</a> فيه الحزمة نفسها في <code>python/licenpro</code> (الإصدار 1.20.1، هو نفسه الموجود على PyPI).</p>

  <h3>أين تضع مفتاح API</h3>
  <p>
    مرّره إلى العميل عبر <code>api_key=</code> (SDK الإصدار 1.18.2 أو أحدث)، واقرأه من إعدادات تطبيقك أنت: راجع الجزء 3. ومن دون المفتاح تُرفض <code>validate()</code>.
    أما الإصدارات الأقدم فتقرأ فقط ملف <code>licenpro.settings.json</code> <strong>في مجلد البرنامج الذي يشغّل الكود</strong>: بجوار <code>python.exe</code> أثناء التطوير، أو بجوار ملف <code>.exe</code> الخاص بك إذا حزّمت التطبيق. ولا يُقرأ الملف الموضوع بجوار السكربت.
  </p>
  <pre><code>{
  "LicensingSecrets": {
    "ApiKey": "paste your API key here"
  }
}</code></pre>
  <p>لمعرفة المجلد المقصود: <code>python -c "import sys, os; print(os.path.dirname(getattr(sys, '_base_executable', sys.executable)))"</code>. وفي البيئة الافتراضية (virtual environment) يكون هذا مجلد تثبيت Python الرئيسي، لا <code>venv\\Scripts</code>.</p>

  <h2>2. التحقق من ترخيص</h2>
  <p>استخدم العميل داخل كتلة <code>with</code>. الخروج من الكتلة يُنهي جلسة الترخيص، مثل <code>Using</code> في VB.NET أو <code>using</code> في <bdi>C#</bdi>.</p>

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
    تُجري <code>validate()</code> الفحص الكامل: الملف الموقّع، والخادم، والتفعيل، والجلسة عندما يتطلبها الترخيص.
    رفض الترخيص نتيجةٌ تكون فيها <code>is_valid</code> مساوية لـ <code>False</code>، وليس استثناءً. قيمة <code>result.status</code> واحدة من <code>Valid</code> و<code>MissingInput</code> و<code>WrongFileType</code> و<code>InvalidFormat</code> و<code>SignatureMismatch</code> و<code>ValidationFailed</code> و<code>Expired</code> و<code>Revoked</code> و<code>DeviceBlocked</code> و<code>WrongLicenseType</code> و<code>CredentialsMismatch</code> و<code>PublicKeyNotConfigured</code> و<code>CheckInRequired</code> و<code>HardwareMismatch</code> و<code>BindingPending</code> و<code>BindingRejected</code>، وتكون <code>result.license</code> مساوية لـ <code>None</code> عند فشل التحقق.
  </p>
  <p>عندما يتعذّر الوصول إلى الخادم، يبقى ترخيص Online من نوع <bdi>Perpetual</bdi> أو <bdi>Trial</bdi> أو <bdi>Subscription</bdi> أو <bdi>Node-Locked</bdi> بالحالة <code>Valid</code> خلال <a href="/sdk/offline-grace#online-days" class="doc-inline-link">الأيام التي تسمح بها</a>. وعندها تحمل <code>result.offline_grace_ends_utc</code> نهاية هذه الأيام؛ وإلا فقيمتها <code>None</code>.</p>
  <p>لترخيص Offline، تفحص <code>validate_offline()</code> التوقيع والقواعد المحلية دون الخادم (يحتاج ترخيص Node-Locked إلى الخادم مرة واحدة على كل جهاز مع ذلك):</p>

  <pre><code>result = client.validate_offline()</code></pre>

  <h2>3. الخيارات</h2>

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
    يقبل <code>expected_license_type</code> القيم <code>Perpetual</code> و<code>Trial</code> و<code>Subscription</code> و<code>NodeLocked</code> و<code>Floating</code> و<code>Concurrent</code> و<code>MeteredToken</code> (Credit-Based) و<code>MeteredCount</code> (Usage-Based).
    مع <code>enable_logging=True</code> يكتب SDK ملفات السجل في مجلد <code>Logs</code> داخل المجلد نفسه الذي فيه ملف الإعدادات (الجزء 1 من هذه الصفحة) ويرسل الأخطاء إلى الخادم.
  </p>

  <h2>4. التطبيقات طويلة التشغيل</h2>
  <p>
    يحتفظ تطبيق سطح المكتب أو الخادم بعميل واحد طوال عمره ويغلقه عند الخروج. استخدم عميلاً واحداً في كل مرة داخل العملية، كما في <bdi>.NET</bdi>.
    تنتظر <code>validate()</code> حتى ينتهي SDK من عمله، بما في ذلك الاتصال بالشبكة: في تطبيقات الواجهة الرسومية استدعِها من خيط عامل (worker thread).
  </p>

  <pre><code>client = LicenseClient("license.bin", public_key=PUBLIC_KEY, license_key=LICENSE_KEY, api_key=API_KEY)
try:
    result = client.validate()
    ...  # run your application
finally:
    client.close()  # ends the license session; safe to call more than once</code></pre>

  <h3>مثال PyQt5</h3>
  <p>شغّل <code>validate()</code> في <code>QThread</code> وأرجع النتيجة إلى الواجهة عبر signal، ولا تعدّل عناصر Qt إلا من خيط الواجهة.</p>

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

  <h2>5. الميزات وتفاصيل الترخيص</h2>

  <pre><code>features = client.features        # empty until a validation succeeds
features.is_enabled("Premium")    # False when the feature is missing
features.get("MaxUsers", 1)       # numbers, strings, ISO 8601 dates, Base64 for bytes
"Edition" in features
features.as_dict()</code></pre>

  <p>تحتوي <code>result.license</code> أيضاً على <code>type</code> و<code>license_key</code> و<code>issuer</code> و<code>issued_on</code> و<code>expiration_date</code> (قيمة <code>datetime</code>، أو <code>None</code> عندما لا ينتهي الترخيص) و<code>assigned_release_version</code> و<code>requires_online_validation</code> و<code>features</code>.</p>

  <h2>6. الأخطاء</h2>
  <p>يُرفع <code>LicenProError</code> فقط عند سوء الاستخدام أو الأعطال غير المتوقعة: عميل مُغلق (<code>Closed</code>)، أو خيارات غير صالحة (<code>InvalidArgument</code>)، أو مكتبة أصلية مفقودة (<code>NativeLibraryMissing</code>)، أو خطأ غير متوقع داخل SDK (<code>Exception</code>)، أو تقرير استخدام تعذّر إرساله (القسم 8). ويحتوي على <code>code</code> و<code>message</code>.</p>

  <pre><code>from licenpro import LicenseClient, LicenProError

try:
    with LicenseClient("license.bin", public_key=PUBLIC_KEY, license_key=LICENSE_KEY, api_key=API_KEY) as client:
        result = client.validate()
except LicenProError as error:
    print(error.code, error.message)   # for example NativeLibraryMissing or InvalidArgument</code></pre>

  <h2>7. معرّف الجهاز وإصدار SDK</h2>

  <pre><code>import licenpro

print(licenpro.sdk_version())   # version of the LicenPro SDK inside the package
print(licenpro.hardware_id())   # the device id LicenPro reports for this machine</code></pre>

  <h2>8. الإبلاغ عن استخدام الذكاء الاصطناعي</h2>
  <p>إذا كان <a href="/sdk/usage-counter" class="doc-inline-link">عدّاد الاستخدام</a> مفعّلاً لمنتجك، وكان الخيار <strong><bdi>Let the app report usage</bdi></strong> مفعّلاً أيضاً، فأبلغ عن عدد الـ tokens في كل طلب ذكاء اصطناعي بعد نجاح <code>validate()</code>:</p>
  <pre><code>try:
    client.report_ai_usage("gpt-4o-mini", 1200, 350)   # model, input tokens, output tokens
    print(client.usage().total["totalTokens"])         # this month
except LicenProError as error:
    print(error.code, error.message)                   # offline, or app reporting is off</code></pre>

<h2>9. الرصيد (Credit-Based وUsage-Based)</h2>
  <p>من الإصدار 1.19.1 يستطيع ترخيص Credit-Based أو Usage-Based قراءة رصيده وصرف الرصيد بعد <code>validate()</code>. استخدم معرّف عملية واحداً لكل عملية واحتفظ به: إذا أرسلت المعرّف نفسه مرة أخرى، مثلاً بعد انقطاع الاتصال، فلا يُخصم مرتين أبداً.</p>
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
  <p>المزيد عن الرصيد والأسعار والباقات: تراخيص <a href="/credit-based-license" class="doc-inline-link">Credit-Based</a> و<a href="/usage-based-license" class="doc-inline-link">Usage-Based</a>.</p>

  <h2>10. Python و<bdi>.NET</bdi> جنباً إلى جنب</h2>
  <table class="doc-table">
    <thead>
      <tr><th>Python</th><th><bdi>.NET</bdi></th></tr>
    </thead>
    <tbody>
      <tr><td><code>LicenseClient(license_file, public_key, license_key, ...)</code></td><td><code>new LicenseClient(new LicenseClientOptions { ... })</code></td></tr>
      <tr><td><code>client.validate()</code>، <code>client.validate_offline()</code></td><td><code>Validate()</code>، <code>ValidateOffline()</code></td></tr>
      <tr><td><code>result.is_valid</code>، <code>status</code>، <code>error_title</code>، <code>error_message</code>، <code>license</code></td><td><code>IsValid</code>، <code>Status</code>، <code>ErrorTitle</code>، <code>ErrorMessage</code>، <code>License</code></td></tr>
      <tr><td><code>client.features.is_enabled("X")</code>، <code>client.features["X"]</code></td><td><code>FeatureManager.IsFeatureEnabled("X")</code>، <code>FeatureManager.GetFeatureInt("X")</code> …</td></tr>
      <tr><td><code>client.disconnect()</code>، <code>client.close()</code></td><td><code>DisconnectAsync()</code>، <code>DisposeAsync()</code></td></tr>
      <tr><td><code>client.report_ai_usage(...)</code>، <code>client.usage()</code></td><td><code>ReportAiUsageAsync(...)</code>، <code>GetUsageAsync()</code></td></tr>
      <tr><td><code>client.meter_balance()</code></td><td><code>client.GetBalanceAsync()</code></td></tr>
      <tr><td><code>client.meter_consume(feature, operation_id, quantity)</code></td><td><code>client.ConsumeMeterAsync(...)</code></td></tr>
      <tr><td><code>licenpro.hardware_id()</code></td><td><code>new PersistedHardwareIdentifier().GetHardwareIdentifier()</code></td></tr>
    </tbody>
  </table>

  <h2>11. غير متاح من Python بعد</h2>
  <p>
    يتطلب ما يلي حزمة <bdi>.NET</bdi> حالياً: التراخيص التجريبية وتمديدها، ونقل التراخيص، وإدارة أجهزة node-locked، وحفظ الترخيص للتشغيل التالي (احتفظ بالملف والمفتاح بنفسك)، والأحداث (فقدان الجلسة، اقتراب انتهاء الترخيص)، وأدوات السجل ومعرّفات الأجهزة المخصّصة.
    التحديث بنقرة واحدة (<code>SdkUpdateManager</code>) مخصّص لتطبيقات <bdi>.NET</bdi> فقط، وهذا مقصود.
  </p>

  <h2>12. قراءة ذات صلة</h2>
  <div class="integration-grid">
    <a href="/quick-start" class="integration-card">
      <i class="ki-outline ki-flag"></i>
      <h4>البداية السريعة</h4>
      <p>المنتج والمفاتيح وملف الترخيص: نفسها لكل اللغات</p>
    </a>
    <a href="/rsa-keys" class="integration-card">
      <i class="ki-outline ki-shield-tick"></i>
      <h4>مفاتيح RSA</h4>
      <p>من أين يأتي المفتاح العام</p>
    </a>
    <a href="/perpetual-license" class="integration-card">
      <i class="ki-outline ki-key"></i>
      <h4>نماذج التراخيص</h4>
      <p>ما يفحصه كل نوع ترخيص</p>
    </a>
  </div>` as const;
