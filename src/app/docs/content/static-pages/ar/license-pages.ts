import { fig, said, status } from '../examples-helpers';

/**
 * صفحات أنواع التراخيص الست (الدائم، التجريبي، الاشتراك، العائم، المتزامن، المقفل على جهاز)، لكل نوع شرح واحد
 * بلقطات شاشة حقيقية ومحجوبة البيانات من الخدمة الفعلية (BillCraft Desktop 1.5.0 وSDK 1.14).
 * الأرقام البرتقالية على الصورة تطابق النقاط المرقمة بجانبها.
 */

const MASKED = `<p class="doc-figure-hint">كل الصور شاشات حقيقية. مفاتيح الترخيص والبريد الإلكتروني وأسماء الأجهزة ومعرّفات العتاد وعناوين IP مخفية.</p>`;

const ACTIVATION_STEP = `
  ${fig('walkthrough-activation-mode.png', 'معالج Generate License، خطوة Activation: بطاقتا Offline وOnline مع جدول المقارنة', 'الخطوة 2 — <strong><bdi>Activation</bdi></strong>. في وضع Online يفحص التطبيق الخادم ويمكنك إيقافه عند فحصه التالي. وفي وضع Offline يحتاج كل جهاز إلى الإنترنت مرة واحدة عند أول تفعيل، ثم يعمل التطبيق دون إنترنت (ولترخيص Concurrent قيد: راجع صفحته).')}`;

const BASIC_INFO_STEP = (note: string) => `
  ${fig('vendor-basic-info.png', 'معالج Generate License، خطوة Basic Info مع Product وSoftware Release وCustomer وLicense Name عليها العلامات من 1 إلى 4', 'الخطوة 3 — <strong><bdi>Basic Info</bdi></strong>.')}
  <ol>
    <li><strong>Product</strong> — التطبيق الذي يخصه هذا الترخيص.</li>
    <li><strong>Software Release</strong> — الإصدار الذي يبدأ به الترخيص. أبقِ الخيار <strong>Receives new releases of this product</strong> محدداً لتُعرض الإصدارات الأحدث كتحديثات.</li>
    <li><strong>Customer</strong> — البريد الإلكتروني للعميل. اسم الحقل <strong>Customer email</strong> مع Perpetual، و<strong>Customer / Institution</strong> مع الأنواع الأخرى. به يرى العميل الترخيص تحت <strong><bdi>My licenses</bdi></strong> ويمكنك استخدام <strong>Send to customer</strong>. ${note}</li>
    <li><strong>License Name</strong> — يظهر في القوائم وفي اسم ملف الترخيص. ويراه العميل أيضاً.</li>
  </ol>`;

const CREATED_STEP = `
  ${fig('walkthrough-license-created.png', 'نافذة License Generated Successfully مع Copy وSend to customer وDownload license file', 'بعد <strong><bdi>Generate License</bdi></strong>: انسخ المفتاح، أو انقر <strong>Send to customer</strong>، أو <strong>Download license file</strong>. (الصورة من ترخيص Floating، والنافذة نفسها لكل الأنواع.)')}
  <p>يحتاج العميل إلى شيئين من الترخيص <strong>نفسه</strong>: <strong>مفتاح الترخيص</strong> و<strong>ملف الترخيص</strong> (ملف <code>.bin</code> يحمل اسم الترخيص). يرسل الزر <strong>Send to customer</strong> رابطاً بالبريد الإلكتروني: يسجّل العميل الدخول بهذا البريد (ويكفي حساب مجاني)، وينسخ المفتاح، وينزّل الملف. لا تحتوي الرسالة على المفتاح أو الملف، ولا يظهر الزر إلا عندما يكون للترخيص بريد عميل.</p>`;

const CUSTOMER_LINK = `<p>كيف يجد العميل المفتاح والملف، ويثبّت التطبيق ويدخلهما، خطوة بخطوة مع الصور: <a class="doc-inline-link" href="/first-license#customer-guide">أول ترخيص (First license) — خطوات العميل</a>.</p>`;

const RUNNING_SHARED = `
  <h3>في كل تطبيق قيد التشغيل</h3>
  <table class="doc-table">
    <thead><tr><th>الموقف</th><th>ما يعرضه التطبيق</th></tr></thead>
    <tbody>
      <tr><td>انقطع الإنترنت والتطبيق مفتوح (ترخيص Online)</td><td>${status('VALID — offline, retrying', 'warn')}: يواصل التطبيق العمل ويعيد المحاولة. تظهر الرسالة بعد نحو 3 دقائق. وعندما يرد الخادم مجدداً: ${status('VALID — back online', 'ok')}، دون أي نقرة.</td></tr>
      <tr><td>البائع <strong>يعلّق</strong> الترخيص (من <strong>Edit License</strong> يضبط <strong>License Status</strong> على <strong>Invalid</strong>)</td><td>${status('INVALID', 'bad')} ${said('This license is not valid. Contact your product owner or support.')} وعند تحقق جديد: ${said('License is not valid (server status: Invalid).')}</td></tr>
      <tr><td>البائع <strong>يلغي</strong> الترخيص (يكتب اسم الترخيص للتأكيد)</td><td>${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')} خلال دقيقة تقريباً في تطبيق Online؛ وتُمسح الميزات المرخّصة.</td></tr>
      <tr><td>فُتح التطبيق مرة أخرى لاحقاً</td><td>${status('VALID (AUTO)', 'ok')} — يفحص التطبيق نسخته المحفوظة بنفسه؛ فلا مفتاح ولا ملف لإدخالهما من جديد. يسأل ترخيص <strong>Online</strong> الخادم؛ ودون إنترنت تظل <bdi>Perpetual</bdi> و<bdi>Trial</bdi> و<bdi>Subscription</bdi> و<bdi>Node-Locked</bdi> تفتح خلال <a class="doc-inline-link" href="/sdk/offline-grace#online-days">الأيام التي يسمح بها البائع</a> (7 في البداية). أما ترخيص <strong>Offline</strong> فلا يحتاج إلى الإنترنت، ما عدا الترخيص المتزامن بوضع Offline (<a class="doc-inline-link" href="/concurrent-license#offline">السبب</a>).</td></tr>
    </tbody>
  </table>
  <p>كل حالة وما يجب فعله حيالها: <a class="doc-inline-link" href="/first-license#app-messages">رسائل التطبيق وحلولها</a>.</p>`;

const DEV_LINKS = (extra: string) => `
  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>انظر أيضاً</h2>
    <div class="integration-grid">
      <a href="/first-license#customer-guide" class="integration-card"><i class="ki-outline ki-user"></i><h4>خطوات العميل</h4><p>إيجاد المفتاح والملف وتشغيل التطبيق</p></a>
      <a href="/first-license#app-messages" class="integration-card"><i class="ki-outline ki-information"></i><h4>رسائل التطبيق</h4><p>كل حالة وحلها</p></a>
      <a href="/sdk/license-client" class="integration-card"><i class="ki-outline ki-code"></i><h4>للمطورين</h4><p>LicenseClient وSDK</p></a>
      ${extra}
    </div>
  </section>`;

const SEATS_TABLE = `
  <table class="doc-table">
    <thead><tr><th></th><th>عائم (Floating)</th><th>متزامن (Concurrent)</th></tr></thead>
    <tbody>
      <tr><td><strong>المقعد هو…</strong></td><td>تطبيق مفتوح (جلسة مباشرة)</td><td>جهاز مفعّل</td></tr>
      <tr><td><strong>يتحرر المقعد عندما…</strong></td><td>يُغلق التطبيق (فوراً)، أو بعد 3 دقائق تقريباً من تعطل التطبيق أو فقدان الاتصال</td><td>ينقر البائع <strong>Deactivate</strong> على ذلك الجهاز</td></tr>
      <tr><td><strong>الأنسب لـ</strong></td><td>موظفين كثيرين، قليل منهم يعمل في الوقت نفسه، على أي جهاز</td><td>مجموعة ثابتة من الأجهزة</td></tr>
      <tr><td><strong>Activation</strong></td><td>Online دائماً</td><td>Online أو Offline (لكن راجع <a class="doc-inline-link" href="/concurrent-license#offline">الترخيص المتزامن بوضع Offline</a>)</td></tr>
    </tbody>
  </table>`;

