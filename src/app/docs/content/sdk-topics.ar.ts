import type { DocTopic } from '../doc-topic.types';

const L = (path: string, label: string) => `<a class="doc-inline-link" href="${path}">${label}</a>`;

/** Screenshot with lightbox (full-resolution asset, no compression). */
const screenshot = (file: string, alt: string) =>
  `<figure class="doc-figure doc-figure-card">
    <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/${file}" data-doc-image-alt="${alt}" aria-label="عرض لقطة الشاشة بالحجم الكامل">
      <img src="assets/docs/${file}" alt="${alt}" loading="lazy" decoding="async" />
    </button>
    <figcaption class="doc-figure-caption">انقر على الصورة لفتح معاينة بدقة كاملة.</figcaption>
  </figure>`;

const HOST = 'https://licenpro.runasp.net';

export const SDK_TOPICS_AR: Record<string, DocTopic> = {
  overview: {
    title: 'نظرة عامة على \u200E.NET SDK',
    lead: 'تخطيط حزمة NuGet، مسؤوليات وقت التشغيل، وروابط للتعمق.',
    body: `
      <p>تتحقق مكتبة <code>LicenPro.SDK</code> من التراخيص الموقّعة دون اتصال باستخدام <strong>المفتاح العام</strong> لمنتجك، وتتواصل مع <code>${HOST}/api</code> للتفعيل الأول، والفحص عبر الإنترنت، والجلسات، واستخدام الميزات، والتحديثات.</p>
      <h2>المجالات الرئيسية (المصدر: <code>LicenPro.SDK.lib</code>)</h2>
      <ul>
        <li><strong>Core</strong> — <code>LicenseClient</code>، <code>LicenseBuilder</code>، تسلسل حمولات الترخيص.</li>
        <li><strong>Managers</strong> — <code>ActivationManager</code>، <code>SessionManager</code>، <code>OfflineCacheManager</code>، <code>LicenseTransferManager</code>، <code>TrialExtensionManager</code>، <code>GracePeriodManager</code>، <code>NodeLockedDeviceManager</code>.</li>
        <li><strong>Features</strong> — <code>FeatureManager</code>؛ وللتحديثات استخدم <code>SdkUpdateManager</code> (لا تحاسب العملاء بـ <code>FeatureUsageTracker</code>؛ محاسبة التراخيص ذات الرصيد تكون عبر <code>MeterManager</code>).</li>
        <li><strong>Updates</strong> — <code>SdkUpdateManager</code> يستدعي ${L('/api/sdk-host', 'واجهات HTTP المضيف لـ SDK')}.</li>
        <li><strong>AppHosting</strong> — <code>SdkBootstrap</code>، أدوات مساعدة لعرض انتهاء الصلاحية في تطبيقات سطح المكتب.</li>
      </ul>
      <p>حزمة NuGet واحدة من <bdi>.NET Framework 4.6.2</bdi> حتى <bdi>.NET 10</bdi>، بنسختي <bdi>32-bit</bdi> و<bdi>64-bit</bdi> (من الإصدار 1.19.0): ${L('/sdk/dotnet#frameworks', 'إصدارات .NET المدعومة')}.</p>
      <p>تابع مع ${L('/sdk/configuration', 'الإعداد')}، ثم ${L('/sdk/license-client', 'LicenseClient')}، ثم ${L('/sdk/dotnet', 'مثال تكامل \u200E.NET')}.</p>
    `,
  },
  configuration: {
    title: 'الإعداد والتهيئة',
    lead: 'SdkConfiguration، إعدادات JSON، وخطافات بدء التشغيل.',
    body: `
      <h2>ملف الإعدادات</h2>
      <p>ضع <code>licenpro.settings.json</code> بجوار ملف exe. مفتاح API هو الجزء الوحيد الذي لا بد منه:</p>
      <pre><code>{
  "LicensingSecrets": {
    "ApiKey": "paste your API key here"
  }
}</code></pre>
      <p>كيف تنشئ المفتاح وتنسخ الملف إلى مجلد الإخراج: ${L('/quick-start#api-key', 'البدء السريع، الخطوة 4')}. ويعمل الجزء نفسه في <code>appsettings.json</code>. أما المفتاح العام فيُتجاهل في هذين الملفين: ادمجه داخل التطبيق (${L('/quick-start#public-key', 'الخطوة 3')}).</p>
      <p>يمكنك أيضاً إعطاء مفتاح API في الكود، مثلاً من مخزن محمي لديك: <code>LicenseUtils.LoadLicensingSecrets(new LicensingSecrets { ApiKey = key })</code> (مساحتا الأسماء <code>LicenPro.Utilities</code> و<code>LicenPro.Models.Utils</code>). وإذا كان في الملف مفتاح فإنه يُستخدم أولاً.</p>
      <h2>إعدادات اختيارية</h2>
      <p>أضف هذه الإعدادات في المستوى الأعلى من الملف نفسه، أو استدعِ <code>SdkConfiguration.Initialize</code>:</p>
      <ul>
        <li><code>ServerBaseEndpoint</code> — الخادم؛ الافتراضي <code>${HOST}/api</code>.</li>
        <li><code>GracePeriodDays</code> — عدد الأيام التي يستمر فيها ترخيص <strong>Offline</strong> المنتهي في العمل؛ الافتراضي 0. أما تراخيص Online وConcurrent فتتوقف في تاريخ انتهائها.</li>
        <li><code>AutoCheckProductUpdates</code> — قيمة يستطيع تطبيقك قراءتها قبل أن يستدعي <code>EnableAutoUpdates</code>؛ الافتراضي <code>true</code>. وهذه القيمة وحدها لا توقف البحث عن التحديثات.</li>
      </ul>
      <h2>عند بدء التشغيل</h2>
      <p>تستدعي تطبيقات سطح المكتب <code>SdkBootstrap.OnApplicationStartup()</code> مرة واحدة، قبل النافذة الأولى: تُحمَّل الإعدادات، ويُثبَّت أي تحديث إلزامي جرى تنزيله.</p>
      <p>${L('/sdk/dotnet', 'صفحة تكامل \u200E.NET')} · ${L('/api/licenses', 'عقد HTTP للتحقق')}</p>
    `,
  },
  'license-client': {
    title: 'دورة حياة LicenseClient',
    lead: 'التحقق، التخزين المؤقت، التحقق التلقائي، وأسطح الأخطاء.',
    body: `
      <p><code>LicenseClient</code> هو API الأساسي: ملف الترخيص، ومفتاح الترخيص، والمفتاح العام (أو المفتاح المدمج)، ونوع الترخيص المتوقع اختيارياً، ومعرّف المنتج لفحوصات التحديث، وضبط تحذيرات انتهاء الصلاحية.</p>
      <p>للاحتفاظ بالترخيص للتشغيل التالي، تحقق باستخدام <code>LicenseClient.ValidateAndCacheAsync</code>: فهو يحفظ أيضاً نسخة محمية بجوار ملف exe (ولا يفعل <code>ValidateAsync</code> ذلك)، لذلك ثبّت تطبيقك في ${L('/quick-start#install-folder', 'مجلد يستطيع العميل الكتابة فيه')}. وعند التشغيل التالي استدعِ <code>LicenseClient.TryAutoValidateAsync</code>. يسأل ترخيص Online الخادم؛ ودون إنترنت يظل يفتح خلال ${L('/sdk/offline-grace#online-days', 'الأيام التي تسمح بها')}. أما ترخيص Offline فلا يحتاج إلى الإنترنت (ما عدا ${L('/concurrent-license#offline', 'Concurrent في وضع Offline')}).</p>
      <p>يصل التحقق عبر الإنترنت إلى <code>POST /api/Licenses/validate</code> بمفتاح API الخاص بك (<code>X-API-KEY</code>) — راجع ${L('/api/licenses', 'Licenses REST')} و${L('/sdk/dotnet', 'مقالة \u200E.NET الكاملة')}.</p>
      <p>لا يبقى أي شيء مرخّصاً بعد الرفض. عندما يرفض <code>ValidateAsync</code> ترخيصاً بعد تحميله (نوع ترخيص خاطئ، أو مفتاح ترخيص خاطئ، أو فشل التفعيل أو الجلسة)، يفصل SDK الجلسة ويمسح <code>LicenseManager.Current</code> والميزات. ويمسحها كذلك أي تحقق فاشل لاحق للمفتاح نفسه، وأي نبض قلب يُبلغ بأن الترخيص غير صالح، و<code>LicenseManager.CloseAsync</code>.</p>
    `,
  },
  'activation-session': {
    title: 'التفعيل والجلسات في SDK',
    lead: 'المديرون الذين يتواصلون مع واجهات API للتفعيلات والجلسات.',
    body: `
      <p>ينسّق <code>ActivationManager</code> ربط الجهاز واستهلاك المقاعد مقابل ${L('/api/activations-sessions', 'مسارات التفعيل')} على <code>${HOST}/api</code>.</p>
      <p>يحافظ <code>SessionManager</code> على فترات نبض القلب مقابل ${L('/api/activations-sessions', 'مسارات الجلسات')} عندما تتطلب سياسة الترخيص فرض حد الاستخدام المتزامن أو الفحص عبر الإنترنت. تأتي الفترة بين النبضات من استجابة connect الصادرة عن الخادم، لا من ملف الترخيص.</p>
      <p>يُطلَق <code>SessionDisconnected</code> عندما يُبلغ نبض القلب بأن هذا الجهاز لم يعد يستطيع استخدام الترخيص (ملغى، موقوف، منتهي الصلاحية، جهاز محظور أو أُلغي تفعيله، مقعد Floating أُنهي من لوحة التحكم — وتُعطَّل ميزات الترخيص)، وعندما يرفض الخادم إعادة الاتصال (السبب <code>SessionRefused</code>: يُزال الترخيص من الذاكرة وتتوقف إعادة المحاولة)، وعندما ينهي البائع جلسة ترخيص مرتبط بالأجهزة (السبب <code>SessionReconnectRequired</code>: تحقق من جديد للاتصال)، ومرة واحدة بالسبب <code>Unreachable</code> بعد 3 نبضات قلب دون رد (يبقى الترخيص محمّلاً وتستمر إعادة المحاولة). الجلسة التي انتهت مهلتها أثناء انقطاع الشبكة تعود للاتصال تلقائياً. تعامل معه لإبلاغ المستخدم بما حدث. يعطي <code>LicenseClient.SessionDisconnected</code> نص الرسالة فقط؛ ولمعرفة رمز السبب استخدم <code>SessionManager.SessionDisconnected</code> (<code>e.Reason</code> و<code>e.Message</code>).</p>
      <p>${L('/sessions-activations', 'السرد في لوحة التحكم')} · ${L('/guides/platform/activations', 'دليل منصة التفعيلات')}</p>
    `,
  },
  'features-usage': {
    title: 'الميزات والاستخدام المحاسَب',
    lead: 'FeatureManager للصلاحيات، وMeterManager للاستخدام المحاسَب.',
    body: `
      <p>يقيّم <code>FeatureManager</code> الصلاحيات المستخرجة من الترخيص الموقّع. تُمسح الميزات بمجرد أن يقرر SDK أن الترخيص لم يعد صالحاً، لذا يُرجع <code>IsFeatureEnabled</code> القيمة <code>false</code> بعد وصول الإلغاء إلى التطبيق.</p>
      <p><strong>الاستخدام المحاسَب يمر عبر <code>MeterManager</code>، لا عبر <code>FeatureUsageTracker</code>.</strong> لا يرسل <code>FeatureUsageTracker</code> شيئاً إلى الخادم، لذا أي محاسبة مبنية عليه لا تحاسب أبداً، ولا ينبّهك المترجم (compiler) إلى ذلك. استدعِ <code>LicenseClient.ConsumeMeterAsync</code> (أو <code>ConsumeMeterWithRetryAsync</code>) مع operation id تنشئه بـ <code>MeterManager.CreateOperationId</code> وتحفظه قبل الاستدعاء — راجع ${L('/credit-based-license', 'Credit-Based')} و${L('/usage-based-license', 'Usage-Based')} للنمط الكامل، و${L('/api/metering', 'Metering API')} للمسارات.</p>
      <p>تُؤلَّف تعريفات الميزات في لوحة التحكم وتُعرض عبر REST (مسارات الفهرس على <code>${HOST}/api</code>) — راجع ${L('/api/catalog', 'موضوع Catalog API')}.</p>
    `,
  },
  'offline-grace': {
    title: 'الذاكرة المؤقتة دون اتصال وفترات السماح',
    lead: 'ما يحدث عندما يتعذّر الوصول إلى الخادم: تراخيص Online، وتراخيص Offline، والاتصال الدوري، وفترة السماح بعد تاريخ الانتهاء.',
    body: `
      <h3 id="online-days">تراخيص Online دون إنترنت</h3>
      <p>يستمر ترخيص Online من نوع <strong><bdi>Perpetual</bdi> أو <bdi>Trial</bdi> أو <bdi>Subscription</bdi> أو <bdi>Node-Locked</bdi></strong> في العمل عندما يتعذّر الوصول إلى الخادم، لعدد من الأيام تختاره أنت: <strong><bdi>Products → your product → Settings → Working without internet → Online licenses: days without internet</bdi></strong>، من 0 إلى 30 (7 في البداية). مع القيمة 0 يحتاج التطبيق إلى الإنترنت عند كل تشغيل.</p>
      <ul>
        <li><strong>المرة الأولى تحتاج إلى الإنترنت.</strong> يحتاج الجهاز إلى فحص واحد ناجح عبر الإنترنت بتطبيق مبني بـ SDK 1.20.1 أو أحدث. أما التطبيقات المبنية بإصدار أقدم من SDK فما زالت تحتاج إلى الإنترنت عند كل تشغيل.</li>
        <li><strong>تُحسب الأيام من آخر فحص ناجح</strong> على هذا الجهاز: عملية تحقق أو heartbeat (وللترخيص التجريبي: عملية تحقق فقط).</li>
        <li><strong>فقط عندما لا يرد الخادم</strong>: لا توجد شبكة، أو حدث خطأ في الخادم. إذا رد الخادم ورفض (ترخيص ملغى أو موقوف أو منتهٍ، أو جهاز محظور) يتوقف التطبيق فوراً.</li>
        <li><strong>لا يستطيع العميل زيادة الأيام.</strong> يوقّع الخادم نهاية الأيام بمفتاح منتجك، وإرجاع ساعة الجهاز إلى الوراء لا يفيد.</li>
        <li><strong>تحتاج <bdi>Floating</bdi> و<bdi>Concurrent</bdi> و<bdi>Credit-Based</bdi> و<bdi>Usage-Based</bdi> إلى الخادم دائماً</strong>: فمقاعدها أو رصيدها موجود عليه.</li>
      </ul>
      <p>ما دام التطبيق دون اتصال، يحاول SDK الوصول إلى الخادم مرة كل 5 دقائق. عندما يعود الخادم والترخيص سليم، تبدأ الجلسة تلقائياً. وإذا رفض الخادم، أو انتهت الأيام، يزيل SDK الترخيص من الذاكرة ويطلق <code>SessionDisconnected</code>. بعد انتهاء الأيام يُرجع التشغيل الحالة <code>CheckInRequired</code> حتى يتصل الجهاز مرة واحدة.</p>
      <p>اعرض على العميل إلى متى يستطيع التطبيق العمل دون اتصال:</p>
      <pre><code>var result = await client.ValidateAsync();
if (result.IsValid &amp;&amp; result.OfflineGraceEndsUtc is { } ends)  // null when the server answered
    statusLabel.Text = $"Working offline until {ends.ToLocalTime():g}";</code></pre>
      <p>تعطيك <code>client.OfflineGraceEndsUtc</code> الوقت نفسه لاحقاً. في Python: <code>result.offline_grace_ends_utc</code>، وفي Java و<bdi>C++</bdi>: <code>result.offlineGraceEndsUtc</code>.</p>
      <p>لا يصل الإلغاء إلى الجهاز إلا عندما يتصل. اختر أياماً أقل، أو 0، إذا كنت بحاجة إلى إيقاف التطبيق بسرعة.</p>
      <p>إذا توقف الخادم عن الرد والتطبيق مفتوح، تُطلق 3 نبضات heartbeat بلا رد الحدث <code>SessionDisconnected</code> بالسبب <code>Unreachable</code>؛ ويحتفظ التطبيق بترخيصه ويواصل SDK المحاولة.</p>
      <h3>تراخيص Offline والساعة وفترة السماح</h3>
      <p>يتيح <code>GracePeriodManager</code> لترخيص <strong>Offline منتهي الصلاحية</strong> (ما عدا Concurrent) مواصلة العمل لمدة <code>GracePeriodDays</code> (الافتراضي 0، أي معطّل). يغطي الانتهاء الفعلي فقط — لا يُقبل أبداً ترخيص على جهاز خاطئ أو بمفتاح خاطئ — ويُخزَّن وقت بدئه على الجهاز، لذا لا تبدأ إعادة تشغيل التطبيق فترة سماح جديدة.</p>
      <p><strong>وقت الجهاز (SDK 1.11).</strong> يعتمد كل قرار يخص الانتهاء والتجربة وفترة السماح على ساعة لا ترجع إلى الوراء أبداً: الأحدث بين ساعة النظام وآخر وقت رآه الجهاز، محفوظاً بشكل مشفّر ويقدّمه الخادم. لا يفيد إرجاع الساعة إلى الوراء شيئاً؛ ويمكن تصحيح ساعة كانت <strong>متأخرة</strong> بلا مشكلة. أما إذا كانت الساعة <strong>متقدمة</strong>، فيحتفظ SDK بالوقت الأحدث، ولذلك قد يبقى الترخيص الذي له تاريخ انتهاء منتهياً بعد التصحيح. تنتهي التجربة في التاريخ الموقّع في ملف ترخيصها؛ وعندما تمدّد تجربة أو تنهيها على الخادم، يعرف الجهاز ذلك في فحصه التالي عبر الإنترنت من خلال تصريح يوقّعه الخادم بمفتاح المنتج.</p>
      <p><strong>التجديد يصل إلى التطبيق (SDK 1.13).</strong> يحمل كل رد تحقق وكل رد نبض قلب تاريخ انتهاء الترخيص الحالي، موقّعاً من الخادم بمفتاح المنتج لهذا الترخيص وهذا الجهاز. عندما تجدّد اشتراكاً أو تمدّده، أو تغيّر تاريخ انتهاء ترخيص، يستخدم التطبيق التاريخ الجديد في التحقق التالي أو نبض القلب التالي (والتجربة الممدّدة في التحقق التالي): يتبعه <code>License.ExpirationDate</code> وتنبيه الاشتراك، ولا يحتاج العميل إلى ملف ترخيص جديد. ويسري تاريخ الانتهاء الأقرب بالطريقة نفسها. ويُتجاهل تاريخ الانتهاء الموقّع بمفتاح آخر أو لترخيص آخر أو جهاز آخر. وينتهي ملف ترخيص التجربة دائماً عند انتهاء الترخيص، أياً كان وقت تنزيله.</p>
      <p>تتصل التراخيص دون اتصال (القائمة على الملف) بالخادم في أول تشغيل على كل جهاز. ومنذ SDK 1.13، يسأل <code>ValidateAsync</code> والتحقق من الذاكرة المؤقتة (<code>TryAutoValidateAsync</code>) الخادمَ أيضاً كلما أمكن الوصول إليه، فيصل الإلغاء أو الإيقاف أو التجديد إلى الجهاز. وبدون شبكة ينتظر التطبيق الخادم 4 ثوانٍ على الأكثر، ثم يتحقق من ملفه ومن الذاكرة المؤقتة؛ وبعد محاولة بلا رد لا يسأل مرة أخرى قبل 5 دقائق. وعندما يحين موعد اتصال دوري مطلوب، ينتظر 10 ثوانٍ ويسأل من جديد بعد ساعة واحدة. ومع ترخيص Offline يفحص <code>ValidateOfflineAsync</code> الملف دون الخادم (يحتاج Node-Locked إلى الخادم مرة واحدة على كل جهاز مع ذلك)؛ أما ترخيص Online فراجع ${L('/sdk/offline-grace#online-days', 'تراخيص Online دون إنترنت')}.</p>
      <h3>الاتصال الدوري للأجهزة غير المتصلة (Offline check-in)</h3>
      <p>من <strong><bdi>Products → your product → Settings → Working without internet</bdi></strong> فعّل <strong><bdi>Require offline devices to check in</bdi></strong>: بهذا يمكنك إلزام الأجهزة غير المتصلة بالاتصال بالخادم مرة كل N يوماً (معطّل افتراضياً). إذا فات الجهاز موعد التحقق يستمر التطبيق في العمل خلال فترة السماح التي تحددها، ثم يعيد التحقق الحالة <code>CheckInRequired</code> (<bdi>"Connect to the internet to keep using this app"</bdi>) حتى يتصل الجهاز مرة واحدة. يتوقف الترخيص الملغى أو الجهاز المحظور عند هذا التحقق. يتطلب تطبيقات مبنية بـ SDK 1.11 أو أحدث ويبدأ من الفحص التالي عبر الإنترنت على كل جهاز؛ ويتوقف <code>ValidateOfflineAsync</code> أيضاً بعد انتهاء فترة السماح.</p>
      <h3 id="suites">الحزم (عدة تطبيقات على جهاز واحد)</h3>
      <p>يحتفظ الترخيص Online بجلسة واحدة لكل جهاز، فيحصل التطبيق الثاني من المنتج نفسه على ذلك الجهاز على <code>InvalidSessionToken</code> ما دام الأول يعمل. للحزم استخدم Concurrent بوضع Offline مع تشغيل <bdi>Offline check-in</bdi>، وارجع إلى <code>ValidateOfflineAsync</code> عندما لا يمكن الوصول إلى الخادم: ${L('/concurrent-license#suites', 'Concurrent ← الحزم')}.</p>
      <p>اربط مع قسم وضع عدم الاتصال في ${L('/sdk/dotnet', 'دليل \u200E.NET SDK')}.</p>
    `,
  },
  'updates-logging': {
    title: 'التحديث التلقائي والسجلات',
    lead: 'انشر نسخة جديدة وعملاؤك يثبّتونها بنقرة واحدة: "Update & restart" ينزّلها ويتحقق منها ويثبّتها ثم يعيد فتح البرنامج. لا إزالة ولا إعادة تثبيت.',
    body: `
      <h3>ما يراه عملاؤك</h3>
      <p>عند توفر نسخة أحدث لترخيصهم، يعرض برنامجك رقمها وحجمها وملاحظات الإصدار. <strong><bdi>Update &amp; restart</bdi></strong> يثبّتها الآن، و<strong>Later</strong> يسأل مرة أخرى عند التشغيل التالي، و<strong><bdi>Skip this version</bdi></strong> يوقف الإشعار لهذه النسخة. التحديث الإلزامي لا يعرض إلا <strong><bdi>Update &amp; restart</bdi></strong>.</p>
      ${screenshot('sdk-update-prompt.png', 'نافذة التحديث في مثال WinForms: النسخة والحجم وملاحظات الإصدار وأزرار Skip this version وLater وUpdate &amp; restart')}
      <p>النافذة من تصميمك (${L('/sdk/winforms', 'مثال WinForms')} فيه واحدة جاهزة للنسخ)؛ الـ SDK يوفّر البيانات وينفّذ العمل.</p>
      <h3>كيف يعمل</h3>
      <ol>
        <li><strong>انشر</strong> إصداراً من لوحة التحكم، وملفه <strong>zip للملفات الموجودة داخل مجلد البرنامج</strong> (ملف <code>.exe</code> في المستوى الأعلى، وبرقم إصدار مطابق للإصدار المنشور). عند النشر يُحسب SHA-256 للـ zip ويُوقَّع بمفتاح RSA الخاص بالمنتج. وتعرض بطاقة <strong><bdi>Update package</bdi></strong> في الإصدار العبارة <bdi>"Ready for one-click update"</bdi>. التراخيص الجديدة تستلم كل إصدار جديد افتراضياً (خيار <strong><bdi>Receives new releases</bdi></strong> في الترخيص)، وتعرض صفحة الإصدار عدد التراخيص التي يُعرض عليها.</li>
        <li><code>SdkUpdateManager.CheckForUpdateAsync</code> يسأل <code>/api/updates/check</code> عن النسخة التي يحق لهذا الترخيص تثبيتها. الجواب يعتمد على نوع الترخيص والإصدارات المرتبطة والقناة؛ بدون قناة تُعرض نسخ Stable فقط. الحدث <code>UpdateAvailable</code> يُطلَق مرة واحدة لكل نسخة.</li>
        <li><code>DownloadUpdateAsync(update, progress)</code> ينزّل من <code>/api/updates/download/{releaseId}</code> باستخدام مفتاح API ومفتاح الترخيص، ثم يتحقق من الحجم وSHA-256 والتوقيع بمفتاح المنتج قبل فك أي شيء، ويرفض أي ملف داخل الـ zip يحاول الخروج من مجلد التجهيز.</li>
        <li><code>ApplyUpdateAndRestart()</code> يشغّل النسخة الجديدة كبرنامج تثبيت ويغلق برنامجك. يأخذ برنامج التثبيت نسخة احتياطية من مجلد التثبيت، وينسخ الملفات الجديدة، ويحتفظ بـ <code>licenpro.cache</code> و<code>licenpro.settings.json</code>، ثم يعيد تشغيل البرنامج. عند أي فشل يسترجع النسخة الاحتياطية. إذا كان البرنامج في Program Files يظهر طلب UAC مرة واحدة؛ والأفضل أن تثبّته في ${L('/quick-start#install-folder', 'مجلد يستطيع العميل الكتابة فيه')}.</li>
      </ol>
      <h3>الدمج في برنامجك</h3>
      <pre><code>// Program.Main — first line: installs a downloaded mandatory update and reports restarts
SdkBootstrap.OnApplicationStartup(onRestarted: info =&gt; { /* info.Succeeded, info.FromVersion, info.Error */ });

// After the license validated
// Reports the running build (SdkUpdateManager.RunningVersion); pass currentAppVersion only to override it
client.EnableAutoUpdates(onUpdateAvailable: e =&gt; BeginInvoke(() =&gt; ShowPrompt(e.Update!)));

// In your prompt's "Update &amp; restart" button
if (await SdkUpdateManager.DownloadUpdateAsync(update, progress) != null)
    SdkUpdateManager.ApplyUpdateAndRestart(() =&gt; Application.Exit());</code></pre>
      <h3>من يستلم التحديث</h3>
      <ul>
        <li>الإصدار <strong>منشور</strong> وحزمة التحديث متحقَّق منها، وخيار <strong><bdi>Offer product updates to clients</bdi></strong> مفعّل (<bdi>Product → Settings → Client product updates</bdi>).</li>
        <li>الترخيص نشط وخيار <strong><bdi>Receives new releases</bdi></strong> مفعّل فيه (الافتراضي للتراخيص الجديدة)، أو الإصدار مرتبط بالترخيص، أو لدى صاحبه <strong><bdi>Grant to all versions</bdi></strong> في <bdi>Manage Access</bdi> الخاصة بالمنتج.</li>
        <li>مستوى الإصدار يطابق قناة البرنامج: البرامج تستلم إصدارات Stable، والبرنامج الذي يمرّر <code>releaseChannel: "Beta"</code> يستلم إصدارات Beta بدلاً منها.</li>
      </ul>
      <p>صفحة الإصدار تعرض النتيجة: <bdi>"Offered as an update to N active license(s)"</bdi>. إعدادات حزمة التحديث في ${L('/guides/platform/releases', 'الإصدارات')}.</p>
      <h3>التحديثات الإلزامية</h3>
      <ul>
        <li>فعّل <strong><bdi>Mandatory update</bdi></strong> في الإصدار، أو حدّد <strong><bdi>Minimum supported version</bdi></strong>: العملاء الأقدم منها يجب أن يثبّتوا هذا التحديث.</li>
        <li>الـ SDK يبدأ التنزيل في الخلفية بمجرد العثور على التحديث، ويثبّته في التشغيل التالي حتى لو أغلق المستخدم البرنامج.</li>
        <li>نافذتك تعرض "Update &amp; restart" فقط. وفي مثال WinForms لا يستطيع العميل إغلاق هذه النافذة.</li>
      </ul>
      ${screenshot('sdk-update-prompt-mandatory.png', 'تحديث إلزامي في مثال WinForms: زر Update &amp; restart فقط')}
      <h3>الأمان</h3>
      <ul>
        <li>قبل فك أي ملف يتم التحقق من حجم الحزمة وSHA-256 وتوقيع مفتاح المنتج، ويُرفض أي ملف داخل الـ zip يحاول الخروج من مجلد التجهيز.</li>
        <li>ادمج <strong>المفتاح العام</strong> للمنتج داخل برنامجك (${L('/quick-start#public-key', 'الطريقة')}). يُتجاهل المفتاح العام الموجود في ملف إعدادات. وبدونه تكون <code>UpdateInfo.CanInstall</code> بقيمة false ولا يُنزَّل شيء.</li>
        <li>يأخذ برنامج التثبيت نسخة احتياطية من مجلد التثبيت ويسترجعها عند أي فشل. <code>RollbackAndRestart()</code> يرجع للنسخة السابقة (تُحفظ نسخة احتياطية واحدة).</li>
        <li>يُحتفظ بـ <code>licenpro.cache</code> و<code>licenpro.settings.json</code>، فيبقى البرنامج مفعّلاً بعد التحديث.</li>
      </ul>
      <h3>خيارات أخرى</h3>
      <ul>
        <li><code>SkipVersion(version)</code> يوقف الإشعار لنسخة معينة.</li>
        <li><code>StageUpdateFromFile(zip, version)</code> يجهّز حزمة وصلت بدون إنترنت، مثلاً على USB لجهاز معزول. لا يتحقق منها الخادم.</li>
        <li>حالة التحديث محفوظة في <code>%LocalAppData%\\LicenPro\\{app}\\updates</code>.</li>
      </ul>
      <h3>حل المشكلات</h3>
      <ul>
        <li><strong>لا يظهر أي تحديث</strong>: الإصدار ما زال مسودة، أو الترخيص لا يستلمه (راجع <bdi>"Offered as an update to…"</bdi> في صفحة الإصدار)، أو مستوى الإصدار ليس قناة البرنامج.</li>
        <li><strong>زر "Update &amp; restart" غير متاح</strong>: البرنامج بدون المفتاح العام للمنتج، أو ملف الإصدار ليس حزمة zip متحقَّقاً منها (في صفحة الإصدار: <bdi>Update package → Verify package</bdi>).</li>
        <li><strong>البرنامج يعرض النسخة القديمة بعد التحديث</strong>: حدّد رقم النسخة في ملف المشروع قبل بناء الـ zip، واترك الـ SDK يبلّغ بالنسخة التي تعمل بدل تمرير <code>currentAppVersion</code> ثابت.</li>
      </ul>
      <h3>السجلات</h3>
      <p>يكتب SDK افتراضياً مجلد <code>Logs</code> بجوار ملف exe، ويرسل أخطاءه إلى الخادم. لتغيير ذلك، عيّن <code>Logger</code> خاصاً بك.</p>
      <p>نفّذ <code>ILicenseLogger</code> لسجلات منظَّمة (ملف، أو HTTP إلى <code>/api/sdk/logs</code>، أو أكثر من وجهة) حسب متطلبات الامتثال لديك.</p>
      <p>${L('/api/sdk-host', 'واجهات SDK host')} · ${L('/api/telemetry', 'موضوع القياس')} · ${L('/sdk/winforms', 'مثال WinForms')}</p>
    `,
  },
};

export function getSdkTopicAr(slug: string): DocTopic | null {
  return SDK_TOPICS_AR[slug] ?? null;
}

