import type { DocTopic } from '../doc-topic.types';

const L = (path: string, label: string) => `<a class="doc-inline-link" href="${path}">${label}</a>`;

/** مسار واحد: شارة الطريقة والمسار وشرح قصير. */
const EP = (method: 'GET' | 'POST' | 'PUT' | 'DELETE', path: string, html: string) =>
  `<div class="api-endpoint"><div class="endpoint-header"><span class="method ${method.toLowerCase()}">${method}</span><code class="path">${path}</code></div>
      ${html}</div>`;

const HOST = 'https://licenpro.runasp.net';
const API_BASE = `${HOST}/api`;

export const API_TOPICS_AR: Record<string, DocTopic> = {
  'auth-users': {
    title: 'تسجيل الدخول والمستخدمون',
    lead: 'كيف تسجّل الدخول إلى مسارات الإدارة، ومن يمكنه استدعاء ماذا.',
    body: `
      <p>العنوان الأساسي: <code>${API_BASE}</code>. لا تفرّق المسارات بين الأحرف الكبيرة والصغيرة.</p>
      <h2>طريقتان لاستدعاء API</h2>
      <ul>
        <li><strong>تطبيقك</strong> يرسل <strong>مفتاح API</strong> في الترويسة <code>X-API-KEY</code>. يعمل المفتاح فقط على المسارات التي يستخدمها SDK (التحقق والتفعيل والجلسات والرصيد والتراخيص التجريبية والتحديثات والنقل وسجلات التطبيق واستخدام الذكاء الاصطناعي).</li>
        <li><strong>الشخص</strong> الذي يستخدم لوحة التحكم يرسل <strong>رمز تسجيل الدخول</strong>: <code>Authorization: Bearer &lt;token&gt;</code>. تحتاج إليه كل مسارات الإدارة (المنتجات والتراخيص والمؤسسات). لا يعمل مفتاح API هناك.</li>
      </ul>
      <h2>مسارات تسجيل الدخول</h2>
      <ul>
        <li><code>POST /api/auth/login</code> — جسم JSON فيه <code>email</code> و<code>password</code> و<code>recaptchaToken</code>. في صفحة تسجيل الدخول مربع reCAPTCHA، لذلك لا يستطيع برنامج نصي (script) تسجيل الدخول بالبريد الإلكتروني وكلمة المرور فقط. تبقى رموز تسجيل الدخول صالحة لمدة ساعة واحدة، ورموز التحديث لمدة 30 يوماً.</li>
        <li><code>POST /api/auth/refresh-token</code> — جسم JSON فيه <code>refreshToken</code>. يعيد رمزاً جديداً ورمز تحديث جديداً. يعمل كل رمز تحديث مرة واحدة: احفظ الجديد دائماً.</li>
        <li><code>GET /api/auth/profile</code>، <code>PUT /api/auth/profile</code>، <code>POST /api/auth/change-password</code>، <code>POST /api/auth/logout</code>.</li>
      </ul>
      <h2>المستخدمون</h2>
      <ul>
        <li><strong>مستخدمو المنتج</strong> — <code>GET</code> و<code>POST /api/Products/{id}/users</code>، <code>PUT .../users/{userId}/access</code>، <code>DELETE .../users/{userId}</code>.</li>
        <li><strong>أعضاء المؤسسة ودعواتها</strong> — راجع ${L('/api/organizations', 'API المؤسسات')}.</li>
        <li><strong>تفضيلات الإشعارات</strong> — <code>GET</code> و<code>PUT /api/Notifications/preferences</code>.</li>
        <li><code>/api/Users</code> و<code>/api/roles</code> لموظفي LicenPro فقط.</li>
      </ul>
      <h2>الحدود</h2>
      <p>يسمح API بـ 100 طلب في الدقيقة لكل عنوان IP، وبـ 6 استدعاءات في الدقيقة لتسجيل الدخول و<code>POST /api/Sessions/connect</code> معاً. وإذا تجاوزت ذلك يجيب بـ <code>429</code> مع الترويسة <code>Retry-After</code>.</p>
      <p>${L('/rsa-keys', 'المفاتيح: ما الفرق بينها')} · ${L('/api/licenses', 'API التراخيص')}</p>
    `,
  },
  security: {
    title: 'مفاتيح API والأمان',
    lead: 'أنشئ مفاتيح API وألغها، واطّلع على عمليات دخولك، وعلى مسار المفتاح الذي يستخدمه SDK.',
    body: `
      <p>البادئة: <code>/api/security</code>.</p>
      <h2>مفاتيح API (تحتاج إلى تسجيل الدخول)</h2>
      <ul>
        <li><code>GET /api/security/api-keys</code> — مفاتيحك. لا يُعاد المفتاح الكامل مرة أخرى أبداً.</li>
        <li><code>POST /api/security/api-keys</code> — <code>name</code>، واختيارياً <code>description</code> و<code>expiresOn</code>. تجد المفتاح الجديد في <code>data.key</code>، هذه المرة فقط.</li>
        <li><code>POST /api/security/api-keys/{id}/revoke</code> و<code>DELETE /api/security/api-keys/{id}</code> — يتوقف المفتاح عن العمل فوراً.</li>
      </ul>
      <h2>عمليات دخولك إلى لوحة التحكم (تحتاج إلى تسجيل الدخول)</h2>
      <p><code>GET /api/security/sessions</code>، <code>DELETE /api/security/sessions/{id}</code>، <code>DELETE /api/security/sessions</code> (ينهي كل عمليات الدخول ما عدا الحالية؛ أضف <code>?exceptCurrent=false</code> لإنهاء الحالية أيضاً). أما جلسات تطبيقات عملائك فتحت <code>/api/Sessions</code>.</p>
      <h2><bdi>derive-key</bdi> (بلا تسجيل دخول)</h2>
      <p><code>POST /api/security/derive-key</code> — جسم JSON فيه <code>licenseKey</code> و<code>saltBase64</code> (16 بايت بالضبط بصيغة Base64). يعيد <code>data.derivedKey</code>. يستخدمه SDK فقط لفتح الملفات المحمية بصيغة أقدم، ونادراً ما تستدعيه بنفسك.</p>
    `,
  },
  organizations: {
    title: 'API المؤسسات',
    lead: 'المؤسسات والأعضاء والدعوات ومنتجاتها.',
    body: `
      <p>البادئة: <code>/api/organizations</code>. يحتاج كل مسار إلى تسجيل الدخول إلى لوحة التحكم.</p>
      <ul>
        <li><code>GET /api/organizations</code>، <code>GET /api/organizations/{id}</code> — المؤسسات التي تنتمي إليها.</li>
        <li><code>POST /api/organizations</code> — أنشئ مؤسسة. الحقل <code>name</code> مطلوب.</li>
        <li><code>POST /api/organizations/{id}/products</code> — أسند منتجات إلى المؤسسة. الجسم: <code>{"productIds":["..."]}</code>. يجب أن تكون مالك المنتج، وأن يكون دورك في المؤسسة Owner أو Admin أو <bdi>Reseller Admin</bdi>. ويزيل <code>DELETE .../products/{productId}</code> منتجاً منها.</li>
        <li><code>POST /api/organizations/{id}/invitations</code> — ادعُ شخصاً بالبريد الإلكتروني (خطة Pro). الجسم: <code>email</code>، و<code>role</code> (<code>Member</code> أو <code>ProductOwner</code> أو <code>Admin</code> أو <code>ResellerAdmin</code>؛ ولا يمنح الدورين الأخيرين إلا Owner، ولا يمكن لصاحب دور <bdi>Product Owner</bdi> أن يمنح إلا <code>Member</code>)، واختيارياً <code>customMessage</code>. وهناك أيضاً <code>POST .../invitations/{invitationId}/resend</code> و<code>DELETE .../invitations/{invitationId}</code>.</li>
        <li>يسجّل الشخص المدعو الدخول ويستدعي <code>GET /api/organizations/my-invitations</code>، ثم <code>POST /api/organizations/my-invitations/{invitationId}/accept</code> أو <code>/decline</code>.</li>
        <li><code>GET /api/organizations/{id}/members</code>، <code>PUT .../members/{memberId}/role</code>، <code>DELETE .../members/{memberId}</code>.</li>
      </ul>
      <p>${L('/guides/platform/organizations', 'دليل المؤسسات')}</p>
    `,
  },
  catalog: {
    title: 'المنتجات والإصدارات والميزات والاستحقاقات',
    lead: 'كل ما تعرّفه قبل إصدار ترخيص.',
    body: `
      <p>يحتاج كل مسار إلى تسجيل الدخول إلى لوحة التحكم.</p>
      <h2>المنتجات ومفاتيح RSA</h2>
      <ul>
        <li><code>GET /api/Products</code>؛ و<code>POST /api/Products</code> بصيغة <code>multipart/form-data</code> (<code>name</code> مطلوب، <code>initialVersion</code>).</li>
        <li><code>GET /api/Products/{id}/keys/status</code> — <code>hasKeys</code> و<code>keysGeneratedOn</code>.</li>
        <li><code>GET /api/Products/{id}/keys/public</code> — JSON فيه <code>publicKey</code> (PEM) و<code>publicKeyBase64</code>؛ ويعطيك <code>.../public/download</code> ملفاً. لا يستطيع قراءته إلا مالك المنتج. ادمج المفتاح في تطبيقك: فالتطبيق لا ينزّله.</li>
        <li><code>POST /api/Products/{id}/keys/generate</code> — ينشئ زوج المفاتيح (لمالك المنتج فقط). المنتج الجديد لديه زوج بالفعل، والمنتج الذي له مفاتيح يحصل على <code>400</code>: لاستبدالها افتح تذكرة دعم (${L('/rsa-keys#replace-keys', 'استبدال المفاتيح')}).</li>
      </ul>
      <h2>الإصدارات</h2>
      <p><code>GET /api/software-releases/product/{productId}</code>، <code>POST /api/software-releases</code> (<code>productId</code>، <code>versionNumber</code>)، <code>POST /api/software-releases/{id}/publish</code>.</p>
      <h2>الميزات ومجموعات الاستحقاق</h2>
      <p><code>GET /api/Features/product/{productId}</code>، <code>POST /api/Features</code> (<code>name</code>، <code>productId</code>)، <code>PUT</code> و<code>DELETE /api/Features/{id}</code>.</p>
      <p><code>GET /api/entitlement-sets?productId=</code>، <code>POST /api/entitlement-sets</code> (<code>name</code>، <code>productId</code>، <code>featureIds</code>)، <code>PUT</code> و<code>DELETE /api/entitlement-sets/{id}</code>.</p>
      <p>${L('/guides/platform/products', 'دليل المنتجات')} · ${L('/rsa-keys', 'مفاتيح RSA')} · ${L('/guides/platform/features-entitlements', 'الميزات والاستحقاقات')}</p>
    `,
  },
  licenses: {
    title: 'API التراخيص',
    lead: 'تحقق من ترخيص من داخل تطبيق باستخدام مفتاح API، وأدر التراخيص بعد تسجيل الدخول إلى لوحة التحكم.',
    body: `
      <div class="help-callout info"><i class="ki-outline ki-key"></i><div>
        <span class="callout-title">مفتاح API</span>
        <p>تحتاج مسارات التحقق إلى <code>X-API-KEY: &lt;your API key&gt;</code> (تعمل أيضاً الصيغة الأقدم <code>Authorization: X-API-KEY &lt;key&gt;</code>). أنشئ المفتاح من <bdi>Settings → API keys</bdi>. يجب أن يكون تابعاً لحساب يدير منتج الترخيص؛ وإلا كان الجواب <code>403 ApiKeyNotForProduct</code>.</p>
      </div></div>
      <p>البادئة: <code>/api/Licenses</code>. مثال: <code>${HOST}/api/Licenses/validate</code>. يستدعي SDK المجموعة الأولى بدلاً منك.</p>

      <h2>من تطبيقك</h2>
      ${EP('POST', '/api/Licenses/validate', `<p>يتحقق من ترخيص عبر الإنترنت. يحتاج إلى <code>X-API-KEY</code>. يُرسل بصيغة <code>multipart/form-data</code> وفيه <code>licenseKey</code> و<code>validationParams</code>، وهو كائن JSON يُرسل كنص. أسماء حقوله تفرّق بين الأحرف الكبيرة والصغيرة، وكل قيمة فيه نص: <code>{"HardwareId":"...","IssuedTo":"...","UserName":"...","DeviceName":"..."}</code>. يحتاج Node-Locked إلى <code>HardwareId</code> و<code>IssuedTo</code>؛ ويحتاج ترخيص <bdi>Perpetual Online</bdi> الذي له عميل إلى <code>UserName</code>.</p>
      <p>النجاح هو <code>200</code> مع <code>data.isValid</code> و<code>status</code> و<code>type</code> و<code>expiresOn</code>. وفي الرفض يوجد <code>errorCode</code>: <code>404 LicenseNotFound</code>؛ <code>403 DeviceBlocked</code> و<code>HardwareMismatch</code> و<code>CredentialMismatch</code>؛ <code>400 LicenseExpired</code> و<code>LicenseInvalid</code> (ملغى) و<code>BindingPending</code> و<code>BindingRejected</code> وغيرها.</p>
      <p>لا يشغل هذا الاستدعاء مقعداً في Floating أو Concurrent؛ بل يشغله <code>POST /api/Activations</code> و<code>POST /api/Sessions/connect</code>. لكن أول استدعاء لترخيص Node-Locked أو ترخيص تجريبي <strong>يربط الترخيص بقيمة <code>HardwareId</code> التي ترسلها</strong>، لذلك لا تختبر أبداً بقيمة مخترعة.</p>`)}
      ${EP('GET', '/api/Licenses/validate/{licenseKey}', `<p>فحص سريع باستخدام <code>X-API-KEY</code>. يجيب بـ <code>200</code> للترخيص المرفوض أيضاً: اقرأ <code>data.isValid</code> و<code>data.message</code>. لا يستطيع فحص جهاز أو عميل، لذلك لا تستخدمه لتراخيص Node-Locked ولا لترخيص <bdi>Perpetual Online</bdi> الذي له عميل: فهي تُرفض دائماً.</p>`)}
      ${EP('GET', '/api/Licenses/status/{licenseKey}', `<p>بلا تسجيل دخول وبلا مفتاح API: يكفي مفتاح الترخيص. الجواب دائماً <code>200</code>. اقرأ <code>data.isValid</code>، لا <code>data.status</code> وحده. المفتاح غير المعروف يعطي <code>data: null</code>؛ والجهاز المحظور (مع <code>?hardwareId=</code> الاختياري) يعطي <code>data.status: "DeviceBlocked"</code>.</p>`)}
      ${EP('POST', '/api/Licenses/refresh/{licenseKey}', `<p>الجواب نفسه الذي يعطيه مسار الحالة. لا ينشئ ملف ترخيص جديداً ولا يغيّر الترخيص.</p>`)}
      ${EP('GET', '/api/Licenses/{licenseKey}/activations', `<p>الأجهزة التي تستخدم مفتاح الترخيص هذا. بلا تسجيل دخول.</p>`)}

      <h2>من لوحة التحكم (تحتاج إلى تسجيل الدخول)</h2>
      ${EP('GET', '/api/Licenses', `<p>تراخيص المنتجات التي تديرها، على صفحات. معاملات الاستعلام: <code>pageNumber</code> و<code>pageSize</code> و<code>search</code> و<code>status</code> (<bdi>0 Valid</bdi>، <bdi>1 Revoked</bdi>، <bdi>2 Expired</bdi>، <bdi>3 Invalid</bdi>) و<code>type</code> (<bdi>0 Perpetual</bdi>، <bdi>1 Concurrent</bdi>، <bdi>2 Node-Locked</bdi>، <bdi>3 Subscription</bdi>، <bdi>4 Floating</bdi>، <bdi>5 Trial</bdi>، <bdi>6 Credit-Based</bdi>، <bdi>7 Usage-Based</bdi>). استخدم الأرقام.</p>`)}
      ${EP('GET', '/api/Licenses/{id}', `<p>ترخيص واحد بمعرّفه.</p>`)}
      ${EP('POST', '/api/Licenses', `<p>أنشئ ترخيصاً. جسم JSON:</p>
      <ul>
        <li><code>name</code> و<code>type</code>: <code>Perpetual</code> أو <code>Trial</code> أو <code>Subscription</code> أو <code>NodeLocked</code> أو <code>Floating</code> أو <code>Concurrent</code> أو <code>MeteredToken</code> (وهو Credit-Based) أو <code>MeteredCount</code> (وهو Usage-Based). كل الأنواع ما عدا Perpetual وTrial تحتاج إلى خطة Pro.</li>
        <li><code>issuedTo</code> — العميل. مطلوب، إلا في Perpetual. وفي NodeLocked يجب أن يكون مستخدماً للمنتج، أو شخصاً لديه ترخيص له من قبل، وله صلاحية الوصول إلى أحد الإصدارات المختارة. ولا يمكن أن يكون مالك المنتج.</li>
        <li>الإصدارات: <code>softwareReleaseId</code> أو <code>softwareReleaseIds</code>، أو <code>accessAllReleasedProductVersions: true</code> مع <code>productId</code>.</li>
        <li><code>maxActiveUsersCount</code> — مطلوب في Floating وConcurrent. وفي Perpetual (القيمة 1 إذا لم ترسله) وTrial وSubscription هو حد الأجهزة.</li>
        <li><code>initialMeterBalance</code> أو <code>meterPlanId</code> — مطلوب في النوعين Credit-Based وUsage-Based.</li>
        <li>اختياري: <code>expirationDate</code>، و<code>subscriptionDuration</code> أو <code>trialPeriod</code> (بالأيام)، و<code>hardwareBindingMode</code> (<code>AutoBind</code> أو <code>AdminApproval</code>)، و<code>requiresOnlineValidation</code>، و<code>entitlementSetIds</code>، و<code>notes</code>.</li>
      </ul>
      <p>تجد <code>licenseId</code> و<code>licenseKey</code> الجديدين في <code>data</code>. أما <code>409 ProductKeysMissing</code> فيعني أن المنتج ليست له مفاتيح RSA بعد.</p>`)}
      ${EP('PUT', '/api/Licenses/{id}', `<p>عدّل ترخيصاً. و<code>DELETE</code> على المسار نفسه يحذفه.</p>`)}
      ${EP('POST', '/api/Licenses/{id}/extend', `<p>جدّد ترخيص Subscription. الجسم: <code>additionalDays</code> أو <code>newExpiryUtc</code>.</p>`)}
      ${EP('POST', '/api/Licenses/{id}/revoke', `<p>ألغِ ترخيصاً (Revoke).</p>`)}
      ${EP('GET', '/api/Licenses/{id}/download', `<p>ملف الترخيص الموقّع، على شكل بايتات. متاح لمن يدير الترخيص وللعميل الذي صدر له. ويعطي <code>POST /api/Licenses/{id}/generate-file</code> الملف نفسه.</p>`)}
      ${EP('GET', '/api/Licenses/pending-bindings', `<p>أجهزة Node-Locked التي تنتظر موافقتك. بعدها استدعِ <code>POST /api/Licenses/{id}/confirm-binding</code> أو <code>/reject-binding</code> أو <code>/reset-binding</code>.</p>`)}
      ${EP('GET', '/api/Licenses/{id}/access-attempts', `<p>لمن يدير الترخيص. يسرد الأجهزة التي رُفضت لأن الترخيص تابع لجهاز آخر (تراخيص Node-Locked، وتراخيص Trial المستخدمة على جهاز آخر)، مع معرّفي الجهازين وعنوان IP وعدد المحاولات. ويضع <code>POST .../access-attempts/{attemptId}/acknowledge</code> علامة «تمت المراجعة» على محاولة.</p>`)}
      ${EP('GET', '/api/Licenses/my-licenses', `<p>التراخيص الصادرة إلى البريد الإلكتروني للمستخدم الذي سجّل الدخول.</p>`)}
      <p>${L('/guides/platform/licenses', 'دليل التراخيص للبائع')} · ${L('/sdk/license-client', 'LicenseClient في SDK')}</p>
    `,
  },
  'activations-sessions': {
    title: 'التفعيلات والجلسات',
    lead: 'أي الأجهزة تستخدم ترخيصاً، وأي التطبيقات تعمل الآن.',
    body: `
      <ul>
        <li><strong>التفعيل (Activation)</strong> — جهاز واحد يستخدم الترخيص. تُحسب بالتفعيلات مقاعد كل الأنواع ما عدا Floating وCredit-Based وUsage-Based. ومقاعد <strong>Concurrent</strong> تفعيلات أيضاً.</li>
        <li><strong>الجلسة (Session)</strong> — التطبيق يعمل الآن. تُحسب بالجلسات مقاعد تراخيص <strong>Floating</strong>.</li>
      </ul>
      <h2>من تطبيقك (مفتاح API)</h2>
      <p>يفعل SDK هذا بدلاً منك.</p>
      <ul>
        <li><code>POST /api/Activations</code> — <code>licenseKey</code> و<code>deviceName</code> و<code>hardwareId</code> (كلها مطلوبة). ويحتاج ترخيص Node-Locked أيضاً إلى <code>userName</code>: العميل الذي صدر له الترخيص. الجواب <code>201</code> عند النجاح؛ و<code>403 MaxActivationsReached</code> عندما لا يوجد مقعد متاح. ويحرّر <code>DELETE /api/Activations/current?licenseKey=&amp;hardwareId=</code> المقعد.</li>
        <li><code>POST /api/Sessions/connect</code> — <code>licenseKey</code> و<code>hardwareId</code> و<code>userName</code> و<code>deviceName</code>. يعيد <code>accessToken</code> و<code>sessionToken</code> و<code>heartbeatIntervalSeconds</code>. والجواب <code>403 MaxConcurrentSessionsReached</code> عندما تكون كل المقاعد مستخدمة. احفظ <code>sessionToken</code> وأرسله عندما تتصل من جديد: بعد تعطل التطبيق تبقى الجلسة القديمة مفتوحة، والاتصال بلا رمزها يعطي <code>401</code>.</li>
        <li><code>POST /api/Sessions/heartbeat</code> و<code>POST /api/Sessions/disconnect</code> — <code>licenseKey</code> و<code>hardwareId</code> و<code>sessionToken</code>، مع <code>X-API-KEY</code> <strong>ومعه أيضاً</strong> <code>Authorization: Bearer &lt;accessToken&gt;</code>. يعيد كل heartbeat قيمة <code>accessToken</code> جديدة؛ استخدمها في المرة التالية. و<code>404</code> يعني: اتصل من جديد. واقرأ أيضاً <code>licenseValid</code>: عندما تكون قيمته <code>false</code>، أوقف التطبيق، حتى لو كانت الحالة <code>200</code>.</li>
      </ul>
      <h2>من لوحة التحكم (تحتاج إلى تسجيل الدخول)</h2>
      <ul>
        <li><code>GET /api/Activations/license/{licenseId}</code>، <code>POST /api/Activations/{id}/deactivate</code>، <code>/block</code>، <code>/unblock</code>.</li>
        <li><code>GET /api/Sessions/license/{licenseId}</code>، <code>POST /api/Sessions/force-disconnect/{sessionId}</code>.</li>
      </ul>
      <p>${L('/guides/platform/activations', 'دليل التفعيلات')} · ${L('/guides/platform/sessions', 'دليل الجلسات')} · ${L('/sessions-activations', 'الجلسات والتفعيلات')} · ${L('/sdk/activation-session', 'مديرو SDK')}</p>
    `,
  },
  metering: {
    title: 'القياس (Credit-Based وUsage-Based)',
    lead: 'الاستهلاك والرصيد والسجل وإضافة الرصيد وسعر كل ميزة في التراخيص ذات الرصيد.',
    body: `
      <p>البادئة: <code>/api/meter</code>. تخدم هذه المسارات نوعي الترخيص اللذين لهما رصيد — <strong>Credit-Based</strong> (<code>MeteredToken</code>) و<strong>Usage-Based</strong> (<code>MeteredCount</code>). يُقرأ الرصيد ويُخصم منه هنا <strong>فقط</strong>: لا ينظر إليه التحقق ولا التفعيل ولا الاتصال بجلسة، لذلك يتفعّل الترخيص حتى لو كان رصيده صفراً.</p>

      <h2>من تطبيقك (مفتاح API)</h2>
      <p>يستدعيها SDK على جهاز العميل باستخدام <code>X-API-KEY</code>. يجب أن يدير حساب مفتاح API منتج الترخيص؛ وإلا كان الجواب <code>403 ProductAccessDenied</code>.</p>
      ${EP('POST', '/api/meter/consume', `<p>يخصم من الرصيد. الجسم: <code>licenseKey</code> و<code>featureName</code> و<code>idempotencyKey</code>، واختيارياً <code>quantity</code> (الافتراضي 1) و<code>hardwareId</code> و<code>activationId</code>. ويلزم <code>hardwareId</code> عندما لا يقبل المنتج إلا الأجهزة المفعّلة (وإلا كان الجواب <code>403 DeviceNotActivated</code>). يخصم Credit-Based <code>TokenCost × quantity</code>؛ ويخصم Usage-Based <code>quantity</code>. <strong><code>idempotencyKey</code> مطلوب</strong>: يخصم الخادم للمفتاح نفسه مرة واحدة على الأكثر، ويجيب عن كل استدعاء لاحق بـ <code>idempotentReplay: true</code>، لذلك إعادة المحاولة بعد انتهاء المهلة آمنة. وإعادة استخدام المفتاح لميزة أو كمية أو جهاز مختلف تعيد <code>IdempotencyConflict</code> (409).</p>`)}
      ${EP('GET', '/api/meter/balance', `<p>الرصيد الحالي لمفتاح ترخيص واحد، بلا خصم. يُرسل المفتاح في الترويسة <code>X-License-Key</code>، فلا يظهر في عناوين URL ولا في السجلات؛ وما زال الاستعلام الأقدم <code>?licenseKey=</code> يعمل. يعيد <code>balance</code> و<code>meteringMode</code> و<code>lowBalanceThreshold</code> و<code>balanceUnitLabel</code>.</p>`)}

      <h2>من لوحة التحكم (تحتاج إلى تسجيل الدخول)</h2>
      <p>يتحقق كل مسار من أنك تدير منتج الترخيص.</p>
      ${EP('GET', '/api/meter/balance/{licenseId}', `<p>رصيد ترخيص بمعرّفه.</p>`)}
      ${EP('GET', '/api/meter/ledger/{licenseId}', `<p>السجل على صفحات (<code>pageNumber</code>، <code>pageSize</code>). أنواع القيود: <strong>InitialGrant</strong>، و<strong>Consume</strong> (سالب)، و<strong>AdminGrant</strong>، و<strong>Adjust</strong>، و<strong>AllowanceGrant</strong> (فترة جديدة للخطة)، و<strong>Rollover</strong> (مُرحّل إلى الفترة التالية)، و<strong>Expire</strong> (انتهى رصيد غير مستخدم).</p>`)}
      ${EP('POST', '/api/meter/grant', `<p>يضيف رصيداً. يحتاج إلى <code>licenseId</code> و<code>amount</code> موجب و<code>reason</code>. اختياري: <code>expiresAt</code>، و<code>externalReference</code> (رقم فاتورة أو أمر شراء)، وهو يجعل تكرار الإضافة آمناً. لا توجد بوابة دفع: تضيف الرصيد بنفسك.</p>`)}
      ${EP('POST', '/api/meter/adjust', `<p>تصحيح أو استرداد. قيمة <code>amount</code> السالبة تسحب رصيداً، والموجبة تضيفه. يحتاج إلى <code>licenseId</code> و<code>reason</code>. لا يمكنه جعل الرصيد أقل من صفر.</p>`)}
      ${EP('PUT', '/api/meter/balance/{licenseId}/threshold', `<p>يضبط <code>lowBalanceThreshold</code>، المستخدم في <code>IsLowBalance</code> في SDK وفي تنبيهات لوحة التحكم.</p>`)}
      ${EP('GET', '/api/meter/reconcile/{licenseId}', `<p>يجمع السجل من جديد ويخبرك هل يطابق الرصيد. للقراءة فقط.</p>`)}
      ${EP('GET', '/api/meter/products/{productId}/pricing', `<p>سعر كل ميزة في المنتج بوحدات الرصيد.</p>`)}
      ${EP('PUT', '/api/meter/features/{featureId}/pricing', `<p>يضبط <code>TokenCost</code> لميزة واحدة (في Credit-Based فقط؛ أكبر من صفر). يبقى السعر القديم في السجل. يتجاهل Usage-Based الأسعار. ويمكنك تعديله أيضاً من صفحة <strong>Features</strong> في المنتج.</p>`)}

      <h2>رموز الأخطاء</h2>
      <p>عند رفض الاستهلاك يكون الرمز في <code>data.errorCode</code> (ويكون <code>errorCode</code> في المستوى الأعلى فارغاً)، مع حالة HTTP. أما <code>GET /api/meter/balance</code> فيعطي حالة HTTP ورسالة فقط. الجدول الكامل، مع الرموز التي يمكن إعادة المحاولة بعدها بأمان، في صفحتي ${L('/credit-based-license', 'Credit-Based')} و${L('/usage-based-license', 'Usage-Based')}.</p>
      <p>${L('/credit-based-license', 'تراخيص Credit-Based')} · ${L('/usage-based-license', 'تراخيص Usage-Based')} · ${L('/sdk/features-usage', 'القياس في SDK')}</p>
    `,
  },
  'trials-transfers': {
    title: 'التراخيص التجريبية والنقل إلى جهاز جديد',
    lead: 'ابدأ التراخيص التجريبية ومدّدها، وانقل ترخيص Node-Locked إلى جهاز آخر.',
    body: `
      <h2>التراخيص التجريبية (Trials)</h2>
      <ul>
        <li>من تطبيقك (<code>X-API-KEY</code>): <code>GET /api/Trials/eligibility/{releaseId}?hardwareId=</code>؛ و<code>POST /api/Trials/device-start</code> (<code>releaseId</code>، <code>hardwareId</code>) يعيد <code>licenseKey</code> و<code>licenseFileBase64</code>، مرة واحدة لكل جهاز وإصدار، عندما يكون <strong><bdi>Self-service trials</bdi></strong> مفعّلاً للمنتج؛ و<code>POST /api/Trials/request-extension</code> (<code>hardwareId</code> وواحد من <code>trialId</code> أو <code>releaseId</code> أو <code>licenseKey</code>؛ واختيارياً <code>requestedDays</code>).</li>
        <li>من لوحة التحكم (بعد تسجيل الدخول): <code>GET /api/Trials</code>، و<code>POST /api/Trials</code> (<code>name</code>، <code>softwareReleaseId</code>، <code>durationDays</code> من 1 إلى 365)، و<code>POST /api/Trials/{id}/extend</code> (<code>additionalDays</code>)، و<code>/end</code>، و<code>/convert</code>، و<code>POST /api/Trials/extension-requests/{requestId}/review</code>.</li>
      </ul>
      <h2>نقل ترخيص Node-Locked إلى جهاز جديد</h2>
      <ol style="margin-left:1.25rem;">
        <li>الجهاز القديم: <code>POST /api/Transfers/request</code> (<code>licenseKey</code>، <code>currentHardwareId</code>) يعيد <code>transferCode</code> صالحاً لمدة 24 ساعة.</li>
        <li>الجهاز الجديد: <code>POST /api/Transfers/complete</code> (<code>transferCode</code>، <code>newHardwareId</code>) يجيب بـ <code>409</code> مع <code>awaitingApproval: true</code>.</li>
        <li>توافق أنت: <code>POST /api/Transfers/{transferId}/approve</code> (أو <code>/reject</code>) خلال 7 أيام. ويسرد <code>GET /api/Transfers/license/{licenseId}</code> عمليات نقل الترخيص مع معرّفاتها.</li>
        <li>الجهاز الجديد: ينجح الآن استدعاء <code>complete</code> نفسه ويعيد ملف الترخيص الجديد في <code>licenseData</code> (بصيغة Base64).</li>
      </ol>
      <p>تستخدم الخطوات 1 و2 و4 <code>X-API-KEY</code>؛ وتحتاج الخطوة 3 إلى تسجيل الدخول. يمكن نقل كل ترخيص حتى 3 مرات في السنة، مع 30 يوماً بين كل نقل وآخر.</p>
      <p>${L('/guides/platform/trials', 'دليل التراخيص التجريبية')} · ${L('/trial-license', 'ترخيص Trial')} · ${L('/sdk/move-license', 'نقل ترخيص باستخدام SDK')}</p>
    `,
  },
  telemetry: {
    title: 'الإحصائيات والسجلات والإشعارات',
    lead: 'أرقام منتجاتك، وسجل التدقيق، وسجلات التطبيق، وإشعاراتك.',
    body: `
      <ul>
        <li><code>/api/Statistics</code> — أرقام المنتجات التي تديرها: <code>GET /dashboard</code>، <code>/licenses-by-status</code>، <code>/activations</code>، <code>/product/{productId}</code> (لمالك المنتج فقط)، <code>/meter-usage</code>، و<code>/export/{type}</code> (CSV؛ <code>licenses</code> أو <code>activations</code> أو <code>trials</code>).</li>
        <li><code>POST /api/Analytics/export</code> — نزّل تقريراً: <code>reportType</code> و<code>format</code> و<code>dateRange</code> و<code>organizationId</code>. أما مسارات الأرقام الأخرى تحت <code>/api/Analytics</code> فلموظفي LicenPro.</li>
        <li><code>GET /api/audit-logs</code> — من فعل ماذا. المرشحات: <code>action</code>، <code>productId</code>، <code>startDate</code>، <code>endDate</code>. خطة Pro.</li>
        <li><code>POST /api/sdk/logs</code> مع <code>X-API-KEY</code> — يرسل تطبيقك سطراً واحداً إلى السجل (<code>level</code>، <code>message</code>، <code>exception</code>، <code>app</code>، <code>device</code>). و<code>GET /api/sdk/logs</code> بعد تسجيل الدخول — اقرأ السجلات المرسلة بمفاتيحك أنت.</li>
        <li><code>GET /api/Notifications</code>، <code>GET /api/Notifications/unread/count</code>، <code>POST /api/Notifications/{id}/read</code>، <code>POST /api/Notifications/read-all</code> — إشعاراتك في لوحة التحكم.</li>
      </ul>
      <p>تحتاج كلها إلى تسجيل الدخول إلى لوحة التحكم، ما عدا <code>POST /api/sdk/logs</code>.</p>
      <p>${L('/guides/platform/analytics', 'دليل التحليلات')}</p>
    `,
  },
  storage: {
    title: 'واجهات API للتخزين',
    lead: 'أين تُحفظ ملفات إصداراتك.',
    body: `
      <p>أربع مجموعات من المسارات، واحدة لكل مكان. تحتاج كلها إلى تسجيل الدخول إلى لوحة التحكم.</p>
      <ul>
        <li><code>/api/storage/google-drive/...</code> — <bdi>Google Drive</bdi> عبر تطبيق LicenPro الخاص: يعيد <code>connect-url</code> (مع <code>returnUrl</code> الاختياري، وهو مسار في لوحة التحكم) رابط صفحة الموافقة في Google، ويستقبل <code>callback</code> القيمتين <code>code</code> و<code>state</code> الموقّعة؛ ثم <code>status</code> و<code>folders</code> و<code>files</code> و<code>upload</code> و<code>disconnect</code>. الصلاحيات: <code>drive.file</code> (الملفات التي ينشئها LicenPro فقط) وعنوان البريد الإلكتروني للحساب. خطة Pro.</li>
        <li><code>/api/storage/onedrive/...</code> — OneDrive عبر تطبيق LicenPro الخاص لدى Microsoft (أي حساب شخصي أو حساب عمل أو دراسة): يعيد <code>connect-url</code> (مع <code>returnUrl</code> الاختياري، وهو مسار في لوحة التحكم) رابط صفحة الموافقة في Microsoft، ويستقبل <code>callback</code> القيمتين <code>code</code> و<code>state</code> الموقّعة وينشئ مجلد <code>LicenPro</code>؛ ثم <code>config</code> و<code>test</code> و<code>folders</code> و<code>files</code> و<code>upload</code> و<code>disconnect</code>. الصلاحيات <code>Files.ReadWrite User.Read offline_access</code>. خطة Pro.</li>
        <li><code>/api/storage/s3/...</code> — أي حاوية متوافقة مع S3 (مثل <bdi>Amazon S3</bdi> و<bdi>Cloudflare R2</bdi> و<bdi>Backblaze B2</bdi> وWasabi وMinIO وغيرها): <code>config</code> و<code>test</code> و<code>folders</code> و<code>files</code> و<code>upload</code> و<code>disconnect</code>. خطة Pro.</li>
        <li><code>/api/storage/custom-server/...</code> — خادمك الخاص عبر SFTP أو FTP أو FTPS أو WebDAV <bdi>(http/https)</bdi>: <code>config</code> و<code>test</code> و<code>folders</code> و<code>files</code> و<code>upload</code> و<code>disconnect</code>. كل الخطط.</li>
      </ul>
      <p>الطرق: <code>connect-url</code> و<code>status</code> و<code>config</code> و<code>test</code> و<code>folders</code> و<code>files</code> هي <code>GET</code>؛ و<code>callback</code> و<code>upload</code> و<code>disconnect</code> هي <code>POST</code>. ولحفظ <code>config</code> استخدم <code>PUT</code> مع OneDrive و<code>POST</code> مع S3 ومع خادمك الخاص.</p>
      <p>تعرض المجموعات الأربع المجلدات والملفات، وتقبل رفع ملفات حتى <bdi>500 MB</bdi>. ولـ <bdi>Google Drive</bdi> وحده مسار لحذف ملف: <code>DELETE /api/storage/google-drive/files/{fileId}</code>.</p>
      <p>${L('/guides/platform/storage', 'دليل التخزين')}</p>
    `,
  },
  'sdk-host': {
    title: 'مسارات التحديث للتطبيقات',
    lead: 'كيف يجد تطبيق العميل إصداراً جديداً وينزّله.',
    body: `
      <p>تبحث تطبيقات العملاء عن التحديثات عبر <code>/api/Updates</code>. يستدعي SDK هذه المسارات بدلاً منك.</p>
      <ul>
        <li><code>GET /api/Updates/check</code> — هل يوجد إصدار أحدث لهذا الترخيص؟ الترويستان <code>X-License-Key</code> و<code>X-Current-Version</code> مطلوبتان، والترويستان <code>X-Product-Id</code> و<code>X-Release-Channel</code> اختياريتان. والترويسة <code>X-Hardware-Id</code> مطلوبة لترخيص Node-Locked. أرسل <code>X-API-KEY</code> أيضاً لتعرف السبب الدقيق عند رفض الترخيص.</li>
        <li><code>GET /api/Updates/entitled-download</code> — أحدث إصدار يحق لهذا الترخيص تنزيله. الترويسة <code>X-License-Key</code>.</li>
        <li><code>GET /api/Updates/download/{releaseId}</code> — حزمة التحديث (zip). تحتاج إلى <code>X-API-KEY</code> و<code>X-License-Key</code>، وإلى <code>X-Hardware-Id</code> لترخيص Node-Locked.</li>
      </ul>
      <p>توجد إعدادات SDK داخل تطبيقك (<code>licenpro.settings.json</code> أو <code>SdkConfiguration.Initialize</code>). لا يوجد مسار API يرسل إعدادات إلى تطبيقك.</p>
      <p>${L('/sdk/auto-updates', 'أضف التحديث بنقرة واحدة')} · ${L('/sdk/updates-logging', 'التحديث التلقائي والسجلات')} · ${L('/sdk/configuration', 'الإعداد')}</p>
    `,
  },
  billing: {
    title: 'خطتك في LicenPro',
    lead: 'مسارات تخص اشتراكك أنت في LicenPro ومدفوعاتك.',
    body: `
      <p>تخص هذه المسارات <strong>خطتك أنت في LicenPro</strong>، ولا تصدر فواتير لعملائك. تحتاج كلها إلى تسجيل دخولك إلى لوحة التحكم، ولا تؤثر إلا في حسابك.</p>
      <ul>
        <li><code>GET /api/subscriptions</code> — خطتك وحدودها واستخدامك. <code>GET /api/subscriptions/limits</code> — الحدود فقط.</li>
        <li><code>POST /api/payments/checkout</code> — ابدأ الدفع لخطة Pro. <code>GET /api/payments/history</code> — مدفوعاتك.</li>
        <li><code>POST /api/subscriptions/cancel</code>، <code>POST /api/subscriptions/resume-cancel</code>، <code>PUT /api/subscriptions/auto-renew</code> (<code>enabled</code>: يفعّل تذكيرات التجديد أو يوقفها؛ ولا يُخصم أي مبلغ تلقائياً).</li>
      </ul>
    `,
  },
  admin: {
    title: 'تذاكر الدعم',
    lead: 'اسأل دعم LicenPro من أدواتك الخاصة.',
    body: `
      <p><code>/api/Tickets</code> متاح لكل مستخدم سجّل الدخول. وهو للأسئلة الموجهة إلى دعم LicenPro.</p>
      <ul>
        <li><code>GET /api/Tickets</code> — تذاكرك.</li>
        <li><code>POST /api/Tickets</code> — بصيغة <code>multipart/form-data</code>: <code>title</code> و<code>description</code> و<code>category</code> (<code>general</code> أو <code>bug</code> أو <code>billing</code> أو <code>activation</code> أو <code>license</code> أو <code>feature-request</code> أو <code>account</code> أو <code>security</code> أو <code>other</code>) و<code>priority</code> (<code>low</code> أو <code>medium</code> أو <code>high</code> أو <code>critical</code>).</li>
        <li><code>POST /api/Tickets/{id}/messages</code> — أضف رسالة (<code>message</code>).</li>
      </ul>
      <p><code>/api/Admin</code> و<code>/api/Jobs</code> و<code>/api/Settings</code> و<code>/api/Email</code> لموظفي LicenPro. يحصل حساب البائع على <code>403</code>.</p>
    `,
  },
};

export function getApiTopicAr(slug: string): DocTopic | null {
  return API_TOPICS_AR[slug] ?? null;
}