/** The Free plan has only Perpetual and Trial. */
const PRO_PLAN = `<p>يحتاج هذا النوع إلى أن يكون مالك المنتج على خطة <strong>Pro</strong>. وتشمل الخطة المجانية (Free) النوعين Perpetual وTrial.</p>`;

/* ------------------------------------------------------------------ Perpetual */

export const PERPETUAL = `<header class="help-page-header">
    <h1>ترخيص دائم (Perpetual)</h1>
    <p class="lead">يشتري العميل مرة واحدة ويواصل استخدام التطبيق. لا ينتهي الترخيص أبداً. ويعمل ترخيص Online على عدد ثابت من الأجهزة، جهاز واحد افتراضياً. اختره للبرامج المكتبية التي تُباع بدفعة واحدة.</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-key"></i><h4>شراء لمرة واحدة</h4><p>بلا تاريخ انتهاء ولا تجديد.</p></div>
    <div class="integration-card"><i class="ki-outline ki-screen"></i><h4>حد الأجهزة</h4><p>جهاز واحد افتراضياً؛ ارفعه لمزيد من الأجهزة.</p></div>
    <div class="integration-card"><i class="ki-outline ki-wifi"></i><h4>Online أو Offline</h4><p>وضع Offline يحتاج الإنترنت مرة واحدة لكل جهاز عند أول تفعيل، ثم يعمل دونه.</p></div>
  </div>
  ${MASKED}

  <h2>1. إنشاء الترخيص (البائع)</h2>
  <p>افتح <strong><bdi>Licenses → Generate License</bdi></strong>. للمعالج أربع خطوات.</p>
  ${fig('license-type-perpetual.png', 'معالج Generate License، خطوة License Type مع بطاقة Perpetual License عليها علامة', 'الخطوة 1 — <strong><bdi>License Type</bdi></strong>: اختر Perpetual License.')}
  ${ACTIVATION_STEP}
  ${BASIC_INFO_STEP('في الترخيص الدائم البريد الإلكتروني اختياري؛ وبدونه لا يرتبط الترخيص بحساب عميل.')}
  ${fig('vendor-details-perpetual.png', 'معالج Generate License، خطوة Details مع Device limit عليها العلامة 1', 'الخطوة 4 — <strong><bdi>Details</bdi></strong>: (1) <strong>Device limit</strong>، وهو مطلوب، والقيمة الافتراضية 1. أدخل رقماً أكبر لأجهزة أكثر.')}
  ${CREATED_STEP}

  <h2>2. ما يراه العميل</h2>
  ${fig('example-portal-perpetual.png', 'صفحة License Details في بوابة العميل لترخيص دائم: النوع عليه العلامة 1 وExpires On بقيمة N/A عليه العلامة 2؛ المفتاح مخفي', 'بوابة العميل: <strong><bdi>My licenses</bdi></strong> ثم الترخيص: (1) النوع Perpetual، (2) <strong><bdi>Expires On</bdi></strong> بقيمة <bdi>N/A</bdi> — لا ينتهي أبداً.')}
  ${fig('example-portal-perpetual-devices.png', 'بوابة العميل: Active Devices وActivation Status: 1 of 1 used', '(3) <strong>Active Devices</strong>: الجهاز الذي يستخدم الترخيص. (4) <strong>Activation Status</strong>: <bdi>1 of 1 used</bdi>، ولا مواضع متبقية.')}
  ${fig('example-app-valid.png', 'BillCraft Desktop مع ترخيص دائم تم التحقق منه: VALID، وفي License Details النوع Perpetual؛ المفتاح مخفي', 'التطبيق بعد فحص ناجح: (4) VALID، (5) <strong>License Details</strong> بالنوع Perpetual ودون تاريخ انتهاء، (6) الميزات التي يفتحها هذا الترخيص.')}
  ${CUSTOMER_LINK}

  <h2>3. ما الذي يحدث بعد ذلك</h2>
  <table class="doc-table">
    <thead><tr><th>الموقف</th><th>ما يعرضه التطبيق</th><th>ما العمل</th></tr></thead>
    <tbody>
      <tr><td>يتحقق الجهاز الأول</td><td>${status('VALID', 'ok')}</td><td>لا شيء. مع ترخيص Online يظهر الجهاز تحت <strong>Active Devices</strong> (<bdi>1/1</bdi>).</td></tr>
      <tr><td>Online: جهاز ثانٍ يستخدم المفتاح نفسه والحد 1</td><td>${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td><td>البائع: يحرر الجهاز القديم (انظر أدناه) أو يرفع <strong>Device limit</strong>.</td></tr>
      <tr><td>Offline: أجهزة أكثر من <strong>Device limit</strong></td><td>${status('VALID', 'ok')} — لا يعدّ LicenPro أجهزة ترخيص Offline.</td><td>اختر Online إذا كان الحد مهماً لك.</td></tr>
      <tr><td>يلغي البائع تفعيل جهاز</td><td>إذا كان تطبيقه مفتوحاً، فإنه يعرض ${status('DEACTIVATED', 'bad')} عند فحصه التالي.</td><td>تحقق من الترخيص على الجهاز الجديد قبل أن يُفتح التطبيق على القديم مرة أخرى: وإلا أخذ الجهاز القديم الموضع الحر من جديد.</td></tr>
      <tr><td>ترخيص بوضع Offline على جهاز جديد دون إنترنت (أول تشغيل)</td><td>${status('INVALID', 'bad')} ${said('Unable to reach the licensing server. Please check your internet connection and try again.')}</td><td>اتصل بالإنترنت مرة واحدة: أول تفعيل على كل جهاز يُعدّ الترخيص، وبعدها يعمل دون إنترنت.</td></tr>
      <tr><td>ترخيص دائم بوضع Offline دون إنترنت</td><td>${status('VALID (AUTO)', 'ok')} — يواصل التطبيق العمل؛ ويصله الإلغاء في المرة التالية التي يبدأ فيها أو يتحقق والإنترنت متصل.</td><td>اختر Online إذا كنت بحاجة إلى إيقاف التطبيق؛ وإذا ضبطت <strong><bdi>days without internet</bdi></strong> على 0 فلن يفتح أبداً دون الخادم.</td></tr>
    </tbody>
  </table>
  ${RUNNING_SHARED}

  <h2>4. إدارته (البائع)</h2>
  ${fig('vendor-license-overview.png', 'صفحة ترخيص البائع، تبويب Overview مع مربع License Key عليه العلامة 1 وUsage Statistics عليه العلامة 2؛ المفتاح والبريد مخفيان', '<strong><bdi>Licenses</bdi></strong> ثم الترخيص ثم <strong>Overview</strong>: (1) المفتاح مع زر النسخ، (2) الأجهزة المستخدمة مقابل الحد.')}
  ${fig('vendor-activations-tab.png', 'تبويب Activations في ترخيص البائع: الحالة Active عليها العلامة 1، وزرا العرض وDeactivate عليهما العلامة 2؛ الجهاز والمستخدم وIP مخفية', 'تبويب <strong>Activations</strong>: (1) حالة كل جهاز، (2) عرض التفاصيل أو <strong>Deactivate</strong>. إلغاء التفعيل يحرر الموضع لجهاز آخر.')}
  ${DEV_LINKS('<a href="/trial-license" class="integration-card"><i class="ki-outline ki-timer"></i><h4>تجريبي</h4><p>دع العملاء يجربون أولاً</p></a>')}
`;

/* ---------------------------------------------------------------------- Trial */

