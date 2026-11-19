import { fig, said, status } from '../examples-helpers';

/**
 * أمثلة عملية بلقطات شاشة حقيقية (BillCraft Desktop، التطبيق النموذجي لـ LicenPro)، تُضاف إلى صفحات التراخيص
 * وصفحة First license (راجع static-pages.registry.ts). الأرقام في النص تطابق العلامات على الصور.
 */

const INTRO = `<p>الصور أدناه شاشات حقيقية من بوابة عملاء LicenPro ومن <strong>BillCraft Desktop</strong>، التطبيق النموذجي لـ LicenPro، التُقطت أثناء اختبار هذا النوع من التراخيص على الخدمة الفعلية. المفاتيح والبريد الإلكتروني وأسماء الأجهزة وعناوين IP مخفية. أما كيف يجد العميل المفتاح والملف ويدخلهما في التطبيق فمشروح خطوة بخطوة في صفحة <a class="doc-inline-link" href="/first-license#customer-guide">أول ترخيص (First license)</a>.</p>`;

const SHARED = `
  <h3>ما الذي يحدث في تطبيق قيد التشغيل (كل الأنواع)</h3>
  <table class="doc-table">
    <thead><tr><th>الموقف</th><th>ما يعرضه التطبيق</th></tr></thead>
    <tbody>
      <tr><td>انقطع الإنترنت والتطبيق مفتوح (ترخيص Online)</td><td>${status('VALID — offline, retrying', 'warn')}: يواصل التطبيق العمل ويعيد المحاولة. وعندما يرد الخادم مجدداً: ${status('VALID — back online', 'ok')}، دون أي نقرة.</td></tr>
      <tr><td>البائع <strong>يعلّق</strong> الترخيص</td><td>${status('INVALID', 'bad')} ${said('This license is not active and cannot be used right now.')}</td></tr>
      <tr><td>البائع <strong>يلغي</strong> الترخيص</td><td>${status('REVOKED', 'bad')} عند الفحص التالي؛ وتُمسح الميزات المرخّصة.</td></tr>
      <tr><td>ترخيصان على جهاز واحد، ويلغي البائع تفعيل أحدهما</td><td>يتوقف ذلك الترخيص فقط؛ ويستمر الآخر في العمل.</td></tr>
    </tbody>
  </table>
`;

const SEATS_TABLE = `
  <p>يتيح الترخيصان العائم (Floating) والمتزامن (Concurrent) لمفتاح ترخيص واحد أن يخدم عدة أجهزة حتى عدد معين من <strong>المقاعد</strong>. الفرق هو ما يشغل المقعد:
    في <strong>العائم</strong> يُشغل المقعد ما دام التطبيق <em>مفتوحاً</em>؛ وفي <strong>المتزامن</strong> يشغله <em>جهاز مفعّل</em> إلى أن يحرره البائع.</p>
  <table class="doc-table">
    <thead><tr><th></th><th>عائم (Floating)</th><th>متزامن (Concurrent)</th></tr></thead>
    <tbody>
      <tr><td><strong>المقعد هو…</strong></td><td>تطبيق مفتوح (جلسة مباشرة)</td><td>جهاز مفعّل</td></tr>
      <tr><td><strong>يتحرر المقعد عندما…</strong></td><td>يُغلق التطبيق (فوراً)، أو بعد 3 دقائق تقريباً من تعطل التطبيق أو فقدان الاتصال</td><td>يلغي البائع تفعيل ذلك الجهاز في لوحة التحكم</td></tr>
      <tr><td><strong>الأنسب لـ</strong></td><td>موظفين كثيرين، قليل منهم يعمل في الوقت نفسه، على أي جهاز</td><td>مجموعة ثابتة من الأجهزة</td></tr>
      <tr><td><strong>وضع التفعيل</strong></td><td>Online دائماً</td><td>Online أو Offline (التفعيل نفسه يحتاج دائماً إلى الخادم)</td></tr>
      <tr><td><strong>الرفض عند امتلاء المقاعد</strong></td><td>${status('INVALID', 'bad')} ${said('All seats of this license are in use. Close the app on another device and try again.')}</td><td>${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td></tr>
    </tbody>
  </table>
`;

const SEATS_FAQ = `
  <h3>أسئلة يطرحها العملاء</h3>
  <ul>
    <li><strong>«تقول الرسالة إن كل المقاعد مستخدمة، لكن لا أحد يعمل.»</strong> العائم: الجهاز الذي تعطل يحتفظ بمقعده نحو 3 دقائق؛ انتظر ثم حاول مرة أخرى، أو اطلب من البائع النقر على <strong>Disconnect</strong> للجلسة العالقة. المتزامن: المقعد يخص جهازاً مفعّلاً حتى لو كان التطبيق مغلقاً؛ على البائع أن يلغي تفعيل أحد الأجهزة.</li>
    <li><strong>«فجأة يعرض تطبيقي SESSION ENDED.»</strong> أنهى البائع الجلسة من لوحة التحكم. انقر <strong>Validate License</strong> مرة أخرى.</li>
    <li><strong>«هل يمكنني استخدام الترخيص العائم دون إنترنت؟»</strong> لا. المقعد العائم اتصال مباشر؛ ولا يوجد ترخيص عائم يعمل دون اتصال.</li>
  </ul>
`;

