import { NATIVE_VERSION, nativeDownloadsTable } from '../downloads-data';

/** Downloads of the native SDK (Python, C++, Java); the files are served by this site. */
export const HTML = `<header class="help-page-header">
    <h1>SDK الأصلي (<bdi>C++</bdi> وJava): التنزيلات</h1>
    <p class="lead">
      LicenPro SDK مترجَماً إلى مكتبة أصلية، مع واجهات جاهزة لـ Python و<bdi>C++</bdi> وJava. هو كود الترخيص نفسه الموجود في
      .NET SDK، لذا تعمل ملفات الترخيص والمفاتيح ومعرّفات الأجهزة بالطريقة نفسها. ولا يحتاج عملاؤك إلى بيئة تشغيل .NET.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">تستخدم C# أو VB.NET أو Python؟</span>
      <p>لا تحتاج إلى هذه الملفات: ثبّت حزمة NuGet <code>LicenPro.SDK</code> (راجع <a href="/sdk/dotnet" class="doc-inline-link"><bdi>.NET SDK</bdi></a>). ومستخدمو Python يكتبون عادةً <code>pip install licenpro</code> (راجع <a href="/sdk/python" class="doc-inline-link">دليل Python</a>)؛ أما الملف المضغوط فللتثبيت من دون إنترنت أو للاحتفاظ بنسخة داخل مشروعك.</p>
    </div>
  </div>

  <h2>1. التنزيل</h2>
  <p>الإصدار <strong>${NATIVE_VERSION}</strong>. اختر الملف المناسب للجهاز الذي يعمل عليه تطبيقك.</p>
  ${nativeDownloadsTable({ platform: 'النظام', file: 'الملف', size: 'الحجم', sha: 'SHA-256' })}

  <h2>2. تحقّق من الملف</h2>
  <p>قارن <bdi>SHA-256</bdi> للملف بالجدول أعلاه:</p>
  <pre><code># Windows (PowerShell)
Get-FileHash .\\licenpro-native-${NATIVE_VERSION}-win-x64.zip -Algorithm SHA256

# Linux
sha256sum licenpro-native-${NATIVE_VERSION}-linux-x64.zip

# macOS
shasum -a 256 licenpro-native-${NATIVE_VERSION}-osx-arm64.zip</code></pre>
  <p>ثم فكّ الضغط. في المجلد ملف <code>SHA256SUMS</code> فيه <bdi>SHA-256</bdi> لكل ملف بداخله. على Linux أو macOS، أو في <bdi>Git Bash</bdi> على Windows، افحصها كلها مرة واحدة:</p>
  <pre><code>cd licenpro-native-${NATIVE_VERSION}-linux-x64
sha256sum -c SHA256SUMS</code></pre>

  <h2>3. ماذا بداخله</h2>
  <table class="doc-table">
    <thead><tr><th>المجلد</th><th>ما هو</th></tr></thead>
    <tbody>
      <tr><td><code>lib/</code></td><td>المكتبة الأصلية (<code>licenpro.dll</code> أو <code>licenpro.so</code> أو <code>licenpro.dylib</code>) وجسر Java (<code>licenpro_jni.dll</code> أو <code>liblicenpro_jni.so</code> أو <code>liblicenpro_jni.dylib</code>).</td></tr>
      <tr><td><code>python/licenpro/</code></td><td>حزمة Python، والمكتبة الأصلية موجودة بداخلها في <code>python/licenpro/native/</code>.</td></tr>
      <tr><td><code>java/licenpro.jar</code></td><td>واجهة Java (Java 8 وما بعده). تحتاج إلى ملفَّي <code>lib/</code> كليهما.</td></tr>
      <tr><td><code>cpp/licenpro.hpp</code>، <code>cpp/licenpro.h</code></td><td>واجهة <bdi>C++17</bdi> (ملف رأس فقط)، وواجهة C البسيطة.</td></tr>
      <tr><td><code>README.md</code>، <code>LICENSE.md</code>، <code>SHA256SUMS</code></td><td>تعليمات مختصرة، وشروط الترخيص، و<bdi>SHA-256</bdi> لكل ملف.</td></tr>
    </tbody>
  </table>

  <h2>4. قبل أن تبدأ</h2>
  <ol>
    <li><strong>المفتاح العام لمنتجك.</strong> في لوحة التحكم: <strong><bdi>Products → your product → Settings → License signing keys (RSA) → Build into your app</bdi></strong>. تعطيك المفتاح في ملف لـ Python أو <bdi>C++</bdi> أو Java (<code>LicenProProduct.py</code>، <code>.h</code>، <code>.java</code>). ادمجه في تطبيقك؛ لا يكتبه عملاؤك أبداً.</li>
    <li><strong>مفتاح API الخاص بك.</strong> <strong><bdi>Settings → API keys</bdi></strong> (<a href="/quick-start#api-key" class="doc-inline-link">طريقة إنشائه</a>). مرّره في خيارات العميل: <code>api_key=</code> في Python، و<code>apiKey</code> في <bdi>C++</bdi> وJava. ملف <code>licenpro.settings.json</code> بجوار <code>python.exe</code> أو <code>java.exe</code> لا يخص تطبيقك. احفظ المفتاح في إعدادات تطبيقك، لا في كود تنشره.</li>
  </ol>

  <h2>5. الاستخدام</h2>
  <ul>
    <li><strong>Python</strong> — عادةً <code>pip install licenpro</code>. ومن دون إنترنت انسخ <code>python/licenpro</code> إلى مشروعك (أو إلى <code>PYTHONPATH</code>). ثم اتبع <a href="/sdk/python" class="doc-inline-link">دليل Python</a>.</li>
    <li><strong><bdi>C++</bdi></strong> — أضف <code>cpp/</code> إلى مسار ملفات الرأس، ووزّع <code>lib/licenpro.dll</code> (<code>.so</code>، <code>.dylib</code>) بجوار برنامجك. وفي <code>README.md</code> داخل الملف المضغوط مثال قصير.</li>
    <li><strong>Java</strong> — ضع <code>java/licenpro.jar</code> في <bdi>class path</bdi>، ووزّع ملفَّي <code>lib/</code> في مجلد واحد، وحمّلهما بـ <code>LicenseClient.loadLibraries(new File("lib"))</code>. راجع <a href="/sdk/java" class="doc-inline-link">صفحة Java</a>.</li>
  </ul>

  <h2 id="calls">6. الدوال المتاحة</h2>
  <p>للواجهات الثلاث الدوال نفسها، بعد إنشاء العميل كما في مثالها:</p>
  <table class="doc-table">
    <thead><tr><th>ماذا تفعل</th><th><bdi>C++</bdi> وJava</th><th>Python</th></tr></thead>
    <tbody>
      <tr><td>فحص كامل: ملف الترخيص والخادم والتفعيل والجلسة</td><td><code>validate()</code></td><td><code>validate()</code></td></tr>
      <tr><td>فحص التوقيع والفحوص المحلية فقط</td><td><code>validateOffline()</code></td><td><code>validate_offline()</code></td></tr>
      <tr><td>ميزات الترخيص بعد التحقق منه</td><td><code>features()</code></td><td><code>features()</code></td></tr>
      <tr><td>إرسال توكنات طلب ذكاء اصطناعي واحد</td><td><code>reportAiUsage(model, input, output)</code></td><td><code>report_ai_usage(model, input, output)</code></td></tr>
      <tr><td>استهلاك هذا الترخيص في الشهر الحالي</td><td><code>usage()</code></td><td><code>usage()</code></td></tr>
      <tr><td>رصيد الاعتمادات والخطة (1.19.1)</td><td><code>meterBalance()</code></td><td><code>meter_balance()</code></td></tr>
      <tr><td>خصم اعتمادات لعملية واحدة (1.19.1)</td><td><code>meterConsume(feature, operationId, quantity)</code></td><td><code>meter_consume(feature, operation_id, quantity)</code></td></tr>
      <tr><td>إلى متى يعمل ترخيص Online دون إنترنت (1.20.1)</td><td><code>result.offlineGraceEndsUtc</code></td><td><code>result.offline_grace_ends_utc</code></td></tr>
      <tr><td>إنهاء الجلسة، فيتحرر مقعد Concurrent أو Floating</td><td><code>disconnect()</code></td><td><code>disconnect()</code></td></tr>
    </tbody>
  </table>
  <p>وبلغة C يحتوي <code>cpp/licenpro.h</code> على الدوال نفسها باسم <code>lp_client_validate</code> و<code>lp_client_meter_balance</code> و<code>lp_client_meter_consume</code> وهكذا؛ وكل دالة تُرجع نص JSON تحرّره بـ <code>lp_free</code>.</p>

  <h3 id="credits">الاعتمادات (الإصدار 1.19.1)</h3>
  <p>يستطيع ترخيص Credit-Based أو Usage-Based قراءة رصيده وخصم الاعتمادات بعد <code>validate()</code>. في <bdi>C++</bdi> وJava يكون <code>operationId</code> مطلوباً: أنشئ معرّفاً لكل عملية واحتفظ به، لأن المعرّف نفسه لا يُخصم مرتين، فإعادة المحاولة بعد انقطاع الاتصال آمنة. أما Python فتُنشئه لك إن تركته (راجع <a href="/sdk/python" class="doc-inline-link">دليل Python</a>).</p>
  <p><strong><bdi>C++</bdi></strong></p>
  <pre><code>licenpro::MeterBalance balance = client.meterBalance();
if (balance.success &amp;&amp; balance.isLowBalance) {
    // ask the customer to top up
}

std::string operationId = "export-" + jobId;   // one id per operation: keep it to retry
licenpro::MeterConsumeResult result = client.meterConsume("ExportPdf", operationId, 1);
if (result.success) {
    std::cout &lt;&lt; "Cost: " &lt;&lt; result.costApplied &lt;&lt; ", left: " &lt;&lt; result.balance &lt;&lt; std::endl;
} else if (result.isInsufficientBalance) {
    std::cout &lt;&lt; result.message &lt;&lt; std::endl;   // not enough credits: nothing was charged
} else {
    std::cout &lt;&lt; result.message &lt;&lt; std::endl;   // try again later with the SAME operationId
}</code></pre>
  <p><strong>Java</strong></p>
  <pre><code>LicenseClient.MeterBalance balance = client.meterBalance();
if (balance.success &amp;&amp; balance.isLowBalance) {
    // ask the customer to top up
}

String operationId = "export-" + java.util.UUID.randomUUID();   // one id per operation: keep it to retry
LicenseClient.MeterConsumeResult result = client.meterConsume("ExportPdf", operationId, 1);
if (result.success) {
    System.out.println("Cost: " + result.costApplied + ", left: " + result.balance);
} else if (result.isInsufficientBalance) {
    System.out.println(result.message);   // not enough credits: nothing was charged
} else {
    System.out.println(result.message);   // try again later with the SAME operationId
}</code></pre>
  <p>عدم كفاية الرصيد ليس خطأً: تكون <code>success</code> بقيمة false وتوضح <code>message</code> السبب. أما الاستدعاء الخاطئ، مثل <code>operationId</code> فارغ، فيرمي <code>LicenProError</code> في <bdi>C++</bdi> و<code>LicenProException</code> في Java.</p>
  <p>المزيد عن الاعتمادات والأسعار والخطط: تراخيص <a href="/credit-based-license" class="doc-inline-link">Credit-Based</a> و<a href="/usage-based-license" class="doc-inline-link">Usage-Based</a>.</p>

  <h2>7. الحدود</h2>
  <ul>
    <li><strong><bdi>64-bit</bdi> فقط.</strong> لا توجد مكتبة أصلية <bdi>32-bit</bdi>: لا يستطيع برنامج Python أو Java أو <bdi>C++</bdi> بنسخة <bdi>32-bit</bdi> تحميلها.</li>
    <li><strong>macOS على معالجات Intel</strong> لم يُبنَ بعد؛ يوجد Apple Silicon فقط (<bdi>arm64</bdi>).</li>
    <li>التحديث بنقرة واحدة (<code>SdkUpdateManager</code>) لتطبيقات .NET فقط.</li>
  </ul>

  <h2>8. كيف جُرّب</h2>
  <p>كل ملف مضغوط يُبنى ويُفحص تلقائياً على نظامه: اختبارات واجهة Python، وبرنامج <bdi>C++</bdi>، وبرنامج Java. واجتاز الإصدار ${NATIVE_VERSION} هذه الاختبارات على الأنظمة الثلاثة. وجُرّب التحقق من ترخيص عبر الإنترنت مع LicenPro بلغة Python على Windows وعلى Linux (الإصدار 1.19.0). أما macOS فلم يُفحص إلا بتلك الاختبارات التلقائية.</p>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>انظر أيضاً</h2>
    <div class="integration-grid">
      <a href="/sdk/python" class="integration-card"><i class="ki-outline ki-python"></i><h4>Python</h4><p>التحقق من ترخيص من Python</p></a>
      <a href="/sdk/java" class="integration-card"><i class="ki-outline ki-coffee"></i><h4>Java</h4><p>واجهة Java</p></a>
      <a href="/sdk/dotnet#frameworks" class="integration-card"><i class="ki-outline ki-microsoft"></i><h4>.NET</h4><p>الإصدارات و<bdi>32-bit</bdi> و<bdi>64-bit</bdi></p></a>
    </div>
  </section>
`;
