/** Windows code signing for vendors: LicenPro checks licenses, not who made the .exe. */
export const HTML = `<header class="help-page-header">
    <h1>وقّع تطبيقك (Windows)</h1>
    <p class="lead">
      يتحقق LicenPro من التراخيص، لا ممن صنع ملف <code>.exe</code>. هذا يقرره Windows من توقيع الكود (code signing) الذي تضيفه أنت.
      ومن دونه يرى عملاؤك تحذيراً، أو حظراً، في أول مرة يشغّلون فيها تطبيقك.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">LicenPro لا يوقّع تطبيقك</span>
      <p>توقيع الكود يخبر Windows أن التطبيق منك وأنه لم يُعدَّل. ويجب أن تكون الشهادة باسمك أو باسم شركتك، لذلك لا يستطيع LicenPro التوقيع عنك.</p>
    </div>
  </div>

  <h2>1. لماذا يحذّر Windows</h2>
  <ul>
    <li><strong><bdi>SmartScreen</bdi></strong> (<bdi>Microsoft Defender</bdi>): ملف <code>.exe</code> غير موقّع أو جديد نُزّل من الإنترنت يُظهر <em><bdi>Windows protected your PC</bdi></em>. التوقيع يعطي تطبيقك ناشراً معروفاً، ويختفي التحذير كلما بنى التطبيق سمعة، أي كلما شغّله أشخاص أكثر بأمان. ومنذ 2024 لم تعد شهادة EV تتخطى ذلك: شهادتا OV وEV تبنيان السمعة بالطريقة نفسها.</li>
    <li><strong><bdi>Smart App Control</bdi></strong> (<bdi>Windows 11</bdi>): يحظر التطبيقات غير المعروفة وغير الموقّعة. والتطبيق المحظور ليس له زر <em><bdi>Run anyway</bdi></em>. أما التوقيع من جهة إصدار شهادات موثوقة فيسمح للتطبيق بالعمل حتى إن لم يكن Windows يعرف عنه شيئاً بعد.</li>
  </ul>

  <h2>2. احصل على شهادة</h2>
  <table class="doc-table">
    <thead><tr><th>الخيار</th><th>لمن</th><th>من المفيد أن تعرف</th></tr></thead>
    <tbody>
      <tr><td>شهادة توقيع كود <strong>OV</strong></td><td>الشركات والمطورون الأفراد، من جهة إصدار شهادات (مثل DigiCert أو Sectigo أو GlobalSign)</td><td>تتحقق الجهة من هويتك. ويُحفظ المفتاح الخاص على مفتاح أجهزة (token) أو في خدمة مفاتيح سحابية.</td></tr>
      <tr><td>شهادة توقيع كود <strong>EV</strong></td><td>الشركات</td><td>تحقق أدق من الهوية. ولم تعد تتخطى سمعة <bdi>SmartScreen</bdi>.</td></tr>
      <tr><td><strong><bdi>Microsoft Artifact Signing</bdi></strong><br>اسمها السابق: <bdi>Trusted Signing</bdi></td><td>المؤسسات في الولايات المتحدة وكندا والاتحاد الأوروبي والمملكة المتحدة؛ والمطورون الأفراد في الولايات المتحدة وكندا</td><td>خدمة Azure شهرية، دون مفتاح أجهزة تحتفظ به. راجع قائمة الدول الحالية لدى Microsoft قبل أن تختارها.</td></tr>
    </tbody>
  </table>

  <h2>3. وقّع ملف ‎.exe</h2>
  <p>وقّع بعد البناء و<strong>قبل</strong> ضغط حزمة الإصدار، حتى تكون الملفات داخل zip هي الموقّعة. ووقّع ملفات DLL الخاصة بك أيضاً.</p>
  <pre><code>signtool sign /fd sha256 /tr http://timestamp.digicert.com /td sha256 /n "Your Company" YourApp.exe
signtool verify /pa /v YourApp.exe</code></pre>
  <ul>
    <li><code>/fd sha256</code> — تُحسب بصمة الملف بـ SHA-256.</li>
    <li><code>/tr</code> و<code>/td sha256</code> — ختم زمني (timestamp) من خادم مزوّد شهادتك (لكل مزوّد عنوانه؛ العنوان أعلاه خاص بـ DigiCert). ومع الختم الزمني يبقى التوقيع صالحاً بعد انتهاء الشهادة.</li>
    <li><code>/n</code> — الاسم المكتوب في شهادتك. وتأتي أداة <code>signtool</code> مع Windows SDK.</li>
    <li>مع Artifact Signing، توقّع <code>signtool</code> عبر الملفات الموجودة في دليل البدء السريع لـ Artifact Signing من Microsoft (<code>/dlib</code> وملف metadata) بدلاً من <code>/n</code>.</li>
  </ul>
  <p>ثم اضغط المجلد وانشره كما في <a href="/sdk/auto-updates" class="doc-inline-link">إضافة التحديث بنقرة واحدة ← الخطوة 2</a>.</p>

  <h2>4. ما الذي يستطيع عملاؤك فعله في الأثناء</h2>
  <ul>
    <li><strong><bdi>SmartScreen</bdi></strong> (<em><bdi>Windows protected your PC</bdi></em>): انقر <strong><bdi>More info</bdi></strong> (مزيد من المعلومات)، وتحقق من اسم التطبيق والناشر، ثم انقر <strong><bdi>Run anyway</bdi></strong> (التشغيل على أي حال). فقط لتطبيق حصلوا عليه منك.</li>
    <li>إذا حظر <strong><bdi>Smart App Control</bdi></strong> التطبيق: لا يوجد زر للسماح بتطبيق واحد. الحل هو تطبيق موقّع؛ وحتى ذلك الحين لا يمكن تشغيل التطبيق على ذلك الجهاز. لا تطلب من العملاء إيقاف حماية Windows.</li>
  </ul>

  <h2>5. التحديثات بنقرة واحدة تُفحص على حدة</h2>
  <div class="help-callout success">
    <i class="ki-outline ki-shield-tick"></i>
    <div>
      <span class="callout-title">الـ SDK يفحص كل حزمة تحديث</span>
      <p>قبل تثبيت أي تحديث، يفحص LicenPro SDK حجم الحزمة وبصمة SHA-256 وتوقيع منتجك (<a href="/sdk/auto-updates" class="doc-inline-link">التحديث بنقرة واحدة</a>). هذا يحمي التحديث من التعديل في الطريق. لكنه ليس توقيع كود Windows: ما زال Windows يحكم على ملف <code>.exe</code> الجديد بتوقيعه هو، فوقّع كل إصدار قبل ضغطه.</p>
    </div>
  </div>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>انظر أيضاً</h2>
    <div class="integration-grid">
      <a href="/sdk/auto-updates" class="integration-card"><i class="ki-outline ki-cloud-download"></i><h4>التحديث بنقرة واحدة</h4><p>انشر إصداراً جديداً</p></a>
      <a href="/sdk/dotnet" class="integration-card"><i class="ki-outline ki-microsoft"></i><h4>‎.NET SDK</h4><p>أضف الترخيص إلى تطبيقك</p></a>
      <a href="/sdk/downloads" class="integration-card"><i class="ki-outline ki-folder-down"></i><h4><bdi>C++</bdi> والتنزيلات</h4><p>الـ SDK الأصلي</p></a>
    </div>
  </section>
`;