export const EX_FIRST_LICENSE = `
  <h2 id="customer-guide">مثال: كيف يجد العميل الترخيص ويشغّل التطبيق</h2>
  <p>شاشات حقيقية خطوة بخطوة. الأرقام في النص تطابق العلامات البرتقالية على كل صورة. المفاتيح والبريد الإلكتروني وأسماء الأجهزة وعناوين IP مخفية.</p>

  <h3>البائع يرسل الترخيص</h3>
  <p>بعد النقر على <strong><bdi>Licenses → Generate License</bdi></strong>، تعرض النافذة <strong>License Key</strong> (مفتاح الترخيص)، وزر <strong>Send to customer</strong> (يتلقى العميل رسالة بريد إلكتروني ويجد الترخيص في البوابة)، وزر <strong>Download license file</strong> (ملف <code>.bin</code> ترسله بنفسك).</p>
  ${fig('walkthrough-license-created.png', 'نافذة License Generated Successfully مع المفتاح وزري Send to customer وDownload license file', 'License Generated Successfully — المفتاح وبريد العميل مخفيان.')}
  <p>في خطوة <strong>Activation</strong> من المعالج تختار Online أو Offline؛ ويشرح الجدول في تلك الخطوة الفرق بينهما.</p>
  ${fig('walkthrough-activation-mode.png', 'معالج Generate License، خطوة Activation: بطاقتا Offline وOnline مع جدول المقارنة', 'خطوة Activation — يحتاج Online إلى الإنترنت ويتيح لك إيقاف التطبيق عند فحصه التالي؛ ويعمل Offline دون إنترنت.')}

  <h3>العميل يجد المفتاح وملف الترخيص</h3>
  <p>يسجل العميل الدخول إلى بوابة عملاء LicenPro بالبريد الإلكتروني الذي صدر الترخيص له.</p>
  ${fig('example-portal-home.png', 'لوحة العميل مع زر My licenses عليه العلامة 1', '<strong>1</strong> — في لوحة العميل، انقر <strong>My licenses</strong>.')}
  ${fig('example-portal-my-licenses.png', 'قائمة My Licenses مع صف ترخيص عليه العلامة 2؛ المفاتيح مخفية', '<strong>2</strong> — انقر الترخيص (يُعرض اسمه ونوعه وحالته؛ ويظهر فقط آخر جزء من كل مفتاح).')}
  ${fig('example-portal-license-key.png', 'صفحة License Details مع مربع License Key عليه العلامة 3؛ المفتاح مخفي', '<strong>3</strong> — <strong>License Key</strong>: زر العين يعرض المفتاح كاملاً، وزر النسخ ينسخه.')}
  ${fig('example-portal-actions.png', 'مربع Actions مع Copy License Key عليه العلامة 4 وDownload License File عليه العلامة 5', '<strong>4</strong> — <strong>Copy License Key</strong>. <strong>5</strong> — <strong>Download License File</strong> يحفظ الملف <code>&lt;license name&gt;_license.bin</code> في مجلد التنزيلات (Downloads).')}
  ${fig('example-portal-devices.png', 'جدول Active Devices عليه العلامة 6 مع إخفاء اسم الجهاز وIP', '<strong>6</strong> — <strong>Active Devices</strong>: الأجهزة التي تستخدم هذا الترخيص، وعدد مرات التفعيل المتبقية.')}
  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">المفتاح والملف لا ينفصلان</span>
      <p>لكل ترخيص مفتاحه الخاص <em>و</em>ملفه الخاص. انسخ المفتاح ونزّل الملف من الترخيص <strong>نفسه</strong>؛ فالتطبيق يرفض مفتاح ترخيص مع ملف ترخيص آخر.</p>
    </div>
  </div>

  <h3>العميل يدخلهما في التطبيق</h3>
  <p>فك ضغط التطبيق (مثلاً <code>BillCraft-Desktop-1.5.0.zip</code>) في مجلد خاص بك وشغّل ملف <code>.exe</code>. إذا حظره Windows فراجع <a class="doc-inline-link" href="/first-license#problems">Smart App Control</a>. ثم:</p>
  ${fig('example-app-valid.png', 'BillCraft Desktop بعد تحقق ناجح مع العلامات من 1 إلى 6؛ المفتاح واسم مستخدم Windows مخفيان', 'BillCraft Desktop بعد تحقق ناجح.')}
  <ol>
    <li>في <strong>License File</strong> انقر <strong><bdi>Browse…</bdi></strong> واختر ملف <code>.bin</code> من الخطوة 5.</li>
    <li>في <strong>License Key</strong> الصق المفتاح من الخطوة 4.</li>
    <li>انقر <strong><bdi>✓ Validate License</bdi></strong>.</li>
    <li>يعرض <strong>Validation Status</strong> النتيجة: ${status('VALID', 'ok')} ${said('License validated successfully.')} وأي تسمية أخرى مشروحة في <a class="doc-inline-link" href="/first-license#app-messages">رسائل التطبيق وحلولها</a>.</li>
    <li><strong>License Details</strong>: اسم الترخيص، و<strong><bdi>Created (UTC)</bdi></strong>، والجهة المُصدِرة (البائع)، والوضع (<bdi>Online/Offline</bdi>)، والنوع.</li>
    <li><strong>Assigned Features</strong>: الميزات التي يفتحها هذا الترخيص.</li>
  </ol>
  ${fig('example-app-valid-popup.png', 'نافذة License Valid! مع النوع والمفتاح (مخفي) وتاريخ الإصدار', 'نافذة <strong><bdi>License Valid!</bdi></strong>. وعندما يكون للترخيص تاريخ انتهاء تعرض أيضاً <strong><bdi>Expires: … (local time)</bdi></strong>.')}
  <p>المفتاح العام للمنتج مضمَّن في التطبيق؛ ولا يكتبه العميل أبداً.</p>

  <h3>في المرة التالية التي يبدأ فيها التطبيق</h3>
  <ul>
    <li>يتحقق التطبيق تلقائياً من نسخته المحفوظة: ${status('VALID (AUTO)', 'ok')}. لا يوجد ملف أو مفتاح لإدخاله مرة أخرى.</li>
    <li>الاشتراك القريب من نهايته يعرض ${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}.</li>
    <li><strong>Validate from Cache</strong> يجري الفحص نفسه عند الطلب. <strong>Clear All</strong> يُنهي الجلسة ويفرّغ النموذج؛ و<strong>Clear Cached License</strong> يحذف النسخة المحفوظة (ويبقى الملف الذي نزّلته).</li>
  </ul>

  <h3>تحديث التطبيق (بنقرة واحدة)</h3>
  <ol>
    <li>يبحث التطبيق عن التحديثات كل 24 ساعة، أو ينقر العميل <strong>Check for updates</strong>.</li>
    <li>تعرض نافذة التحديث الإصدار الجديد وسجل التغييرات من البائع، وتنزّل الحزمة في الخلفية.</li>
    <li><strong>Update &amp; restart</strong>: يُغلق التطبيق، ويستبدل ملفاته، ثم يفتح من جديد مع الرسالة <strong><bdi>Updated from version 1.4.0 to 1.5.0.</bdi></strong> والحالة ${status('VALID (AUTO)', 'ok')}.</li>
  </ol>
  ${fig('sdk-update-prompt.png', 'نافذة Update available مع سجل التغييرات وزر Update and restart', 'نافذة التحديث. التحديث الإلزامي ليس له زر إغلاق: يُثبَّت الآن أو عند التشغيل التالي.')}
  <ul>
    <li><strong>No update</strong>: التطبيق يعمل بالفعل بأحدث إصدار يسمح به الترخيص.</li>
    <li><strong>Update failed</strong>: تذكر النافذة ذلك ويستمر الإصدار السابق في العمل.</li>
  </ul>

  <h3>أي نوع ترخيص يناسبك؟</h3>
  <table class="doc-table">
    <thead><tr><th>النوع</th><th>استخدمه عندما…</th><th>مثال</th></tr></thead>
    <tbody>
      <tr><td><a class="doc-inline-link" href="/perpetual-license#worked-example">دائم (Perpetual)</a></td><td>يشتري العميل مرة واحدة ويحتفظ بالتطبيق.</td><td>جهاز واحد، دون تاريخ انتهاء.</td></tr>
      <tr><td><a class="doc-inline-link" href="/trial-license#worked-example">تجريبي (Trial)</a></td><td>يجرب العميل التطبيق كاملاً لبضعة أيام.</td><td>7 أيام، وتجربة واحدة لكل جهاز.</td></tr>
      <tr><td><a class="doc-inline-link" href="/subscription-license#worked-example">اشتراك (Subscription)</a></td><td>يدفع العميل كل شهر أو كل سنة.</td><td>يتوقف التطبيق عند تاريخ الانتهاء ما لم يُجدَّد.</td></tr>
      <tr><td><a class="doc-inline-link" href="/node-locked-license#worked-example">مقفل على جهاز (Node-Locked)</a></td><td>يجب أن يعمل الترخيص على <strong>جهاز واحد فقط</strong>.</td><td>ملف منسوخ على جهاز آخر يعرض WRONG DEVICE.</td></tr>
      <tr><td><a class="doc-inline-link" href="/floating-license#worked-example">عائم (Floating)</a></td><td>يتشارك فريق عدداً قليلاً من المقاعد؛ ومن يفتح التطبيق أولاً يأخذ مقعداً.</td><td>خمسة موظفين ومقعدان.</td></tr>
      <tr><td><a class="doc-inline-link" href="/concurrent-license#worked-example">متزامن (Concurrent)</a></td><td>يُسمح لعدد ثابت من <strong>الأجهزة</strong> باستخدام الترخيص.</td><td>مقعدان = جهازان مفعّلان، إلى أن يحرر البائع أحدهما.</td></tr>
    </tbody>
  </table>

  <h2 id="app-messages">رسائل التطبيق وحلولها</h2>
  <p>كل حالة يعرضها BillCraft Desktop تحت <strong>Validation Status</strong>، ومعناها، ومن عليه أن يتصرف. قد يصوغ تطبيقك الرسائل بطريقة مختلفة، لكن SDK يُرجع الحالات نفسها وجمل LicenPro نفسها. الأخضر = سليم، البرتقالي = انتبه، الأحمر = الترخيص غير صالح للاستخدام على هذا الجهاز.</p>
  ${fig('example-app-wrong-device.png', 'BillCraft Desktop يعرض WRONG DEVICE وThis license is bound to a different device؛ المفتاح مخفي', 'حالة حمراء (العلامة 4): ترخيص Node-Locked جُرِّب على جهاز غير مربوط به.')}

  <h3>الأخضر والبرتقالي: التطبيق يعمل</h3>
  <table class="doc-table">
    <thead><tr><th>الحالة</th><th>متى</th><th>ما العمل</th></tr></thead>
    <tbody>
      <tr><td>${status('VALID', 'ok')}</td><td>نجح فحص الملف والمفتاح والخادم. تعرض نافذة <strong><bdi>License Valid!</bdi></strong> النوع والتواريخ.</td><td>لا شيء.</td></tr>
      <tr><td>${status('VALID (AUTO)', 'ok')}</td><td>عند بدء التشغيل تحقق التطبيق من نسخته المحفوظة تلقائياً.</td><td>لا شيء.</td></tr>
      <tr><td>${status('VALID (CACHED)', 'ok')}</td><td>نقر العميل <strong>Validate from Cache</strong>.</td><td>لا شيء.</td></tr>
      <tr><td>${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}</td><td>ينتهي اشتراك أو فترة تجريبية قريباً. وقد تظهر أيضاً نافذة <strong>Subscription ending soon</strong>.</td><td>العميل: يجدد. البائع: يمدد تاريخ الانتهاء؛ ويستلمه التطبيق عبر الإنترنت.</td></tr>
      <tr><td>${status('VALID — offline, retrying', 'warn')}</td><td>فقد التطبيق الاتصال بالخادم وهو مفتوح (لا إنترنت، أو جدار حماية، أو الخادم متوقف)، مثلاً ${said('Cannot reach the licensing server: No such host is known. … Retrying automatically.')}</td><td>واصل العمل، وتحقق من الاتصال. تتغير الحالة إلى ${status('VALID — back online', 'ok')} تلقائياً.</td></tr>
      <tr><td>${status('VALID — session not connected', 'warn')}</td><td>الترخيص صالح لكن تعذّر بدء الجلسة المباشرة، لسبب لا يتعلق بالترخيص (غالباً الشبكة).</td><td>تحقق من الإنترنت، ثم تحقق من الترخيص مرة أخرى.</td></tr>
      <tr><td>${status('SESSION ENDED', 'warn')}</td><td>${said('This session was ended from the LicenPro dashboard and its seat was released. Validate the license again to take a free seat.')} نقر البائع <strong>Disconnect</strong>.</td><td>العميل: <strong>Validate License</strong> مرة أخرى. البائع: يستخدم <strong>Block</strong> بدلاً من ذلك إذا كان يجب إبقاء الجهاز خارج الترخيص.</td></tr>
    </tbody>
  </table>

  <h3>الأحمر: يتوقف التطبيق عن استخدام الترخيص</h3>
  <table class="doc-table">
    <thead><tr><th>الحالة والجملة</th><th>السبب</th><th>ما العمل</th></tr></thead>
    <tbody>
      <tr><td>${status('PENDING APPROVAL', 'warn')} ${said('This device is pending approval by the vendor of this license. Validate again after the vendor approves it.')}</td><td>ترخيص Node-Locked مع موافقة المالك: طلب هذا الجهاز الربط.</td><td>البائع: في تبويب Device Binding ينقر <strong>Approve Device</strong>. العميل: يتحقق مرة أخرى.</td></tr>
      <tr><td>${status('REJECTED', 'bad')} ${said('The vendor rejected this device for this license. Contact the vendor if you need to use it here.')}</td><td>رفض البائع هذا الجهاز.</td><td>البائع: ينقر <strong>Allow requests again</strong> إذا كان يجب أن يطلب الجهاز الربط مرة أخرى.</td></tr>
      <tr><td>${status('WRONG DEVICE', 'bad')} ${said('This license is bound to a different device.')}</td><td>ترخيص Node-Locked استُخدم على جهاز غير الجهاز المربوط (ملف منسوخ، أو جهاز جديد).</td><td>البائع: ينقر <strong>Unbind device</strong> في الترخيص، ثم يتحقق الجهاز الجديد.</td></tr>
      <tr><td>${status('BLOCKED', 'bad')} ${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>حظر البائع هذا الجهاز (من Activations، أو بالزر <strong>Block floating device</strong>).</td><td>البائع: ينقر <strong>Remove Block</strong> أو <strong>Unblock</strong>؛ ثم يتحقق العميل مرة أخرى.</td></tr>
      <tr><td>${status('DEACTIVATED', 'bad')}</td><td>ألغى البائع تفعيل هذا الجهاز أو فك ربطه.</td><td>تواصل مع البائع؛ يمكنه السماح للجهاز بالتفعيل مرة أخرى.</td></tr>
      <tr><td>${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')}</td><td>ألغى البائع الترخيص. ولا يمكن التراجع عن ذلك.</td><td>البائع: يُصدر ترخيصاً جديداً.</td></tr>
      <tr><td>${status('EXPIRED', 'bad')}</td><td>مرّ تاريخ الانتهاء، أو أنهى البائع الفترة التجريبية أو حوّلها إلى ترخيص مدفوع (تذكر الجملة السبب).</td><td>جدد، أو مدد، أو أدخل المفتاح الجديد للترخيص المدفوع.</td></tr>
    </tbody>
  </table>
  ${fig('example-app-revoked.png', 'BillCraft Desktop يعرض REVOKED وThis license has been revoked؛ المفتاح مخفي', 'حالة REVOKED في تطبيق قيد التشغيل، بعد ثوانٍ من إلغاء البائع للترخيص.')}

  <h4>${status('INVALID', 'bad')} — اقرأ الجملة</h4>
  <table class="doc-table">
    <thead><tr><th>الجملة تحت INVALID</th><th>المعنى</th><th>ما العمل</th></tr></thead>
    <tbody>
      <tr><td>${said('License file is valid but the provided License Key does not match.')} (مع Support Code)</td><td>المفتاح يخص ترخيصاً غير الترخيص الذي يخصه الملف.</td><td>استخدم المفتاح والملف من الترخيص <strong>نفسه</strong>. راجع <a class="doc-inline-link" href="/first-license#key-file">التفاصيل أدناه</a>.</td></tr>
      <tr><td>${said('All seats of this license are in use. Close the app on another device and try again.')}</td><td>ترخيص عائم: كل المقاعد مشغولة بتطبيقات مفتوحة (أو بتطبيق متعطل، لمدة 3 دقائق تقريباً).</td><td>أغلق التطبيق على جهاز آخر، أو انتظر، أو اطلب من البائع قطع جلسة (Disconnect) أو إضافة مقاعد.</td></tr>
      <tr><td>${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td><td>ترخيص دائم أو تجريبي أو اشتراك أو متزامن: استُهلك حد الأجهزة.</td><td>البائع: يلغي تفعيل جهاز قديم في Activations، أو يرفع الحد.</td></tr>
      <tr><td>${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>تحقق جهاز محظور مرة أخرى.</td><td>البائع: يرفع الحظر عنه أولاً.</td></tr>
      <tr><td>${said('This license is not active and cannot be used right now.')}</td><td>الترخيص معلّق.</td><td>البائع: يعيد تنشيطه.</td></tr>
      <tr><td>${said('A trial has already been used on this device for this product. Contact the product owner to purchase a license.')}</td><td>تجربة واحدة لكل جهاز ومنتج.</td><td>بِع ترخيصاً، أو مدد التجربة الأولى.</td></tr>
      <tr><td>${said('No license was found for this license key. Check the key and try again.')}</td><td>خطأ في كتابة المفتاح، أو حُذف الترخيص.</td><td>انسخ المفتاح مرة أخرى من البوابة (الخطوة 4 أعلاه).</td></tr>
      <tr><td>${said('An error occurred while sending the request.')}</td><td>تعذّر على الجهاز الوصول إلى الخادم في فحص يحتاج إليه (مثلاً أول تفعيل لترخيص متزامن بوضع Offline).</td><td>اتصل بالإنترنت مرة واحدة ثم تحقق مرة أخرى.</td></tr>
    </tbody>
  </table>

  <h4>النوافذ المنبثقة قبل التحقق</h4>
  <ul>
    <li><strong>Required</strong> — ${said('Please enter your License Key.')}</li>
    <li><strong>License file required</strong> — في المرة الأولى، اختر ملف <code>.bin</code> من <strong><bdi>My Licenses → Download License File</bdi></strong>. بعد ذلك يستخدم التطبيق نسخته المحفوظة.</li>
    <li><strong>Cache Not Found</strong> — ${said('No cached license. Validate online first.')}</li>
    <li>${status('Cache found - enter License Key to validate', 'warn')} — اكتب المفتاح مرة واحدة؛ فالنسخة المحفوظة محمية به.</li>
  </ul>

  <h2 id="problems">مشكلات واجهناها أثناء الاختبار، وحلولها</h2>

  <h3>1. Windows يحظر التطبيق (<bdi>"Smart App Control"</bdi>)</h3>
  <p><strong>ما رأيناه:</strong> على جهاز يعمل بنظام Windows 11 لم يبدأ التطبيق؛ وذكر Windows أن Smart App Control حظر تطبيقاً لا يستطيع التحقق منه. يمكن أن يُفعّل Smart App Control نفسه تلقائياً، وهو يحظر أي برنامج غير موقّع رقمياً (code-signed).</p>
  <p><strong>الحل للبائعين:</strong> وقّع ملف <code>.exe</code> (وملفات DLL) بشهادة توقيع الكود (code-signing certificate) قبل نشر الإصدار. هذا هو الحل الحقيقي لكل العملاء.</p>
  <p><strong>إلى ذلك الحين:</strong> يستطيع مالك الجهاز أو قسم تقنية المعلومات إيقاف Smart App Control (<bdi>Windows Security → App &amp; browser control → Smart App Control</bdi>). هذا يُضعف إحدى حمايات Windows على الجهاز كله، لذا اترك القرار للعميل.</p>

  <h3 id="key-file">2. <bdi>"License file is valid but the provided License Key does not match"</bdi></h3>
  <p><strong>ما رأيناه:</strong> لُصق مفتاح ترخيص مع ملف ترخيص آخر. يعرض التطبيق ${status('INVALID', 'bad')}، ولأسباب أمنية لا يوضح أي الجزأين خاطئ.</p>
  <p><strong>الحل:</strong> افتح الترخيص في <strong>My Licenses</strong> (أو في لوحة تحكم البائع)، وانسخ مفتاحه ونزّل ملفه مرة أخرى؛ اسم الملف مأخوذ من اسم الترخيص (<code>&lt;license name&gt;_license.bin</code>).</p>

  <h3>3. رسالة <bdi>"All seats are in use"</bdi> بعد تعطل التطبيق مباشرةً</h3>
  <p><strong>ما رأيناه:</strong> ترخيص عائم بمقعد واحد. أُنهي التطبيق قسراً على أحد الجهازين؛ فرُفض الجهاز الآخر لمدة 3 دقائق تقريباً، ثم حصل على المقعد. الإغلاق العادي يحرر المقعد فوراً.</p>
  <p><strong>الحل:</strong> انتظر نحو 3 دقائق، أو ينقر البائع <strong>Disconnect</strong> على الجلسة العالقة في <strong>Active Sessions</strong>.</p>

  <h3>4. ترخيص متزامن: إغلاق التطبيق لا يحرر المقعد</h3>
  <p><strong>ما رأيناه:</strong> المقعد المتزامن هو جهاز مفعّل، وليس تطبيقاً مفتوحاً. يبقى الجهاز الثاني مرفوضاً بعد أن يُغلق الأول التطبيق.</p>
  <p><strong>الحل:</strong> يلغي البائع تفعيل الجهاز الذي لم يعد يحتاج إلى المقعد (من تبويب Activations في الترخيص). اختر الترخيص العائم إذا كان يجب أن تتبع المقاعد من يفتح التطبيق.</p>

  <h3>5. <bdi>"Created (UTC)"</bdi> لا يطابق ساعة جهازي</h3>
  <p><strong>هذا مقصود:</strong> تعرض License Details الحقل <strong><bdi>Created (UTC)</bdi></strong> بتوقيت UTC (القاهرة على <bdi>UTC+2</bdi>، لذا الساعة 06:02 بالتوقيت المحلي تساوي <bdi>04:02 UTC</bdi>). أما سطر <strong>Expires</strong> في نافذة <bdi>License Valid!</bdi> فهو <strong>بالتوقيت المحلي</strong> ويذكر ذلك.</p>
  <p><strong>ما رأيناه:</strong> كان BillCraft بالإصدار <bdi>1.4.0</bdi> والإصدارات الأقدم يعرض التوقيت المحلي تحت تسمية UTC. <strong>الحل:</strong> التحديث إلى <bdi>1.5.0</bdi> (<bdi>Check for updates → Update &amp; restart</bdi>).</p>

  <h3>6. التجديد أو تمديد الفترة التجريبية لا يظهر في التطبيق</h3>
  <p>يستلم التطبيق تاريخ الانتهاء الجديد عند فحصه التالي <strong>عبر الإنترنت</strong> (SDK <bdi>1.13</bdi> والأحدث)، دون ملف جديد. إذا كان الجهاز غير متصل، فإنه يعرض التاريخ الجديد بمجرد عودة الاتصال. أما التطبيقات المبنية على SDK أقدم فتحتاج إلى أن ينزّل العميل ملف الترخيص مرة أخرى.</p>

  <h3>7. ترخيص عائم: عاد الاتصال للجهاز لكنه ما زال يعرض <bdi>"offline, retrying"</bdi></h3>
  <p><strong>ما رأيناه:</strong> فقد جهاز بترخيص عائم الاتصال بالإنترنت لأكثر من 3 دقائق؛ فذهب مقعده إلى جهاز آخر. بعد عودة الاتصال، ظل الجهاز الأول يعرض ${status('VALID — offline, retrying', 'warn')} بدلاً من أن يذكر أن المقعد لم يعد له. <strong>الحل المؤقت:</strong> أغلق التطبيق وأعد فتحه؛ عندها يعرض الحالة الحقيقية. الإصلاح مخطط له.</p>

  <h3>8. الترخيص يعمل على جهاز ولا يعمل على الآخر (Node-Locked)</h3>
  <p>هذا هو عمل Node-Locked بالضبط: ${status('WRONG DEVICE', 'bad')}. لنقل الترخيص، ينقر البائع <strong>Unbind device</strong>؛ وأول جهاز يتحقق بعد ذلك يصبح الجهاز المربوط. راجع <a class="doc-inline-link" href="/node-locked-license#worked-example">مقفل على جهاز (Node-Locked)</a>.</p>
`;