export const TRIAL = `<header class="help-page-header">
    <h1>ترخيص تجريبي (Trial)</h1>
    <p class="lead">يستخدم العميل التطبيق كاملاً لمدة قصيرة، مثلاً 14 يوماً. وعند وقت الانتهاء يتوقف التطبيق (تطبيق Online المفتوح خلال دقيقة تقريباً، وتطبيق Offline عند تشغيله التالي)؛ ويمكنك تمديد الفترة التجريبية أو إنهاؤها مبكراً أو تحويلها إلى ترخيص مدفوع. تعمل التجربة على جهاز واحد: أول جهاز يتحقق من الترخيص (<a class="doc-inline-link" href="/trial-license#one-trial">القاعدة وحدودها</a>).</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-timer"></i><h4>انتهاء دقيق</h4><p>بالأيام والساعات، ويراه العميل بالتوقيت المحلي.</p></div>
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>تمديد أو تحويل</h4><p>من صفحة Trials؛ ويصل إلى التطبيق عبر الإنترنت.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>تجربة لكل جهاز</h4><p>تُرفض تجربة ثانية للإصدار نفسه على ذلك الجهاز.</p></div>
  </div>
  ${MASKED}

  <h2>1. إنشاء الترخيص (البائع)</h2>
  <p>افتح <strong><bdi>Licenses → Generate License</bdi></strong> (أو <strong><bdi>Trials → Create trial license</bdi></strong>).</p>
  ${fig('license-type-trial.png', 'معالج Generate License، خطوة License Type مع بطاقة Trial عليها علامة', 'الخطوة 1 — <strong><bdi>License Type</bdi></strong>: اختر Trial.')}
  ${ACTIVATION_STEP}
  ${BASIC_INFO_STEP('في الترخيص التجريبي يكون العميل مطلوباً.')}
  ${fig('vendor-details-trial.png', 'معالج Generate License، خطوة Details لترخيص Trial: Optional Expiration عليه 1 وTrial Period عليه 2 وDevice limit عليه 3', 'الخطوة 4 — <strong><bdi>Details</bdi></strong>: (2) <strong>Trial Period</strong> بالأيام والساعات؛ (1) تاريخ الانتهاء الناتج عنه (أو اختر تاريخاً بنفسك)؛ (3) <strong>Device limit</strong>: اتركه على 1، لأن الترخيص التجريبي لا يعمل إلا على أول جهاز يتحقق منه.')}
  ${CREATED_STEP}

  <h2>2. ما يراه العميل</h2>
  ${fig('example-portal-trial.png', 'صفحة License Details في بوابة العميل لترخيص Trial: النوع Trial عليه 1 وExpires On مع الأيام المتبقية عليه 2 وActivate License عليه 3؛ المفتاح مخفي', 'بوابة العميل: (1) النوع Trial، (2) <strong><bdi>Expires On</bdi></strong> مع الأيام المتبقية، (3) <strong>Activate License</strong>.')}
  <p>عندما يتحقق التطبيق، تعرض نافذة <strong><bdi>License Valid!</bdi></strong> السطر <strong><bdi>Expires: … (local time)</bdi></strong> — وقت الانتهاء الدقيق بحسب ساعة الجهاز نفسه.</p>
  ${fig('example-portal-trial-expired.png', 'صفحة License Details في بوابة العميل لترخيص Trial منتهٍ: الحالة Expired عليها 1 وExpires On (Expired) عليه 2؛ المفتاح مخفي', 'بعد الانتهاء: (1) الحالة <bdi>Expired</bdi>، (2) <strong><bdi>Expires On</bdi></strong> مع العلامة <bdi>(Expired)</bdi>.')}
  ${CUSTOMER_LINK}

  <h2>3. ما الذي يحدث بعد ذلك</h2>
  <table class="doc-table">
    <thead><tr><th>الموقف</th><th>ما يعرضه التطبيق</th></tr></thead>
    <tbody>
      <tr><td>أثناء الفترة التجريبية</td><td>${status('VALID', 'ok')}؛ وتعرض البوابة الأيام المتبقية.</td></tr>
      <tr><td>يمر وقت الانتهاء</td><td>${status('EXPIRED', 'bad')} خلال دقيقة تقريباً في تطبيق قيد التشغيل؛ وعند بدء التشغيل إذا كان مغلقاً.</td></tr>
      <tr><td>البائع <strong>يمدد</strong> الفترة التجريبية</td><td>يصل وقت الانتهاء الجديد إلى التطبيق عند فحصه التالي عبر الإنترنت؛ دون ملف جديد.</td></tr>
      <tr><td>البائع <strong>ينهي</strong> الفترة التجريبية الآن</td><td>${status('EXPIRED', 'bad')} ${said('This license has expired. Contact your product owner to renew or receive a new license.')} وعند التشغيل التالي: ${said('License has expired.')}</td></tr>
      <tr><td>البائع <strong>يحوّلها</strong> إلى ترخيص مدفوع (مفتاح جديد)</td><td>${status('EXPIRED', 'bad')} ${said('This trial has expired: it was converted to a paid license. Enter your new license key (sent to your e-mail).')} وعند التشغيل التالي: ${said('License has expired.')} الترخيص المدفوع ترخيص جديد: ينزّل العميل <strong>ملفه الخاص</strong> من <bdi>My licenses</bdi>، ويختاره في التطبيق، ويلصق المفتاح الجديد.</td></tr>
      <tr><td>مفتاح تجربة ثانٍ للإصدار نفسه على الجهاز نفسه</td><td>${status('INVALID', 'bad')} ${said('A trial has already been used on this device for this product. Contact the product owner to purchase a license.')}</td></tr>
    </tbody>
  </table>
  ${RUNNING_SHARED}

  <div id="one-trial" class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">تجربة جارية واحدة لكل إصدار</span>
      <p>يتابع LicenPro <strong>تجربة جارية واحدة لكل إصدار (release)</strong>: وهي التجربة الظاهرة في صفحة <strong>Trials</strong>. هذه التجربة وحدها لها قاعدة الجهاز الواحد، وExtend وEnd وConvert. يمكنك إنشاء تراخيص Trial أخرى للإصدار نفسه من <strong>Licenses</strong>، وتعمل حتى تاريخ انتهائها، لكنها لا تظهر في صفحة Trials، ولا يمنع جهازاً ثانياً فيها إلا <strong>Device limit</strong>.</p>
    </div>
  </div>

  <h2>4. إدارته (البائع)</h2>
  ${fig('vendor-trials-menu.png', 'صفحة Trials مع قائمة صف تجربة مفتوحة: Extend trial عليه 1 وEnd trial وConvert to paid عليه 2', 'صفحة <strong>Trials</strong> ثم قائمة الصف: (1) <strong>Extend trial</strong>، (2) <strong>End trial</strong> أو <strong>Convert to paid</strong>. وتعرض <strong>Extension requests (SDK)</strong> الطلبات المرسلة من التطبيقات.')}
  ${DEV_LINKS('<a href="/subscription-license" class="integration-card"><i class="ki-outline ki-calendar-tick"></i><h4>اشتراك</h4><p>بعد الفترة التجريبية</p></a>')}
`;

/* --------------------------------------------------------------- Subscription */

