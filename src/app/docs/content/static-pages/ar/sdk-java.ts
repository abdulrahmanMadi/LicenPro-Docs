export const HTML = `<header class="help-page-header">
    <h1>Java SDK (معاينة)</h1>
    <p class="lead">توجد واجهة Java تجريبية تعمل مع Java 8 وما بعده. نزّلها من صفحة <a href="/sdk/downloads" class="doc-inline-link">التنزيلات</a>: <code>java/licenpro.jar</code> وملفَّي <code>lib/</code>.</p>
  </header>

  <h2>1. كيف تعمل</h2>
  <p>
    مثل <a href="/sdk/python" class="doc-inline-link">حزمة Python</a>، واجهة Java طبقة رقيقة فوق LicenPro SDK المترجَم إلى مكتبة أصلية (<code>licenpro.dll</code>)، وتصل إليها عبر جسر JNI صغير.
    منطق الترخيص لا يُعاد كتابته لكل لغة، لذا تعمل التراخيص والتفعيلات والجلسات تماماً كما في .NET وPython. ولا تحتاج إلى بيئة تشغيل .NET.
  </p>
  <ul>
    <li><bdi>Windows x64</bdi> و<bdi>Linux x64</bdi> و<bdi>macOS Apple Silicon</bdi>. <bdi>64-bit</bdi> فقط: لا تستطيع Java بنسخة <bdi>32-bit</bdi> تحميل المكتبة الأصلية.</li>
    <li>ضع <code>licenpro.jar</code> في <bdi>class path</bdi>، ووزّع ملفَّي <code>lib/</code> في مجلد واحد، وحمّلهما بـ <code>LicenseClient.loadLibraries(new File("lib"))</code>.</li>
    <li>مرّر مفتاح API في خيارات العميل: ملف <code>licenpro.settings.json</code> بجوار <code>java.exe</code> لا يخص تطبيقك.</li>
    <li>تعطيك لوحة التحكم معرّف المنتج ومفتاحه العام في ملف <code>LicenProProduct.java</code>: <strong><bdi>Products → your product → Settings → License signing keys (RSA) → Build into your app</bdi></strong>.</li>
    <li>الاعتمادات (الإصدار 1.19.1): <code>meterBalance()</code> و<code>meterConsume(feature, operationId, quantity)</code>. قائمة الدوال ومثال الاعتمادات في صفحة <a href="/sdk/downloads#calls" class="doc-inline-link"><bdi>C++</bdi> والتنزيلات</a>.</li>
    <li>دون إنترنت (الإصدار 1.20.1): تخبرك <code>result.offlineGraceEndsUtc</code> إلى متى يستمر ترخيص Online في العمل؛ راجع <a href="/sdk/offline-grace#online-days" class="doc-inline-link">تراخيص Online دون إنترنت</a>.</li>
  </ul>

  <h2>2. المتاح اليوم</h2>
  <div class="integration-grid">
    <a href="/sdk/dotnet" class="integration-card">
      <i class="ki-outline ki-microsoft"></i>
      <h4><bdi>.NET (C#)</bdi></h4>
      <p>حزمة <code>LicenPro.SDK</code> على NuGet</p>
    </a>
    <a href="/sdk/vbnet" class="integration-card">
      <i class="ki-outline ki-code"></i>
      <h4>VB.NET</h4>
      <p>الحزمة نفسها بصياغة VB</p>
    </a>
    <a href="/sdk/python" class="integration-card">
      <i class="ki-outline ki-python"></i>
      <h4>Python</h4>
      <p>pip install licenpro</p>
    </a>
  </div>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">هل تستخدم Java؟</span>
      <p>أخبر <a href="https://www.licenpro.tech/dashboard/support" class="doc-inline-link">الدعم</a> بإصدار Java الذي تستخدمه. وتابع <a href="/changelog" class="doc-inline-link">سجل التغييرات</a> لمعرفة إصدارات SDK.</p>
    </div>
  </div>` as const;