export const EX_NODE_LOCKED = `
  <h2 id="worked-example">مثال بشاشات حقيقية</h2>
  <p>يعمل ترخيص Node-Locked على <strong>جهاز واحد</strong>. في أول مرة يتحقق فيها التطبيق، يسجل LicenPro بصمة العتاد (hardware fingerprint) لذلك الجهاز ويربط الترخيص به. ويُرفض المفتاح والملف نفسهما على أي جهاز آخر.</p>
  ${INTRO}

  <h3>الربط التلقائي (Auto-bind، بوضع Online)</h3>
  <ol>
    <li><strong>البائع:</strong> من Generate License يختار <strong>Node-Locked</strong> ثم <strong>Online</strong>، ثم المنتج والإصدار و<strong>License holder</strong> (العميل)، ووضع الربط <strong>Auto-bind</strong>، ثم Generate. يرسل إلى العميل المفتاح والملف.</li>
    <li><strong>الجهاز 1:</strong> يختار العميل الملف، ويلصق المفتاح، وينقر <strong>Validate License</strong> فتظهر ${status('VALID', 'ok')}. أصبح الترخيص الآن مربوطاً بالجهاز 1؛ ويعرضه <strong>Active Devices</strong> في البوابة.</li>
    <li><strong>الملف والمفتاح نفسهما على الجهاز 2</strong> فتظهر ${status('WRONG DEVICE', 'bad')} ${said('This license is bound to a different device.')} يرى البائع المحاولة تحت <strong>Access Attempts</strong> ويتلقى إشعاراً بمشاركة الترخيص.</li>
  </ol>
  ${fig('example-app-wrong-device.png', 'BillCraft Desktop على جهاز ثانٍ يعرض WRONG DEVICE؛ المفتاح مخفي', 'الجهاز 2 مع ترخيص مربوط بالجهاز 1: WRONG DEVICE (العلامة 4).')}
  <ol start="4">
    <li><strong>التشغيل التالي على الجهاز 1:</strong> ${status('VALID (AUTO)', 'ok')}.</li>
  </ol>

  <h4>نقل الترخيص إلى جهاز جديد</h4>
  <ol>
    <li><strong>البائع:</strong> في صفحة الترخيص ينقر <strong>Unbind device</strong> (مع سبب اختياري) فتظهر <strong><bdi>Device Unbound!</bdi></strong> يفقد الجهاز القديم الوصول فوراً.</li>
    <li>إذا كان الجهاز القديم لا يزال يشغّل التطبيق، فإنه يعرض ${status('DEACTIVATED', 'bad')} عند فحصه التالي.</li>
    <li><strong>الجهاز الجديد:</strong> يتحقق بالملف والمفتاح نفسيهما فتظهر ${status('VALID', 'ok')}. أصبح هو الجهاز المربوط.</li>
  </ol>
  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">فك الربط قبل أن يتحقق الجهاز الجديد</span>
      <p>مع Auto-bind، أي جهاز يتحقق أولاً بعد فك الربط يأخذ الترخيص. إذا تحقق الجهاز القديم مرة أخرى قبل الجديد، فسيُربَط من جديد. اطلب من العميل إغلاق التطبيق على الجهاز القديم أولاً.</p>
    </div>
  </div>

  <h3>موافقة المالك</h3>
  <p>يرى البائع كل جهاز قبل أن يُسمح له بتشغيل التطبيق.</p>
  <ol>
    <li><strong>البائع:</strong> من Generate License يختار Node-Locked ثم Online، ووضع الربط <strong>Product owner approval</strong>. وإلى أن يطلب أي جهاز الربط، يعرض تبويب Device Binding العبارة <strong>Awaiting First Activation</strong>.</li>
  </ol>
  ${fig('walkthrough-nl-awaiting-first-activation.png', 'تبويب Device Binding: Pending Activation وAwaiting First Activation', 'قبل أن يتحقق أي جهاز.')}
  <ol start="2">
    <li><strong>الجهاز 1</strong> يتحقق فتظهر ${status('PENDING APPROVAL', 'warn')} ${said('This device is pending approval by the vendor of this license. Validate again after the vendor approves it.')}</li>
    <li><strong>البائع:</strong> يعرض Device Binding العبارة <strong>Device Awaiting Approval</strong> مع الزرين <strong>Approve Device</strong> و<strong>Reject</strong>.</li>
  </ol>
  ${fig('walkthrough-nl-awaiting-approval.png', 'تبويب Device Binding: Device Awaiting Approval مع زري Approve Device وReject؛ المفتاح والبريد ومعرّف العتاد مخفية', 'جهاز يطلب الربط.')}
  <ol start="4">
    <li><strong>الموافقة:</strong> ينقر البائع <strong>Approve Device</strong> فتظهر <strong>Device Approved</strong>. وينقر العميل <strong>Validate License</strong> مرة أخرى فتظهر ${status('VALID', 'ok')}.</li>
    <li><strong>أو الرفض:</strong> ينقر البائع <strong>Reject</strong> ويؤكد. يعرض الجهاز ${status('REJECTED', 'bad')} ${said('The vendor rejected this device for this license. Contact the vendor if you need to use it here.')}</li>
  </ol>
  ${fig('walkthrough-nl-device-rejected.png', 'تبويب Device Binding: Device rejected وA device was rejected وزر Allow requests again', 'بعد الرفض. يتيح <strong>Allow requests again</strong> للجهاز أن يطلب الربط مرة أخرى.')}
  <p>الرفض يمنع ذلك الجهاز فقط. وأثناء انتظار جهاز ما، يرى أي جهاز آخر يحاول التحقق الرسالة ${said("Another device's request for this license is pending approval by the vendor. Only one device can use it.")}</p>

  <h3>دون اتصال (Offline): لا حاجة إلى الإنترنت بعد التشغيل الأول</h3>
  <ol>
    <li><strong>البائع:</strong> من Generate License يختار Node-Locked ثم <strong>Offline</strong> ثم Auto-bind.</li>
    <li><strong>الجهاز 1، مع اتصال بالإنترنت مرة واحدة:</strong> يتحقق من الملف فتظهر ${status('VALID', 'ok')}. هذا الفحص الأول يربط الجهاز ويحفظ نسخة محمية بجانب التطبيق.</li>
    <li><strong>دون إنترنت:</strong> يفتح التطبيق بالحالة ${status('VALID (AUTO)', 'ok')}؛ ويعمل <strong>Validate from Cache</strong> والتحقق من الملف مرة أخرى دون اتصال أيضاً.</li>
    <li><strong>جهاز آخر</strong> بالملف نفسه تظهر عليه ${status('WRONG DEVICE', 'bad')}؛ ونسخ مجلد التطبيق لا ينجح أيضاً.</li>
  </ol>
  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">إلغاء ترخيص Offline</span>
      <p>يسأل تطبيق Offline الخادم كلما استطاع الوصول إليه. يصل الإلغاء أو الحظر إلى الجهاز في المرة التالية التي يتصل فيها بالإنترنت؛ والجهاز الذي لا يتصل أبداً يستمر في العمل حتى ذلك الحين. استخدم Online إذا كنت تحتاج إلى إيقاف التطبيق فوراً.</p>
    </div>
  </div>

  <h3>ما يستطيع البائع فعله أثناء عمل التطبيق</h3>
  <table class="doc-table">
    <thead><tr><th>إجراء البائع</th><th>التطبيق (خلال دقيقة تقريباً)</th><th>التراجع</th></tr></thead>
    <tbody>
      <tr><td>في Licenses: <strong>Revoke License</strong> (اكتب اسم الترخيص للتأكيد)</td><td>${status('REVOKED', 'bad')} ${said('This license has been revoked.')} تُمسح الميزات.</td><td>غير ممكن: أصدر ترخيصاً جديداً.</td></tr>
      <tr><td>في Activations: <strong>Block Device</strong></td><td>${status('BLOCKED', 'bad')} مع جملة تقول إن هذا الجهاز محظور.</td><td><strong>Remove Block</strong> فتظهر <strong><bdi>Unblocked!</bdi></strong>؛ ثم يتحقق العميل مرة أخرى فتظهر ${status('VALID', 'ok')}</td></tr>
      <tr><td>في صفحة الترخيص: <strong>Unbind device</strong></td><td>${status('DEACTIVATED', 'bad')} — لم يعد الجهاز مربوطاً.</td><td>أول جهاز يتحقق بعد ذلك يُربَط (أو يطلب الموافقة).</td></tr>
    </tbody>
  </table>
`;

