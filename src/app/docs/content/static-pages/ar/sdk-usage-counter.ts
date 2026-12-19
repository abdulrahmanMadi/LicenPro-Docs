import { fig, said } from '../examples-helpers';

/** دليل: عدّ توكنات الذكاء الاصطناعي وأي استخدام آخر بعدّاد الاستخدام، من خادمك أو من التطبيق نفسه (SDK 1.17). */
export const HTML = `<header class="help-page-header">
    <h1>عدّ استخدام الذكاء الاصطناعي (Usage API)</h1>
    <p class="lead">
      يحتفظ عدّاد الاستخدام بسجلّ لا يمكن التلاعب به لما يستخدمه عملاؤك، مثل توكنات كل طلب ذكاء اصطناعي في تطبيقك.
      يعدّ LicenPro ويُبلّغ فقط، ولا يسعّر ولا يحاسب: أنت تقرأ الإجماليات وتحاسب عملاءك بنفسك. ويمكن أن يأتي الاستخدام
      من خادمك أو من تطبيقك على جهاز العميل، وكلاهما يصل إلى العدّاد نفسه.
    </p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-chart-simple"></i><h4>مع أي نوع ترخيص</h4><p>يعمل بجانب كل الأنواع، لا مع Credit-Based وUsage-Based وحدهما.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>لا يمكن تعديله</h4><p>سجلّ إضافة فقط، وسلسلة hash، ونقاط تحقق يومية وكشوف شهرية موقّعة.</p></div>
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>طريقتان للإرسال</h4><p>خادمك بطلب موقّع، أو تطبيقك عبر SDK.</p></div>
  </div>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">ليس هو الرصيد</span>
      <p>لترخيص <a href="/credit-based-license">Credit-Based</a> أو <a href="/usage-based-license">Usage-Based</a> رصيد
      يخصم منه LicenPro وقد ينفد. أما عدّاد الاستخدام فلا رصيد له: إنه يسجّل ما استُخدم فقط لتحاسب عليه لاحقاً.
      ويمكن للمنتج أن يستخدم الاثنين معاً.</p>
    </div>
  </div>

  <h2>أي طريقة تختار</h2>
  <table class="doc-table">
    <thead><tr><th></th><th>خادمك (طلب موقّع)</th><th>تطبيقك (SDK)</th></tr></thead>
    <tbody>
      <tr><td>من يرسل</td><td>الخادم الخلفي لديك، بعد كل استدعاء للنموذج</td><td>التطبيق على جهاز العميل، لترخيصه هو</td></tr>
      <tr><td>المصادقة</td><td>زوج مفاتيح <bdi>Ed25519</bdi>: كل طلب موقّع، و<bdi>nonce</bdi> لكل طلب</td><td>مفتاح API الخاص بك ومفتاح الترخيص، مثل كل استدعاءات SDK</td></tr>
      <tr><td>لمن يُحسب الاستخدام</td><td>قيمة <code>subject</code> التي ترسلها (معرّف عميلك)؛ ومفتاح الترخيص اختياري</td><td>الترخيص المحمّل دائماً؛ لا يستطيع التطبيق اختيار غيره</td></tr>
      <tr><td>الأنسب لـ</td><td>محاسبة يجب أن تبقى بعيدة عن متناول العميل</td><td>تطبيقات سطح المكتب التي تستدعي النموذج بنفسها دون خادم</td></tr>
      <tr><td>التفعيل</td><td>إنشاء بيانات اعتماد للخادم</td><td><bdi>Settings → Let the app report usage</bdi></td></tr>
    </tbody>
  </table>
  <p>يعمل التطبيق على جهاز عميلك، لذا قد تُبلّغ نسخة معدّلة منه بأقل مما استخدمته. وإذا كانت الأرقام أساس محاسبة العملاء فالأفضل أن تُبلّغ من خادمك.</p>

  <h2>الخطوة 1 — شغّل العدّاد</h2>
  ${fig('usage-api-guide.png', 'تبويب Usage API في المنتج: العدّاد يعمل 1، ودليل الخطوات الأربع وفيه خطوة بيانات اعتماد الخادم أو تبليغ التطبيق 2', '<bdi>Products → your product → Usage API</bdi>. (1) العدّاد يعمل. (2) يعُدّ الدليل بيانات اعتماد الخادم أو تبليغ التطبيق مُرسِلاً.')}
  <p>يظهر التبويب في كل المنتجات. ويأخذك الدليل في أربع خطوات: تشغيل العدّاد، وإضافة مُرسِل، وإرسال أول حدث، وإضافة webhook اختيارياً.</p>

  <h2 id="app">الخطوة 2أ — دع تطبيقك يُبلّغ (SDK 1.17)</h2>
  ${fig('usage-api-settings.png', 'إعدادات Usage API: عدّ الاستخدام لهذا المنتج 1، والسماح للتطبيق بالتبليغ 2، والتنبيه الخاص بالتطبيقات على أجهزة العملاء 3', '<bdi>Usage API → Settings</bdi>: (1) عدّ الاستخدام لهذا المنتج، (2) السماح للتطبيق بالتبليغ، (3) تذكير بأن نسخة معدّلة قد تُبلّغ بأقل.')}
  <p>فعّل المفتاحين واحفظ. ثم بعد نجاح التحقق أبلِغ عمّا استخدمه كل طلب ذكاء اصطناعي، بـ <code>LicenPro.SDK</code> الإصدار <strong><bdi>1.17.0</bdi></strong> أو أحدث:</p>
  <pre><code>using LicenPro.SDK;

// After the model answered:
var reply = await chatClient.CompleteAsync(prompt);   // your AI library's call, only an example
var result = await client.ReportAiUsageAsync(
    model: "gpt-4o-mini",
    inputTokens: reply.Usage.InputTokenCount,
    outputTokens: reply.Usage.OutputTokenCount);

if (!result.Success)
    lblStatus.Text = result.Message;            // e.g. app reporting is off for this product
else if (result.Rejected &gt; 0)
    lblStatus.Text = result.Results[0].Message; // e.g. this model is not allowed

// This license's totals for this month (app reports, and server reports that carry this license key):
var usage = await client.GetUsageAsync();
lblTokens.Text = $"{usage.Total.TotalTokens:N0} tokens in {usage.Total.EventCount} requests";</code></pre>
  <ul>
    <li>لكل تبليغ معرّف حدث. وإرسال المعرّف نفسه مرة أخرى يرجع ${said('already counted')} ولا يُحسب مرتين أبداً، فإعادة المحاولة آمنة دائماً؛ ويعيد SDK المحاولة عند الأعطال المؤقتة بالمعرّف نفسه.</li>
    <li>للاحتفاظ بتبليغ رغم انقطاع الاتصال، أنشئ <code>UsageEvent</code> (<code>using LicenPro.Models.Usage;</code>) بنفسك (<code>UsageEvent.ForAiRequest</code> يعطيه معرّفاً جديداً)، واحتفظ به، ثم أرسله من جديد لاحقاً بـ <code>client.ReportUsageAsync(evt)</code>. حدّد <code>OccurredAt</code>، وإلا حُسب في يوم وصوله؛ ويجب أن يصل خلال مدة <strong><bdi>Late events</bdi></strong> (48 ساعة في البداية).</li>
    <li>يصل إلى 100 حدث في الطلب الواحد، وتُقسَّم القوائم الأطول تلقائياً.</li>
  </ul>
  <p><bdi>VB.NET</bdi>:</p>
  <pre><code>Imports LicenPro.SDK
Imports LicenPro.Models.Usage

Dim result As UsageReportResult = Await client.ReportAiUsageAsync("gpt-4o-mini", 1200, 300)
Dim usage As LicenseUsageResult = Await client.GetUsageAsync()</code></pre>
  <p>Python (حزمة <code>licenpro</code>، بالمكتبة الأصلية نفسها):</p>
  <pre><code>from licenpro import LicenseClient, LicenProError

with LicenseClient("license.bin", public_key=PUBLIC_KEY, license_key=LICENSE_KEY) as client:
    if client.validate().is_valid:
        try:
            client.report_ai_usage("gpt-4o-mini", 1200, 350)   # model, input tokens, output tokens
            print(client.usage().total["totalTokens"])
        except LicenProError as error:
            print(error.code, error.message)                   # offline, or app reporting is off</code></pre>

  <h3>ما يراه عميلك</h3>
  ${fig('usage-app-ai-window.png', 'نافذة AI assistant في BillCraft: زر Ask 1، ورسالة Reported 304 tokens for this license 2، وقائمة الجلسة وفيها counted 3', 'نافذة AI assistant في BillCraft Desktop 1.8.1 (<code>AiAssistantForm.cs</code> في التطبيق التجريبي WinForms، والإجابات فيها محاكاة): (1) السؤال، (2) تُبلَّغ التوكنات فور الإجابة، (3) كل طلب وما ردّ به العدّاد.')}
  ${fig('usage-app-ai-totals.png', 'نافذة AI assistant في BillCraft: 1,076 توكن هذا الشهر 1 والإجماليات حسب النموذج 2', 'النافذة نفسها في الأسفل: (1) توكنات هذا الترخيص في الشهر من <code>GetUsageAsync</code>، (2) حسب النموذج.')}

  <h2 id="server">الخطوة 2ب — أبلِغ من خادمك</h2>
  <p>أنشئ بيانات اعتماد من <strong><bdi>Usage API → Credentials</bdi></strong>: الصق المفتاح العام <bdi>Ed25519</bdi> الخاص بك أو دع LicenPro ينشئ الزوج (يظهر المفتاح الخاص مرة واحدة ولا يُحفظ). امنحها صلاحية <strong><bdi>Record usage</bdi></strong> (<code>write</code>) وقيّدها بعناوين خوادمك. ثم وقّع كل طلب:</p>
  <pre><code>POST /api/usage/v1/events
X-LP-Key-Id: lpu_...
X-LP-Timestamp: 1764871200          (Unix seconds, within 5 minutes)
X-LP-Nonce: 9fQ2...                 (16-64 characters, never reused)
X-LP-Content-SHA256: (hex of the body)
X-LP-Signature: (Base64 Ed25519 of "LP-USAGE-V1\\nPOST\\n/api/usage/v1/events\\n\\n" + timestamp + "\\n" + nonce + "\\n" + sha256)

{ "events": [ { "eventId": "resp_01J9Z8...", "subject": "customer-123", "model": "gpt-4o-mini",
                "inputTokens": 1200, "outputTokens": 350 } ] }</code></pre>
  <p>في قسم <bdi>Developer reference</bdi> بالتبويب كود جاهز بلغة Python و<bdi>Node.js</bdi> وفيه عنوان خادمك. وتُصحَّح الأخطاء بحدث عكسي (<code>POST /api/usage/v1/events/{eventId}/reverse</code>، ويحتاج إلى صلاحية <strong><bdi>Correct records</bdi></strong>، أي <code>admin</code>؛ والجسم: <code>reversalEventId</code> و<code>reason</code>) ما دام الشهر مفتوحاً؛ ولا يُعدَّل أي حدث ولا يُحذف أبداً.</p>

  <h2>الخطوة 3 — اقرأ النتائج</h2>
  ${fig('usage-api-events-source.png', 'جدول أحدث الأحداث: ترخيص تبليغ التطبيق 1، وعمود Source بقيمة App أو Server 2؛ معرّفات التراخيص مخفية', '<bdi>Usage API → Overview → Latest events</bdi>: (1) تبليغات التطبيق تخصّ الترخيص، (2) يُظهر Source القيمة App أو Server.')}
  ${fig('usage-license-card.png', 'بطاقة عدّاد الذكاء الاصطناعي في صفحة الترخيص: App reporting on 1، وتوكنات الشهر 2، وحسب النموذج 3', '<bdi>Licenses → the license → AI &amp; usage counter</bdi>: (1) هل يحق للتطبيق التبليغ، (2) توكنات الشهر مع الإدخال والإخراج وعدد الطلبات، (3) حسب النموذج.')}
  <ul>
    <li><strong>Overview</strong>: الإجماليات لكل عميل (ولكل نموذج)، وأحدث الأحداث، وتصدير CSV يومي ولكل حدث.</li>
    <li><strong><bdi>Monthly statements</bdi></strong>: يُغلق الشهر بعد 48 ساعة من نهايته (مهلة الأحداث المتأخرة)، فتصبح إجمالياته نهائية وموقّعة بمفتاح المنتج.</li>
    <li><strong>Webhooks</strong>: يُخبر LicenPro خادمك عند إغلاق يوم أو شهر، أو عند تجاوز الاستخدام حدّ الساعة: <a class="doc-inline-link" href="/webhooks">Webhooks</a>.</li>
    <li>يستطيع خادمك قراءة البيانات نفسها ببيانات اعتماد لها صلاحية <strong><bdi>Read reports</bdi></strong> (<code>read</code>): <code>GET /api/usage/v1/usage</code> و<code>/events</code> و<code>/statements</code> و<code>/checkpoints</code> و<code>/export</code>.</li>
  </ul>

  <h2>حدود الأمان</h2>
  <table class="doc-table">
    <thead><tr><th>الإعداد</th><th>وظيفته</th></tr></thead>
    <tbody>
      <tr><td><bdi>Late events (hours)</bdi></td><td>أقصى تأخر لوصول الحدث؛ ويُغلق الشهر بعد هذه المدة من نهايته (الافتراضي 48).</td></tr>
      <tr><td><bdi>Largest count per field</bdi></td><td>تُرفض القيمة الأكبر في الحدث الواحد (${said('ValueTooLarge')}).</td></tr>
      <tr><td><bdi>Hourly cap per customer</bdi></td><td>ما يتجاوزه يُحجز للمراجعة ولا يُحسب بصمت: احسبه أو تجاهله من Overview.</td></tr>
      <tr><td><bdi>Allowed models</bdi></td><td>تُرفض أحداث النماذج الأخرى (${said('UnknownModel')}).</td></tr>
    </tbody>
  </table>

  <h2>النتائج والرسائل (تبليغ التطبيق)</h2>
  <table class="doc-table">
    <thead><tr><th>الرمز</th><th>المعنى</th></tr></thead>
    <tbody>
      <tr><td><code>accepted</code> / <code>duplicate</code></td><td>حُسب الآن / وصل من قبل بمعرّف الحدث نفسه، فلا يُحسب مرة أخرى</td></tr>
      <tr><td><code>quarantined</code></td><td>تجاوز حدّ الساعة، ومحجوز لمراجعتك: <strong><bdi>Count it</bdi></strong> أو <strong>Discard</strong></td></tr>
      <tr><td><code>rejected</code></td><td>رُفض هذا الحدث، مثلاً لأن النموذج غير معروف أو القيمة كبيرة جداً. تبقى <code>result.Success</code> بالقيمة true: اقرأ <code>result.Rejected</code> و<code>result.Results</code></td></tr>
      <tr><td><code>Unauthorized</code></td><td>مفتاح API مفقود أو خاطئ</td></tr>
      <tr><td><code>AppReportingDisabled</code></td><td>${said('This product does not accept usage reported by the app')}</td></tr>
      <tr><td><code>UsageDisabled</code></td><td>العدّاد متوقف لهذا المنتج</td></tr>
      <tr><td><code>LicenseInvalid</code> / <code>LicenseExpired</code></td><td>الترخيص ملغى أو موقوف أو منتهٍ</td></tr>
      <tr><td><code>ApiKeyNotForProduct</code></td><td>مفتاح API لا يتبع منتج هذا الترخيص</td></tr>
      <tr><td><code>NetworkError</code> و<code>ServerError</code> و<code>RateLimited</code></td><td>مؤقت (<code>IsRetryable</code>): أرسل الأحداث نفسها مرة أخرى</td></tr>
    </tbody>
  </table>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>انظر أيضاً</h2>
    <div class="integration-grid">
      <a href="/credit-based-license#plans" class="integration-card"><i class="ki-outline ki-wallet"></i><h4>ترخيص Credit-Based</h4><p>الرصيد وخطط العدّاد (Meter plans)</p></a>
      <a href="/sdk/python" class="integration-card"><i class="ki-outline ki-code"></i><h4><bdi>Python SDK</bdi></h4><p><bdi>report_ai_usage</bdi> و<bdi>usage</bdi></p></a>
      <a href="/changelog" class="integration-card"><i class="ki-outline ki-notepad-edit"></i><h4>سجلّ التغييرات</h4><p>SDK 1.17.0</p></a>
    </div>
  </section>
`;