export const SUBSCRIPTION = `<header class="help-page-header">
    <h1>ترخيص اشتراك (Subscription)</h1>
    <p class="lead">يعمل الترخيص طوال فترة مدفوعة، مثلاً شهر أو سنة. يُذكَّر العميل قبل النهاية؛ وعندما تمدد تاريخ الانتهاء يلتقطه التطبيق بنفسه. وإذا لم يُجدَّد، يتوقف التطبيق عند وقت الانتهاء.</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-calendar-tick"></i><h4>فترة مدفوعة</h4><p>بالأيام والساعات من اليوم.</p></div>
    <div class="integration-card"><i class="ki-outline ki-notification-on"></i><h4>تذكيرات</h4><p>تنبيه <bdi>Subscription ending soon</bdi> في التطبيق وفي لوحة التحكم.</p></div>
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>التجديد</h4><p>يصل إلى التطبيق عبر الإنترنت، دون ملف جديد.</p></div>
  </div>
  ${MASKED}

  <h2>1. إنشاء الترخيص (البائع)</h2>
  ${PRO_PLAN}
  ${fig('license-type-subscription.png', 'معالج Generate License، خطوة License Type مع بطاقة Subscription عليها علامة', 'الخطوة 1 — <strong><bdi>License Type</bdi></strong>: اختر Subscription.')}
  ${ACTIVATION_STEP}
  ${BASIC_INFO_STEP('في الاشتراك يكون العميل مطلوباً.')}
  ${fig('vendor-details-subscription.png', 'معالج Generate License، خطوة Details لترخيص Subscription: Duration عليه 1 وDevice limit عليه 2', 'الخطوة 4 — <strong><bdi>Details</bdi></strong>: (1) <strong>Duration</strong> بالأيام والساعات، مع تاريخ الانتهاء الناتج عنه؛ (2) <strong>Device limit</strong>، وقيمته الافتراضية 1؛ وإذا تركته فارغاً فالعدد غير محدود.')}
  ${CREATED_STEP}

  <h2>2. ما يراه العميل</h2>
  ${fig('example-portal-subscription.png', 'صفحة License Details في بوابة العميل لترخيص Subscription: النوع عليه 1 وExpires On مع الأيام المتبقية عليه 2 وActivate License عليه 3؛ المفتاح مخفي', 'بوابة العميل: (1) النوع Subscription، (2) <strong><bdi>Expires On</bdi></strong> مع الأيام المتبقية، (3) <strong>Activate License</strong>.')}
  ${fig('example-portal-subscription-expired.png', 'صفحة License Details في بوابة العميل لترخيص Subscription منتهٍ: الحالة Expired عليها 1 وExpires On (Expired) عليه 2؛ المفتاح مخفي', 'دون تجديد: (1) الحالة <bdi>Expired</bdi>، (2) <strong><bdi>Expires On</bdi></strong> مع العلامة <bdi>(Expired)</bdi>.')}
  ${CUSTOMER_LINK}

  <h2>3. ما الذي يحدث بعد ذلك</h2>
  <table class="doc-table">
    <thead><tr><th>الموقف</th><th>ما يعرضه التطبيق</th></tr></thead>
    <tbody>
      <tr><td>أثناء الفترة</td><td>${status('VALID', 'ok')} / ${status('VALID (AUTO)', 'ok')}</td></tr>
      <tr><td>قبل النهاية ببضعة أيام</td><td>تظهر نافذة <strong>Subscription ending soon</strong>، وعند بدء التشغيل ${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}. وتحسبه لوحة التحكم ضمن <strong>Expiring Soon</strong>.</td></tr>
      <tr><td>يغيّر البائع تاريخ الانتهاء (بالزر <strong>Extend subscription</strong>، أو الحقل <strong>Duration</strong> في <strong>Edit License</strong>)</td><td>يصل التاريخ الجديد إلى التطبيق عند فحصه التالي عبر الإنترنت؛ دون ملف جديد.</td></tr>
      <tr><td>يمر وقت الانتهاء دون تجديد</td><td>${status('EXPIRED', 'bad')} خلال دقيقة تقريباً في تطبيق Online المفتوح؛ وعند بدء التشغيل إذا كان مغلقاً.</td></tr>
      <tr><td>Online: جهاز ثانٍ بعد استنفاد <strong>Device limit</strong></td><td>${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td></tr>
      <tr><td>ترخيص بوضع Offline على جهاز جديد دون إنترنت (أول تشغيل)</td><td>${status('INVALID', 'bad')} ${said('Unable to reach the licensing server. Please check your internet connection and try again.')} — اتصل بالإنترنت مرة واحدة: أول تفعيل على كل جهاز يُعدّ الترخيص، وبعدها يعمل دون إنترنت.</td></tr>
      <tr><td>Offline: أجهزة أكثر من <strong>Device limit</strong></td><td>${status('VALID', 'ok')} — لا يعدّ LicenPro أجهزة ترخيص Offline. اختر Online إذا كان الحد مهماً لك.</td></tr>
      <tr><td>اشتراك بوضع Offline دون إنترنت</td><td>يعمل حتى تاريخ الانتهاء المسجل في ملفه؛ ويسري التجديد والإلغاء في المرة التالية التي يبدأ فيها التطبيق أو يتحقق والإنترنت متصل.</td></tr>
    </tbody>
  </table>
  ${RUNNING_SHARED}

  <h2>4. إدارته (البائع)</h2>
  <p>تعمل صفحة الترخيص مثل صفحة الترخيص الدائم: المفتاح والأجهزة في <strong>Overview</strong>، وكل جهاز في <strong>Activations</strong> مع <strong>Deactivate</strong>. وللتجديد انقر <strong>Extend subscription</strong>: أضف أياماً أو اختر تاريخ الانتهاء الجديد. ويمكنك أيضاً تغيير <strong>Duration</strong> في <strong>Edit License</strong>.</p>
  ${fig('vendor-activations-tab.png', 'تبويب Activations في ترخيص البائع مع زر Deactivate عليه علامة؛ الجهاز والمستخدم وIP مخفية', 'تبويب <strong>Activations</strong>: (2) <strong>Deactivate</strong> لجهاز لتحرير موضعه.')}
  ${DEV_LINKS('<a href="/sdk/offline-grace" class="integration-card"><i class="ki-outline ki-wifi-square"></i><h4>Offline &amp; grace</h4><p>التجديد، والتحقق الدوري (check-in)، وأيام السماح</p></a>')}
`;

/* ------------------------------------------------------------------- Floating */

export const FLOATING = `<header class="help-page-header">
    <h1>ترخيص عائم (Floating)</h1>
    <p class="lead">يتشارك فريق عدداً من المقاعد. من يفتح التطبيق يأخذ مقعداً، وإغلاق التطبيق يعيده فوراً. يستطيع أي جهاز استخدامه، لكن بعدد أجهزة في الوقت نفسه لا يتجاوز عدد المقاعد. الترخيص العائم Online دائماً.</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-people"></i><h4>مقاعد مشتركة</h4><p><strong>Max Users</strong> = كم مستخدماً في الوقت نفسه.</p></div>
    <div class="integration-card"><i class="ki-outline ki-time"></i><h4>المقعد يتبع التطبيق</h4><p>يتحرر عند الإغلاق؛ وبعد نحو 3 دقائق من تعطل التطبيق.</p></div>
    <div class="integration-card"><i class="ki-outline ki-wifi"></i><h4>Online دائماً</h4><p>لا يوجد ترخيص عائم بوضع Offline.</p></div>
  </div>
  ${SEATS_TABLE}
  ${MASKED}

  <h2>1. إنشاء الترخيص (البائع)</h2>
  ${PRO_PLAN}
  ${fig('license-type-floating.png', 'معالج Generate License، خطوة License Type مع بطاقة Floating عليها علامة', 'الخطوة 1 — <strong><bdi>License Type</bdi></strong>: اختر Floating.')}
  <p><strong>الخطوة 2 — Activation:</strong> اترك <strong>Online</strong> كما هو. لا يوجد وضع Offline لترخيص Floating.</p>
  ${BASIC_INFO_STEP('في الترخيص العائم يكون العميل مطلوباً.')}
  ${fig('vendor-details-floating.png', 'معالج Generate License، خطوة Details لترخيص Floating: Optional Expiration عليه 1 وMax Users عليه 2', 'الخطوة 4 — <strong><bdi>Details</bdi></strong>: (1) تاريخ انتهاء اختياري، (2) <strong>Max Users</strong> — عدد المقاعد.')}
  ${CREATED_STEP}

  <h2>2. ما يراه العميل</h2>
  ${fig('example-portal-floating.png', 'صفحة License Details في بوابة العميل لترخيص Floating: النوع عليه 1 وExpires On بقيمة N/A عليه 2؛ المفتاح مخفي', 'بوابة العميل: (1) النوع Floating، (2) لا تاريخ انتهاء.')}
  ${CUSTOMER_LINK}

  <h2>3. ما الذي يحدث بعد ذلك (مقعد واحد، جهازان)</h2>
  <table class="doc-table">
    <thead><tr><th>الموقف</th><th>ما يعرضه التطبيق</th></tr></thead>
    <tbody>
      <tr><td>الجهاز 1 يفتح التطبيق</td><td>${status('VALID', 'ok')}؛ ويُشغل المقعد (<bdi>1/1</bdi>).</td></tr>
      <tr><td>الجهاز 2 يفتح التطبيق والجهاز 1 يُبقيه مفتوحاً</td><td>${status('INVALID', 'bad')} ${said('All seats of this license are in use. Close the app on another device and try again.')}</td></tr>
      <tr><td>الجهاز 1 يغلق التطبيق إغلاقاً عادياً</td><td>يتحرر المقعد فوراً؛ ويتحقق الجهاز 2 فتظهر ${status('VALID', 'ok')}.</td></tr>
      <tr><td>تعطل الجهاز 1 (انقطاع الكهرباء، إنهاء التطبيق قسراً)</td><td>يبقى المقعد مشغولاً نحو 3 دقائق، ثم يتحرر.</td></tr>
      <tr><td>ينقر البائع <strong>Disconnect</strong></td><td>${status('SESSION ENDED', 'warn')} ${said('This session was ended from the LicenPro dashboard and its seat was released. Validate the license again to take a free seat.')}</td></tr>
      <tr><td>يحظر البائع الجهاز</td><td>${status('BLOCKED', 'bad')} ${said('This device has been blocked from using this license. Contact your product owner or support.')} والتحقق مرة أخرى يعرض ${status('INVALID', 'bad')} بالجملة نفسها إلى أن يُرفع الحظر.</td></tr>
    </tbody>
  </table>
  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">جهاز يفقد الإنترنت</span>
      <p>الجهاز الذي يفقد اتصاله يعرض ${status('VALID — offline, retrying', 'warn')}. وبعد نحو 3 دقائق يحرر الخادم مقعده ويستطيع جهاز آخر أخذه. التطبيقات المبنية على <code>LicenPro.SDK</code> الإصدار 1.15.0 أو أحدث (BillCraft Desktop الإصدار 1.6.0 أو أحدث) تتوقف عند عودة الاتصال وتذكر السبب، مثل ${said('All concurrent seats for this license are in use. Close the application on another device and try again.')} أما التطبيقات الأقدم فكانت تظل تعرض <em>offline, retrying</em>، لذا حدّثها.</p>
    </div>
  </div>
  ${RUNNING_SHARED}

  <h2>4. إدارته (البائع)</h2>
  ${fig('walkthrough-floating-active-sessions.png', 'صفحة ترخيص عائم، تبويب Active Sessions مع جلسة مباشرة واحدة؛ المستخدم والجهاز وIP والمفتاح مخفية', '<strong><bdi>Licenses</bdi></strong> ثم الترخيص ثم <strong>Active Sessions</strong>: من يشغل مقعداً الآن.')}
  ${fig('walkthrough-floating-session-details.png', 'نافذة Session Details مع زري Block floating device وDisconnect؛ البيانات الشخصية مخفية', 'أيقونة العين في الصف ثم <strong>Session Details</strong>: <strong>Disconnect</strong> يحرر المقعد الآن (وليس حظراً)؛ و<strong>Block floating device</strong> يُبقي هذا الجهاز خارج الترخيص.')}
  ${fig('walkthrough-floating-block-device.png', 'نافذة Block floating device مع السبب وزر Block device and disconnect؛ اسم الجهاز مخفي', '<strong>Block floating device</strong>. تُدرج الأجهزة المحظورة في صفحة الترخيص تحت <strong>Blocked floating devices</strong>، مع <strong>Unblock</strong>.')}
  <p><strong>المقاعد:</strong> <strong>Edit License</strong> ثم ارفع <strong>Max Users</strong> فيستطيع جهاز آخر الانضمام فوراً. ولا يمكن النزول عن عدد المقاعد المستخدمة: ${said("The license wasn't saved — Max active users cannot be lower than the current seat usage (2).")}</p>

  <h3>أسئلة يطرحها العملاء</h3>
  <ul>
    <li><strong>«تقول الرسالة إن كل المقاعد مستخدمة، لكن لا أحد يعمل.»</strong> الجهاز الذي تعطل يحتفظ بمقعده نحو 3 دقائق. انتظر ثم حاول مرة أخرى، أو اطلب من البائع النقر على <strong>Disconnect</strong> للجلسة العالقة.</li>
    <li><strong>«فجأة يعرض تطبيقي SESSION ENDED.»</strong> أنهى البائع جلستك. انقر <strong>Validate License</strong> لأخذ مقعد حر.</li>
    <li><strong>«هل يمكنني استخدامه دون إنترنت؟»</strong> لا. المقعد العائم اتصال مباشر.</li>
  </ul>
  ${DEV_LINKS('<a href="/concurrent-license" class="integration-card"><i class="ki-outline ki-users"></i><h4>متزامن</h4><p>مقاعد تشغلها الأجهزة</p></a>')}
`;