export const EX_PERPETUAL = `
  <h2 id="worked-example">مثال بشاشات حقيقية</h2>
  ${INTRO}
  ${fig('example-app-valid.png', 'BillCraft Desktop مع ترخيص دائم تم التحقق منه: VALID، وفي License Details النوع Perpetual؛ المفتاح مخفي', 'ترخيص دائم تم التحقق منه على جهاز: النوع <strong>Perpetual</strong>، دون تاريخ انتهاء، والميزات مدرجة (العلامات 4–6).')}
  <ol>
    <li><strong>البائع:</strong> من Generate License يختار <strong>Perpetual License</strong> ثم <strong>Online</strong>، ثم المنتج والإصدار والعميل، وفي Details: <strong>Max activations 1</strong> دون تاريخ انتهاء.</li>
    <li><strong>الجهاز 1:</strong> يتحقق فتظهر ${status('VALID', 'ok')}. يعرض <strong>Active Devices</strong> في البوابة الآن الجهاز 1 (1/1).</li>
    <li><strong>الجهاز 2 بالمفتاح نفسه</strong> فتظهر ${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</li>
    <li><strong>لنقل الترخيص:</strong> يفتح البائع <strong>Activations</strong> ويلغي تفعيل الجهاز 1 (وإذا كان التطبيق مفتوحاً هناك فإنه يعرض ${status('DEACTIVATED', 'bad')}). ويستطيع الجهاز 2 بعد ذلك التحقق فتظهر ${status('VALID', 'ok')}.</li>
  </ol>
  <p><strong>ترخيص دائم بوضع Offline:</strong> بعد التشغيل الأول لا يتصل التطبيق بالخادم. يستمر في العمل دون إنترنت؛ ولا يصل الإلغاء إلى جهاز لا يتصل بالإنترنت أبداً.</p>
  ${SHARED}
`;

