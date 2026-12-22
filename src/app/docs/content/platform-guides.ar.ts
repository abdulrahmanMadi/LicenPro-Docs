import type { DocTopic } from '../doc-topic.types';

const link = (path: string, label: string) =>
  `<a class="doc-inline-link" href="${path}">${label}</a>`;

/** Dashboard screenshot with lightbox (full-resolution asset, no compression). */
const screenshot = (file: string, alt: string) =>
  `<figure class="doc-figure doc-figure-card">
    <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/${file}" data-doc-image-alt="${alt}" aria-label="عرض لقطة الشاشة بالحجم الكامل">
      <img src="assets/docs/${file}" alt="${alt}" loading="lazy" decoding="async" />
    </button>
    <figcaption class="doc-figure-caption">انقر على الصورة لفتح معاينة بدقة كاملة.</figcaption>
  </figure>`;

const HOST = 'https://licenpro.runasp.net';

export const PLATFORM_GUIDES_AR: Record<string, DocTopic> = {
  overview: {
    title: "نظرة عامة على النظام",
    lead: "كيف تعمل لوحة تحكم LicenPro وواجهة REST API المستضافة وSDK معاً: من إعداد المنتج الأول حتى التحقق من الترخيص داخل تطبيقك المنشور. أدلة SDK متاحة اليوم للغات ‎.NET وVB.NET وPython (pip install licenpro)، وJava وC++‎ في مرحلة المعاينة.",
    body: `
      <figure class="doc-figure doc-figure--hero doc-figure-card">
        <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/overview1.png" data-doc-image-alt="سير عمل LicenPro: لوحة التحكم لإعداد البائع، وREST API للعمليات أثناء التشغيل، وSDK داخل تطبيقات العملاء" aria-label="عرض مخطط سير العمل بالحجم الكامل">
          <img src="assets/docs/overview1.png" alt="سير عمل LicenPro: لوحة التحكم لإعداد البائع، وREST API للعمليات أثناء التشغيل، وSDK داخل تطبيقات العملاء" loading="lazy" decoding="async" />
        </button>
        <figcaption class="doc-figure-caption">انقر على الصورة لفتح معاينة بدقة كاملة.</figcaption>
      </figure>
      <div class="help-callout info help-callout--plain"><i class="ki-outline ki-information" aria-hidden="true"></i><div>
        <span class="callout-title">ثلاثة أجزاء</span>
        <p><strong>لوحة التحكم</strong> (JWT) هي المكان الذي يعرّف فيه البائع المنتجات والإصدارات والمفاتيح والتراخيص.
        و<strong><bdi>REST API</bdi></strong> هي واجهة الأتمتة والتشغيل: التحقق والتفعيلات والجلسات والسجلات.
        أما <strong>SDK</strong> فيكون داخل تطبيقك ويتحقق من ملفات الترخيص الموقّعة بالمفتاح العام للمنتج. يتوفر SDK للغات <strong><bdi>.NET</bdi></strong> و<strong><bdi>VB.NET</bdi></strong> و<strong>Python</strong> (<code>pip install licenpro</code>)؛ وJava و<bdi>C++</bdi> في مرحلة المعاينة. ويمكن لأي لغة أخرى استدعاء <bdi>REST API</bdi>.</p>
      </div></div>
      <div class="help-callout info help-callout--plain"><i class="ki-outline ki-key" aria-hidden="true"></i><div>
        <span class="callout-title">المفاتيح والرموز في لمحة</span>
        <p><strong>رمز تسجيل الدخول (JWT)</strong> — للأشخاص الذين يستخدمون لوحة التحكم. تحتاج إليه كل مسارات الإدارة (المؤسسات والمنتجات والتراخيص): <code>Authorization: Bearer &lt;token&gt;</code>. لا تضعه أبداً في تطبيق عميل.</p>
        <p><strong>مفتاح API</strong> — لتطبيقك. أنشئه من <strong><bdi>Settings → API keys</bdi></strong>؛ ويعمل مفتاح واحد مع كل المنتجات التي يديرها حسابك. يرسله SDK في <code>X-API-KEY</code>. ويعمل فقط على المسارات التي يستخدمها SDK، مثل <code>POST /api/Licenses/validate</code>. ${link('/quick-start#api-key', 'أين تضعه')}.</p>
        <p><strong>المفتاح العام</strong> — مفتاح واحد لكل منتج، يُدمج في تطبيقك لفحص ملفات الترخيص. <strong>المفتاح الخاص</strong> — يبقى على خادم LicenPro ويوقّع الملفات.</p>
      </div></div>
      <p>العنوان الأساسي لواجهة API المستضافة (السحابة): <code>${HOST}/api</code>. ملخص كل مسار: ${link('/api/overview', 'نظرة عامة على REST API')}.</p>

      <h2>من يفعل ماذا</h2>
      <figure class="doc-figure doc-figure--hero doc-figure-card">
        <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/platform-overview-who-does-what.png" data-doc-image-alt="من يفعل ماذا: فريق البائع في لوحة التحكم، والدمج والأتمتة من CI والفوترة، وتطبيقات العملاء مع SDK أو HTTPS، وكلها عبر LicenPro REST API" aria-label="عرض مخطط من يفعل ماذا بالحجم الكامل">
          <img src="assets/docs/platform-overview-who-does-what.png" alt="من يفعل ماذا: فريق البائع في لوحة التحكم، والدمج والأتمتة من CI والفوترة، وتطبيقات العملاء مع SDK أو HTTPS، وكلها عبر LicenPro REST API" loading="lazy" decoding="async" />
        </button>
        <figcaption class="doc-figure-caption">انقر على الصورة لفتح معاينة بدقة كاملة.</figcaption>
      </figure>
      <ul style="margin-left:1.25rem;">
        <li><strong>فريق البائع</strong> — الأشخاص في مؤسستك الذين يستخدمون لوحة التحكم لإنشاء المنتجات والإصدارات والتراخيص.</li>
        <li><strong>من يدمج الأنظمة</strong> — يستدعي مسارات الإدارة من الأدوات الداخلية باستخدام رمز تسجيل الدخول إلى لوحة التحكم. لا يعمل مفتاح API على هذه المسارات.</li>
        <li><strong>تطبيقات العملاء</strong> — تستخدم SDK (للغات <bdi>.NET</bdi> وVB.NET وPython) أو تستدعي <bdi>REST API</bdi>؛ وتتحقق من <code>license.bin</code> بلا إنترنت بالمفتاح العام، ويمكنها تحديث الحالة عبر الإنترنت من <code>${HOST}/api</code>.</li>
      </ul>

      <h2>المرحلة 1 — الإعداد (لوحة التحكم)</h2>
      <p>هذا هو الجانب الأيسر من المخطط: كل ما تفعله قبل أن يعمل تطبيقك على جهاز عميل.</p>
      <ol style="margin-left:1.25rem;">
        <li><strong>المؤسسة</strong> (اختيارية) — للفريق: أعضاؤه ودعواته ومنتجاته.</li>
        <li><strong>المنتج</strong> — تتبعه مفاتيح التوقيع والإصدارات والاستحقاقات وكل ترخيص صادر.</li>
        <li><strong>الإصدارات</strong> — أرقام إصدارات تتيح للتراخيص وفحص التحديثات استهداف إصدار أو قناة محددة.</li>
        <li><strong>الميزات ومجموعات الاستحقاق</strong> — تجميع اختياري للميزات في باقات تضعها على التراخيص.</li>
        <li><strong>مفاتيح RSA</strong> — تُنشأ مع المنتج؛ انسخ المفتاح العام إلى تطبيقك.</li>
        <li><strong>مفتاح API</strong> — أنشئه من <strong><bdi>Settings → API keys</bdi></strong> وضعه بجوار تطبيقك (${link('/quick-start#api-key', 'الطريقة')}).</li>
        <li><strong>التراخيص</strong> — اختر النوع (Perpetual، Trial، Subscription، Floating، Concurrent، Node-Locked، Credit-Based، Usage-Based، …)، وحدد الحدود، ثم نزّل <code>license.bin</code> وانسخ مفتاح الترخيص.</li>
      </ol>
      <p>قراءات أعمق: ${link('/guides/platform/organizations', 'المؤسسات')} · ${link('/first-organization', 'أول مؤسسة')} · ${link('/guides/platform/products', 'المنتجات')} · ${link('/guides/platform/releases', 'الإصدارات')} · ${link('/guides/platform/features-entitlements', 'الميزات والاستحقاقات')} · ${link('/rsa-keys', 'مفاتيح RSA')} · ${link('/guides/platform/licenses', 'التراخيص (البائع)')} · ${link('/first-product', 'أول منتج')} · ${link('/first-license', 'أول ترخيص')}.</p>

      <h2>خريطة تنقل لوحة التحكم</h2>
      <p>الأقسام الرئيسية في الشريط الجانبي، وأين تقرأ المزيد عنها:</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Dashboard</strong> (<code>/dashboard</code>) — المجاميع والرسوم البيانية وأحدث التفعيلات، وأكثر المنتجات استخداماً، والتراخيص التي تنتهي قريباً.</li>
        <li><strong>Institutions</strong> — ${link('/guides/platform/organizations', 'دليل المؤسسات')} · التبويبات: Overview وProducts وMembers وInvitations و<bdi>Audit Logs</bdi> وSettings.</li>
        <li><strong>Products</strong> — ${link('/guides/platform/products', 'دليل المنتجات')} · التبويبات: Overview وFeatures و<bdi>Entitlement Sets</bdi> و<bdi>Usage API</bdi> وReleases وLicenses وUsers و<bdi>Access Matrix</bdi> و<bdi>Audit Logs</bdi> وSettings. ويظهر <bdi>Meter Plans</bdi> عندما يكون للمنتج ترخيص Credit-Based أو Usage-Based.</li>
        <li><strong>Releases</strong> — ${link('/guides/platform/releases', 'دليل الإصدارات')} (قائمة عامة، وتبويب في كل منتج).</li>
        <li><strong>Licenses</strong> — ${link('/guides/platform/licenses', 'دليل التراخيص')} · معالج الإنشاء وتبويبات التفاصيل (Overview وActivations و<bdi>Active Sessions</bdi> و<bdi>Device Binding</bdi> و<bdi>Access Attempts</bdi> وUsage).</li>
        <li><strong>Activations</strong> — ${link('/guides/platform/activations', 'دليل التفعيلات')}.</li>
        <li><strong>Sessions</strong> — ${link('/guides/platform/sessions', 'دليل الجلسات')}.</li>
        <li><strong>Trials</strong> — ${link('/guides/platform/trials', 'دليل التراخيص التجريبية')}.</li>
        <li><strong>Storage</strong> — ${link('/guides/platform/storage', 'دليل التخزين')} (Drive وOneDrive والخادم المخصص والتخزين المتوافق مع S3).</li>
        <li><strong>Analytics</strong> — ${link('/guides/platform/analytics', 'دليل التحليلات')}.</li>
        <li><strong>Settings</strong> — ${link('/guides/platform/account-settings', 'إعدادات الحساب')} (الملف الشخصي والأمان والخطة ومفاتيح API).</li>
        <li><strong><bdi>My Audit Logs</bdi></strong> (<code>/dashboard/audit-logs</code>) — إجراءاتك، وما تفعله تطبيقاتك بمفاتيح API الخاصة بك (خطة Pro).</li>
      </ul>

      <p>العميل الذي ليس لديه منتج خاص به يرى قائمة أقصر: Dashboard و<bdi>My Licenses</bdi> وDownloads وSupport وSettings.</p>

      <h2>المرحلة 2 — التشغيل <bdi>(REST API)</bdi></h2>
      <p>منتصف المخطط: خادم LicenPro على <code>${HOST}/api</code>.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>التحقق عبر الإنترنت</strong> — <code>POST /api/Licenses/validate</code> مع <code>X-API-KEY</code> الخاص بك: يفحص الخادم الترخيص والجهاز وهل أُلغي الترخيص.</li>
        <li><strong>التفعيلات والجلسات</strong> — تطبيق اختياري لعدد المقاعد، والاستخدام المتزامن في Floating، ومعرفة الأجهزة المتصلة عبر heartbeat لأغراض الدعم والامتثال.</li>
        <li><strong>السجلات والتحديثات</strong> — مسارات يستخدمها SDK للبحث عن التحديثات ولإرسال أخطائه (مفعّل افتراضياً؛ عيّن <code>Logger</code> خاصاً بك لتغيير ذلك).</li>
        <li><strong>الأتمتة</strong> — تحتاج مسارات الإدارة إلى رمز تسجيل الدخول لمستخدم يدير المنتج.</li>
      </ul>
      <p>ابدأ من هنا: ${link('/api/overview', 'نظرة عامة على REST API')} · ${link('/api/licenses', 'API التراخيص')} · ${link('/api/activations-sessions', 'التفعيلات والجلسات')} · ${link('/api/telemetry', 'الإحصائيات والسجلات')}.</p>

      <h2>المرحلة 3 — التطبيق (SDK)</h2>
      <p>الجانب الأيمن من المخطط: الكود الذي يكون داخل تطبيقك. تستخدم الخطوات التالية أسماء <strong><bdi>.NET</bdi></strong>؛ وتتبع VB.NET وPython الخطوات نفسها.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>التهيئة مرة واحدة</strong> — شغّل <code>SdkBootstrap.OnApplicationStartup()</code> في تطبيقات سطح المكتب قبل النافذة الأولى. عنوان الخادم مدمج في SDK.</li>
        <li><strong>الثقة بلا إنترنت</strong> — يتحقق <code>LicenseClient</code> من توقيع RSA على <code>license.bin</code> بالمفتاح العام المدمج؛ ولا يوجد مفتاح خاص في التطبيق.</li>
        <li><strong>الفحص عبر الخادم</strong> — يسأل ترخيص Online الخادم؛ وعندما يتعذّر الوصول إليه تستمر معظم الأنواع في العمل خلال ${link('/sdk/offline-grace#online-days', 'الأيام التي تسمح بها')}. أما ترخيص Offline فيحتاج إلى الخادم مرة واحدة على كل جهاز؛ وبعد ذلك يفحص التطبيق الملف.</li>
      </ul>
      <p>تابع مع ${link('/sdk/overview', 'نظرة عامة على SDK ‎.NET')} · ${link('/sdk/configuration', 'الإعداد والتهيئة')} · ${link('/sdk/dotnet', 'دمج ‎.NET')} · ${link('/sdk/license-client', 'دورة حياة LicenseClient')}.</p>

      <h2>إضافات اختيارية أثناء التشغيل</h2>
      <p>بعد أن يعمل المسار الأساسي، تضيف الفرق عادةً واحداً أو أكثر مما يلي:</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>التفعيلات والجلسات</strong> — ${link('/sessions-activations', 'دليل الجلسات والتفعيلات')} وصفحتا ${link('/guides/platform/activations', 'التفعيلات')} و${link('/guides/platform/sessions', 'الجلسات')} في دليل المنصة.</li>
        <li><strong>نماذج الترخيص</strong> — Perpetual وTrial وSubscription وFloating وConcurrent وNode-Locked وCredit-Based وUsage-Based (في الشريط الجانبي: <em>نماذج الترخيص</em>).</li>
        <li><strong>Webhooks</strong> — ${link('/webhooks', 'Webhooks')} عدّاد الاستخدام: يُخبَر خادمك عندما يُغلق يوم أو شهر من الاستخدام.</li>
        <li><strong>التحديثات والسجلات</strong> — ${link('/sdk/updates-logging', 'التحديثات والسجلات في SDK')} لفحص التحديثات حسب الترخيص ولسجلات منظمة.</li>
      </ul>
    `,
  },
  organizations: {
    title: "المؤسسات",
    lead: "مساحة فريقك ومنتجاتك ودعواتك وسجل التدقيق. افهم أدوار المؤسسة، وكل تبويب في لوحة التحكم، ومراحل العضوية من الدعوة حتى الإزالة.",
    body: `
      <p>تجمع <strong>المؤسسة</strong> أفراد فريقك والمنتجات المسندة إليها. وهي <strong>اختيارية</strong>: يمكنك إنشاء المنتجات والتراخيص من دونها. أنشئها عندما تريد أن يدير أشخاص آخرون منتجاتك أيضاً؛ وهي تحدد من في فريقك يرى المنتجات ويديرها.</p>
      <p>الشرح خطوة بخطوة: ${link('/first-organization', 'أنشئ مؤسستك الأولى')}.</p>

      <h2>الأدوار (اقرأ هذا أولاً)</h2>
      <p>يستخدم LicenPro <strong>ثلاث طبقات من الصلاحيات</strong>. قد ترد كلمة admin في الأدلة بأكثر من معنى، فاربط كل إجراء بالطبقة الصحيحة:</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>دور النظام في JWT</strong> — <code>Admin</code> (مشغّل المنصة) أو <code>User</code> (بائع مسجّل). يتحكم في عناصر من الشريط الجانبي مثل سجلات النظام والتذاكر والمشتركين. <em>لا</em> يجعل الشخص مالكاً لمنتج تلقائياً.</li>
        <li><strong>الدور في المؤسسة</strong> — عضويتك في المؤسسة: <strong>Owner</strong> أو <strong><bdi>Institution Admin</bdi></strong> أو <strong><bdi>Reseller Admin</bdi></strong> أو <strong><bdi>Product Owner</bdi></strong> أو <strong>Member</strong>.</li>
        <li><strong>ملكية المنتج</strong> — الشخص الذي أنشأ المنتج. هو وحده يرى Users و<bdi>Access Matrix</bdi> و<bdi>Audit Logs</bdi> وSettings (مفاتيح التوقيع) في المنتج. ويمكن لأصحاب الأدوار Owner وAdmin و<bdi>Reseller Admin</bdi> في المؤسسة إدارة تراخيص المنتجات المسندة إلى المؤسسة وإصداراتها وميزاتها؛ ويمكن لصاحب دور <bdi>Product Owner</bdi> أن يفعل ذلك للمنتجات المسندة إليه.</li>
      </ul>
      <div class="help-callout info help-callout--plain"><i class="ki-outline ki-information" aria-hidden="true"></i><div>
        <span class="callout-title">الواجهة وAPI</span>
        <p>تتحقق بعض الصفحات فقط من أنك سجّلت الدخول إلى المنصة. <strong>الفحص المعتمد يجري على API.</strong> إذا ظهر زر لكن الخادم أعاد 403، فدورك في المؤسسة أو المنتج لا يملك هذه الصلاحية.</p>
      </div></div>

      <h2>دورة حياة المؤسسة</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>الإنشاء</strong> — معالج في <code>/dashboard/organizations</code> (في Identity: الاسم والموقع والدور الافتراضي عند الدعوة؛ وفي Branding: الشعار والوصف).</li>
        <li><strong>الإعداد</strong> — تبويب Settings: دور العضو الافتراضي (يكون محدداً مسبقاً عندما تدعو شخصاً) والعلامة التجارية. لا ينضم الأشخاص إلا بالدعوة.</li>
        <li><strong>الدعوة</strong> (خطة Pro) — دعوة مع دور، حتى لمن لديه حساب LicenPro: لا يُضاف أحد قبل أن يقبل. يراها أصحاب الحسابات داخل LicenPro (إشعار، ثم <strong><bdi>Institutions → Invitations for you</bdi></strong>: Accept أو Decline)؛ ويمكن لأي شخص القبول من رابط البريد <code>/auth/accept-invitation?token=…</code> (يتطلب تسجيل الدخول).</li>
        <li><strong>إسناد المنتجات</strong> — اربط المنتجات بالمؤسسة، وأضف مالكي المنتجات، وامنح الوصول لكل إصدار في <bdi>Access Matrix</bdi>.</li>
        <li><strong>التشغيل</strong> — يعمل الأعضاء على المنتجات المتاحة لهم؛ ويدير المسؤولون الفريق.</li>
        <li><strong>الحذف</strong> — لا يحذف المؤسسة إلا Owner. ولا يمكن نقل الملكية إلى شخص آخر.</li>
      </ol>

      <h2>تبويبات المؤسسة</h2>
      <p>كل تبويب صفحة فرعية داخل المؤسسة. تظهر التبويبات <strong>Members</strong> و<strong>Invitations</strong> و<strong><bdi>Audit Logs</bdi></strong> و<strong>Settings</strong> فقط عندما تكون قيمة <code>myRole</code> هي <code>Owner</code> أو <code>Admin</code> أو <code>ProductOwner</code> أو <code>ResellerAdmin</code>. أما <strong>Overview</strong> و<strong>Products</strong> فيراهما كل الأعضاء.</p>

      <h3>Overview</h3>
      <p>التبويب الذي يُفتح أولاً عند فتح مؤسسة: نظرة سريعة على ما يحدث فيها.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>البطاقات</strong> — الأعضاء والمنتجات المسندة والأعضاء النشطون.</li>
        <li><strong>الرسوم البيانية</strong> — التفعيلات عبر الزمن، والتراخيص حسب الحالة (Valid وExpired وRevoked).</li>
        <li><strong>تبديل المؤسسة</strong> — إذا كنت تنتمي إلى أكثر من مؤسسة، فتأكد من اسم المؤسسة في أعلى الصفحة قبل أن تغيّر أي بيانات.</li>
      </ul>
      <p><strong>مهام معتادة:</strong> فحص أسبوعي، وملخص للإدارة قبل مكالمة تجديد، والتأكد من إسناد منتج جديد.</p>

      <h3>Products</h3>
      <p>المنتجات المسندة إلى هذه المؤسسة. الإسناد هنا <em>لا</em> يُصدر تراخيص؛ بل يتيح للمؤسسة (وأعضائها) رؤية المنتجات التي أنشأتها في حسابك والوصول إليها.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>إسناد منتج</strong> — يمكن لأصحاب الأدوار Owner وAdmin و<bdi>Reseller Admin</bdi> إسناد المنتجات التي يملكونها: انقر <strong><bdi>Assign Product</bdi></strong> واختر منتجاً أو أكثر. يرى الأعضاء المنتجات التي يملكون صلاحية الوصول إليها في هذا التبويب وفي صفحة <strong>Products</strong>.</li>
        <li><strong>إلغاء الإسناد</strong> — يزيل الربط بالمؤسسة؛ ولا يحذف المنتج ولا تراخيصه من المنصة.</li>
        <li><strong>ما يراه العضو</strong> — لا يرى أصحاب دور Member إلا المنتجات المسندة إليهم أو التي مُنحوا الوصول إلى إصدار منها في <bdi>Access Matrix</bdi>، وليس كل منتج في حسابك.</li>
        <li><strong>الخطوة التالية</strong> — بعد الإسناد، يضيف مالكو المنتج المستخدمين ويمنحون الوصول إلى الإصدارات من داخل المنتج (${link('/guides/platform/products', 'دليل المنتجات')}).</li>
      </ul>
      ${screenshot('platform-organization-assign-product.png', 'نافذة Assign Product: اختيار المنتجات لربطها بالمؤسسة')}

      <h3>Members</h3>
      <p>أعضاء المؤسسة: من هم، وما دورهم، ومتى انضموا.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>Add Member</bdi></strong> (خطة Pro) — البريد الإلكتروني والدور: Member أو <bdi>Product Owner</bdi> أو Admin أو <bdi>Reseller Admin</bdi>. ولا يمنح دوري Admin و<bdi>Reseller Admin</bdi> إلا Owner.</li>
        <li><strong><bdi>Modify Role</bdi></strong> — يمكنك فقط منح أو تغيير الأدوار الأدنى من دورك. ولا يمكن جعل أي شخص Owner.</li>
        <li><strong>الإزالة</strong> — القاعدة نفسها: فقط من هم أدنى من دورك. ويمكن لصاحب دور <bdi>Product Owner</bdi> دعوة وإزالة أصحاب دور Member فقط.</li>
        <li><strong>الدور والوصول إلى المنتج</strong> — يتحكم الدور في المؤسسة في تبويبات المؤسسة؛ أما العمل على تراخيص كل منتج فيتحكم فيه مالكو المنتج و<bdi>Access Matrix</bdi>.</li>
      </ul>
      <p><strong>الأدوار باختصار:</strong> Member = يستخدم المنتجات التي يملك صلاحية الوصول إليها؛ <bdi>Product Owner</bdi> = يدير المنتجات المسندة إليه؛ Admin و<bdi>Reseller Admin</bdi> = الفريق والإعدادات وكل المنتجات المسندة، ما عدا ما يختص به Owner وحده.</p>
      ${screenshot('platform-organization-invite-member.png', 'نافذة Invite Team Member: البريد الإلكتروني والدور ورسالة الدعوة')}

      <h3>Invitations</h3>
      <p>قائمة الأشخاص الذين لم يقبلوا بعد. استخدمها عندما لا تصل الدعوة إلى شخص، أو لإلغاء دعوة أُرسلت بالخطأ.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>الحالة</strong> — Pending. الدعوة صالحة لمدة 7 أيام. ابحث بالبريد الإلكتروني.</li>
        <li><strong>Resend</strong> — يرسل بريداً برمز جديد بلا تغيير الدور المختار.</li>
        <li><strong><bdi>Cancel Invitation</bdi></strong> — يوقف الرابط فوراً.</li>
        <li><strong>انتهاء الصلاحية</strong> — يعرض كل صف متى تنتهي الدعوة. بعد ذلك تخرج من القائمة: ادعُ الشخص من جديد.</li>
        <li><strong>الأدوار في الواجهة</strong> — الأدوار نفسها في تبويب Members؛ ويظهر Admin وResellerAdmin معطّلين للجميع ما عدا Owner.</li>
      </ul>
      ${screenshot('platform-organization-invitations.png', 'تبويب Team Invitations في المؤسسة: دعوات معلّقة مع الدور والحالة وتاريخ الانتهاء')}

      <h3><bdi>Audit Logs</bdi></h3>
      <p>يعرض التبويب <strong>إجراءاتك أنت</strong> في هذه المؤسسة. ويحتاج إلى خطة Pro.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>الأعمدة</strong> — الوقت، والإجراء (مثل InvitationSent وLicenseCreated)، والمنتج، ونوع العنصر، واسمه، وعنوان IP.</li>
        <li><strong>المرشحات</strong> — نوع الإجراء ونوع العنصر والفترة، وبحث نصي.</li>
        <li><strong><bdi>Export CSV</bdi></strong> — نزّل القائمة المصفّاة لتحليلها في SIEM أو في جدول بيانات.</li>
        <li><strong>التفاصيل</strong> — تفتح أيقونة العين البيانات المنظمة لحدث واحد.</li>
        <li><strong>استخدمه مع Analytics</strong> — يعرض سجل التدقيق لحظة محددة؛ وتعرض ${link('/guides/platform/analytics', 'التحليلات')} الاتجاهات عبر الزمن.</li>
      </ul>
      ${screenshot('platform-organization-audit-logs.png', 'تبويب Audit Logs في المؤسسة: نشاط التراخيص والدعوات مع المرشحات والتصدير')}

      <h3>Settings</h3>
      <p>إعدادات موجهة إلى Owner، مقسّمة إلى أقسام فرعية (القائمة اليسرى داخل Settings):</p>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>General Settings</bdi></strong> — اسم المؤسسة والوصف والموقع.</li>
        <li><strong>Branding</strong> — شعار المؤسسة (PNG أو JPG أو GIF أو WebP، حتى <bdi>2 MB</bdi>).</li>
        <li><strong>Invitations</strong> — الدور المختار مسبقاً عندما تفتح نافذة الدعوة.</li>
        <li><strong><bdi>Delete institution</bdi></strong> — حذف المؤسسة (Owner فقط؛ لا يمكن التراجع عنه): يُزال أعضاؤها وإسناد المنتجات إليها ودعواتها المعلّقة؛ وتبقى المنتجات والإصدارات والتراخيص مع مالكيها.</li>
      </ul>
      <p><strong>قبل الحفظ:</strong> يرى أعضاؤك الوصف والموقع في صفحة المؤسسة؛ وينطبق الدور الافتراضي على الدعوة التالية، لا على الأعضاء الحاليين.</p>
      ${screenshot('platform-organization-settings-general.png', 'الإعدادات العامة للمؤسسة: الاسم والوصف والموقع وقسم Branding')}

      <h2>جدول أدوار المؤسسة</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Owner</strong> — كل شيء، بما في ذلك حذف المؤسسة ومنح دوري Admin و<bdi>Reseller Admin</bdi>.</li>
        <li><strong><bdi>Institution Admin</bdi></strong> — يدعو أصحاب دوري <bdi>Product Owner</bdi> وMember ويغيّر أدوارهم ويزيلهم؛ ويدير الإعدادات وكل المنتجات المسندة. لا يمكنه حذف المؤسسة.</li>
        <li><strong><bdi>Product Owner</bdi></strong> — يدعو أصحاب دور Member ويزيلهم؛ ويدير المنتجات المسندة إليه.</li>
        <li><strong>Member</strong> — يرى صفحة Overview والمنتجات التي يملك صلاحية الوصول إليها؛ ولا يدير الأعضاء.</li>
        <li><strong><bdi>Reseller Admin</bdi></strong> — له صلاحيات Admin نفسها: الأعضاء والمنتجات والإعدادات وتراخيص منتجات المؤسسة. مناسب لشريك يبيع منتجاتك؛ ولا يمنحه إلا Owner.</li>
      </ul>

      <h2>خطوات الدعوة</h2>
      <ol style="margin-left:1.25rem;">
        <li>افتح <strong><bdi>Members</bdi></strong> ثم <strong><bdi>Add Member</bdi></strong>، أو <strong><bdi>Invitations</bdi></strong> ثم <strong><bdi>Invite Member</bdi></strong>. تحتاج دعوة الأشخاص إلى خطة Pro.</li>
        <li>أدخل البريد الإلكتروني واختر الدور واكتب رسالة إن أردت، ثم أرسل.</li>
        <li>يستلم المدعو بريداً فيه رابط برمز. وإن كان لديه حساب، يصله إشعار أيضاً ويرى الدعوة تحت <strong><bdi>Institutions → Invitations for you</bdi></strong>.</li>
        <li>يقبل المدعو أو يرفض داخل LicenPro، أو يسجّل الدخول (أو ينشئ حساباً) من رابط البريد، فيصل إلى <code>/auth/accept-invitation?token=…</code>.</li>
        <li>عند القبول ينضم بالدور المختار ويُبلَّغ المسؤولون. وعند الرفض يُبلَّغ صاحب الدعوة والمسؤولون، ويمكن دعوة البريد نفسه مرة أخرى.</li>
        <li>يمكنك إعادة إرسال الدعوات المعلّقة أو إلغاؤها من <strong>Invitations</strong>.</li>
      </ol>

      <h2>الأتمتة عبر REST</h2>
      <p>تفعل المسارات تحت <code>/api/organizations</code> ما تفعله لوحة التحكم نفسه. تحتاج إلى رمز تسجيل الدخول (JWT). لا تعمل مفاتيح API هنا: فهي لتطبيقك ولـ SDK.</p>
      <p>${link('/api/organizations', 'API المؤسسات')} · ${link('/api/auth-users', 'تسجيل الدخول والمستخدمون')} · ${link('/guides/platform/products', 'المنتجات')} · ${link('/guides/platform/overview', 'نظرة عامة على النظام')}</p>
    `,
  },
  products: {
    title: "المنتجات",
    lead: "المنتج هو ما تتبعه مفاتيح RSA والإصدارات والاستحقاقات والتراخيص. شرح لكل تبويب في المنتج، وقواعد الملكية، وأقسام الإعدادات.",
    body: `
      <p><strong>المنتج</strong> هو التطبيق الذي ترخّصه. ملفات تراخيصه وإصداراته ومفاتيح توقيعه (RSA) تخصه وحده. تجمع المؤسسات المنتجات لفريق؛ ويدير <strong>مالكو المنتج</strong> أعمال الترخيص اليومية.</p>
      <p>الشرح خطوة بخطوة: ${link('/first-product', 'أنشئ منتجك الأول')} · ${link('/rsa-keys', 'مفاتيح RSA ومفتاح API')}.</p>

      <h2>دورة حياة المنتج</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>الإنشاء</strong> — الاسم، ورقم الإصدار الأول ومستواه، ووصف وصورة اختياريان.</li>
        <li><strong>الإعداد</strong> — الميزات ومجموعات الاستحقاق وتحديثات العملاء؛ وانسخ المفتاح العام من Settings إلى تطبيقك.</li>
        <li><strong>الفريق</strong> — أضف أعضاء المؤسسة في تبويب <strong>Users</strong>؛ وحدد الوصول إلى الإصدارات في <strong><bdi>Access Matrix</bdi></strong>.</li>
        <li><strong>النشر</strong> — انشر الإصدارات من تبويب <strong>Releases</strong> (${link('/guides/platform/releases', 'دليل الإصدارات')}).</li>
        <li><strong>إصدار التراخيص</strong> — من تبويب <strong>Licenses</strong> أو القائمة العامة (${link('/guides/platform/licenses', 'دليل التراخيص')}).</li>
        <li><strong>التشغيل</strong> — التفعيلات والجلسات والتحليلات الخاصة بهذا المنتج.</li>
        <li><strong>الإيقاف</strong> — اجعله غير نشط من <strong><bdi>Edit product</bdi></strong>، أو احذفه من Settings ثم <strong><bdi>Critical zone</bdi></strong> (تُحذف إصداراته وتراخيصه أيضاً).</li>
      </ol>

      <h2>من يرى المنتج</h2>
      <p>في LicenPro لا يرى المنتج إلا فريقك وعملاؤك:</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>فريقك</strong> — مالك المنتج؛ وأصحاب الأدوار Owner وAdmin و<bdi>Reseller Admin</bdi> في المؤسسة التي أُسند إليها المنتج؛ والأعضاء الذين تضيفهم إلى المنتج.</li>
        <li><strong>عملاؤك</strong> — من لديه ترخيص للمنتج. ولا يلزم أن يكونوا أعضاء في مؤسستك.</li>
      </ul>

      <h2>تبويبات المنتج (كما يراها المالك)</h2>
      <p>التبويبات التي تراها تعتمد على المنتج وعلى دورك:</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>العميل أو العضو</strong> — Overview وReleases وLicenses.</li>
        <li><strong>أصحاب الأدوار Owner وAdmin و<bdi>Reseller Admin</bdi> في المؤسسة، وصاحب دور <bdi>Product Owner</bdi> المسند إليه المنتج</strong> — يرون أيضاً Features و<bdi>Entitlement Sets</bdi> و<bdi>Usage API</bdi>.</li>
        <li><strong>مالك المنتج</strong> — كل التبويبات، ومعها Users و<bdi>Access Matrix</bdi> و<bdi>Audit Logs</bdi> وSettings.</li>
        <li>يظهر <strong><bdi>Meter Plans</bdi></strong> بعد أن يصبح للمنتج ترخيص Credit-Based أو Usage-Based.</li>
      </ul>

      <h3>Overview</h3>
      <p>التبويب الذي يُفتح أولاً عند فتح منتج. يبيّن المالكين والإصدار الحالي وعدد التراخيص، قبل أن تصدر المفاتيح أو تعدّل الاستحقاقات.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>شارة الحالة</strong> — Active أو Inactive. إذا انتهت خطة Pro لديك وأُقفل المنتج، تظهر في الأعلى رسالة فيها <strong><bdi>Renew Pro</bdi></strong>.</li>
        <li><strong>أعداد سريعة</strong> — الإصدارات والتراخيص والتفعيلات والمستخدمون والميزات.</li>
        <li><strong>المالكون</strong> — من يمكنه فتح Users و<bdi>Access Matrix</bdi> و<bdi>Audit Logs</bdi> وSettings.</li>
        <li><strong>بداية المستخدم</strong> — يبدأ أصحاب دور Member غالباً من هنا، ثم يفتحون Releases أو Licenses.</li>
      </ul>

      <h3>Features</h3>
      <p>قائمة ميزات هذا المنتج. يتحقق تطبيقك من الميزة <strong>باسمها</strong> عبر <code>FeatureManager</code> في SDK.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>Create Feature</bdi></strong> — الاسم والوصف ومجموعات الاستحقاق التي تنتمي إليها الميزة.</li>
        <li><strong>البحث</strong> — صفِّ القوائم الطويلة قبل تجميع الميزات في مجموعات.</li>
        <li><strong>لا تغيّر اسم</strong> ميزة بعد أن تنشر تطبيقك: يبحث الكود عن الاسم نفسه تماماً، بما في ذلك الأحرف الكبيرة.</li>
      </ul>
      <p>لمزيد من التفاصيل: ${link('/guides/platform/features-entitlements', 'الميزات والاستحقاقات')}.</p>

      <h3><bdi>Entitlement Sets</bdi></h3>
      <p>باقات قابلة لإعادة الاستخدام تجمع الميزات عند إصدار التراخيص. تختار مجموعة في معالج الترخيص بدلاً من تفعيل عشرات الخيارات لكل عميل.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>Create Set</bdi></strong> — الاسم والميزات التي تتضمنها والوصف.</li>
        <li><strong>اربطها بإصدار</strong> — عدّل الإصدار واختر المجموعة في خطوة <strong><bdi>Entitlement Sets</bdi></strong>.</li>
        <li><strong>معالج الترخيص</strong> — اختر المجموعات في الخطوة الأخيرة Details. المجموعة غير المرتبطة بالإصدار المختار لا تظهر هناك.</li>
      </ul>

      <h3>Releases</h3>
      <p>إصدارات هذا المنتج. يغطي الترخيص إصداراً واحداً أو أكثر، ويحصل افتراضياً على كل إصدار جديد تنشره.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>New Release</bdi></strong> — معالج من عدة خطوات: المعلومات الأساسية، ومجموعات الاستحقاق، والملفات، والملاحظات.</li>
        <li><strong>أعمدة الجدول</strong> — رقم الإصدار، والنوع (<bdi>Stable/Beta/…</bdi>)، والحالة، وتاريخ الإنشاء وتاريخ النشر، والتراخيص المرتبطة، والأجهزة.</li>
        <li><strong>صفحة Releases في الشريط الجانبي</strong> — إصدارات كل المنتجات التي تملكها.</li>
      </ul>
      <p>راجع ${link('/guides/platform/releases', 'دليل الإصدارات')} لمعرفة الفرق بين Draft وPublished وكيفية ربط الملفات.</p>

      <h3>Licenses</h3>
      <p>أصدر تراخيص هذا المنتج وعدّلها وألغها ونزّل ملفاتها.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>New License</bdi></strong> — أربع خطوات: <bdi>License Type</bdi> ثم Activation ثم <bdi>Basic Info</bdi> ثم Details.</li>
        <li><strong>التوزيع</strong> — مفتاح الترخيص وملف <code>license.bin</code> الموقّع من صفحة التفاصيل.</li>
        <li><strong>ما يراه العضو</strong> — يرى الأعضاء التراخيص الصادرة لهم؛ ولا ينشئ التراخيص أو يغيّرها إلا من يدير المنتج.</li>
        <li><strong>الأنواع</strong> — Perpetual وTrial وSubscription وFloating وConcurrent وNode-Locked وCredit-Based وUsage-Based (${link('/guides/platform/licenses', 'دليل التراخيص')}).</li>
      </ul>

      <h3>Users</h3>
      <p>أضف أعضاء مؤسستك إلى هذا المنتج. من تضيفه هنا يحصل على المنتج، لكن <strong>لا يصل إلى أي إصدار حتى تمنحه الإصدارات في <bdi>Access Matrix</bdi></strong>.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>Select Institution</bdi></strong> — المؤسسات التي أُسند إليها هذا المنتج.</li>
        <li><strong>اختيار عدة أعضاء</strong> — اختر أشخاصاً لم يُضافوا إلى المنتج بعد.</li>
        <li><strong>قائمة فارغة</strong> — عندما يكون كل أعضاء المؤسسة مضافين، توضح النافذة أنه لم يبقَ أحد لإضافته.</li>
        <li><strong>المالكون</strong> — موجودون في القائمة بالدور Owner، ولا يمكن إزالتهم من هنا.</li>
      </ul>
      ${screenshot('platform-product-add-user.png', 'نافذة Add User: اختيار المؤسسة وأعضائها')}

      <h3><bdi>Access Matrix</bdi></h3>
      <p>صلاحيات دقيقة لكل مستخدم ولكل إصدار. ضرورية عندما تريد أن يرى الأعضاء بعض الإصدارات فقط.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>Manage Access</bdi></strong> — قائمة بكل الإصدارات، ومعها <strong><bdi>Grant to all versions</bdi></strong> (يشمل الإصدارات القادمة).</li>
        <li><strong><bdi>Search versions</bdi></strong> — صفِّ قوائم الإصدارات الطويلة داخل النافذة.</li>
        <li><strong>شريط الحالة</strong> — يعرض عدد الإصدارات المتاحة للمستخدم من المجموع الكلي.</li>
        <li><strong>بلا صلاحية وصول</strong> — لا يمكن للعضو فتح ذلك الإصدار أو تنزيله، إلا إذا كان لديه ترخيص صالح يشمله. ولا تمنع هذه الصفحة تفعيل مفتاح ترخيص في تطبيقك. وفي <strong>Node-Locked</strong>، تحدد أيضاً من يمكنك اختياره عميلاً.</li>
      </ul>
      ${screenshot('platform-product-access-matrix-manage.png', 'نافذة Manage Access: منح كل مستخدم الوصول إلى الإصدارات، بما فيها الإصدارات القادمة')}

      <h3><bdi>Audit Logs</bdi></h3>
      <p>سجل تدقيق خاص بالمنتج، أضيق من سجل المؤسسة، لكنه يشمل أحداث التراخيص المرتبطة بهذا التطبيق. تحتاج سجلات التدقيق إلى خطة Pro.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>إجراءات معتادة</strong> — <bdi>License Created</bdi> و<bdi>License Deleted</bdi> و<bdi>License File Download</bdi>.</li>
        <li><strong>المرشحات والتصدير</strong> — كما في سجل المؤسسة: الإجراء ونوع العنصر والفترة وتصدير CSV.</li>
        <li><strong>في الدعم</strong> — قارن تذكرة العميل بعنوان IP والوقت قبل أن تلغي مفتاحاً.</li>
      </ul>
      ${screenshot('platform-product-audit-logs.png', 'تبويب Audit Logs في المنتج: من فعل ماذا، ومتى')}

      <h3>Settings</h3>
      <p>يضبط مالكو المنتج هنا سلوك التشغيل والمفاتيح. لا يرى المستخدمون وغير المالكين هذا التبويب أبداً.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>General</strong> — عدّل الوصف هنا. وانقر <strong><bdi>Edit product</bdi></strong> لتغيير الاسم أو الصورة أو الحالة.</li>
        <li><strong><bdi>Client product updates</bdi></strong> — خيار <strong><bdi>Offer product updates to clients</bdi></strong>؛ عند إيقافه لا تعيد واجهات التحديث أي ترقية لهذا المنتج.</li>
        <li><strong><bdi>Self-service trials</bdi></strong> — اسمح للجهاز ببدء تجربته بنفسه من تطبيقك، بلا حساب (${link('/trial-license', 'Trial')}).</li>
        <li><strong><bdi>Working without internet</bdi></strong> — كم يوماً تستمر تراخيص Online في العمل عندما يتعذّر الوصول إلى الخادم (من 0 إلى 30، و7 في البداية)، وهل يجب أن تتصل أجهزة Offline مرة كل بضعة أيام (${link('/sdk/offline-grace#online-days', 'العمل بلا إنترنت وفترة السماح')}).</li>
        <li><strong><bdi>License signing keys (RSA)</bdi></strong> — انسخ المفتاح العام لتطبيقك؛ ولا يغادر المفتاح الخاص الخادم أبداً (${link('/rsa-keys', 'دليل RSA')}).</li>
        <li><strong><bdi>Critical zone</bdi></strong> — احذف المنتج مع إصداراته وتراخيصه.</li>
      </ul>
      <p>تُنشأ المفاتيح مرة واحدة؛ ولا يوجد زر Regenerate. وإذا لزم استبدالها فافتح تذكرة دعم: التطبيقات المبنية بالمفتاح القديم ترفض ملفات الترخيص الجديدة. راجع ${link('/rsa-keys#replace-keys', 'استبدال المفاتيح')}.</p>
      ${screenshot('product-keys-build-into-app.png', 'Product Settings، قسم License signing keys (RSA): جزء Build into your app وفيه المفتاح العام وزر Copy')}

      <h2>من يمكنه فعل ماذا على المنتجات</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>مالك المنتج</strong> — كل شيء: التراخيص والإصدارات والميزات وUsers و<bdi>Access Matrix</bdi> و<bdi>Audit Logs</bdi> وSettings.</li>
        <li><strong>أصحاب الأدوار Owner وAdmin و<bdi>Reseller Admin</bdi> في المؤسسة</strong> — التراخيص والإصدارات والميزات والمجموعات لكل منتج مسند إلى المؤسسة.</li>
        <li><strong><bdi>Product Owner</bdi> (دور في المؤسسة)</strong> — الشيء نفسه، للمنتجات المسندة إليه.</li>
        <li><strong>Member</strong> — يرى المنتج وإصداراته المنشورة، ولا يفتح إلا الإصدارات التي يملك صلاحية الوصول إليها، ويرى تراخيصه الخاصة.</li>
      </ul>

      <h2>REST والتشغيل</h2>
      <p><code>/api/Products/…</code> — المنتجات والمفاتيح والإعدادات، باستخدام رمز تسجيل الدخول. ويستخدم تطبيقك مفتاح API (<code>X-API-KEY</code>) على مسارات SDK.</p>
      <p>${link('/api/catalog', 'API المنتجات والإصدارات')} · ${link('/api/licenses', 'API التراخيص')} · ${link('/sdk/dotnet', 'SDK ‎.NET')} · ${link('/guides/platform/overview', 'نظرة عامة على النظام')}</p>
    `,
  },
  releases: {
    title: "الإصدارات",
    lead: "إصدارات التطبيق التي تستهدفها التراخيص ويستخدمها فحص التحديثات. القائمة العامة وتبويب المنتج، ومستويات الإصدار، والطريق من المسودة إلى النشر.",
    body: `
      <p><strong>الإصدار</strong> نسخة من التطبيق تحت منتج، مثل <code>1.0.0 Stable</code> أو <code>2.0.0-beta</code>. يشير كل ترخيص صادر إلى معرّف إصدار، لكي يعرف التحقق والاستحقاقات وفحص التحديثات أي قناة تنطبق.</p>

      <h2>لماذا الإصدارات مهمة</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>إنشاء المنتج</strong> — يصبح رقم الإصدار الأول الذي تكتبه أول إصدار (راجع ${link('/first-product', 'منتجك الأول')}).</li>
        <li><strong>إنشاء الترخيص</strong> — تختار الإصدار في خطوة <bdi>Basic Info</bdi> من المعالج.</li>
        <li><strong>التحقق في SDK</strong> — يذكر ملف الترخيص الإصدارات التي يشملها.</li>
        <li><strong>التحديثات</strong> — يقارن SDK و<code>/api/Updates/…</code> إصدار العميل بقائمة الإصدارات.</li>
        <li><strong><bdi>Access Matrix</bdi></strong> — حدد الإصدارات التي يمكن لكل عضو رؤيتها وتنزيلها.</li>
      </ol>

      <h2>تبويب Releases في المنتج</h2>
      <p>المكان الأساسي لإدارة الإصدارات داخل المنتج. وتعرض صفحة <strong>Releases</strong> في الشريط الجانبي إصدارات كل المنتجات التي تملكها.</p>
      ${screenshot('platform-product-releases-list.png', 'تبويب Releases في المنتج: قائمة الإصدارات مع النوع والحالة وعدد التراخيص')}

      <h2>حقول الإصدار</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>رقم الإصدار</strong> — دلالي (<code>1.0.0</code>)، أو أولي (<code>1.0.0-alpha.1</code>)، أو بسيط (<code>1</code>)، أو برقم البناء (<code>1.0.0.1</code>)، حسب اختيارك في المعالج.</li>
        <li><strong>مستوى الإصدار</strong> — Stable (للإنتاج) أو Beta أو Alpha أو RC؛ ويدل على مستوى الدعم وسياسة التحديث.</li>
        <li><strong>الحالة</strong> — Draft: لا يراه العملاء. وPublished: يحصل عليه العملاء الذين يملكون صلاحية الوصول. والإصدار الأول، الذي يُنشأ مع المنتج، مسودة (Draft) أيضاً.</li>
        <li><strong>Changelog</strong> — يراه عملاؤك في نافذة التحديث داخل التطبيق. أما <strong><bdi>Release notes</bdi></strong> فنص أطول في صفحة الإصدار.</li>
        <li><strong>مجموعات الاستحقاق</strong> — اربط المجموعات التي تنطبق على هذا الإصدار (راجع الخطوة 2 من المعالج).</li>
        <li><strong>الملفات</strong> — ملفات التثبيت عبر ${link('/guides/platform/storage', 'موصلات التخزين')} (<bdi>Google Drive</bdi> أو OneDrive أو خادم مخصص أو حاوية متوافقة مع S3) بدلاً من رفع ملفات كبيرة عبر API.</li>
      </ul>

      <h2>خطوات العمل</h2>
      <ol style="margin-left:1.25rem;">
        <li>افتح المنتج ثم تبويب <strong>Releases</strong> (أو قائمة Releases العامة).</li>
        <li><strong><bdi>Create release</bdi></strong> — الخطوة 1: صيغة الترقيم ورقم الإصدار ومستواه.</li>
        <li>الخطوة 2: اختر مجموعات الاستحقاق التي تنطبق على هذا الإصدار.</li>
        <li>الخطوة 3: ارفع ملف الإصدار (<code>.zip</code> للتحديث بنقرة واحدة، حتى <bdi>500 MB</bdi>) أو اختر ملفاً من التخزين.</li>
        <li>الخطوة 4: سجل التغييرات وملاحظات الإصدار.</li>
        <li>الإصدار الجديد مسودة دائماً. عندما يصبح جاهزاً، افتح صفحة الإصدار وانقر <strong><bdi>Publish Release</bdi></strong>.</li>
        <li>لنقل العملاء إليه، استخدم <strong><bdi>Mandatory update</bdi></strong> أو <strong><bdi>Minimum supported version</bdi></strong> إذا لزم (أدناه).</li>
      </ol>
      ${screenshot('platform-create-release-basic-info.png', 'معالج Create Release، الخطوة 1: صيغة الترقيم ورقم الإصدار ومستواه')}

      <h2>صفحة تفاصيل الإصدار</h2>
      <p>تُفتح من صف في جدول الإصدارات أو من القائمة العامة. تعرض كل ما يحتاج إليه الدعم عن إصدار واحد.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>الشارات في الأعلى</strong> — صيغة الترقيم (Semantic) والمستوى (Stable) وحالة النشر (Published).</li>
        <li><strong>سجل التغييرات وملاحظات الإصدار</strong> — نص قابل للتعديل لفريقك وللعملاء.</li>
        <li><strong>مجموعات الاستحقاق</strong> — المجموعات التي تنطبق على هذا الإصدار.</li>
        <li><strong>بطاقة Files</strong> — الملف المرتبط من التخزين مع زر لتنزيله من السحابة (مثل ملف في <bdi>Google Drive</bdi>).</li>
        <li><strong>Edit</strong> — حدّث البيانات بلا تغيير معرّف الإصدار (أنشئ إصداراً جديداً عندما يكون التغيير كبيراً).</li>
      </ul>
      ${screenshot('platform-release-detail.png', 'صفحة تفاصيل الإصدار: سجل التغييرات والملاحظات ومجموعات الاستحقاق وتنزيل ملف من Google Drive')}

      <h2>حزمة التحديث (التحديث بنقرة واحدة)</h2>
      <p>ارفع <strong>ملف zip يحتوي الملفات الموجودة داخل مجلد تطبيقك</strong> كملف للإصدار، لتتمكن التطبيقات المرخّصة من تثبيت هذا الإصدار عبر <bdi>"Update &amp; restart"</bdi>. يجب أن يكون ملف <code>.exe</code> في المستوى الأول من ملف zip، لا داخل مجلد، وأن يكون إصدار الملف (file version) مطابقاً لرقم الإصدار. عند النشر يحسب LicenPro بصمة الملف (SHA-256) ويوقّعه بمفتاح RSA الخاص بالمنتج؛ ثم تعرض بطاقة <strong><bdi>Update package</bdi></strong> في صفحة الإصدار <bdi>"Ready for one-click update"</bdi>.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>Main executable</bdi></strong> — الملف الموجود في المستوى الأول من ملف zip والذي يُشغَّل بعد التحديث. اتركه فارغاً لاستخدام اسم الملف التنفيذي للتطبيق الحالي.</li>
        <li><strong><bdi>Mandatory update</bdi></strong> — لا يستطيع المستخدم تأجيله أو تخطّيه؛ وبعد تنزيله يُثبَّت عند التشغيل التالي.</li>
        <li><strong><bdi>Minimum supported version</bdi></strong> — يجب على العملاء الذين لديهم إصدار أقدم منه تثبيت هذا التحديث.</li>
        <li><strong><bdi>Verify package</bdi></strong> — بعد استبدال ملف إصدار منشور، تحقق منه لتُحسب البصمة ويُوقَّع من جديد.</li>
        <li><strong>Audience</strong> — تعرض البطاقة عدد التراخيص النشطة التي يُعرض عليها التحديث. يحصل الترخيص على الإصدارات الجديدة عندما يكون <strong><bdi>Receives new releases</bdi></strong> مفعّلاً (وهو الافتراضي للتراخيص الجديدة)؛ ولا تصل إصدارات Beta والمستويات الأخرى إلا إلى التطبيقات على تلك القناة.</li>
      </ul>
      <p>تأتي ملفات الإصدار من ${link('/guides/platform/storage', 'موصلات التخزين')} لديك. وفي جهة التطبيق: ${link('/sdk/auto-updates', 'أضف التحديث بنقرة واحدة')} (خطوة بخطوة) و${link('/sdk/updates-logging', 'التحديث التلقائي')} (مرجع).</p>

      <h2>الأدوار</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>من يدير المنتج</strong> — ينشئ الإصدارات ويعدّلها وينشرها. ولا يمكن حذف إصدار إلا إذا كان مسودة.</li>
        <li><strong>Member</strong> — يرى وينزّل الإصدارات المنشورة التي يملك صلاحية الوصول إليها.</li>
      </ul>

      <h2>API وSDK</h2>
      <p>المسارات: <code>/api/software-releases</code> (${link('/api/catalog', 'API الفهرس')}).</p>
    `,
  },
  'features-entitlements': {
    title: "الميزات ومجموعات الاستحقاق",
    lead: "عرّف الميزات، واجمعها في باقات، وضع المجموعات على التراخيص، وتحقق منها في SDK أثناء التشغيل.",
    body: `
      <p><strong>الميزة</strong> إمكانية واحدة في تطبيقك، مثل <code>ExportPdf</code>. و<strong>مجموعة الاستحقاق</strong> مجموعة من الميزات. تضع المجموعات على الترخيص، ويسأل تطبيقك SDK عن الميزات التي يملكها الترخيص.</p>

      <h2>الخطوات</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>أنشئ الميزات</strong> — افتح المنتج ثم <strong>Features</strong> ثم <strong><bdi>Create Feature</bdi></strong>.</li>
        <li><strong>أنشئ مجموعة</strong> — افتح المنتج ثم <strong><bdi>Entitlement Sets</bdi></strong> ثم <strong><bdi>Create Set</bdi></strong>، واختر ميزاتها.</li>
        <li><strong>اربط المجموعة بإصدار</strong> — عدّل الإصدار واختر المجموعة في خطوة <strong><bdi>Entitlement Sets</bdi></strong>.</li>
        <li><strong>ضعها على ترخيص</strong> — في معالج الترخيص، اختر المجموعات في الخطوة الأخيرة، <strong>Details</strong>. لا تظهر هناك إلا المجموعات المرتبطة بالإصدار المختار. ويمكنك اختيار أكثر من مجموعة.</li>
        <li><strong>تحقق منها في تطبيقك</strong> — <code>FeatureManager.IsFeatureEnabled("ExportPdf")</code>.</li>
      </ol>

      <h2>تبويب Features</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Name</strong> — يتحقق الكود من هذا الاسم نفسه تماماً؛ والأحرف الكبيرة مهمة. لا تغيّر اسم ميزة بعد أن تنشر تطبيقك.</li>
        <li><strong>Description</strong> — لك ولفريقك.</li>
        <li><strong><bdi>Entitlement sets</bdi></strong> — تعرض الوسوم الزرقاء المجموعات التي تضم الميزة.</li>
        <li><strong><bdi>Token cost</bdi></strong> — يظهر للمنتجات التي لها تراخيص Credit-Based: كم وحدة رصيد يكلّف الاستخدام الواحد.</li>
      </ul>
      <p>الميزة إما مفعّلة أو غير مفعّلة. ولإعطاء حدود مختلفة، أنشئ ميزة لكل مستوى، مثل <code>Projects10</code> و<code>ProjectsUnlimited</code>.</p>
      ${screenshot('platform-product-features.png', 'تبويب Features في المنتج: الميزات ومجموعات الاستحقاق التي تنتمي إليها')}

      <h2>تبويب <bdi>Entitlement Sets</bdi></h2>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>Create Set</bdi></strong> — الاسم والميزات التي تتضمنها والوصف.</li>
        <li><strong>Releases</strong> — تعرض الوسوم الإصدارات المرتبطة بالمجموعة. تربطها من الإصدار، لا من هنا.</li>
        <li><strong>Features</strong> — عدد الميزات في المجموعة.</li>
        <li><strong>بعد أن تغيّر مجموعة</strong> — يحصل كل ترخيص عليه هذه المجموعة على التغيير في ملف الترخيص التالي. نزّل الملف من جديد وأرسله إلى العميل؛ وحتى ذلك الحين يبقى التطبيق على الميزات القديمة.</li>
      </ul>
      ${screenshot('platform-product-entitlement-sets.png', 'تبويب Entitlement Sets: المجموعات مع ميزاتها والإصدارات المرتبطة بها')}

      <h2>التراخيص ذات الرصيد</h2>
      <p>لخصم رصيد أو استخدامات مقابل ميزة، استدعِ <code>LicenseClient.ConsumeMeterAsync</code>: راجع ${link('/credit-based-license', 'Credit-Based')} و${link('/usage-based-license', 'Usage-Based')}. لا تستخدم <code>FeatureUsageTracker</code> للمحاسبة: فهو لا يرسل شيئاً إلى الخادم.</p>

      <h2>الأدوار</h2>
      <p>من يدير المنتج يرى هذين التبويبين. أما الأعضاء والعملاء فلا يرونهما.</p>

      <p>${link('/sdk/features-usage', 'الميزات والاستخدام في SDK')} · ${link('/api/catalog', 'الفهرس في REST')} · ${link('/guides/platform/licenses', 'التراخيص (البائع)')} · ${link('/guides/platform/products', 'المنتجات')}</p>
    `,
  },
  licenses: {
    title: "التراخيص (البائع)",
    lead: "أصدر التراخيص ووزّعها وألغها وراقبها من لوحة التحكم. يشمل الدليل معالج الإنشاء بخطواته الأربع، وتبويبات التفاصيل (ومنها Usage للأنواع ذات الرصيد)، وأنواع التراخيص، وما يراه البائع وما يراه العميل.",
    body: `
      <p>ينشئ البائع <strong>التراخيص</strong> لمنتج وإصدار، ثم يوزّع <strong>مفتاح الترخيص</strong> وملف <code>license.bin</code> الموقّع. يحدد <em>نوع</em> الترخيص تاريخ الانتهاء والمقاعد والتفعيلات والجلسات وقواعد التحقق في SDK.</p>
      <p>الشرح خطوة بخطوة: ${link('/first-license', 'أنشئ ترخيصك الأول')} · أدلة الأنواع: ${link('/perpetual-license', 'Perpetual')}، ${link('/trial-license', 'Trial')}، ${link('/subscription-license', 'Subscription')}، ${link('/floating-license', 'Floating')}، ${link('/concurrent-license', 'Concurrent')}، ${link('/node-locked-license', 'Node-Locked')}، ${link('/credit-based-license', 'Credit-Based')}، ${link('/usage-based-license', 'Usage-Based')}.</p>

      <h2>نماذج الترخيص في لمحة</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Perpetual</strong> — دفع مرة واحدة؛ لا ينتهي أبداً؛ Online أو Offline؛ بحد للأجهزة (جهاز واحد افتراضياً).</li>
        <li><strong>Trial</strong> — تجربة لمدة محدودة؛ يمكن تمديدها أو تحويلها إلى ترخيص مدفوع.</li>
        <li><strong>Subscription</strong> — مدة متكررة؛ جدّده، أو ألغه عندما يغادر العميل.</li>
        <li><strong>Floating</strong> — مقاعد مشتركة؛ تُحسب بـ<em>الجلسات المفتوحة</em>؛ ويعمل عبر الإنترنت دائماً.</li>
        <li><strong>Concurrent</strong> — مفتاح مشترك للفريق؛ تُحسب مقاعده بـ<em>تفعيلات الأجهزة</em>.</li>
        <li><strong>Node-Locked</strong> — جهاز واحد لكل ترخيص؛ ربط بالجهاز مع إمكانية النقل؛ ربط تلقائي أو بموافقة المالك؛ وتُسجَّل محاولات الاستخدام من أجهزة أخرى ويُبلَّغ بها المالك.</li>
        <li><strong>Credit-Based</strong> (<code>MeteredToken</code>) — عبر الإنترنت فقط؛ رصيد مشترك؛ ولكل ميزة سعر بوحدات الرصيد. ${link('/credit-based-license', 'الدليل الكامل')}.</li>
        <li><strong>Usage-Based</strong> (<code>MeteredCount</code>) — عبر الإنترنت فقط؛ عدّاد استخدام مشترك؛ واستخدام واحد لكل عملية استهلاك. ${link('/usage-based-license', 'الدليل الكامل')}.</li>
      </ul>

      <p>في خطة <strong>Free</strong> يمكنك إنشاء تراخيص Perpetual وTrial (حتى 7 تراخيص و7 تفعيلات). كل الأنواع الأخرى تحتاج إلى أن يكون مالك المنتج على خطة Pro.</p>

      <h2>دورة حياة الترخيص (للبائع)</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>قبل البدء</strong> — منتج له إصدار. تُنشأ مفاتيح RSA مع المنتج.</li>
        <li><strong>الإنشاء</strong> — معالج من أربع خطوات <bdi>(License Type → Activation → Basic Info → Details)</bdi>.</li>
        <li><strong>التوزيع</strong> — انسخ مفتاح الترخيص، ونزّل <code>license.bin</code> من صفحة التفاصيل.</li>
        <li><strong>التفعيل (العميل)</strong> — يتحقق تطبيقك من الترخيص باستخدام SDK ومفتاح API الخاص بك.</li>
        <li><strong>التشغيل</strong> — راقب التفعيلات والجلسات، ومدّد التراخيص التجريبية، وعدّل المقاعد حيث يُسمح بذلك.</li>
        <li><strong>الإلغاء أو الحذف</strong> — يتوقف الترخيص فوراً عند العمل عبر الإنترنت؛ وتفشل الملفات غير المتصلة عند التحديث التالي عبر الإنترنت.</li>
        <li><strong>النقل</strong> — غيّر المستخدم الصادر له الترخيص أو جهاز Node-Locked حيث تسمح السياسة بذلك.</li>
      </ol>

      <h2>أين تعمل في لوحة التحكم</h2>
      <p>استخدم قائمة <strong>Licenses</strong> في الشريط الجانبي للبحث في كل المنتجات، أو افتح منتجاً ثم تبويب <strong>Licenses</strong> إذا كنت تعرف المنتج. ويستخدم العملاء صفحة <strong><bdi>My Licenses</bdi></strong> للتراخيص الصادرة إلى بريدهم الإلكتروني.</p>
      ${screenshot('platform-licenses-list.png', 'قائمة Licenses: الأعمدة Type وMode وStatus')}

      <h2>معالج الإنشاء — الخطوة 1: <bdi>License Type</bdi></h2>
      <p>اختر النوع أولاً؛ يبقى زر <strong>Next</strong> معطّلاً حتى تختار. كل ما بعده (المقاعد والجلسات والرصيد وربط الجهاز) يتبع هذا الاختيار. وتظهر شارة <strong>Pro</strong> على الأنواع التي لا تشملها خطتك.</p>
      ${screenshot('license-type-perpetual.png', 'الخطوة 1، License Type: البطاقات، وبطاقة Perpetual مميّزة')}

      <h2>معالج الإنشاء — الخطوة 2: Activation</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Online</strong> — يفحص الخادم الترخيص؛ وتظهر التفعيلات والجلسات في لوحة التحكم. ودون إنترنت تستمر <bdi>Perpetual</bdi> و<bdi>Trial</bdi> و<bdi>Subscription</bdi> و<bdi>Node-Locked</bdi> في العمل خلال ${link('/sdk/offline-grace#online-days', 'الأيام التي تسمح بها')} (7 في البداية).</li>
        <li><strong>Offline</strong> — يفحص التطبيق ملف الترخيص الموقّع. يحتاج كل جهاز إلى الإنترنت مرة واحدة، عند التفعيل الأول. يعمل مع Perpetual وTrial وSubscription وNode-Locked وConcurrent (مع قيد: راجع ${link('/concurrent-license#offline', 'Concurrent في وضع Offline')}).</li>
      </ul>
      <p>أما Floating وCredit-Based وUsage-Based فتعمل عبر الإنترنت دائماً.</p>
      ${screenshot('walkthrough-activation-mode.png', 'الخطوة 2، Activation: بطاقتا Online وOffline')}

      <h2>معالج الإنشاء — الخطوة 3: <bdi>Basic Info</bdi></h2>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>License name</bdi></strong> — مطلوب؛ يظهر في القوائم. ويكون اسم الملف الذي تنزّله <code>&lt;license name&gt;_license.bin</code>.</li>
        <li><strong>Product</strong> — يكون محدداً مسبقاً عندما تبدأ من منتج. و<strong><bdi>Software release</bdi></strong> — اختره دائماً.</li>
        <li><strong><bdi>Receives new releases</bdi></strong> — مفعّل افتراضياً: يحصل الترخيص على كل إصدار جديد منشور.</li>
        <li><strong>العميل</strong> — في Perpetual: <strong><bdi>Customer email (optional)</bdi></strong>. وفي Node-Locked: <strong><bdi>Enduser Customer</bdi></strong>، تختاره من القائمة. وفي الأنواع الأخرى: <strong><bdi>Customer / Institution</bdi></strong>، وهو مطلوب؛ اكتب البريد الإلكتروني للعميل.</li>
        <li><strong>Issuer</strong> — اسم شركتك، اختياري؛ ويمكن للتطبيق عرضه.</li>
      </ul>
      ${screenshot('vendor-basic-info.png', 'الخطوة 3، Basic Info: (1) المنتج، (2) الإصدار، (3) العميل، (4) اسم الترخيص')}

      <h2>معالج الإنشاء — الخطوة 4: Details</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>المدة</strong> — فترة التجربة أو مدة الاشتراك. ليس لـ Perpetual تاريخ انتهاء.</li>
        <li><strong>المقاعد</strong> — في Perpetual: <strong><bdi>Device limit</bdi></strong>، مطلوب. وفي Subscription: <strong><bdi>Device limit</bdi></strong>، وهو 1 افتراضياً؛ وتركه فارغاً يعني بلا حد. وفي Trial: اتركه 1، لأن الترخيص التجريبي يعمل على جهاز واحد. وفي Concurrent وFloating: <strong><bdi>Max Users</bdi></strong>، مطلوب. وفي Node-Locked: جهاز واحد دائماً.</li>
        <li><strong>الرصيد أو الاستخدامات</strong> — في Credit-Based وUsage-Based: <strong><bdi>Initial credits balance</bdi></strong> أو <strong><bdi>Initial uses balance</bdi></strong>، ومعه <strong><bdi>Meter plan</bdi></strong> إذا أردت كمية كل شهر.</li>
        <li><strong><bdi>Device binding mode</bdi></strong> — في Node-Locked فقط: <em>Auto-bind</em> أو <em><bdi>Product owner approval</bdi></em>.</li>
        <li><strong><bdi>Entitlement Sets</bdi></strong> — الميزات التي يملكها هذا الترخيص. لا تظهر إلا المجموعات المرتبطة بالإصدار المختار.</li>
        <li><strong>Notes</strong> — لفريقك.</li>
      </ul>
      <p>انقر <strong><bdi>Generate License</bdi></strong>. ثم انسخ مفتاح الترخيص ونزّل ملف الترخيص.</p>
      ${screenshot('vendor-details-perpetual.png', 'الخطوة 4، Details لترخيص Perpetual: (1) حد الأجهزة')}

      <h2>تبويبات تفاصيل الترخيص (للبائع)</h2>
      <p>تُفتح من أي صف ترخيص. تعتمد التبويبات التي تراها على نوع الترخيص.</p>

      <h3>Overview (يظهر دائماً)</h3>
      <p>ملخص في صفحة واحدة للعمل اليومي.</p>
      <ul style="margin-left:1.25rem;">
        <li>مفتاح الترخيص وشارة الحالة والنوع والإصدار والعميل وتاريخ الانتهاء.</li>
        <li>تنزيل <code>license.bin</code>، والإلغاء، والحذف، ونقل المستخدم، ورابط التعديل.</li>
        <li>انسخ المفتاح لإرساله بالبريد؛ ويربط سجل التدقيق التنزيلات بعنوان IP.</li>
      </ul>

      <h3>Activations</h3>
      <p>الأجهزة التي تستخدم هذا الترخيص. يظهر التبويب لتراخيص Online من كل الأنواع ما عدا Floating، ولتراخيص Concurrent في الوضعين.</p>
      <ul style="margin-left:1.25rem;">
        <li>يفتح <strong>View</strong> صفحة الجهاز؛ ويحرّر <strong>Deactivate</strong> مقعده.</li>
        <li><strong>لحظر</strong> جهاز، استخدم صفحة <strong>Activations</strong> في الشريط الجانبي.</li>
        <li><strong>للموافقة</strong> على جهاز Node-Locked، استخدم تبويب <strong><bdi>Device Binding</bdi></strong>.</li>
      </ul>
      ${screenshot('platform-node-locked-activations-tab.png', 'تفاصيل الترخيص: تبويب Activations مع صفوف الأجهزة والحالة')}
      <p>راجع ${link('/guides/platform/activations', 'التفعيلات')}.</p>

      <h3><bdi>Active Sessions</bdi></h3>
      <p>الاتصالات المفتوحة الآن عبر الإنترنت مع وقت آخر heartbeat. تظهر للتراخيص التي تعمل عبر الإنترنت، وخصوصاً ${link('/floating-license', 'Floating')} حيث تُحسب المقاعد بـ<em>الجلسات المفتوحة</em>، ولمراقبة ${link('/perpetual-license', 'Perpetual Online')} و${link('/node-locked-license', 'Node-Locked Online')}.</p>
      <ul style="margin-left:1.25rem;">
        <li>اقطع اتصال التطبيقات المتوقفة التي ما زالت تشغل مقاعد بعد تعطل التطبيق.</li>
        <li>انقر أيقونة العين لفتح جلسة: إصدار التطبيق وعنوان IP والموقع ومعرّف الجهاز (hardware ID)، وزر <strong>Disconnect</strong>.</li>
        <li>صفِّ القائمة حسب المتصل وغير المتصل.</li>
      </ul>
      ${screenshot('platform-node-locked-sessions-tab.png', 'تفاصيل الترخيص: تبويب Active Sessions وفيه جلسة مفتوحة واحدة')}
      <p>راجع ${link('/guides/platform/sessions', 'الجلسات')}.</p>

      <h3>Usage</h3>
      <p>لتراخيص <strong>Credit-Based</strong> و<strong>Usage-Based</strong> فقط: الرصيد أو العدّادات، وسجل الاستهلاك، والتعديلات اليدوية. راجع دليلي ${link('/credit-based-license', 'Credit-Based')} و${link('/usage-based-license', 'Usage-Based')}.</p>

      <h3><bdi>Device Binding</bdi> و<bdi>Access Attempts</bdi></h3>
      <p>لتراخيص <strong>Node-Locked</strong> فقط. يعرض <strong><bdi>Device Binding</bdi></strong> الجهاز المرتبط وسجله؛ وعندما ينتظر جهاز موافقتك، انقر هنا <strong><bdi>Approve Device</bdi></strong> أو <strong>Reject</strong>. ولفك الربط أو نقل الترخيص، استخدم بطاقة <strong>Transfer</strong> في <strong>Overview</strong>.</p>
      <p>يسرد <strong><bdi>Access Attempts</bdi></strong> الأجهزة الأخرى التي جرّبت الترخيص نفسه ورُفضت، مع معرّف الجهاز المرفوض (hardware ID) وعنوان IP وعدد المحاولات. يصلك إشعار، ويمكنك وضع علامة «تمت المراجعة» على كل محاولة. راجع ${link('/node-locked-license', 'كشف مشاركة ترخيص Node-Locked')}.</p>

      <h2>حالات الترخيص</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Valid</strong> — الترخيص يعمل.</li>
        <li><strong>Expired</strong> — مر تاريخ الانتهاء؛ جدّده أو مدّده.</li>
        <li><strong>Revoked</strong> — أُوقف نهائياً. لا يمكن التراجع عن ذلك.</li>
        <li><strong>Invalid</strong> — موقوف مؤقتاً. أعده إلى Valid من <strong>Edit</strong> ليعمل من جديد.</li>
      </ul>

      <h2>الأدوار</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>من يدير المنتج</strong> — ينشئ التراخيص ويعدّلها ويلغيها ويحذفها.</li>
        <li><strong>Member</strong> — يرى التراخيص الصادرة له؛ ولا يمكنه الإنشاء.</li>
        <li><strong>العميل</strong> — يرى صفحة <strong><bdi>My Licenses</bdi></strong>، وفيها التراخيص الصادرة إلى بريده الإلكتروني.</li>
      </ul>

      <h2>ما يستدعيه تطبيقك</h2>
      <p>تستدعي التطبيقات <code>POST ${HOST}/api/Licenses/validate</code> مع مفتاح API الخاص بك (<code>X-API-KEY</code>)؛ ويفعل SDK ذلك بدلاً منك.</p>
      <p>${link('/api/licenses', 'API التراخيص')} · ${link('/sdk/license-client', 'LicenseClient في SDK')} · ${link('/guides/platform/products', 'المنتجات')}</p>
    `,
  },
  activations: {
    title: "التفعيلات",
    lead: "الأجهزة والبيئات التي شغلت مقعداً في ترخيص. المراقبة العامة، وتبويب كل ترخيص، والحظر وإلغاؤه، وكيف يحسب كل نوع ترخيص الأجهزة.",
    body: `
      <p>يسجّل <strong>التفعيل</strong> أن جهازاً أو مستخدماً أو بيئة محددة شغلت مكاناً في ترخيص. يعتمد Node-Locked وConcurrent على التفعيلات؛ ويتتبعها <bdi>Perpetual Online</bdi> للامتثال والتدقيق.</p>
      <p>شرح مشترك مع الجلسات: ${link('/sessions-activations', 'دليل الجلسات والتفعيلات')} · ${link('/perpetual-license', 'Perpetual')} · ${link('/node-locked-license', 'Node-Locked')}.</p>

      <h2>دورة حياة التفعيل</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>تطبيق العميل يفعّل</strong> — التحقق في SDK أو <code>ActivationManager</code> مع بصمة الجهاز أو معرّفه.</li>
        <li><strong>الخادم يسجّل</strong> — صف تفعيل: معرّف الترخيص ومعلومات الجهاز والوقت والحالة (نشط أو غير نشط أو محظور).</li>
        <li><strong>تطبيق الحد</strong> — يمنع حد المقاعد التفعيلات الجديدة عند بلوغ الحد الأقصى.</li>
        <li><strong>موافقة Node-Locked</strong> — ينتظر الجهاز حتى توافق عليه من الترخيص، في تبويب <strong><bdi>Device Binding</bdi></strong> (عندما يحتاج الترخيص إلى موافقة).</li>
        <li><strong>الحظر</strong> — تحظر جهازاً مشبوهاً؛ فيفشل التطبيق عند الفحص التالي عبر الإنترنت.</li>
        <li><strong>إلغاء التفعيل</strong> — يحرّر العميل أو البائع المقعد لاستخدامه من جديد.</li>
      </ol>

      <h2>صفحة Activations العامة</h2>
      <p>في الشريط الجانبي: <strong>Activations</strong>. تعرض كل المنتجات، وتفيدك عندما لا تعرف بعد أي مفتاح ترخيص هو المعني.</p>
      ${screenshot('platform-activations-global-list.png', 'صفحة Activations العامة: البحث والمرشحات وأعمدة الجهاز والمستخدم وعنوان IP والحالة')}
      <ul style="margin-left:1.25rem;">
        <li><strong>البحث</strong> — اسم الجهاز أو بصمته أو عنوان IP أو مستخدم النظام.</li>
        <li><strong>مرشح الحالة</strong> — Active وInactive وBlocked.</li>
        <li><strong>الفترة</strong> — <bdi>7D / 30D / 90D</bdi> أو الكل أو فترة مخصصة، لفحص الفترة التي وقعت فيها مشكلة.</li>
        <li><strong>الحظر وإلغاء الحظر</strong> — في آخر الصف انقر <strong><bdi>View Details</bdi></strong> (أيقونة السهم)، ثم <strong><bdi>Block Device</bdi></strong> أو <strong><bdi>Remove Block</bdi></strong>. يُرفض الجهاز المحظور عند فحصه التالي عبر الإنترنت، لكل ترخيص عليه.</li>
        <li><strong>تعديل الملاحظات</strong> — افتح الترخيص ثم <strong>Activations</strong> ثم <strong>View</strong> ثم <strong><bdi>Edit Details</bdi></strong>.</li>
        <li><strong>ترخيص الجهاز</strong> — في النافذة نفسها، يفتحه <strong><bdi>View license</bdi></strong>.</li>
      </ul>
      <p>ترى أجهزة المنتجات التي تملكها أو تديرها.</p>

      <h2>تبويب Activations في كل ترخيص</h2>
      <p>طريق أسرع عندما يكون مفتاح الترخيص معروفاً لدى الدعم. يعرض أجهزة ترخيص واحد، مع <strong>View</strong> و<strong>Deactivate</strong>.</p>
      ${screenshot('platform-node-locked-activations-tab.png', 'تبويب Activations في الترخيص: صفوف الأجهزة لترخيص واحد')}

      <h2>حسب نوع الترخيص</h2>
      <table>
        <thead><tr><th>النوع</th><th>دور التفعيلات</th><th>ما يظهر عادةً في القائمة</th></tr></thead>
        <tbody>
          <tr><td><strong>Node-Locked</strong></td><td>جهاز واحد مرتبط</td><td><code>1/1</code></td></tr>
          <tr><td><strong>Concurrent</strong></td><td>حد المقاعد على الأجهزة المسجّلة</td><td><code>3/5</code></td></tr>
          <tr><td><strong><bdi>Perpetual Online</bdi></strong></td><td>حد الأجهزة، وهو 1 افتراضياً</td><td><code>1/1</code></td></tr>
          <tr><td><strong>Floating</strong></td><td>لا تُستخدم؛ تأتي المقاعد من الجلسات</td><td><code>2/5</code> (الجلسات المفتوحة / <bdi>Max Users</bdi>)</td></tr>
          <tr><td><strong><bdi>Credit-Based / Usage-Based</bdi></strong></td><td>يُسجَّل كل جهاز؛ ولا يوجد حد للأجهزة</td><td>عدد الأجهزة</td></tr>
          <tr><td>تراخيص <strong>Offline</strong> (ما عدا Concurrent)</td><td>لا يظهر تبويب Activations، ولا يُطبَّق حد الأجهزة</td><td><code>0/1</code></td></tr>
        </tbody>
      </table>

      <h2>الأدوار</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>من يدير المنتج</strong> — يرى القائمة، ويحظر الأجهزة ويلغي حظرها ويلغي تفعيلها.</li>
        <li><strong>Member</strong> — لا توجد لديه صفحة Activations.</li>
      </ul>

      <p>${link('/api/activations-sessions', 'API التفعيلات والجلسات')} · ${link('/sdk/activation-session', 'التفعيل في SDK')} · ${link('/guides/platform/sessions', 'الجلسات')}</p>
    `,
  },
  sessions: {
    title: "الجلسات",
    lead: "الاتصالات المفتوحة الآن عبر الإنترنت: فحص heartbeat، والاستخدام المتزامن في Floating، ومراقبة Perpetual وNode-Locked، ومعرفة من هو متصل عند الدعم.",
    body: `
      <p>تمثل <strong>الجلسة</strong> اتصالاً نشطاً لتطبيق عبر الإنترنت: المستخدم والجهاز وإصدار التطبيق وآخر heartbeat. تكمّل الجلسات التفعيلات: يحد Floating عدد الجلسات <em>المتزامنة</em>؛ وتستخدم تراخيص Perpetual وNode-Locked المتصلة الجلسات لتتمكن من معرفة من هو متصل.</p>
      <p>شرح مشترك: ${link('/sessions-activations', 'دليل الجلسات والتفعيلات')} · ${link('/perpetual-license', 'Perpetual Online')} · ${link('/node-locked-license', 'Node-Locked Online')}.</p>

      <h2>دورة حياة الجلسة</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>البدء</strong> — يفتح <code>SessionManager</code> في SDK جلسة بعد نجاح التحقق أو التفعيل.</li>
        <li><strong>Heartbeat</strong> — إشارة دورية تُبقي الجلسة حية؛ وعندما تنقطع تظهر الجلسة غير متصلة.</li>
        <li><strong>فحص المقاعد</strong> — في Floating تُقارن الجلسات المفتوحة بقيمة <strong><bdi>Max Users</bdi></strong>.</li>
        <li><strong>الانتهاء</strong> — يحرّر إغلاق التطبيق أو استدعاء الإنهاء المقعد.</li>
        <li><strong>قطع الاتصال (من البائع)</strong> — أنهِ الجلسات العالقة من لوحة التحكم.</li>
              </ol>

      <h2>صفحة Sessions العامة</h2>
      <p>في الشريط الجانبي: <strong>Sessions</strong> (بعنوان <bdi>Active Sessions</bdi>). تعرض من هو متصل الآن. وتحتاج إلى أن يكون مالك المنتج على خطة Pro.</p>
      ${screenshot('platform-sessions-global-list.png', 'صفحة Active Sessions العامة: خيار Live والبحث وعمر heartbeat وقطع الاتصال')}
      <ul style="margin-left:1.25rem;">
        <li><strong>Live</strong> — تحديث تلقائي ما دام مفعّلاً (مفيد عند نشر إصدار أو نقل التراخيص).</li>
        <li><strong>البحث</strong> — المستخدم أو الجهاز أو اسم الترخيص أو عنوان IP أو نظام التشغيل.</li>
        <li><strong>Disconnect</strong> — انقر أيقونة السهم في آخر الصف، ثم <strong>Disconnect</strong>. في Floating: يتحرر المقعد ويتوقف التطبيق عند heartbeat التالي. وفي الأنواع الأخرى: تنتهي الجلسة فقط؛ ويبقى الترخيص صالحاً ويتصل التطبيق من جديد عند التحقق التالي.</li>
        <li><strong>التفاصيل</strong> — إصدار التطبيق وعنوان IP والموقع ومعرّف الجهاز (hardware ID).</li>
      </ul>

      <h2>تبويب <bdi>Active Sessions</bdi> في كل ترخيص</h2>
      <p>البيانات نفسها التي في الصفحة العامة، لترخيص واحد. مناسب لمفتاح Perpetual أو Node-Locked أو Floating واحد.</p>
      ${screenshot('platform-node-locked-sessions-tab.png', 'تبويب Active Sessions في الترخيص مع heartbeat وأزرار قطع الاتصال')}

      <h2>متى تهم الجلسات</h2>
      <table>
        <thead><tr><th>النوع</th><th>دور الجلسات</th></tr></thead>
        <tbody>
          <tr><td><strong>Floating</strong></td><td>أساس حساب المقاعد: الجلسات المفتوحة معاً = عدد المقاعد</td></tr>
          <tr><td><strong><bdi>Perpetual Online</bdi></strong></td><td>معرفة المتصلين، وكشف إساءة الاستخدام، وقطع الاتصال عند الدعم</td></tr>
          <tr><td><strong><bdi>Node-Locked Online</bdi></strong></td><td>جلسة نشطة واحدة عادةً؛ ويثبت heartbeat أن التطبيق ما زال يعمل</td></tr>
          <tr><td><strong>Subscription</strong></td><td>تعرض من يستخدم التطبيق الآن</td></tr>
          <tr><td><strong><bdi>Credit-Based / Usage-Based</bdi></strong></td><td>توجد جلسة دائماً ما دام التطبيق يعمل؛ والرصيد والاستخدامات في تبويب Usage</td></tr>
        </tbody>
      </table>

      <h2>الأدوار</h2>
      <p>يرى الجلسات هنا مالك المنتج وأصحاب الأدوار Owner وAdmin و<bdi>Reseller Admin</bdi> في المؤسسة. ويراها صاحب دور <bdi>Product Owner</bdi> في المؤسسة من صفحة كل ترخيص. أما أصحاب دور Member فلا يرونها.</p>

      <p>${link('/api/activations-sessions', 'المسارات في REST')} · ${link('/sdk/activation-session', 'الجلسات في SDK')} · ${link('/guides/platform/activations', 'التفعيلات')}</p>
    `,
  },
  trials: {
    title: "التراخيص التجريبية",
    lead: "تراخيص لتجربة التطبيق مدة محدودة، وحملات التجربة، وتمديدها وتحويلها، والفرق بينها وبين تراخيص الاشتراك.",
    body: `
      <p><strong>تراخيص Trial</strong> تتيح تجربة التطبيق مدة محدودة. تعرض صفحة <strong>Trials</strong> في لوحة التحكم تجربة جارية واحدة لكل إصدار، وتجاربه المنتهية. أما كل تراخيص Trial فتجدها في <strong>Licenses</strong> باستخدام مرشح النوع.</p>

      <h2>دورة حياة الترخيص التجريبي</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>الإصدار</strong> — معالج الترخيص بالنوع Trial مع مدة التجربة (أيام أو ساعات).</li>
        <li><strong>التفعيل</strong> — يستخدم العميل المفتاح. تبدأ المدة عندما تنشئ الترخيص التجريبي، لا عندما يفعّله العميل.</li>
        <li><strong>المراقبة</strong> — صفِّ <code>/dashboard/trials</code> حسب Active وExpired وConverted وCancelled.</li>
        <li><strong>التمديد</strong> — تضيف وقتاً لمتابعة البيع (من API ومن الواجهة).</li>
        <li><strong>الإنهاء المبكر</strong> — تنهي التجربة قبل موعدها.</li>
        <li><strong>التحويل</strong> — ينشئ <strong>ترخيصاً جديداً</strong> (Perpetual أو Node-Locked أو Subscription) له <strong>مفتاح جديد</strong>. وتُنسخ مجموعات الاستحقاق. يرسل LicenPro المفتاح الجديد بالبريد إذا كان في الترخيص التجريبي بريد العميل؛ وإلا فأرسله بنفسك.</li>
      </ol>

      <h2>ما يمكنك فعله في صفحة Trials</h2>
      <p>في الشريط الجانبي: <strong>Trials</strong>. لا يظهر Extend وConvert إلا ما دام الترخيص التجريبي <strong>Active</strong>.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>التصفية حسب الحالة</strong> — Active وExpired وConverted وCancelled.</li>
        <li><strong>البحث</strong> — اسم التجربة أو الإصدار أو المنتج أو اسم الترخيص أو مفتاح الترخيص.</li>
        <li><strong>تمديد التجربة</strong> — يؤخّر تاريخ الانتهاء؛ ويُكتب ذلك في سجل التدقيق.</li>
        <li><strong>إنهاء التجربة</strong> — يتوقف التطبيق عند الفحص التالي عبر الإنترنت. أما تجربة Offline على جهاز لا يتصل فتستمر حتى تاريخ انتهائها.</li>
        <li><strong><bdi>Create trial license</bdi></strong> — يفتح معالج الترخيص والنوع <strong>Trial</strong> مختار.</li>
        <li><strong>فتح تفاصيل الترخيص</strong> — كل التفعيلات والجلسات عندما تحتاج إليها.</li>
      </ul>

      <h2>الفرق بين Trial وSubscription</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Trial</strong> — للتجربة؛ مقعد واحد غالباً؛ يُستخدم في التسويق؛ وقد ينتهي تلقائياً بلا دفع.</li>
        <li><strong>Subscription</strong> — مدة متكررة مرتبطة بتجديد الدفع؛ راجع ${link('/subscription-license', 'نوع Subscription')}.</li>
      </ul>

      <h2>الأدوار</h2>
      <p>يمكن لمالك المنتج تمديد تراخيصه التجريبية وإنهاؤها وتحويلها. ولا يستطيع أصحاب دور Member ذلك.</p>

      <p>${link('/api/trials-transfers', 'API التراخيص التجريبية والنقل')} · ${link('/trial-license', 'نوع Trial')} · ${link('/guides/platform/licenses', 'التراخيص (البائع)')} · ${link('/guides/platform/analytics', 'التحليلات')}</p>
    `,
  },
  analytics: {
    title: "التحليلات والإحصائيات",
    lead: "أرقام الاستخدام، واتجاهات التفعيل، وتوزيع التراخيص، والتصدير، لمنتجات مؤسسة.",
    body: `
      <p>تجمع صفحة <strong>Analytics</strong> أرقام التشغيل: عدد التراخيص النشطة، ومتى تزيد التفعيلات، وتحويل التراخيص التجريبية، واستخدام كل منتج. وهي تكمّل القوائم (Licenses وActivations) بعرض الأرقام عبر الزمن.</p>

      <h2>أين تجدها</h2>
      <p>افتح <strong>Analytics</strong> من الشريط الجانبي. صفحة واحدة بأقسام قابلة للتصفية، بلا تبويبات فرعية.</p>

      <h2>أقسام الصفحة</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>المؤسسة</strong> — تحتاج إلى مؤسسة. تحسب الصفحة المنتجات المسندة إلى المؤسسة التي تختارها.</li>
        <li><strong>الفترة</strong> — 7D أو 30D أو 90D أو 1Y أو All.</li>
        <li><strong>الرسوم البيانية</strong> — التفعيلات عبر الزمن، وأنواع التراخيص، والتراخيص حسب الحالة، والمنتجات ذات العدد الأكبر من التراخيص.</li>
        <li><strong>التجارب والتذاكر</strong> — أرقام التراخيص التجريبية وتذاكر الدعم الخاصة بك.</li>
        <li><strong>الرصيد والاستخدام</strong> — لتراخيص Credit-Based وUsage-Based.</li>
      </ul>

      <h2>التصدير</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Export</strong> — اختر المؤسسة والصيغة (PDF أو CSV أو Excel) والتواريخ في نافذة التصدير. أما أزرار PDF وCSV وExcel السريعة فتصدّر كل مؤسساتك.</li>
      </ul>

      <h2>سجلات التدقيق ذات الصلة</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>My Audit Logs</bdi></strong> (<code>/dashboard/audit-logs</code>) — إجراءاتك، وما تفعله تطبيقاتك بمفاتيح API الخاصة بك، مثل فحص التراخيص.</li>
        <li>تبويب <strong><bdi>Audit Logs</bdi></strong> في المؤسسة أو المنتج.</li>
      </ul>

      <p>تحتاج سجلات التدقيق إلى خطة Pro.</p>

      <h2>مصادر البيانات (API)</h2>
      <p>تجد الأرقام نفسها تحت <code>/api/Statistics</code>: ${link('/api/telemetry', 'الإحصائيات والسجلات والإشعارات')}.</p>

      <h2>الأدوار</h2>
      <p>يرى أصحاب الأدوار Owner وAdmin و<bdi>Reseller Admin</bdi> في المؤسسة تحليلاتها. ولا يرى صاحب دور <bdi>Product Owner</bdi> إلا المنتجات المسندة إليه. أما أصحاب دور Member فلا يرون شيئاً.</p>

      <p>${link('/guides/platform/organizations', 'المؤسسات')} · ${link('/guides/platform/activations', 'التفعيلات')} · ${link('/guides/platform/overview', 'نظرة عامة على النظام')}</p>
    `,
  },
  storage: {
    title: "موصلات التخزين",
    lead: "احتفظ بملفات إصداراتك في تخزينك الخاص: Google Drive أو OneDrive أو خادمك أو حاوية متوافقة مع S3.",
    body: `
      <p>لا يحتفظ LicenPro بملفات إصداراتك. تربط خدمة تخزين، ويبقى ملف <code>.zip</code> لكل إصدار فيها.</p>

      <h2>دورة حياة التخزين</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>الربط</strong> — افتح <strong>Storage</strong> واختر خدمة.</li>
        <li><strong>الرفع</strong> — ارفع الملف في نموذج الإصدار. ومع OneDrive أو S3 أو خادمك الخاص يمكنك أيضاً اختيار ملف موجود هناك من قبل.</li>
        <li><strong>النشر</strong> — انشر ${link('/guides/platform/releases', 'الإصدار')}: يفحص LicenPro الملف ويوقّعه.</li>
        <li><strong>التحديث</strong> — ينزّل التطبيق التحديث من LicenPro، بعد فحص الترخيص.</li>
        <li><strong>قطع الربط</strong> — لا يمكن تنزيل ملفات الإصدارات التي تستخدم هذا التخزين حتى تربطه من جديد.</li>
      </ol>

      <h2>صفحة Storage</h2>
      <p>في الشريط الجانبي: <strong>Storage</strong>. اربط خدمة تخزين قبل أن تضيف الملفات إلى الإصدارات.</p>

      <h2>مقارنة الخدمات</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong><bdi>Google Drive</bdi></strong> — بنقرة واحدة عبر تطبيق LicenPro الخاص لدى Google (بلا مشروع <bdi>Google Cloud</bdi>)؛ لا يرى LicenPro إلا الملفات التي ينشئها؛ الرفع والعرض والحذف عبر <code>/api/storage/google-drive/…</code>؛ خطة Pro.</li>
        <li><strong>OneDrive</strong> — بنقرة واحدة عبر تطبيق LicenPro الخاص لدى Microsoft (بلا تسجيل تطبيق في Azure)؛ حسابات شخصية وحسابات عمل أو دراسة؛ يُنشأ مجلد <code>LicenPro</code> عند الربط؛ العرض والرفع عبر <code>/api/storage/onedrive/…</code>؛ خطة Pro.</li>
        <li><strong><bdi>Custom server</bdi></strong> — خادمك الخاص عبر SFTP أو FTPS أو FTP أو WebDAV على <bdi>HTTP(S)</bdi>؛ العرض والرفع عبر <code>/api/storage/custom-server/…</code>؛ متاح في كل الخطط (وهو التخزين الوحيد في خطة Free).</li>
        <li><strong>S3-compatible</strong> — حاويتك الخاصة على <bdi>Amazon S3</bdi> أو <bdi>Cloudflare R2</bdi> أو <bdi>Backblaze B2</bdi> أو Wasabi أو <bdi>DigitalOcean Spaces</bdi> أو Hetzner أو MinIO؛ مفتاح وصول بدلاً من OAuth؛ العرض والرفع عبر <code>/api/storage/s3/…</code>؛ خطة Pro.</li>
      </ul>

      <h2>Google Drive</h2>
      <p>افتح <strong><bdi>Storage → Google Drive</bdi></strong> (أو اختر <bdi>Google Drive</bdi> في نموذج الإصدار) وانقر <strong><bdi>Connect Google Drive</bdi></strong>. اختر حساب Google الذي تريد حفظ ملفات الإصدارات فيه (أي حساب، وليس بالضرورة الحساب الذي تستخدمه في LicenPro) ووافق على شاشة موافقة واحدة. لا تحتاج إلى مشروع <bdi>Google Cloud</bdi> ولا <bdi>client ID</bdi> ولا secret.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>ما الذي يصل إليه LicenPro</strong> — الملفات والمجلدات التي ينشئها في Drive فقط (صلاحية <code>drive.file</code> من Google). لا يستطيع رؤية ملفاتك الأخرى أو تغييرها. يُنشأ مجلد <code>LicenPro</code> لإصداراتك.</li>
        <li><strong>الرفع عن طريق LicenPro</strong> — الملفات التي تضيفها إلى Drive بنفسك لا يراها LicenPro، لذلك ارفع ملفات الإصدارات من نموذج الإصدار.</li>
        <li><strong>ربطت قبل أكتوبر 2026 بعميل <bdi>Google Cloud</bdi> خاص بك؟</strong> انقر <strong>Connect</strong> مرة أخرى. يستمر تنزيل ملفات الإصدارات المربوطة قبل التغيير لعملائك؛ ارفع أحدها من جديد من إصداره لنقله إلى الربط الجديد.</li>
        <li>تُحفظ رموز الوصول مشفّرة. ويزيل <strong>Disconnect</strong> وصول LicenPro، ويمكنك أيضاً إزالته من صفحة وصول الجهات الخارجية في حساب Google.</li>
      </ul>

      <h2>OneDrive</h2>
      <p>افتح <strong><bdi>Storage → OneDrive</bdi></strong> (أو اختر OneDrive في الإصدار) وانقر <strong><bdi>Connect OneDrive</bdi></strong>. سجّل الدخول بحساب Microsoft الذي تريد ملفات الإصدارات فيه (شخصي أو عمل أو دراسة، وليس بالضرورة الحساب الذي تستخدمه في LicenPro) ووافق على شاشة موافقة واحدة. لا تحتاج إلى تسجيل تطبيق في Azure ولا <bdi>client ID</bdi> ولا secret ولا <bdi>redirect URI</bdi>.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>ما الذي يصل إليه LicenPro</strong> — ملفات OneDrive الخاصة بك (صلاحية <code>Files.ReadWrite</code> من Microsoft، وتظهر كـ "قراءة ملفاتك وكتابتها")، وبريدك (<code>User.Read</code>)، واتصال دائم (<code>offline_access</code>). يعمل LicenPro فقط في المجلدات التي تستخدمها للإصدارات.</li>
        <li><strong>مجلد LicenPro</strong> — يُنشأ في جذر OneDrive عند الربط، ويُستخدم مجلد <code>LicenPro</code> الموجود إن وُجد.</li>
        <li><strong>حسابات العمل أو الدراسة</strong> — بعض الجهات تسمح للمسؤول فقط بالموافقة على التطبيقات الجديدة. إذا طلبت Microsoft موافقة المسؤول، فاطلب من مسؤول <bdi>Microsoft 365</bdi> الموافقة على <bdi>"LicenPro Storage"</bdi>، أو اربط حساباً شخصياً. ويحتاج حساب العمل أيضاً إلى ترخيص <bdi>OneDrive (SharePoint Online)</bdi>.</li>
        <li><strong>ربطت سابقاً بتطبيقك الخاص في Azure؟</strong> انقر <strong>Connect</strong> مرة أخرى بحساب Microsoft نفسه: يستمر عمل مجلدك وملفات الإصدارات المربوطة.</li>
        <li>تُحفظ رموز الوصول مشفّرة وتُجدَّد تلقائياً. ويزيل <strong>Disconnect</strong> وصول LicenPro، ويمكنك أيضاً إزالته من <code>account.microsoft.com/privacy/app-access</code> (شخصي) أو <code>myapps.microsoft.com</code> (عمل).</li>
      </ul>

      <h2>التخزين المتوافق مع S3</h2>
      <p>موصل واحد يغطي كل خدمة تدعم <bdi>S3 API</bdi>. لكل خدمة (<bdi>Amazon S3</bdi> و<bdi>Cloudflare R2</bdi> و<bdi>Backblaze B2</bdi> وWasabi و<bdi>DigitalOcean Spaces</bdi> وHetzner وMinIO) بطاقتها الخاصة في <strong><bdi>Storage → Connect a provider</bdi></strong>؛ ويفتح زر <strong>Connect</strong> الإعداد والخدمة مختارة، مع صيغة نقطة النهاية ونمط العنونة معبّأين مسبقاً (والمنطقة أيضاً في R2).</p>
      <ol style="margin-left:1.25rem;">
        <li><strong><bdi>Cloudflare R2</bdi></strong> — أنشئ حاوية، ثم رمز R2 API بصلاحية <em><bdi>Object Read &amp; Write</bdi></em> مقيّداً بتلك الحاوية. نقطة النهاية <code>https://&lt;account-id&gt;.r2.cloudflarestorage.com</code> والمنطقة <code>auto</code>. لا يفرض R2 رسوم نقل صادر، وهذا مناسب لتوزيع التحديثات.</li>
        <li><strong><bdi>Amazon S3</bdi></strong> — أنشئ حاوية ومستخدم IAM تسمح سياسته بـ <code>s3:ListBucket</code> على الحاوية (مقيّداً بالبادئة عبر شرط <code>s3:prefix</code>) وبـ <code>s3:GetObject</code> و<code>s3:PutObject</code> و<code>s3:DeleteObject</code> على <code>arn:aws:s3:::BUCKET/PREFIX*</code>. لا حاجة لنقطة نهاية؛ أدخل منطقة الحاوية. تولّد صفحة الإعداد هذه السياسة لك.</li>
        <li><strong>غيرها</strong> (B2 وWasabi وSpaces وHetzner وMinIO) — أدخل نقطة النهاية والمنطقة الظاهرتين مع حاويتك؛ العنونة بنمط المسار مفعّلة افتراضياً.</li>
        <li>يمكنك تحديد <strong>بادئة مجلد</strong> (الافتراضية <code>licenpro/</code>): لا يعرض LicenPro الملفات ولا يرفعها إلا تحتها.</li>
        <li><strong><bdi>Save &amp; Test</bdi></strong> — يعرض LicenPro محتوى البادئة، ثم يكتب كائن اختبار صغيراً ويقرؤه ويحذفه. يُخزَّن المفتاح السري مشفراً ولا يُعرض مرة أخرى.</li>
      </ol>
      <ul style="margin-left:1.25rem;">
        <li>يجب أن تكون نقطة النهاية <code>https</code> على عنوان عام؛ تُرفض العناوين الخاصة وعناوين loopback وعناوين بيانات السحابة الوصفية.</li>
        <li>يمكن أن تبقى الحاوية خاصة. تُنزَّل حزم تحديث SDK عبر <bdi>LicenPro API</bdi> بعد التحقق من الترخيص، كما في كل الخدمات، ويُتحقق منها (الحجم وSHA-256 والتوقيع) قبل التثبيت.</li>
        <li>ينزّل العملاء الملفات عبر LicenPro، بعد فحص الترخيص.</li>
        <li>تغيير نقطة النهاية أو الحاوية أثناء استخدام إصدارات لها يتطلب تأكيداً، ويجب إعادة التحقق من حزم تحديث تلك الإصدارات.</li>
      </ul>

      <h2>خطوات العمل</h2>
      <ol style="margin-left:1.25rem;">
        <li>افتح <strong>Storage</strong> من الشريط الجانبي.</li>
        <li>اختر خدمة. <bdi>Google Drive</bdi> وOneDrive: سجّل الدخول ووافق. خادمك الخاص: اسم المضيف أو عنوان IP والمنفذ واسم المستخدم وكلمة المرور والمسار الأساسي. S3: نقطة النهاية والمنطقة والحاوية ومفتاح الوصول.</li>
        <li>خادمك الخاص: انقر <strong><bdi>Test Connection</bdi></strong>. S3: انقر <strong><bdi>Save &amp; Test</bdi></strong>.</li>
        <li>في نموذج الإصدار، خطوة <strong>Files</strong>، انقر <strong>Upload</strong> أو <strong>Browse</strong>.</li>
        <li>جرّب التحديث بترخيص واحد قبل أن تعرضه على الجميع.</li>
      </ol>

      <h2>الأدوار والخطط</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>مالكو المنتج</strong> — يضبطون عادةً التخزين المستخدم لإصداراتهم.</li>
        <li><strong>خطة Free</strong> — <bdi>Custom Server</bdi> فقط.</li>
        <li><strong>خطة Pro</strong> — <bdi>Custom Server</bdi> و<bdi>Google Drive</bdi> وOneDrive وكل خدمة متوافقة مع S3.</li>
        <li><strong>الاتصالات الحالية</strong> — يستطيع حساب Free المتصل من قبل بـ <bdi>Google Drive</bdi> أو OneDrive أو S3 إدارة الاتصال أو قطعه.</li>
      </ul>

      <p>${link('/api/storage', 'واجهات API للتخزين')} · ${link('/guides/platform/releases', 'الإصدارات')} · ${link('/sdk/updates-logging', 'التحديثات في SDK')}</p>
    `,
  },
  'account-settings': {
    title: "إعدادات الحساب",
    lead: "ملفك الشخصي، والأمان، والإشعارات، وخطة الاشتراك، والفوترة، ومفاتيح API، وحذف الحساب. وهي منفصلة عن مفاتيح RSA الخاصة بكل منتج.",
    body: `
      <p>تخص <strong>إعدادات الحساب</strong> حسابك <em>أنت</em> كمستخدم للمنصة، لا منتجاً أو مؤسسة. توجد مفاتيح توقيع المنتج في إعدادات المنتج <bdi>(Product → Settings)</bdi> (${link('/rsa-keys', 'دليل مفاتيح RSA')})؛ أما <strong>مفتاح API</strong> الذي يحتاج إليه تطبيقك فهو هنا، في حسابك.</p>

      <h2>أين تجدها</h2>
      <p>افتح <strong>Settings</strong> (أيقونة الترس) من الشريط الجانبي. في القائمة: <bdi>My Profile</bdi> وSecurity وNotifications و<bdi>Manage plan</bdi> وBilling و<bdi>API keys</bdi> و<bdi>Danger zone</bdi>. وBilling صفحة مستقلة.</p>

      <h2>أقسام الإعدادات</h2>

      <h3><bdi>My Profile</bdi></h3>
      <p>الصورة والاسم الكامل والشركة والهاتف وتاريخ الميلاد والبلد والعنوان ونص قصير عنك. لا يمكن تغيير البريد الإلكتروني هنا.</p>

      <h3>Security</h3>
      <p>غيّر كلمة المرور (الحسابات التي تسجّل الدخول عبر Google أو Microsoft تغيّرها هناك)، واعرف أين سُجّل الدخول إلى حسابك.</p>
      <p>تعرض قائمة <strong><bdi>Signed-in devices</bdi></strong> كل متصفح سُجّل منه الدخول إلى حسابك: المتصفح والنظام، وعنوان IP، وآخر نشاط، وعلامة <strong><bdi>This device</bdi></strong> للجهاز الذي تستخدمه الآن. ينهي <strong><bdi>Sign out</bdi></strong> تسجيل دخول واحداً، وينهي <strong><bdi>Sign out of all other devices</bdi></strong> كل عمليات الدخول ما عدا هذا الجهاز. يتوقف المتصفح الذي سُجّل خروجه عن العمل خلال دقيقة. سجّل الخروج من أي جهاز لا تعرفه، ثم غيّر كلمة المرور.</p>
      ${screenshot('account-signed-in-devices.png', 'إعدادات الحساب، Security، قائمة Signed-in devices: This device 1، Sign out 2، Sign out of all other devices 3؛ عناوين IP مخفية')}

      <h3>Notifications</h3>
      <p>فعّل هذه الخيارات أو أوقفها: <bdi>Email Notifications</bdi> (كل الرسائل) و<bdi>Product Updates</bdi> و<bdi>License Alerts</bdi> و<bdi>Security Alerts</bdi> و<bdi>Marketing Emails</bdi> والبحث التلقائي عن التحديثات. وتُرسل رسائل الأمان المهمة دائماً.</p>

      <h3><bdi>Manage plan</bdi></h3>
      <p>خطتك وحدودها، والترقية إلى Pro. تشمل خطة <strong>Free</strong>: مؤسسة واحدة، ومنتجاً واحداً، و3 إصدارات لكل منتج، و7 تراخيص، و7 تفعيلات، ومجموعتي استحقاق لكل منتج بـ 5 ميزات لكل منهما، وتراخيص Perpetual وTrial، وتخزين <bdi>Custom Server</bdi>. وليس في خطة <strong>Pro</strong> هذه الحدود، وتضيف كل أنواع التراخيص والدعوات وسجلات التدقيق وصفحة Sessions والتحليلات المتقدمة والتخزين السحابي. وإذا انتهت خطة Pro، تُقفل المنتجات الزائدة حتى تجدّد.</p>

      <h3>Billing</h3>
      <p>المبالغ غير المدفوعة، وأحدث المدفوعات، وتذكيرات التجديد، وإلغاء الخطة.</p>

      <h3><bdi>API keys</bdi></h3>
      <p>يحتاج تطبيقك إلى مفتاح API لتفعيل التراخيص والتحقق منها. انقر <strong><bdi>Generate API Key</bdi></strong>:</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Name</strong>، و<strong>Description</strong> (اختياري)، و<strong><bdi>Expiration Date</bdi></strong> (اتركه فارغاً لمفتاح داخل تطبيق تنشره).</li>
        <li>يعمل المفتاح مع كل المنتجات التي يديرها حسابك. لا توجد نطاقات صلاحيات (scopes) تختارها.</li>
        <li>يظهر مرة واحدة فقط: انسخه إلى <code>licenpro.settings.json</code> (${link('/quick-start#api-key', 'خطوة بخطوة')}).</li>
        <li><strong><bdi>Revoke Key</bdi></strong> و<strong><bdi>Delete key</bdi></strong> — يُرفض فوراً كل فحص جديد بهذا المفتاح. أما التطبيق المفتوح الآن فيستمر في العمل حتى تشغيله التالي.</li>
      </ul>

      <h3><bdi>Danger zone</bdi></h3>
      <p>ينهي <strong><bdi>Sign Out Everywhere</bdi></strong> كل عمليات دخولك. و<strong>حذف حسابك</strong> نهائي: فهو يحذف أيضاً المؤسسات التي تملكها وكل منتجاتك، مع إصداراتها وتراخيصها.</p>

      <p>${link('/api/auth-users', 'API تسجيل الدخول والمستخدمين')} · ${link('/api/security', 'API الأمان')} · ${link('/api/billing', 'خطتك (API)')} · ${link('/guides/platform/overview', 'نظرة عامة على النظام')}</p>
    `,
  },
};