/* ----------------------------------------------------------------- Concurrent */

export const CONCURRENT = `<header class="help-page-header">
    <h1>ترخيص متزامن (Concurrent)</h1>
    <p class="lead">يُسمح لعدد ثابت من الأجهزة باستخدام الترخيص. يأخذ كل جهاز مقعداً في أول مرة يتحقق فيها ويحتفظ به — <strong>وإغلاق التطبيق لا يعيد المقعد</strong>. ولنقل مقعد إلى جهاز آخر، يلغي البائع تفعيل الجهاز القديم.</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-screen"></i><h4>المقعد = جهاز</h4><p><strong>Max Users</strong> = كم جهازاً.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-cross"></i><h4>يحرره البائع</h4><p><strong>Deactivate</strong> في تبويب Activations.</p></div>
    <div class="integration-card"><i class="ki-outline ki-wifi"></i><h4>الأفضل مع Online</h4><p>لوضع Offline قيد: راجع الجزء 4.</p></div>
  </div>
  ${SEATS_TABLE}
  ${MASKED}

  <h2>1. إنشاء الترخيص (البائع)</h2>
  ${PRO_PLAN}
  ${fig('license-type-concurrent.png', 'معالج Generate License، خطوة License Type مع بطاقة Concurrent عليها علامة', 'الخطوة 1 — <strong><bdi>License Type</bdi></strong>: اختر Concurrent. (يقول نص البطاقة إن المقعد يتحرر عند إغلاق التطبيق؛ والواقع أن البائع هو من يحرره.)')}
  ${ACTIVATION_STEP}
  ${BASIC_INFO_STEP('في الترخيص المتزامن يكون العميل مطلوباً.')}
  ${fig('vendor-details-concurrent.png', 'معالج Generate License، خطوة Details لترخيص Concurrent مع Max Users عليه العلامة 1', 'الخطوة 4 — <strong><bdi>Details</bdi></strong>: (1) <strong>Max Users</strong> — عدد الأجهزة.')}
  ${CREATED_STEP}

  <h2>2. ما يراه العميل</h2>
  ${fig('example-portal-concurrent-revoked.png', 'صفحة License Details في بوابة العميل لترخيص Concurrent أُلغي: الحالة عليها 1 والنوع عليه 2؛ المفتاح مخفي', 'بوابة العميل: (2) النوع Concurrent. أُلغي ترخيص الاختبار هذا، لذا تعرض (1) الحالة <bdi>Revoked</bdi>.')}
  ${CUSTOMER_LINK}

  <h2>3. ما الذي يحدث بعد ذلك (مقعد واحد، جهازان)</h2>
  <table class="doc-table">
    <thead><tr><th>الموقف</th><th>ما يعرضه التطبيق</th></tr></thead>
    <tbody>
      <tr><td>الجهاز 1 يتحقق</td><td>${status('VALID', 'ok')}؛ يتفعّل الجهاز 1 ويشغل المقعد (<bdi>1/1</bdi>).</td></tr>
      <tr><td>الجهاز 2 يتحقق</td><td>${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td></tr>
      <tr><td>الجهاز 1 يغلق التطبيق</td><td>لا يتغير شيء: ما زال الجهاز 1 يحتفظ بالمقعد.</td></tr>
      <tr><td>البائع يلغي تفعيل الجهاز 1</td><td>يتحقق الجهاز 2 فتظهر ${status('VALID', 'ok')}.</td></tr>
      <tr><td>ينقر البائع <strong>Disconnect</strong> على جلسة قيد التشغيل</td><td>${status('SESSION ENDED', 'warn')} ${said('This session was ended from the LicenPro dashboard. Validate the license again to reconnect.')} ويحتفظ الجهاز بمقعده.</td></tr>
      <tr><td>ترخيص متزامن بوضع Offline على جهاز جديد دون إنترنت</td><td>${status('INVALID', 'bad')} ${said('Unable to reach the licensing server. Please check your internet connection and try again.')} — اتصل بالإنترنت ليتفعّل. وللتشغيل لاحقاً دون إنترنت، راجع <a class="doc-inline-link" href="/concurrent-license#offline">الترخيص المتزامن بوضع Offline</a>.</td></tr>
    </tbody>
  </table>
  ${fig('example-app-revoked.png', 'BillCraft Desktop يعرض REVOKED على ترخيص Concurrent قيد التشغيل؛ المفتاح مخفي', 'الإلغاء يصل إلى تطبيق متزامن قيد التشغيل خلال دقيقة تقريباً: REVOKED (العلامة 4).')}
  ${RUNNING_SHARED}

  <h2>4. إدارته (البائع)</h2>
  ${fig('vendor-activations-tab.png', 'تبويب Activations في ترخيص البائع مع زر Deactivate عليه العلامة 2؛ الجهاز والمستخدم وIP مخفية', '<strong><bdi>Licenses</bdi></strong> ثم الترخيص ثم <strong>Activations</strong>: (2) <strong>Deactivate</strong> للجهاز الذي لم يعد يحتاج إلى المقعد.')}
  <div id="offline" class="help-callout warning">
    <i class="ki-outline ki-wifi-square"></i>
    <div>
      <span class="callout-title">الترخيص المتزامن بوضع Offline: التشغيل دون إنترنت</span>
      <p>يحتاج كل جهاز إلى الإنترنت في المرة الأولى. وبعد ذلك يظل <code>ValidateAsync</code> <strong>يتصل بالخادم عند كل تشغيل</strong> مع هذا النوع، ومن دون إنترنت يجيب ${status('INVALID', 'bad')}. وللتشغيل دون إنترنت يجب أن يستدعي تطبيقك <code>ValidateOfflineAsync</code> عندما يتعذر الوصول إلى الخادم. لا يفعل BillCraft Desktop ذلك، لذا يحتاج إلى الإنترنت عند كل تشغيل. ولا ينطبق هذا القيد على Perpetual وTrial وSubscription وNode-Locked.</p>
    </div>
  </div>
  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">الترخيص المتزامن بوضع Offline يحتسب المقاعد أيضاً</span>
      <p>الترخيص المتزامن بوضع Offline يحجز مقعداً عند أول تفعيل له، مثل ترخيص Online. وقد تعرض قائمة التراخيص وضعه <em>Online</em> لأن ذلك التفعيل يتم عبر الإنترنت؛ أما ملف الترخيص والتطبيق فيعرضان <em>Offline</em>. ويقول جدول خطوة Activation إن <bdi>Device limit: Not enforced</bdi> لوضع Offline — أما في الترخيص المتزامن فالحد مطبّق.</p>
    </div>
  </div>

  <h3>أسئلة يطرحها العملاء</h3>
  <ul>
    <li><strong>«أغلقت التطبيق على جهازي القديم لكن الجديد ما زال مرفوضاً.»</strong> المقعد المتزامن يخص الجهاز، وليس التطبيق المفتوح. اطلب من البائع إلغاء تفعيل الجهاز القديم.</li>
    <li><strong>«يعرض تطبيقي SESSION ENDED.»</strong> أنهى البائع الجلسة؛ ويحتفظ جهازك بمقعده. انقر <strong>Validate License</strong> مرة أخرى.</li>
    <li><strong>«هل يمكنني العمل دون إنترنت؟»</strong> ما دام التطبيق مفتوحاً، نعم. أما لتشغيل التطبيق دون إنترنت، فيجب أن يكون الترخيص بوضع Offline وأن يدعم التطبيق ذلك: اسأل البائع.</li>
    <li><strong>«تطبيقي الثاني يقول Invalid session token.»</strong> الترخيص Online، وهو يسمح بتطبيق واحد يعمل على كل جهاز. اطلب من البائع ترخيصاً يناسب الحزم (<a class="doc-inline-link" href="/concurrent-license#suites">Concurrent بوضع Offline</a>).</li>
  </ul>

  <h2 id="suites">5. الحزم: عدة تطبيقات لمنتج واحد على جهاز واحد</h2>
  <p>الحزمة (suite) هي تطبيقان أو أكثر من المنتج نفسه يشغّلها العميل في الوقت نفسه على جهاز واحد، بترخيص واحد.</p>
  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">الترخيص Online لا يناسب الحزم</span>
      <p>يحتفظ الترخيص Online بجلسة واحدة لكل جهاز. وما دام التطبيق الأول يعمل، يُرفض التطبيق الثاني على الجهاز نفسه: ${said('Invalid session token. Reconnect to start a new session.')} (<code>InvalidSessionToken</code>).</p>
    </div>
  </div>
  <p>استخدم ترخيص <strong>Concurrent</strong> بوضع <strong>Offline</strong>، مع تشغيل <strong><bdi>Offline check-in</bdi></strong> في المنتج:</p>
  <ol>
    <li><strong><bdi>Generate License</bdi></strong>: النوع <strong>Concurrent</strong>، والتفعيل <strong>Offline</strong>، و<strong><bdi>Max Users</bdi></strong> = عدد الأجهزة.</li>
    <li><strong><bdi>Products → your product → Settings → Working without internet</bdi></strong>: فعّل <strong><bdi>Require offline devices to check in</bdi></strong>، ثم اضبط <strong><bdi>Check in every</bdi></strong> و<strong><bdi>Grace period after a missed check-in</bdi></strong>. الجهاز الذي يبقى دون اتصال مدة أطول يتوقف برسالة <code>CheckInRequired</code> حتى يتصل مرة واحدة (<a class="doc-inline-link" href="/sdk/offline-grace">العمل دون اتصال والسماح</a>).</li>
    <li>في كل تطبيق من الحزمة، تحقّق بـ <code>ValidateAsync</code> عندما يمكن الوصول إلى الخادم، وارجع إلى <code>ValidateOfflineAsync</code> عندما لا يمكن، على جهاز سبق أن تحقّق عبر الإنترنت:</li>
  </ol>
  <pre><code>// At start-up, in every app of the suite
LicenseValidationResult result;
if (await ServerReachableAsync())                  // your own short check, for example an 8-second request
{
    result = await client.ValidateAsync();         // activates this PC once, gets renewals and suspensions
    if (result.IsValid) File.WriteAllText(activatedFlagPath, DateTime.UtcNow.ToString("O"));
}
else if (File.Exists(activatedFlagPath))           // this PC validated online before
{
    result = await client.ValidateOfflineAsync();  // no internet: checks the license file on this PC
}
else
{
    return;                                        // first start on this PC: it needs internet once
}</code></pre>
  <table class="doc-table">
    <thead><tr><th>الحالة</th><th>النتيجة</th></tr></thead>
    <tbody>
      <tr><td>جهاز زائد على <bdi>Max Users</bdi></td><td>يُرفض: المقاعد محسوبة.</td></tr>
      <tr><td>تطبيقان من الحزمة على جهاز واحد</td><td>يعملان معاً على مقعد الجهاز الواحد.</td></tr>
      <tr><td>إعادة التشغيل دون إنترنت</td><td>${status('VALID', 'ok')} عبر <code>ValidateOfflineAsync</code>.</td></tr>
      <tr><td>البائع يجدّد الترخيص</td><td>تحصل التطبيقات على تاريخ الانتهاء الجديد عند فحصها التالي عبر الإنترنت، دون ملف ترخيص جديد.</td></tr>
      <tr><td>البائع يوقف الترخيص ثم يعيده</td><td>${status('INVALID', 'bad')} عند الفحص التالي عبر الإنترنت، ثم ${status('VALID', 'ok')} من جديد.</td></tr>
    </tbody>
  </table>
  <p>جُرّب على الخدمة الحية في 2026-12-16 بتطبيقين ‎.NET: حد المقاعد، وتطبيقان على جهاز واحد، وإعادة التشغيل دون إنترنت، والتجديد، والإيقاف ثم الإعادة.</p>
  ${DEV_LINKS('<a href="/floating-license" class="integration-card"><i class="ki-outline ki-people"></i><h4>عائم</h4><p>المقاعد تتبع التطبيق المفتوح</p></a>')}
`;