export const EX_TRIAL = `
  <h2 id="worked-example">مثال بشاشات حقيقية</h2>
  ${INTRO}
  <ol>
    <li><strong>البائع:</strong> من Generate License يختار <strong>Trial</strong>، ويحدد نهاية الفترة التجريبية و<strong>Device limit</strong> (القيمة 1 اختيار افتراضي جيد).</li>
    <li><strong>العميل:</strong> يتحقق فتظهر ${status('VALID', 'ok')}. تعرض نافذة <strong><bdi>License Valid!</bdi></strong> السطر <strong><bdi>Expires: … (local time)</bdi></strong>، أي وقت الانتهاء الدقيق بتوقيت ساعة الجهاز نفسه.</li>
    <li><strong>عند وقت الانتهاء</strong>، يتحول التطبيق المفتوح إلى ${status('EXPIRED', 'bad')} خلال دقيقة تقريباً؛ وإذا فُتح لاحقاً، يبدأ بالحالة ${status('EXPIRED', 'bad')}.</li>
  </ol>
  <table class="doc-table">
    <thead><tr><th>ما يفعله البائع (صفحة Trials أو صفحة الترخيص)</th><th>ما يعرضه التطبيق</th></tr></thead>
    <tbody>
      <tr><td><strong>Extend</strong> لتمديد الفترة التجريبية</td><td>يصل تاريخ الانتهاء الجديد إلى التطبيق عند فحصه التالي عبر الإنترنت؛ دون ملف جديد.</td></tr>
      <tr><td><strong>End trial</strong> لإنهائها الآن</td><td>${status('EXPIRED', 'bad')} ${said('This trial has been ended by the product owner and can no longer be used.')}</td></tr>
      <tr><td><strong>Convert to paid</strong> (ترخيص جديد بمفتاح جديد)</td><td>${status('EXPIRED', 'bad')} ${said('This trial has expired: it was converted to a paid license. Enter your new license key (sent to your e-mail).')} يلصق العميل المفتاح الجديد ويتحقق.</td></tr>
      <tr><td><strong>مفتاح تجربة ثانٍ</strong> للمنتج نفسه على الجهاز نفسه</td><td>${status('INVALID', 'bad')} ${said('A trial has already been used on this device for this product. Contact the product owner to purchase a license.')}</td></tr>
    </tbody>
  </table>
  ${SHARED}
`;

