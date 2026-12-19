import { HOOK_ANOMALY, HOOK_CHECKPOINT, HOOK_CSHARP, HOOK_NODE, HOOK_STATEMENT } from '../webhook-code';

/** Webhooks عدّاد الاستخدام، وهي الوحيدة التي يرسلها LicenPro. */
export const HTML = `<header class="help-page-header">
    <h1>Webhooks</h1>
    <p class="lead">
      الـ webhook رسالة يرسلها LicenPro إلى خادمك عندما يحدث شيء ما. وهي تابعة
      <a href="/sdk/usage-counter" class="doc-inline-link">لعدّاد الاستخدام</a> في المنتج: يعلم خادمك عندما يُغلق يوم أو شهر من الاستخدام،
      أو عندما يتجاوز الاستخدام الحد الذي وضعته للساعة.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">لعدّاد الاستخدام فقط</span>
      <p>لا توجد webhooks للتراخيص أو التفعيلات أو الجلسات أو المدفوعات. لمتابعتها استخدم لوحة التحكم أو <a href="/api/overview" class="doc-inline-link"><bdi>REST API</bdi></a>.</p>
    </div>
  </div>

  <h2>إضافة webhook</h2>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>شغّل عدّاد الاستخدام: <strong><bdi>Products → your product → Usage API → Settings</bdi></strong>، وفعّل <strong><bdi>Count usage for this product</bdi></strong>، ثم انقر <strong><bdi>Save settings</bdi></strong>.</li>
    <li>في قسم <strong>Webhooks</strong> انقر <strong><bdi>Add webhook</bdi></strong>.</li>
    <li>اكتب <strong>Address</strong> (العنوان على خادمك) واختر <strong>Events</strong> (كلها مختارة في البداية)، ثم انقر <strong><bdi>Add webhook</bdi></strong>.</li>
    <li>انسخ <strong><bdi>Webhook signing secret</bdi></strong> (يبدأ بـ <code>whsec_</code>). يظهر مرة واحدة فقط.</li>
    <li>انقر <strong><bdi>Send test</bdi></strong>. تصل رسالة الاختبار خلال دقيقة تقريباً، وترى النتيجة في <strong>Deliveries</strong>.</li>
  </ol>
  <p>يجب أن يبدأ العنوان بـ <code>https://</code> وأن يكون متاحاً على الإنترنت. تُرفض العناوين الخاصة والمحلية، ولا تُتبع عمليات إعادة التوجيه. ويمكن للمنتج أن يضم 5 webhooks كحد أقصى.</p>

  <h2>الأحداث</h2>
  <table class="doc-table">
    <thead><tr><th>الحدث</th><th>متى يُرسل</th></tr></thead>
    <tbody>
      <tr><td><code>usage.anomaly</code></td><td>جعل أحد التقارير عميلاً يتجاوز <strong><bdi>Hourly cap per customer</bdi></strong>. يُحتجز لتراجعه، ولا يُحسب.</td></tr>
      <tr><td><code>checkpoint.created</code></td><td>انتهى يوم (بتوقيت UTC)، حتى لو كان بلا استخدام. يُرسل خلال ساعة تقريباً بعد منتصف الليل بتوقيت UTC.</td></tr>
      <tr><td><code>statement.closed</code></td><td>أصبح الشهر نهائياً. يُغلق بعد مدة <strong><bdi>Late events</bdi></strong> (48 ساعة في البداية).</td></tr>
      <tr><td><code>webhook.test</code></td><td>نقرت <strong><bdi>Send test</bdi></strong>.</td></tr>
    </tbody>
  </table>
  <p>في كل رسالة: <code>id</code> و<code>type</code> و<code>createdAt</code> (بتوقيت UTC) و<code>productId</code> و<code>data</code>.</p>
  <h3>usage.anomaly</h3>
  ${HOOK_ANOMALY}
  <h3>checkpoint.created</h3>
  ${HOOK_CHECKPOINT}
  <h3>statement.closed</h3>
  ${HOOK_STATEMENT}
  <p>الحقل <code>data.signature</code> هو توقيع <code>data.payload</code> بمفتاح منتجك (<bdi>RSA-SHA256, Base64</bdi>). احتفظ بهما كإثبات للأرقام. وفي <code>statement.closed</code> احتفظ أيضاً بـ <code>data.totalsJson</code> كما وصل بالضبط: فالنص الموقّع يحتوي على قيمة SHA-256 الخاصة به.</p>
  <p>تعني <code>...</code> في المثال أننا اختصرناه: في الرسائل الحقيقية بضعة حقول أخرى.</p>

  <h2>تحقق من التوقيع</h2>
  <p>يستطيع أي شخص إرسال رسالة إلى عنوانك، لذلك افحص كل رسالة قبل أن تثق بها. تأتي هذه الترويسات مع كل رسالة:</p>
  <table class="doc-table">
    <thead><tr><th>الترويسة</th><th>القيمة</th></tr></thead>
    <tbody>
      <tr><td><code>X-LP-Webhook-Id</code></td><td>هي نفسها <code>id</code> في الرسالة، ولا تتغير عند إعادة الإرسال.</td></tr>
      <tr><td><code>X-LP-Webhook-Event</code></td><td>اسم الحدث.</td></tr>
      <tr><td><code>X-LP-Webhook-Timestamp</code></td><td>وقت الإرسال بثواني Unix.</td></tr>
      <tr><td><code>X-LP-Webhook-Signature</code></td><td><code>v1=</code> ثم التوقيع.</td></tr>
    </tbody>
  </table>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>صِل المعرّف والوقت ونص الرسالة الخام بنقاط: <code>{id}.{timestamp}.{body}</code>.</li>
    <li>احسب <bdi>HMAC-SHA256</bdi> لها. المفتاح هو السر كاملاً كنص، بما فيه <code>whsec_</code>.</li>
    <li>اكتب الناتج بصيغة hex بأحرف صغيرة، وضع <code>v1=</code> قبله، وقارنه بالترويسة.</li>
    <li>ارفض الرسالة التي مضى على وقتها أكثر من 5 دقائق.</li>
  </ol>
  <p>استخدم نص الرسالة كما وصل بالضبط. إذا قرأت JSON ثم كتبته من جديد فلن يتطابق التوقيع.</p>
  <h3><bdi>C# (ASP.NET Core)</bdi></h3>
  ${HOOK_CSHARP}
  <h3>Node.js</h3>
  ${HOOK_NODE}
  <p>مع Express استخدم <code>express.raw({ type: 'application/json' })</code> على هذا المسار، وليس <code>express.json()</code>.</p>

  <h2>ردّ خادمك، وماذا يحدث عند الفشل</h2>
  <ul style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>أجب بأي رمز <code>2xx</code> خلال 10 ثوانٍ. احفظ الرسالة أولاً، ثم نفّذ العمل البطيء.</li>
    <li>أي رد آخر يُعد محاولة فاشلة. يعيد LicenPro المحاولة بعد دقيقة، ثم 5 دقائق، ثم 30 دقيقة، ثم 2 و6 و12 و24 ساعة: 8 محاولات في المجموع.</li>
    <li>قد تصل الرسالة نفسها مرتين، وقد تصل الرسائل بترتيب مختلف. تجاهل أي <code>id</code> عالجته من قبل.</li>
    <li>بعد 50 محاولة فاشلة متتالية يظهر على الـ webhook أنه <strong><bdi>Turned off</bdi></strong>. لتشغيله من جديد انقر <strong><bdi>New secret</bdi></strong> وضع السر الجديد على خادمك.</li>
    <li>يمكنك قراءة ما فاتك: <code>GET /api/usage/v1/checkpoints</code> و<code>/statements/{periodStart}</code> (شهر واحد مع مجاميعه) و<code>/quarantine</code> (الأحداث التي ما زالت تنتظر مراجعتك). وقّع هذه الطلبات ببيانات اعتماد لها صلاحية <strong><bdi>Read reports</bdi></strong>، كما هو موضح في <a href="/sdk/usage-counter" class="doc-inline-link">عدّ استخدام الذكاء الاصطناعي</a>؛ ولا يعمل مفتاح API هنا.</li>
  </ul>
  <p>يوقف زر <strong><bdi>New secret</bdi></strong> السر القديم فوراً، لذلك غيّر السر على خادمك في الوقت نفسه.</p>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>انظر أيضاً</h2>
    <div class="integration-grid">
      <a href="/sdk/usage-counter" class="integration-card"><i class="ki-outline ki-chart-simple"></i><h4>عدّ استخدام الذكاء الاصطناعي</h4><p>تشغيل العدّاد وإرسال الاستخدام</p></a>
      <a href="/api/overview" class="integration-card"><i class="ki-outline ki-data"></i><h4>REST API</h4><p>كل المسارات</p></a>
    </div>
  </section>
`;
