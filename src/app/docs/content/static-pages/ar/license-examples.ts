import { fig, said, status } from '../examples-helpers';

/** Customer steps, app messages and testing problems, appended to the First license page (see static-pages.registry.ts). */

export const EX_FIRST_LICENSE = `
  <h2 id="customer-guide">مثال: كيف يجد العميل الترخيص ويشغّل التطبيق</h2>
  <p>شاشات حقيقية خطوة بخطوة. الأرقام في النص تطابق العلامات البرتقالية على كل صورة. المفاتيح والبريد الإلكتروني وأسماء الأجهزة وعناوين IP مخفية.</p>

  <h3>البائع يرسل الترخيص</h3>
  <p>بعد النقر على <strong><bdi>Licenses → Generate License</bdi></strong>، تعرض النافذة <strong>License Key</strong> (مفتاح الترخيص)، وزر <strong>Send to customer</strong> (يظهر عندما يكون للترخيص بريد إلكتروني؛ ويتلقى العميل رابطاً إلى الترخيص، من دون المفتاح أو الملف)، وزر <strong>Download license file</strong> (ملف <code>.bin</code> ترسله إلى العميل).</p>
  ${fig('walkthrough-license-created.png', 'نافذة License Generated Successfully مع المفتاح وزري Send to customer وDownload license file', 'License Generated Successfully — المفتاح وبريد العميل مخفيان.')}
  <p>في خطوة <strong>Activation</strong> من المعالج تختار Online أو Offline؛ ويشرح الجدول في تلك الخطوة الفرق بينهما.</p>
  ${fig('walkthrough-activation-mode.png', 'معالج Generate License، خطوة Activation: بطاقتا Offline وOnline مع جدول المقارنة', 'خطوة Activation — يسأل Online الخادم ويتيح لك إيقاف التطبيق عند فحصه التالي؛ ويحتاج Offline إلى الإنترنت مرة واحدة لكل جهاز عند أول تفعيل، ثم يعمل دونه.')}

  <h3>العميل يجد المفتاح وملف الترخيص</h3>
  <p>يسجل العميل الدخول على <a class="doc-inline-link" href="https://www.licenpro.tech" target="_blank" rel="noopener noreferrer">www.licenpro.tech</a> بالبريد الإلكتروني الذي صدر الترخيص له. وإذا لم يكن لديه حساب، فإنه ينشئ أولاً حساباً مجانياً بالبريد نفسه.</p>
  ${fig('example-portal-home.png', 'لوحة العميل مع زر My licenses عليه العلامة 1', '<strong>1</strong> — في لوحة العميل، انقر <strong>My licenses</strong>.')}
  ${fig('example-portal-my-licenses.png', 'قائمة My Licenses مع صف ترخيص عليه العلامة 2؛ المفاتيح مخفية', '<strong>2</strong> — انقر الترخيص (يُعرض اسمه ونوعه وحالته؛ ويظهر فقط آخر جزء من كل مفتاح).')}
  ${fig('example-portal-license-key.png', 'صفحة License Details مع مربع License Key عليه العلامة 3؛ المفتاح مخفي', '<strong>3</strong> — <strong>License Key</strong>: زر العين يعرض المفتاح كاملاً، وزر النسخ ينسخه.')}
  ${fig('example-portal-actions.png', 'مربع Actions مع Copy License Key عليه العلامة 4 وDownload License File عليه العلامة 5', '<strong>4</strong> — <strong>Copy License Key</strong>. <strong>5</strong> — <strong>Download License File</strong> يحفظ الملف <code>&lt;license name&gt;.bin</code> في مجلد التنزيلات (Downloads).')}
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
    <li>يفحص التطبيق نسخته المحفوظة تلقائياً: ${status('VALID (AUTO)', 'ok')}. لا يوجد ملف أو مفتاح لإدخاله مرة أخرى. يسأل ترخيص <strong>Online</strong> الخادم في هذه اللحظة؛ ودون إنترنت تظل <bdi>Perpetual</bdi> و<bdi>Trial</bdi> و<bdi>Subscription</bdi> و<bdi>Node-Locked</bdi> تفتح خلال <a class="doc-inline-link" href="/sdk/offline-grace#online-days">الأيام التي يسمح بها البائع</a> (7 في البداية). أما ترخيص <strong>Offline</strong> فلا يحتاج إلى الإنترنت، ما عدا الترخيص المتزامن بوضع Offline (راجع <a class="doc-inline-link" href="/concurrent-license#offline">Concurrent</a>).</li>
    <li>الاشتراك القريب من نهايته يعرض ${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}.</li>
    <li><strong>Validate from Cache</strong> يجري الفحص نفسه عند الطلب. <strong>Clear All</strong> يُنهي الجلسة ويفرّغ النموذج؛ و<strong>Clear Cached License</strong> يحذف النسخة المحفوظة (ويبقى الملف الذي نزّلته).</li>
  </ul>

  <h3>تحديث التطبيق (بنقرة واحدة)</h3>
  <ol>
    <li>يبحث التطبيق عن التحديثات كل 24 ساعة، أو ينقر العميل <strong>Check for updates</strong>.</li>
    <li>تعرض نافذة التحديث الإصدار الجديد وسجل التغييرات من البائع.</li>
    <li><strong>Update &amp; restart</strong>: ينزّل التطبيق الإصدار الجديد، ثم يُغلق ويستبدل ملفاته ويفتح من جديد مع الرسالة <strong><bdi>Updated from version 1.4.0 to 1.5.0.</bdi></strong> والحالة ${status('VALID (AUTO)', 'ok')}.</li>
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
      <tr><td><a class="doc-inline-link" href="/perpetual-license">دائم (Perpetual)</a></td><td>يشتري العميل مرة واحدة ويحتفظ بالتطبيق.</td><td>جهاز واحد، دون تاريخ انتهاء.</td></tr>
      <tr><td><a class="doc-inline-link" href="/trial-license">تجريبي (Trial)</a></td><td>يجرب العميل التطبيق كاملاً لبضعة أيام.</td><td>7 أيام، على جهاز واحد.</td></tr>
      <tr><td><a class="doc-inline-link" href="/subscription-license">اشتراك (Subscription)</a></td><td>يدفع العميل كل شهر أو كل سنة.</td><td>يتوقف التطبيق عند تاريخ الانتهاء ما لم يُجدَّد.</td></tr>
      <tr><td><a class="doc-inline-link" href="/node-locked-license">مقفل على جهاز (Node-Locked)</a></td><td>يجب أن يعمل الترخيص على <strong>جهاز واحد فقط</strong>.</td><td>ملف منسوخ على جهاز آخر يعرض WRONG DEVICE.</td></tr>
      <tr><td><a class="doc-inline-link" href="/floating-license">عائم (Floating)</a></td><td>يتشارك فريق عدداً قليلاً من المقاعد؛ ومن يفتح التطبيق أولاً يأخذ مقعداً.</td><td>خمسة موظفين ومقعدان.</td></tr>
      <tr><td><a class="doc-inline-link" href="/concurrent-license">متزامن (Concurrent)</a></td><td>يُسمح لعدد ثابت من <strong>الأجهزة</strong> باستخدام الترخيص.</td><td>مقعدان = جهازان مفعّلان، إلى أن يحرر البائع أحدهما.</td></tr>
      <tr><td><a class="doc-inline-link" href="/credit-based-license">برصيد (Credit-Based)</a></td><td>يدفع العميل برصيد (credits)، وللميزات أسعار مختلفة.</td><td>1,000 credits؛ وتصدير ملف PDF واحد يكلف 5.</td></tr>
      <tr><td><a class="doc-inline-link" href="/usage-based-license">بعدد الاستخدامات (Usage-Based)</a></td><td>يشتري العميل عدداً من الاستخدامات.</td><td>500 عملية تصدير.</td></tr>
    </tbody>
  </table>

  <h2 id="app-messages">رسائل التطبيق وحلولها</h2>
  <p>الحالات التي يراها عملاؤك أكثر من غيرها تحت <strong>Validation Status</strong> في BillCraft Desktop، ومعناها، ومن عليه أن يتصرف. معظم الجمل تأتي من LicenPro، ويحصل تطبيقك على الجمل نفسها من SDK. وعندما تكون كل الأجهزة أو المقاعد مستخدمة، يعطي SDK الرمز <code>MaxActivationsReached</code> أو <code>MaxConcurrentSessionsReached</code>: اعرض جملة من عندك لهذين الرمزين، كما يفعل BillCraft. الأخضر = سليم، البرتقالي = انتبه، الأحمر = الترخيص غير صالح للاستخدام على هذا الجهاز.</p>
  ${fig('example-app-wrong-device.png', 'BillCraft Desktop يعرض WRONG DEVICE وThis license is bound to a different device؛ المفتاح مخفي', 'حالة حمراء (العلامة 4): ترخيص Node-Locked جُرِّب على جهاز غير مربوط به.')}

  <h3>الأخضر والبرتقالي: التطبيق يعمل</h3>
  <table class="doc-table">
    <thead><tr><th>الحالة</th><th>متى</th><th>ما العمل</th></tr></thead>
    <tbody>
      <tr><td>${status('VALID', 'ok')}</td><td>نجح فحص الملف والمفتاح والخادم. تعرض نافذة <strong><bdi>License Valid!</bdi></strong> النوع والتواريخ.</td><td>لا شيء.</td></tr>
      <tr><td>${status('VALID (AUTO)', 'ok')}</td><td>عند بدء التشغيل تحقق التطبيق من نسخته المحفوظة تلقائياً.</td><td>لا شيء.</td></tr>
      <tr><td>${status('VALID (CACHED)', 'ok')}</td><td>نقر العميل <strong>Validate from Cache</strong>.</td><td>لا شيء.</td></tr>
      <tr><td>${status('VALID (AUTO) — renew within 3 day(s)', 'warn')}</td><td>ينتهي اشتراك خلال 7 أيام. (لا تنبّه التراخيص التجريبية إلا عندما يفعّل التطبيق <code>IncludeTrialInExpiryWarnings</code>.) وقد تظهر أيضاً نافذة <strong>Subscription ending soon</strong>.</td><td>العميل: يجدد. البائع: يمدد تاريخ الانتهاء؛ ويستلمه التطبيق عبر الإنترنت.</td></tr>
      <tr><td>${status('VALID — offline, retrying', 'warn')}</td><td>فقد التطبيق الاتصال بالخادم وهو مفتوح، ولم تتلقَّ 3 فحوص أي رد، أي نحو 3 دقائق (لا إنترنت، أو جدار حماية، أو الخادم متوقف)، مثلاً ${said('Cannot reach the licensing server: No such host is known. … Retrying automatically.')}</td><td>واصل العمل، وتحقق من الاتصال. تتغير الحالة إلى ${status('VALID — back online', 'ok')} تلقائياً.</td></tr>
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
      <tr><td>${status('BLOCKED', 'bad')} ${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>حظر البائع هذا الجهاز (من الشريط الجانبي <strong>Activations</strong>، ثم <strong>View Details</strong> (أيقونة السهم)، ثم <strong>Block Device</strong>، أو بالزر <strong>Block floating device</strong> في ترخيص عائم).</td><td>البائع: ينقر <strong>Remove Block</strong> أو <strong>Unblock</strong>؛ ثم يتحقق العميل مرة أخرى.</td></tr>
      <tr><td>${status('DEACTIVATED', 'bad')}</td><td>ألغى البائع تفعيل هذا الجهاز أو فك ربطه.</td><td>تواصل مع البائع؛ يمكنه السماح للجهاز بالتفعيل مرة أخرى.</td></tr>
      <tr><td>${status('REVOKED', 'bad')} ${said('This license has been revoked. Contact your product owner or support.')}</td><td>ألغى البائع الترخيص. ولا يمكن التراجع عن ذلك.</td><td>البائع: يُصدر ترخيصاً جديداً.</td></tr>
      <tr><td>${status('EXPIRED', 'bad')}</td><td>مرّ تاريخ الانتهاء، أو أنهى البائع الفترة التجريبية أو حوّلها إلى ترخيص مدفوع (تذكر الجملة السبب).</td><td>جدد، أو مدد، أو أدخل المفتاح الجديد للترخيص المدفوع.</td></tr>
    </tbody>
  </table>
  ${fig('example-app-revoked.png', 'BillCraft Desktop يعرض REVOKED وThis license has been revoked؛ المفتاح مخفي', 'حالة REVOKED في تطبيق قيد التشغيل، بعد نحو دقيقة من إلغاء البائع للترخيص.')}

  <h4>${status('INVALID', 'bad')} — اقرأ الجملة</h4>
  <table class="doc-table">
    <thead><tr><th>الجملة تحت INVALID</th><th>المعنى</th><th>ما العمل</th></tr></thead>
    <tbody>
      <tr><td>${said('License file is valid but the provided License Key does not match.')} (مع Support Code)</td><td>المفتاح يخص ترخيصاً غير الترخيص الذي يخصه الملف.</td><td>استخدم المفتاح والملف من الترخيص <strong>نفسه</strong>. راجع <a class="doc-inline-link" href="/first-license#key-file">التفاصيل أدناه</a>.</td></tr>
      <tr><td>${said('All seats of this license are in use. Close the app on another device and try again.')}</td><td>ترخيص عائم: كل المقاعد مشغولة بتطبيقات مفتوحة (أو بتطبيق متعطل، لمدة 3 دقائق تقريباً).</td><td>أغلق التطبيق على جهاز آخر، أو انتظر، أو اطلب من البائع قطع جلسة (Disconnect) أو إضافة مقاعد.</td></tr>
      <tr><td>${said('This license is already active on the maximum number of devices. Deactivate it on another device, or ask your vendor to free a slot, then try again.')}</td><td>ترخيص <bdi>Perpetual</bdi> أو <bdi>Trial</bdi> أو <bdi>Subscription</bdi> بوضع Online، أو ترخيص <bdi>Concurrent</bdi>: استُهلك حد الأجهزة.</td><td>البائع: يلغي تفعيل جهاز قديم في Activations، أو يرفع الحد.</td></tr>
      <tr><td>${said('This device has been blocked from using this license. Contact your product owner or support.')}</td><td>ترخيص عائم: تحقق جهاز محظور مرة أخرى. أما الأنواع الأخرى فتعرض ${status('BLOCKED', 'bad')} ${said('License is not valid (server status: DeviceBlocked).')}</td><td>البائع: يرفع الحظر عنه أولاً.</td></tr>
      <tr><td>${said('This license is not valid. Contact your product owner or support.')} وعند تحقق جديد: ${said('License is not valid (server status: Invalid).')}</td><td>الترخيص معلّق.</td><td>البائع: يفتح <strong>Edit License</strong> ويضبط <strong>License Status</strong> على <strong>Valid</strong>.</td></tr>
      <tr><td>${said('A trial has already been used on this device for this product. Contact the product owner to purchase a license.')}</td><td>تجربة واحدة لكل جهاز وإصدار (release).</td><td>بِع ترخيصاً، أو مدد التجربة الأولى.</td></tr>
      <tr><td>${said('License not found.')}</td><td>حُذف الترخيص.</td><td>البائع: ينشئ ترخيصاً جديداً.</td></tr>
      <tr><td>${said('Unable to reach the licensing server. Please check your internet connection and try again.')}</td><td>تعذّر على الجهاز الوصول إلى الخادم: أول تشغيل على هذا الجهاز، أو ترخيص <bdi>Floating</bdi> أو <bdi>Concurrent</bdi>، أو ترخيص Online لا يسمح بأي أيام دون إنترنت.</td><td>اتصل بالإنترنت ثم تحقق مرة أخرى.</td></tr>
      <tr><td>${said('Connect to the internet to keep using this app')}</td><td><code>CheckInRequired</code>: بقي الجهاز دون إنترنت مدة أطول مما يسمح به البائع.</td><td>اتصل بالإنترنت مرة واحدة. للبائع: تضبط الأيام من <a class="doc-inline-link" href="/sdk/offline-grace#online-days"><bdi>Working without internet</bdi></a>.</td></tr>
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
  <p><strong>الحل:</strong> افتح الترخيص في <strong>My Licenses</strong> (أو في لوحة تحكم البائع)، وانسخ مفتاحه ونزّل ملفه مرة أخرى؛ اسم الملف مأخوذ من اسم الترخيص (<code>&lt;license name&gt;.bin</code> من البوابة، و<code>&lt;license name&gt;_license.bin</code> من لوحة تحكم البائع؛ وهما الملف نفسه).</p>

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
  <p><strong>ما رأيناه:</strong> فقد جهاز بترخيص عائم الاتصال بالإنترنت لأكثر من 3 دقائق؛ فذهب مقعده إلى جهاز آخر. بعد عودة الاتصال، ظل الجهاز الأول يعرض ${status('VALID — offline, retrying', 'warn')} بدلاً من أن يذكر أن المقعد لم يعد له. <strong>الحل المؤقت:</strong> أغلق التطبيق وأعد فتحه؛ عندها يعرض الحالة الحقيقية. أُصلح هذا في <code>LicenPro.SDK</code> الإصدار 1.15.0 (BillCraft Desktop الإصدار 1.6.0): يتوقف التطبيق الآن ويذكر السبب.</p>

  <h3>8. الترخيص يعمل على جهاز ولا يعمل على الآخر (Node-Locked)</h3>
  <p>هذا هو عمل Node-Locked بالضبط: ${status('WRONG DEVICE', 'bad')}. لنقل الترخيص، ينقر البائع <strong>Unbind device</strong>؛ وأول جهاز يتحقق بعد ذلك يصبح الجهاز المربوط. راجع <a class="doc-inline-link" href="/node-locked-license">مقفل على جهاز (Node-Locked)</a>.</p>
`;