export const EX_SUBSCRIPTION = `
  <h2 id="worked-example">مثال بشاشات حقيقية</h2>
  ${INTRO}
  <ol>
    <li><strong>البائع:</strong> من Generate License يختار <strong>Subscription</strong>، ويحدد نهاية الفترة المدفوعة (مثلاً شهر واحد)، و<strong>Device limit</strong> بقيمة 1.</li>
    <li><strong>العميل:</strong> يتحقق فتظهر ${status('VALID', 'ok')}. وتعرض صفحة الترخيص في البوابة <strong>Expires On</strong>.</li>
    <li><strong>قبل النهاية ببضعة أيام</strong> تظهر نافذة <strong>Subscription ending soon</strong> (مثلاً <bdi>"ends on 2026-12-11 (3 day(s) left)"</bdi>)، وعند بدء التشغيل تظهر الحالة ${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}. وتحسبه لوحة التحكم ضمن <strong>Expiring Soon</strong>.</li>
    <li><strong>التجديد:</strong> ينقل البائع تاريخ الانتهاء (Edit License أو Extend). يصل التاريخ الجديد إلى التطبيق عند فحصه التالي عبر الإنترنت؛ دون ملف جديد.</li>
    <li><strong>عدم التجديد:</strong> عند وقت الانتهاء يتحول التطبيق المفتوح إلى ${status('EXPIRED', 'bad')} ويطلب من العميل التواصل مع البائع. في اختبارنا عرضت لوحة التحكم <em>Expired</em> وتحول التطبيق إلى الأحمر في الثانية نفسها.</li>
  </ol>
  <p><strong>اشتراك بوضع Offline:</strong> يعمل التطبيق دون إنترنت حتى تاريخ الانتهاء المسجل في ملفه. ويسأل الخادم كلما استطاع الوصول إليه، لذا يسري التجديد أو الإلغاء في المرة التالية التي يتصل فيها الجهاز بالإنترنت.</p>
  ${SHARED}
`;