/* ---------------------------------------------------------------- Node-Locked */

export const NODE_LOCKED = `<header class="help-page-header">
    <h1>ترخيص مقفل على جهاز (Node-Locked)</h1>
    <p class="lead">يعمل الترخيص على <strong>جهاز واحد فقط</strong>. في أول مرة يتحقق فيها التطبيق، يسجل LicenPro بصمة العتاد (hardware fingerprint) لذلك الجهاز ويربط الترخيص به. ويُرفض المفتاح والملف نفسهما على أي جهاز آخر. اختر <strong>Auto-bind</strong> (يُربط أول جهاز فوراً) أو <strong>Product owner approval</strong> (توافق أنت على كل جهاز).</p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-lock"></i><h4>جهاز واحد</h4><p>الملف المنسوخ يعرض <bdi>WRONG DEVICE</bdi>.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>ربط تلقائي أو بموافقة</h4><p>يُحدد عند إنشاء الترخيص.</p></div>
    <div class="integration-card"><i class="ki-outline ki-wifi"></i><h4>Offline</h4><p>إنترنت مرة واحدة لربط الجهاز.</p></div>
  </div>
  ${MASKED}

  <h2>1. إنشاء الترخيص (البائع)</h2>
  ${PRO_PLAN}
  ${fig('license-type-node-locked.png', 'معالج Generate License، خطوة License Type مع بطاقة Node-Locked عليها علامة', 'الخطوة 1 — <strong><bdi>License Type</bdi></strong>: اختر Node-Locked.')}
  ${ACTIVATION_STEP}
  <p><strong>الخطوة 3 — <bdi>Basic Info</bdi>:</strong> مثل الأنواع الأخرى، لكنك تختار العميل من قائمة <strong>Enduser Customer</strong>. تعرض القائمة مستخدمي المنتج الذين لديهم وصول إلى هذا الإصدار، والعملاء الذين يملكون بالفعل ترخيصاً لهذا الإصدار. إذا ظهرت الرسالة <strong><bdi>No users assigned to this Software Release.</bdi></strong> فالعميل ليس في القائمة بعد. اطلب منه إنشاء حساب مجاني على <bdi>licenpro.tech</bdi> ببريده، ثم أنشئ ترخيص <strong>Trial</strong> لهذا البريد وللإصدار نفسه: فيظهر عندئذ بوصفه <strong>License holder</strong>. وإذا كان العميل عضواً في مؤسستك، فيمكنك بدلاً من ذلك إضافته من <strong><bdi>Product → Users</bdi></strong> ومنحه الإصدار في <strong>Access Matrix</strong>.</p>
  ${fig('platform-create-license-step-details-binding.png', 'معالج Generate License، خطوة Details مع Device binding mode: Auto-bind أو Product owner approval', 'الخطوة 4 — <strong><bdi>Details</bdi></strong>: وضع ربط الجهاز (Device binding mode) — <strong>Auto-bind</strong> أو <strong>Product owner approval</strong>.')}
  ${CREATED_STEP}

  <h2>2. الربط التلقائي (Auto-bind)</h2>
  <ol>
    <li><strong>الجهاز 1</strong> يتحقق فتظهر ${status('VALID', 'ok')}. أصبح الترخيص الآن مربوطاً بالجهاز 1؛ ويعرضه <strong>Active Devices</strong> في البوابة.</li>
    <li><strong>الملف والمفتاح نفسهما على الجهاز 2</strong> فتظهر ${status('WRONG DEVICE', 'bad')} ${said('This license is bound to a different device.')}</li>
  </ol>
  ${fig('example-app-wrong-device.png', 'BillCraft Desktop على جهاز ثانٍ يعرض WRONG DEVICE؛ المفتاح مخفي', 'الجهاز 2 مع ترخيص مربوط بجهاز آخر: WRONG DEVICE (العلامة 4).')}
  <p>يرى البائع الجهاز المرفوض فوراً:</p>
  ${fig('vendor-nl-sharing-banner.png', 'صفحة ترخيص البائع مع شريط Possible license sharing detected عليه العلامة 1', '(1) <strong><bdi>Possible license sharing detected</bdi></strong> — مع <strong>Review attempts</strong>.')}
  ${fig('vendor-nl-access-attempts.png', 'تبويب Access Attempts في ترخيص البائع مع جهاز واحد مرفوض عليه العلامة 1؛ الجهاز ومعرّف العتاد والبريد وIP مخفية', 'تبويب <strong>Access Attempts</strong>: (1) الجهاز المرفوض، وعدد محاولاته ووقتها. انقر <strong>Mark reviewed</strong> عند معالجته.')}

  <p>هل لدى العميل جهاز جديد؟ راجع <a class="doc-inline-link" href="/node-locked-license#move">5. نقل الترخيص إلى جهاز آخر</a>.</p>

  <h2>3. موافقة المالك (Product owner approval)</h2>
  ${fig('walkthrough-nl-awaiting-first-activation.png', 'تبويب Device Binding: Pending Activation وAwaiting First Activation', 'قبل أن يتحقق أي جهاز: <strong><bdi>Awaiting First Activation</bdi></strong>.')}
  <ol>
    <li><strong>الجهاز 1</strong> يتحقق فتظهر ${status('PENDING APPROVAL', 'warn')} ${said('This device is pending approval by the vendor of this license. Validate again after the vendor approves it.')}</li>
    <li><strong>البائع:</strong> يعرض <strong>Device Binding</strong> العبارة <strong>Device Awaiting Approval</strong> مع الزرين <strong>Approve Device</strong> و<strong>Reject</strong>.</li>
  </ol>
  ${fig('walkthrough-nl-awaiting-approval.png', 'تبويب Device Binding: Device Awaiting Approval مع زري Approve Device وReject؛ البيانات الشخصية مخفية', 'جهاز يطلب الربط.')}
  <ol start="3">
    <li><strong>الموافقة (Approve)</strong> ثم يتحقق العميل مرة أخرى فتظهر ${status('VALID', 'ok')}.</li>
    <li><strong>الرفض (Reject)</strong> فيعرض الجهاز ${status('REJECTED', 'bad')} ${said('The vendor rejected this device for this license. Contact the vendor if you need to use it here.')}</li>
  </ol>
  ${fig('walkthrough-nl-device-rejected.png', 'تبويب Device Binding: A device was rejected وزر Allow requests again', 'بعد الرفض. يتيح <strong>Allow requests again</strong> للجهاز أن يطلب الربط مرة أخرى.')}
  <p>الرفض يمنع ذلك الجهاز فقط. وأثناء انتظار جهاز ما، يُطلب من أي جهاز آخر يحاول التحقق أن ينتظر أيضاً؛ ولا يظهر في قائمتك إلا الجهاز الأول.</p>

  <h2>4. دون اتصال (Offline): إنترنت مرة واحدة</h2>
  <ol>
    <li>أنشئه بوضع التفعيل <strong>Offline</strong>.</li>
    <li><strong>الجهاز 1، مع إنترنت مرة واحدة:</strong> يتحقق فتظهر ${status('VALID', 'ok')}. هذا يربط الجهاز ويحفظ نسخة محمية بجانب التطبيق.</li>
    <li><strong>دون إنترنت:</strong> يفتح التطبيق بالحالة ${status('VALID (AUTO)', 'ok')}؛ ويعمل أيضاً <strong>Validate from Cache</strong> والتحقق من الملف مرة أخرى.</li>
    <li><strong>جهاز آخر</strong> بالملف نفسه فتظهر ${status('WRONG DEVICE', 'bad')}؛ ونسخ مجلد التطبيق لا ينجح أيضاً. وإذا لم يكن لدى ذلك الجهاز إنترنت، فإنه يعرض ${status('INVALID', 'bad')} ${said('Unable to reach the licensing server. Please check your internet connection and try again.')}</li>
  </ol>
  <p>يصل الإلغاء أو الحظر إلى جهاز Offline في المرة التالية التي يبدأ فيها التطبيق أو يتحقق والإنترنت متصل. استخدم Online إذا كنت بحاجة إلى إيقاف التطبيق؛ وإذا ضبطت <strong><bdi>days without internet</bdi></strong> على 0 فلن يفتح أبداً دون الخادم.</p>

  <h2 id="move">5. نقل الترخيص إلى جهاز آخر</h2>
  <p>عندما يستبدل العميل جهازه، يمكن أن ينتقل الترخيص معه. وهناك طريقتان: أن يبدأ العميل النقل من التطبيق وتوافق أنت عليه، أو أن تفك أنت ربط الجهاز القديم بنفسك.</p>

  <h3>العميل ينقله من التطبيق (وأنت توافق)</h3>
  ${fig('move-window.png', 'نافذة Move license في BillCraft: الجزء 1 على الجهاز القديم، الجزء 2 على الجهاز الجديد، مربع Important عليه العلامة 3', 'نافذة Move license في BillCraft Desktop: (1) على الجهاز الذي عليه الترخيص حالياً، (2) على الجهاز الجديد، (3) ما يجب أن يعرفه العميل.')}
  <ol>
    <li><strong>الجهاز القديم</strong> (الترخيص مربوط به): يفتح العميل <strong>Move license to another device…</strong>، ويكتب سبباً (اختياري) وينقر <strong>Get transfer code</strong>. يعمل الرمز <strong>24 ساعة</strong>. ولا يستطيع الطلب إلا الجهاز المربوط به الترخيص، ولترخيص Node-Locked فقط.</li>
    <li><strong>الجهاز الجديد:</strong> يكتب العميل الرمز في <strong>Transfer code from the old device</strong> وينقر <strong>Move license here</strong>. يجيب التطبيق ${said("Waiting for the product owner's approval. Try again after they approve moving the license to this device.")} ويبقى الترخيص يعمل على الجهاز القديم.</li>
    <li><strong>أنت</strong> يصلك إشعار، وتعرض صفحة الترخيص <strong>Device move requests</strong> مع From وTo والوقت والسبب. انقر <strong>Approve move</strong>، أو <strong>Decline</strong> مع سبب اختياري يراه العميل. ينتظر الطلب قراراً مدة تصل إلى <strong>7 أيام</strong>.</li>
  </ol>
  ${fig('move-requests-card.png', 'صفحة الترخيص مع بطاقة Device move requests: الطلب 1 والزران Approve move وDecline 2؛ المفتاح والبريد وأسماء الأجهزة مخفية', '<strong>Licenses</strong> ثم الترخيص: (1) طلب النقل المفتوح، (2) <strong>Approve move</strong> أو <strong>Decline</strong>.')}
  <ol start="4">
    <li><strong>الجهاز الجديد:</strong> ينقر العميل الزر مرة أخرى (<strong>Check again</strong>). فينتقل الترخيص: يتسلّم التطبيق <strong>ملف ترخيص لهذا الجهاز</strong> (SDK 1.16.1 وما بعده)، ويحفظه ويتحقق به فتظهر ${status('VALID', 'ok')}.</li>
    <li><strong>الجهاز القديم:</strong> تطبيق Online المفتوح يعرض ${status('DEACTIVATED', 'bad')} خلال دقيقة تقريباً. وعند التشغيل التالي يعرض ${status('WRONG DEVICE', 'bad')} ${said('This license is bound to a different device.')}</li>
  </ol>
  ${fig('move-old-device-after.png', 'BillCraft على الجهاز القديم بعد النقل: WRONG DEVICE 1 وزر Move license 2؛ المفتاح ومستخدم Windows مخفيان', 'الجهاز القديم بعد النقل: (1) <strong>WRONG DEVICE</strong>، (2) الزر الذي يبدأ النقل.')}

  <h4>الحدود</h4>
  <ul>
    <li><strong>3 عمليات نقل</strong> لكل ترخيص في السنة، و<strong>30 يوماً</strong> بين نقلين.</li>
    <li>نقل مفتوح واحد في كل مرة؛ ولإغلاقه استخدم <strong>Decline</strong> في صفحة الترخيص، أو يلغيه تطبيقك بالدالة <code>CancelTransferAsync</code> (لا يوجد زر لذلك في BillCraft).</li>
    <li>إذا غيّر الترخيص جهازه في الأثناء (مثلاً حين تفك ربطه)، لم يعد ممكناً قبول الطلب.</li>
  </ul>

  <h4>ما يراه العميل أثناء النقل</h4>
  <table class="doc-table">
    <thead><tr><th>الرسالة</th><th>المعنى</th></tr></thead>
    <tbody>
      <tr><td>${said('Code ready. This device keeps the license until the product owner approves the move.')}</td><td>حصل الجهاز القديم على رمز (يظهر مع وقت انتهائه).</td></tr>
      <tr><td>${said("Waiting for the product owner's approval. Try again after they approve moving the license to this device.")}</td><td>الرمز صالح؛ ولم تقرر بعد.</td></tr>
      <tr><td>${said('The license moved to this device. Close this window to validate it here.')}</td><td>تمت الموافقة: أصبح الترخيص وملفه على الجهاز الجديد.</td></tr>
      <tr><td>${said('The product owner declined moving this license to this device.')}</td><td>رفضت أنت؛ ويُضاف سببك بعد <bdi>"Reason:"</bdi>.</td></tr>
      <tr><td>${said('A move can only be requested from the device this license is bound to.')}</td><td>طُلب الرمز على جهاز لا يحمل الترخيص.</td></tr>
      <tr><td>${said('Only Node-Locked licenses can be moved to another device.')}</td><td>الأنواع الأخرى لا تستخدم النقل.</td></tr>
      <tr><td>${said("A move of this license to another device is already waiting for the product owner's approval.")}</td><td>اقبل الطلب المفتوح أو ارفضه أو ألغه أولاً.</td></tr>
      <tr><td>${said('This transfer code is waiting for approval for another device.')}</td><td>سبق إدخال الرمز على جهاز مختلف.</td></tr>
      <tr><td>${said('Transfer is not pending. Status: Expired')}</td><td>مضى أكثر من 7 أيام. اطلب رمزاً جديداً على الجهاز القديم. (وترى أنت ${said('This request waited too long for approval. Ask the customer to request the move again.')})</td></tr>
      <tr><td>${said('Maximum transfers (3) reached for this year')} / ${said('Transfer cooldown period active. Next transfer available after 2026-12-21')}</td><td>ينطبق الحد السنوي أو مدة الانتظار البالغة 30 يوماً.</td></tr>
    </tbody>
  </table>

  <h3>أنت تفك ربط الجهاز القديم</h3>
  <ol>
    <li>صفحة الترخيص ثم <strong>Unbind device</strong> فتظهر <strong><bdi>Device unbound</bdi></strong>. يفقد الجهاز القديم الوصول: تطبيق Online المفتوح يعرض ${status('DEACTIVATED', 'bad')} عند فحصه التالي. أما تطبيق Offline الذي يبقى دون إنترنت فيستمر في العمل.</li>
    <li><strong>الجهاز الجديد:</strong> يتحقق بمفتاح الترخيص وبملف ترخيص نُزّل <strong>الآن</strong> من البوابة فتظهر ${status('VALID', 'ok')}. أصبح هو الجهاز المربوط.</li>
  </ol>
  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">فك الربط قبل أن يتحقق الجهاز الجديد</span>
      <p>مع Auto-bind، أي جهاز يتحقق أولاً بعد فك الربط يأخذ الترخيص. اطلب من العميل إغلاق التطبيق على الجهاز القديم أولاً.</p>
    </div>
  </div>
  <p>للمطورين: <a class="doc-inline-link" href="/sdk/move-license">أضف «نقل الترخيص» إلى تطبيقك</a>.</p>

  <h2>6. إدارته (البائع)</h2>
  ${fig('platform-node-locked-device-binding.png', 'تبويب Device Binding مع الجهاز المربوط وسجل تفعيله؛ البيانات الشخصية مخفية', 'تبويب <strong>Device Binding</strong>: الجهاز المربوط ونظام تشغيله وسجله. لفك الربط أو نقل الترخيص استخدم بطاقة <strong>Transfer</strong> في تبويب <strong>Overview</strong>.')}
  <table class="doc-table">
    <thead><tr><th>إجراء البائع</th><th>تطبيق Online مفتوح (خلال دقيقة تقريباً)</th><th>التراجع</th></tr></thead>
    <tbody>
      <tr><td><strong>Revoke License</strong> (اكتب اسم الترخيص للتأكيد)</td><td>${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')}</td><td>غير ممكن: أصدر ترخيصاً جديداً.</td></tr>
      <tr><td>من الشريط الجانبي <strong>Activations</strong>، ثم <strong>View Details</strong> (أيقونة السهم)، ثم <strong>Block Device</strong> (يوقف كل ترخيص على هذا الجهاز)</td><td>${status('BLOCKED', 'bad')}</td><td><strong>Remove Block</strong>؛ ثم يتحقق العميل مرة أخرى فتظهر ${status('VALID', 'ok')}</td></tr>
      <tr><td><strong>Unbind device</strong></td><td>${status('DEACTIVATED', 'bad')}</td><td>أول جهاز يتحقق بعد ذلك يُربَط (أو يطلب الموافقة).</td></tr>
    </tbody>
  </table>
  ${DEV_LINKS('<a href="/perpetual-license" class="integration-card"><i class="ki-outline ki-key"></i><h4>دائم</h4><p>دفعة واحدة، وأي جهاز حتى حد معين</p></a>')}
`;
