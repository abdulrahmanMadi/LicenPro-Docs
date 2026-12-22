import { fig } from '../examples-helpers';
import { CSPROJ_PUBLIC_KEY, CSPROJ_SETTINGS, DESKTOP_STARTUP, GITIGNORE_SETTINGS, INSTALL_SDK, NEW_TEST_APP, SETTINGS_JSON, VALIDATE_PROGRAM } from '../setup-code';

/** البدء السريع: من حساب فارغ إلى ترخيص تم التحقق منه. روجعت كل خطوة على لوحة التحكم وعلى SDK 1.18.0. */
export const HTML = `<header class="help-page-header">
    <h1>البدء السريع</h1>
    <p class="lead">
      اتبع هذه الخطوات بالترتيب، من حساب جديد إلى تطبيق يتحقق من ترخيصه: أنشئ <strong>منتجاً</strong> في
      <strong>لوحة التحكم</strong>، وضع مفتاحين في مشروعك، وأنشئ <strong>ترخيصاً</strong>، ثم تحقق منه باستخدام <strong><bdi>.NET SDK</bdi></strong>.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-abstract-26"></i>
    <div>
      <span class="callout-title">أربعة أشياء يحتاج إليها تطبيقك</span>
      <p>
        <strong>المفتاح العام (Public key)</strong> — يُدمج داخل تطبيقك، ويثبت أن ملف الترخيص صادر منك.<br />
        <strong>مفتاح API</strong> — يوضع في <code>licenpro.settings.json</code> بجوار ملف exe، ويتيح لتطبيقك الاتصال بخادم LicenPro.<br />
        <strong>ملف الترخيص</strong> (<code>.bin</code>) و<strong>مفتاح الترخيص</strong> — ترسلهما إلى كل عميل.
      </p>
    </div>
  </div>

  <h2>قبل أن تبدأ</h2>
  <ul style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>حساب على LicenPro: <a href="https://www.licenpro.tech" class="doc-inline-link" target="_blank" rel="noopener noreferrer">www.licenpro.tech</a>. الخطة المجانية (Free) تكفي لهذه الصفحة.</li>
    <li>تطبيق <bdi>Windows</bdi> على <bdi>.NET Framework 4.6.2</bdi> أو أحدث، أو <bdi>.NET Core 3.1</bdi>، أو <bdi>.NET 6</bdi> حتى <bdi>.NET 10</bdi>، بنسخة <bdi>32-bit</bdi> أو <bdi>64-bit</bdi> (<code>LicenPro.SDK</code> الإصدار 1.19.0 أو أحدث؛ الإصدارات الأقدم تحتاج <bdi>.NET 8</bdi>). راجع <a href="/sdk/dotnet#frameworks" class="doc-inline-link">إصدارات .NET المدعومة و<bdi>32-bit</bdi> و<bdi>64-bit</bdi></a>.</li>
  </ul>

  <h2>1. أنشئ حسابك</h2>
  <p>
    أنشئ حساباً على <a href="https://www.licenpro.tech" class="doc-inline-link" target="_blank" rel="noopener noreferrer">www.licenpro.tech</a> ببريدك الإلكتروني أو عبر Google أو Microsoft. خانة <strong>Institution</strong> في النموذج اختيارية، ولا تفعل سوى حفظ اسم شركة. إذا استخدمت بريداً وكلمة مرور، فافتح رسالة التأكيد
    وانقر الرابط الذي فيها: يُرفض تسجيل الدخول قبل ذلك. وهذا الرابط يسجّل دخولك أيضاً.
  </p>
  <p><strong>هل تعمل مع فريق؟</strong> أنشئ أيضاً <strong>مؤسسة</strong>: <a href="/first-organization" class="doc-inline-link">أنشئ مؤسستك الأولى</a>. هذا اختياري، ويمكنك فعله لاحقاً. تعمل المنتجات والتراخيص وتطبيقك من دونها.</p>

  <h2>2. أنشئ منتجك</h2>
  <p><strong>المنتج</strong> هو التطبيق الذي ترخّصه. من الشريط الجانبي افتح <strong>Products</strong> وانقر <strong>Create</strong>.</p>
  <ul style="margin: 0.5rem 0 1rem 1.25rem;">
    <li><strong>Product Name</strong> — اسم تطبيقك. يجب أن يكون فريداً في LicenPro كله: إذا كان الاسم مستخدماً، فأضف إليه اسم شركتك.</li>
    <li><strong>Initial Version</strong> — إصدارك الأول، مثل <code>1.0.0</code>، ومعه <strong>Release Level</strong> (اختر Stable للإصدار العادي).</li>
    <li>إذا كانت لديك مؤسسة، فسيعرض النموذج أيضاً <strong>Add to institution</strong> (اختياري).</li>
  </ul>
  <p>انقر <strong>Create Product</strong>: يظهر المنتج في القائمة. تُنشأ معه مفاتيح التوقيع الخاصة به (RSA)، ولا تحتاج إلى توليد أي شيء.</p>
  <p>الشرح الكامل: <a href="/first-product" class="doc-inline-link">أنشئ منتجك الأول</a>.</p>

  <h2 id="public-key">3. ضع المفتاح العام داخل تطبيقك</h2>
  <p>جرّب ذلك أولاً في تطبيق اختبار صغير. افتح نافذة الأوامر (terminal) وأنشئ واحداً:</p>
  ${NEW_TEST_APP}
  <p>نفّذ الخطوات 3 و4 و6 في هذا المجلد. وبعد ذلك تفعل الشيء نفسه في تطبيقك الحقيقي.</p>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>افتح منتجك، ثم <strong>Settings</strong>، وانتقل إلى <strong>License signing keys (RSA)</strong>.</li>
    <li>تحت <strong>Build into your app</strong> انسخ <strong>Public key (Base64)</strong>.</li>
    <li>في مجلد المشروع، بجوار ملف <code>.csproj</code>، أنشئ ملفاً نصياً باسم <code>LicenPro.PublicKey.txt</code> والصق المفتاح فيه.</li>
    <li>أضف الملف إلى <code>.csproj</code> كمورد مدمج (embedded resource):</li>
  </ol>
  ${CSPROJ_PUBLIC_KEY}
  ${fig('product-keys-build-into-app.png', 'Product Settings، قسم License signing keys (RSA): جزء Build into your app وفيه المفتاح العام وزر Copy', '(1) المفتاح العام وبجواره زر <strong>Copy</strong>. المفتاح الظاهر في الصورة مجرد مثال.')}
  <p>يمكنك أيضاً وضع المفتاح في الكود عبر <code>LicenseClientOptions.PublicKey</code>. وفي اللوحة نفسها ملف جاهز للغات <bdi>C#</bdi> و<bdi>VB.NET</bdi> و<bdi>Python</bdi> و<bdi>C++</bdi> و<bdi>Java</bdi>.</p>
  <div class="help-callout warning">
    <i class="ki-outline ki-shield"></i>
    <div>
      <span class="callout-title">من المفيد أن تعرف</span>
      <p>
        لا تضع المفتاح العام في <code>licenpro.settings.json</code> ولا في ملف نصي بجوار exe: يتجاهله SDK هناك، ويعرض تطبيقك الرسالة <strong>Public Key Not Configured</strong>.
        تُنشأ المفاتيح مرة واحدة، ولا يوجد Regenerate في لوحة التحكم: فالتطبيقات المبنية بمفتاح قديم ترفض ملفات الترخيص الجديدة. وإذا لزم استبدالها يومًا فدعم LicenPro يفعل ذلك معك. المفتاح العام ليس سراً؛ أما المفتاح الخاص فيبقى على الخادم.
      </p>
    </div>
  </div>

  <h2 id="api-key">4. أنشئ مفتاح API وضعه بجوار تطبيقك</h2>
  <p>يحتاج تطبيقك إلى مفتاح API لتفعيل الترخيص. من دونه يُرفض التفعيل الأول.</p>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>من الشريط الجانبي افتح <strong>Settings</strong>، ثم <strong>API keys</strong>، وانقر <strong>Generate API Key</strong>.</li>
    <li>اكتب له اسماً في <strong>Name</strong>، مثل اسم تطبيقك. اترك <strong>Expiration Date</strong> فارغاً: فعندما تنتهي صلاحية المفتاح يُرفض كل تطبيق يستخدمه عند فحصه التالي عبر الإنترنت.</li>
    <li>انقر <strong>Generate Key</strong> وانسخ المفتاح. يظهر مرة واحدة فقط.</li>
    <li>بجوار ملف <code>.csproj</code>، أنشئ ملفاً باسم <code>licenpro.settings.json</code> وضع مفتاحك فيه:</li>
  </ol>
  ${SETTINGS_JSON}
  <ol start="5" style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>اجعل الملف يُنسخ إلى مجلد الإخراج، ليكون بجوار ملف exe:</li>
  </ol>
  ${CSPROJ_SETTINGS}
  <ol start="6" style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>لا ترفع الملف إلى git. أضف هذا السطر إلى <code>.gitignore</code>:</li>
  </ol>
  ${GITIGNORE_SETTINGS}
  ${fig('account-generate-api-key.png', 'نافذة Generate API Key: الاسم والوصف وتاريخ الانتهاء', 'نافذة <strong>Generate API Key</strong>: (1) الاسم، (2) اترك التاريخ فارغاً، (3) <strong>Generate Key</strong>.')}
  <p>مفتاح API واحد يعمل مع كل المنتجات التي يديرها حسابك. ضع الملف في برنامج التثبيت أيضاً: يحتاج إليه التطبيق على جهاز عميلك.
  يستطيع العميل فتح هذا الملف، وهذا متوقع: فبالمفتاح وحده لا يمكن لأحد دخول لوحة التحكم الخاصة بك أو إنشاء تراخيص (الاستثناء الوحيد: إذا فعّلت <strong>Self-service trials</strong>، فيستطيع التطبيق أن يبدأ به فترة تجريبية).
  وإذا كان لديك ملف <code>appsettings.json</code>، فيمكنك وضع جزء <code>LicensingSecrets</code> نفسه فيه بدلاً من ذلك.</p>

  <h3 id="api-key-messages">إذا رفض التطبيق مفتاح API</h3>
  <table class="doc-table">
    <thead><tr><th>الرسالة</th><th>السبب</th><th>ما عليك فعله</th></tr></thead>
    <tbody>
      <tr><td><code>Missing API key</code></td><td>لم يجد التطبيق مفتاحاً: ملف <code>licenpro.settings.json</code> ليس بجوار exe، أو <code>ApiKey</code> فارغ أو خارج <code>LicensingSecrets</code> (قسم <code>LicenPro</code> لا يصلح للمفتاح)، أو صيغة JSON غير سليمة.</td><td>انظر في المجلد الذي فيه exe (مثل <code>bin\\Debug\\net8.0</code>)، وافتح الملف وقارنه بالمثال أعلاه.</td></tr>
      <tr><td><code>Invalid API key</code></td><td>المفتاح خاطئ أو أُلغي، أو ما زال نص المثال في الملف.</td><td>أنشئ مفتاحاً جديداً والصقه من جديد.</td></tr>
      <tr><td><code>API key expired</code></td><td>كان للمفتاح تاريخ انتهاء.</td><td>أنشئ مفتاحاً بلا تاريخ وأرسل الملف الجديد إلى عملائك.</td></tr>
      <tr><td><code>This API key does not belong to the product of this license.</code></td><td>أُنشئ المفتاح من حساب لا يدير هذا المنتج.</td><td>أنشئ المفتاح من الحساب المالك للمنتج.</td></tr>
    </tbody>
  </table>

  <h2>5. أنشئ ترخيصاً ونزّل ملفه</h2>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>افتح منتجك، ثم <strong>Licenses</strong>، وانقر <strong>New License</strong>.</li>
    <li>اختر نوع الترخيص. النوع <strong>Perpetual</strong> أو <strong>Trial</strong> مناسب لأول تجربة، وكلاهما متاح في الخطة المجانية. الأنواع الأخرى تحتاج إلى خطة Pro. انقر <strong>Next</strong>.</li>
    <li>اترك <strong>Online</strong> كما هو وانقر <strong>Next</strong>.</li>
    <li>اختر <strong>Software Release</strong>، واكتب <strong>License Name</strong>، وانقر <strong>Next</strong>.</li>
    <li>انقر <strong>Generate License</strong>.</li>
    <li>انقر <strong>Copy</strong> بجوار مفتاح الترخيص، ثم <strong>Download license file</strong>. تحصل على ملف ينتهي اسمه بـ <code>_license.bin</code>. وتجد الاثنين لاحقاً في صفحة الترخيص أيضاً.</li>
  </ol>
  <p>أرسل الملف ومفتاح الترخيص إلى عميلك. لا يحتاج العملاء أبداً إلى المفتاح العام ولا إلى مفتاح API.</p>
  <p>خطوة بخطوة: <a href="/first-license" class="doc-inline-link">أنشئ ترخيصك الأول</a>. ولمعرفة أي نوع تختار: <a href="/perpetual-license" class="doc-inline-link">نماذج الترخيص</a> في الشريط الجانبي.</p>

  <h2 id="validate">6. تحقق من الترخيص في تطبيقك</h2>
  <p>في مجلد تطبيق الاختبار، ثبّت SDK:</p>
  ${INSTALL_SDK}
  <p>استبدل كل ما في <code>Program.cs</code> بهذا الكود، وضع فيه مسار ملفك ومفتاح الترخيص، ثم شغّله بالأمر <code>dotnet run</code>:</p>
  ${VALIDATE_PROGRAM}
  <p>
    شغّله والإنترنت متصل. يكتب SDK أولاً بضعة أسطر من السجل (log)؛ ويجب أن يكون السطر الأخير <code>Licensed: Perpetual</code> (أو النوع الذي اخترته). ويظهر الجهاز في لوحة التحكم تحت <strong>Activations</strong>.
    إذا رُفض الترخيص فالرسالة تذكر السبب: راجع الجدول في الخطوة 4، أو <a href="/first-license#problems" class="doc-inline-link">مشكلات أثناء الاختبار</a>.
  </p>

  <h2>7. أضفه إلى تطبيق سطح مكتب</h2>
  <p>
    استدعِ <code>SdkBootstrap.OnApplicationStartup()</code> مرة واحدة، قبل أن تُفتح أول نافذة. فهو يقرأ ملف الإعدادات ويكمل أي
    <a href="/sdk/auto-updates" class="doc-inline-link">تحديث</a> معلّق. هذا ملف <code>Program.cs</code> لتطبيق WinForms؛ أما WPF فراجع <a href="/sdk/wpf" class="doc-inline-link">صفحة WPF</a>.
  </p>
  ${DESKTOP_STARTUP}
  <p>
    بعد ذلك أنشئ <code>LicenseClient</code> واحداً، ودع العميل يختار ملف الترخيص ويكتب مفتاح الترخيص، ثم استدعِ <code>ValidateAsync</code>.
    ولكي لا يكتب العميل المفتاح عند كل تشغيل، تحقق باستخدام <code>LicenseClient.ValidateAndCacheAsync</code>، فهو يحتفظ أيضاً بنسخة على الجهاز، ثم استدعِ
    <code>LicenseClient.TryAutoValidateAsync</code> عند التشغيل التالي.
  </p>
  <div id="install-folder" class="help-callout info">
    <i class="ki-outline ki-folder"></i>
    <div>
      <span class="callout-title">أين تثبّت تطبيقك</span>
      <p>الأفضل: مجلد يستطيع العميل الكتابة فيه، مثل <code>%LocalAppData%\\Programs\\MyApp</code>. عندها لا تحتاج التحديثات إلى إذن المسؤول. يحتفظ SDK بمجلد <code>Logs</code> وبنسخته من الترخيص بجوار ملف exe.</p>
      <p>يعمل <code>Program Files</code> أيضاً (SDK 1.18.1 أو أحدث): يحتفظ SDK بهذه الملفات في <code>%LocalAppData%\\LicenPro\\MyApp</code>. مع SDK 1.20.1 أو أقدم، لا تشغّل التطبيق هناك بصلاحيات المسؤول أبداً، مثلاً في نهاية برنامج التثبيت. فسيُحفظ الترخيص بجوار ملف exe، ولن يستطيع المستخدم العادي فتحه لاحقاً.</p>
    </div>
  </div>
  <p>
    التالي: <a href="/sdk/winforms" class="doc-inline-link">WinForms</a> · <a href="/sdk/wpf" class="doc-inline-link">WPF</a> · <a href="/sdk/dotnet" class="doc-inline-link"><bdi>.NET SDK</bdi></a> ·
    <a href="/sdk/configuration" class="doc-inline-link">الإعداد</a> · <a href="/sdk/license-client" class="doc-inline-link">دورة حياة LicenseClient</a> · <a href="/sdk/vbnet" class="doc-inline-link">VB.NET</a> · <a href="/sdk/python" class="doc-inline-link">Python</a>.
  </p>
  <p>ما يحدث عندما يتحقق تطبيقك من ترخيص <strong>Online</strong>:</p>`;