export const EX_FLOATING = `
  <h2 id="worked-example">مثال بشاشات حقيقية</h2>
  ${INTRO}
  ${SEATS_TABLE}
  <p>يستخدم المثال ترخيصاً بـ<strong>مقعد واحد</strong> وجهازين.</p>
  <ol>
    <li><strong>البائع:</strong> من Generate License يختار <strong>Floating</strong> (وضع Online دائماً)، ثم المنتج والإصدار والعميل، ثم <strong>Max Users 1</strong>.</li>
    <li><strong>الجهاز 1</strong> يتحقق فتظهر ${status('VALID', 'ok')}. ويعرض تبويب <strong>Active Sessions</strong> في صفحة الترخيص جلسة مباشرة واحدة (1/1).</li>
  </ol>
  ${fig('walkthrough-floating-active-sessions.png', 'صفحة ترخيص عائم، تبويب Active Sessions مع جلسة مباشرة واحدة؛ المستخدم والجهاز وIP والمفتاح مخفية', 'Active Sessions — من يشغل المقعد الآن.')}
  <ol start="3">
    <li><strong>الجهاز 2 والجهاز 1 مفتوح:</strong> ${status('INVALID', 'bad')} ${said('All seats of this license are in use. Close the app on another device and try again.')}</li>
    <li><strong>الجهاز 1 يغلق التطبيق إغلاقاً عادياً</strong> فيتحرر المقعد <em>فوراً</em>؛ ويتحقق الجهاز 2 فتظهر ${status('VALID', 'ok')}.</li>
    <li><strong>تعطل جهاز</strong> (انقطاع الكهرباء، أو إنهاء التطبيق قسراً): يبقى المقعد مشغولاً نحو <strong>3 دقائق</strong> بينما ينتظر الخادم نبضة الاتصال (heartbeat) المفقودة؛ ثم يحصل عليه الجهاز الآخر.</li>
  </ol>

  <h4>البائع ينهي جلسة أو يحظرها</h4>
  <p>من الترخيص، افتح <strong>Active Sessions</strong> ثم انقر أيقونة العين في الصف لتفتح <strong>Session Details</strong>.</p>
  ${fig('walkthrough-floating-session-details.png', 'نافذة Session Details مع زري Block floating device وDisconnect؛ المستخدم والجهاز وIP ومعرّف العتاد مخفية', 'Session Details — <strong>Disconnect</strong> يحرر المقعد الآن؛ و<strong>Block floating device</strong> يُبقي هذا الجهاز خارج الترخيص.')}
  <table class="doc-table">
    <thead><tr><th>إجراء البائع</th><th>التطبيق على ذلك الجهاز</th><th>بعد ذلك</th></tr></thead>
    <tbody>
      <tr><td><strong>Disconnect</strong> (مع تأكيد <strong>Disconnect Session</strong>)</td><td>${status('SESSION ENDED', 'warn')} ${said('This session was ended from the LicenPro dashboard and its seat was released. Validate the license again to take a free seat.')}</td><td>المقعد حر. وإذا تحقق ذلك الجهاز مرة أخرى بينما يوجد مقعد حر، فإنه يستعيد مقعداً: Disconnect ليس حظراً.</td></tr>
      <tr><td><strong>Block floating device</strong> ثم <strong>Block device &amp; disconnect</strong></td><td>${status('BLOCKED', 'bad')} ${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>التحقق مرة أخرى يعرض ${status('INVALID', 'bad')} بالجملة نفسها إلى أن ينقر البائع <strong>Unblock</strong> تحت <strong>Blocked floating devices</strong>.</td></tr>
    </tbody>
  </table>
  ${fig('walkthrough-floating-block-device.png', 'نافذة Block floating device مع السبب وزر Block device and disconnect؛ اسم الجهاز مخفي', 'Block floating device — يقطع اتصال الجهاز ويُبقيه خارج الترخيص إلى أن يُرفع الحظر.')}

  <h4>تغيير عدد المقاعد</h4>
  <p>عدّل الترخيص وارفع <strong>Max Users</strong> (من 1 إلى 2): فيستطيع جهاز ثانٍ أخذ مقعد فوراً. ولا يمكن النزول عن عدد المقاعد المستخدمة: ${said("The license wasn't saved — Max active users cannot be lower than the current seat usage (2).")}</p>

  <h4>الإلغاء</h4>
  <p><strong>Revoke License</strong> يوقف كل نسخة مفتوحة خلال ثوانٍ: ${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')}</p>

  <div class="help-callout warning">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">مشكلة معروفة: جهاز يفقد الإنترنت (نوفمبر 2026)</span>
      <p>الجهاز الذي يفقد اتصاله يعرض ${status('VALID — offline, retrying', 'warn')}. وبعد نحو 3 دقائق يحرر الخادم مقعده ويستطيع جهاز آخر أخذه. في اختبارنا ظل الجهاز المنقطع يعرض <em>offline, retrying</em> بعد عودة اتصاله، بدلاً من أن يذكر أن مقعده لم يعد له. الإصلاح مخطط له؛ وإلى ذلك الحين أغلق التطبيق وأعد فتحه بعد أي انقطاع طويل.</p>
    </div>
  </div>
  ${SEATS_FAQ}
`;

export const EX_CONCURRENT = `
  <h2 id="worked-example">مثال بشاشات حقيقية</h2>
  ${INTRO}
  ${SEATS_TABLE}
  <p>يستخدم المثال ترخيصاً بـ<strong>مقعد واحد</strong> وجهازين.</p>
  <ol>
    <li><strong>البائع:</strong> من Generate License يختار <strong>Concurrent</strong> ثم Online أو Offline، ثم <strong>Max Users 1</strong>.</li>
    <li><strong>الجهاز 1</strong> يتحقق فتظهر ${status('VALID', 'ok')}. يصبح الجهاز <em>مفعّلاً</em> ويشغل المقعد؛ ويعرض <strong>Active Devices</strong> في البوابة 1/1.</li>
    <li><strong>الجهاز 2</strong> يتحقق فتظهر ${status('INVALID', 'bad')} ${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</li>
    <li><strong>إغلاق التطبيق على الجهاز 1 لا يحرر المقعد.</strong> يبقى الجهاز 1 مفعّلاً.</li>
    <li><strong>لإعطاء المقعد للجهاز 2</strong>، يفتح البائع تبويب <strong>Activations</strong> في الترخيص وينقر <strong>Deactivate</strong> على الجهاز 1. ثم يتحقق الجهاز 2 فتظهر ${status('VALID', 'ok')}.</li>
  </ol>
  <table class="doc-table">
    <thead><tr><th>إجراء البائع</th><th>التطبيق</th></tr></thead>
    <tbody>
      <tr><td><strong>Disconnect</strong> على جلسة قيد التشغيل</td><td>${status('SESSION ENDED', 'warn')} ${said('This session was ended from the LicenPro dashboard. Validate the license again to reconnect.')} يحتفظ الجهاز بتفعيله، فيبقى المقعد مشغولاً.</td></tr>
      <tr><td><strong>Revoke License</strong></td><td>${status('REVOKED', 'bad')} خلال ثوانٍ (في وضع Online، وفي نسخ Offline المتصلة بالإنترنت).</td></tr>
    </tbody>
  </table>
  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">الترخيص المتزامن بوضع Offline يحتسب المقاعد أيضاً</span>
      <p>الترخيص المتزامن الذي أُنشئ بوضع <strong>Offline</strong> يتفعّل عبر الإنترنت في المرة الأولى ويحجز مقعداً مثل ترخيص Online. وبعد ذلك يعمل التطبيق من ملفه. أما الجهاز الجديد <strong>دون إنترنت</strong> فيُرفض بعد نحو 20 ثانية بالحالة ${status('INVALID', 'bad')} ${said('An error occurred while sending the request.')}: كل جهاز يحتاج إلى الإنترنت مرة واحدة ليتفعّل. وقد تعرض قائمة التراخيص عند البائع الوضع <em>Online</em> لأن التفعيل يتم عبر الإنترنت؛ أما ملف الترخيص والتطبيق فيعرضان <em>Offline</em>.</p>
    </div>
  </div>
  ${SEATS_FAQ}
`;
