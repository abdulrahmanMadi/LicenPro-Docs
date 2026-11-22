import { fig, said, status } from '../examples-helpers';

/** دليل خطوة بخطوة: إضافة التحديث بنقرة واحدة إلى تطبيق سطح مكتب .NET عبر LicenPro.SDK (شاشات حقيقية، BillCraft 1.5.0 ← 1.6.0). */
export const HTML = `<header class="help-page-header">
    <h1>أضف التحديث بنقرة واحدة إلى تطبيقك</h1>
    <p class="lead">
      انشر إصداراً جديداً في لوحة التحكم، فيثبّته عملاؤك من داخل تطبيقك: يرون الإصدار الجديد وحجمه
      وسجل التغييرات، وينقرون <strong><bdi>Update &amp; restart</bdi></strong>، ويتابعون تقدم التنزيل، ثم يُعاد فتح التطبيق على الإصدار الجديد
      — دون إلغاء التثبيت ولا إعادة تثبيت، ويبقى مفعّلاً. تبني هذه الصفحة الميزة خطوة بخطوة، بالشاشات الحقيقية للتطبيق التجريبي
      BillCraft Desktop وهو يتحدث من <bdi>1.5.0</bdi> إلى <bdi>1.6.0</bdi>.
    </p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-cloud-download"></i><h4>نقرة واحدة</h4><p>تنزيل، تحقق، تثبيت وإعادة تشغيل.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>موثوق</h4><p>يُفحص أولاً الحجم و<bdi>SHA-256</bdi> وتوقيع منتجك.</p></div>
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>آمن</h4><p>إذا فشل أي شيء، يواصل الإصدار السابق عمله.</p></div>
  </div>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">ما تحتاج إليه</span>
      <p>تطبيق سطح مكتب لنظام <bdi>Windows</bdi> على <bdi>.NET 8</bdi> أو أحدث يستخدم <code>LicenPro.SDK</code>، والمفتاح العام لمنتجك مدمج فيه (راجع <a class="doc-inline-link" href="/rsa-keys">مفاتيح RSA</a>)، وترخيص يجتاز التحقق. التحديث هو ملف zip لمجلد تطبيقك.</p>
    </div>
  </div>

  <h2>ما يراه عميلك</h2>
  ${fig('update-available.png', 'نافذة التحديث: الإصدار 1، الحجم الكلي 2، سجل التغييرات 3، Update and restart 4', 'نافذة التحديث: (1) الإصدار الجديد، (2) مستوى الإصدار و<strong>الحجم الكلي للتنزيل</strong>، (3) سجل التغييرات الذي كتبته، (4) <strong><bdi>Update &amp; restart</bdi></strong>. الزر <strong>Later</strong> يسأل مجدداً في المرة التالية؛ والزر <strong>Skip this version</strong> يتوقف عن السؤال عن هذا الإصدار.')}
  ${fig('update-progress.png', 'نافذة التحديث أثناء التنزيل: شريط التقدم 1 والمنزّل من الحجم الكلي بالميغابايت 2', 'أثناء التنزيل: (1) شريط التقدم و(2) <strong>المقدار المنزّل من الحجم الكلي</strong>، مثل <bdi>54.1 / 67.1 MB</bdi>.')}
  ${fig('update-installed.png', 'نافذة اكتمال التحديث: Updated from version 1.5.0 to 1.6.0', 'بعد إعادة التشغيل: (1) يذكر التطبيق الإصدار الذي جاء منه والإصدار الذي يعمل الآن.')}
  ${fig('update-after.png', 'BillCraft Desktop بعد التحديث: الإصدار 1.6.0 في 1 و2، الحالة VALID (AUTO) في 3؛ المفتاح مخفي', 'التطبيق بعد التحديث: (1، 2) يعرض الآن الإصدار <bdi>1.6.0</bdi>، (3) الترخيص ما زال صالحاً — دون مفتاح جديد ولا تفعيل جديد.')}

  <h2>الخطوة 1 — فعّل التحديثات للمنتج</h2>
  <p>في لوحة التحكم افتح <strong><bdi>Products → your product → Settings → Client product updates</bdi></strong> وحدّد <strong>Offer product updates to clients</strong>، ثم <strong>Confirm and save</strong>. عندما يكون الخيار متوقفاً، لا يعرض فحص التحديثات أي إصدار جديد أبداً.</p>
  ${fig('vendor-client-updates.png', 'Product Settings, Client product updates with Offer product updates to clients ticked', '(1) Offer product updates to clients.')}

  <h2>الخطوة 2 — انشر الإصدار الجديد مع حزمة تحديث</h2>
  <ol>
    <li>ابنِ تطبيقك واضغط <strong>مجلد التطبيق كاملاً</strong> في ملف zip (المجلد الذي يحوي ملف <code>.exe</code>)، مثل <code>BillCraft-Desktop-1.6.0.zip</code>.</li>
    <li>افتح <strong><bdi>Releases → Create Release</bdi></strong>: المنتج، ورقم الإصدار (مثل <code>1.6.0</code>)، ومستوى الإصدار <strong>Stable</strong>، ومجموعات الاستحقاق، ثم في <strong>Files</strong> ارفع ملف zip (Google Drive أو OneDrive أو S3 أو خادمك الخاص).</li>
    <li>في قسم <strong>Update package (one-click update)</strong> من خطوة Files:
      <ul>
        <li><strong>Main executable</strong> — اتركه فارغاً إذا بقي اسم ملف <code>.exe</code> كما هو؛ واملأه إذا كان الإصدار الجديد يبدأ من ملف مختلف.</li>
        <li><strong>Minimum supported version</strong> — التطبيقات الأقدم من هذا الإصدار يجب أن تثبّت هذا التحديث.</li>
        <li><strong>Mandatory update</strong> — يجب على كل تطبيق تثبيته (انظر أدناه).</li>
      </ul>
    </li>
    <li>أضف سجل التغييرات في <strong>Notes</strong> (يراه العملاء في نافذة التحديث)، ثم أنشئ الإصدار و<strong>Publish</strong>.</li>
  </ol>
  ${fig('vendor-release-update-package.png', 'Release page: Ready for one-click update 1, Offered as an update to 7 active licenses 2, Main executable, Minimum supported version and Mandatory update 3', 'الإصدار المنشور: (1) <strong>Ready for one-click update</strong> مع ملف zip الموثّق و<bdi>SHA-256</bdi> الخاص به، (2) عدد التراخيص التي يُعرض عليها هذا التحديث، (3) إعدادات حزمة التحديث.')}
  <p>يفحص النشر ملف zip ويوقّعه بمفتاح <bdi>RSA</bdi> الخاص بمنتجك. التراخيص التي فيها <strong>Receives new releases of this product</strong> (وهو الافتراضي) يُعرض عليها الإصدار الجديد؛ وكذلك التراخيص المسندة إلى ذلك الإصدار.</p>

  <h2>الخطوة 3 — أضف الشيفرة</h2>
  <h3>3.1 أول سطر في <code>Main</code></h3>
  <p>يثبّت هذا السطر التحديث المنزّل عندما يُشغَّل التطبيق بصفته المثبّت، ويطبّق أي تحديث إلزامي معلّق، ويخبرك كيف انتهى التحديث الأخير.</p>
  <pre><code>using LicenPro.SDK.AppHosting;

[STAThread]
static void Main()
{
    ApplicationConfiguration.Initialize();
    // Must run before any window is shown.
    SdkBootstrap.OnApplicationStartup(onRestarted: info =&gt; Form1.UpdateRestartInfo = info);
    Application.Run(new Form1());
}</code></pre>

  <h3>3.2 افحص التحديثات بعد أن يصبح الترخيص صالحاً</h3>
  <p>مفتاح الترخيص ومعرّف الجهاز يحددان أي إصدار يحق لهذا العميل تثبيته، لذا شغّل الفحص بعد التحقق. يفحص SDK عند البدء ثم كل <code>checkIntervalHours</code>، ويطلق الحدث مرة واحدة لكل إصدار جديد.</p>
  <pre><code>// After LicenseClient.ValidateAndCacheAsync / TryAutoValidateAsync succeeded:
client.EnableAutoUpdates(
    checkIntervalHours: 24,
    onUpdateAvailable: e =&gt; BeginInvoke(() =&gt; ShowUpdatePrompt(e.Update!)));</code></pre>
  <p>لزر <strong>Check for updates</strong>، اسأل الآن:</p>
  <pre><code>var update = await SdkUpdateManager.CheckForUpdateAsync();
if (update == null)
    MessageBox.Show(SdkUpdateManager.LastUpdateCheckMessage ?? "You have the latest version.");
else
    ShowUpdatePrompt(update);</code></pre>
  <p>الإصدار الذي تبلّغ عنه هو البناء قيد التشغيل (<code>SdkUpdateManager.RunningVersion</code>)، فبعد التحديث لا يظهر العرض نفسه مرة أخرى.</p>

  <h3>3.3 نافذة التحديث</h3>
  <p>النافذة من تصميمك؛ والكائن <code>UpdateInfo</code> يعطيك كل ما تعرضه:</p>
  <table class="doc-table">
    <thead><tr><th>اعرض</th><th>من</th></tr></thead>
    <tbody>
      <tr><td>الإصدار الجديد</td><td><code>update.Version</code></td></tr>
      <tr><td>الحجم الكلي للتنزيل</td><td><code>update.DownloadSize</code> (بايت) → <code>update.DownloadSize / 1024d / 1024d</code> ميغابايت</td></tr>
      <tr><td>مستوى الإصدار</td><td><code>update.ReleaseType</code> (Stable وBeta…)</td></tr>
      <tr><td>سجل التغييرات</td><td><code>update.ReleaseNotes</code>، أو <code>update.Changelog</code></td></tr>
      <tr><td>هل التثبيت إلزامي؟</td><td><code>update.IsMandatory</code> — فاعرض حينئذ <strong><bdi>Update &amp; restart</bdi></strong> فقط</td></tr>
      <tr><td>هل يمكن تثبيته؟</td><td><code>update.CanInstall</code> — تكون false عندما لا تحوي الحزمة تحققاً أو لا يملك التطبيق المفتاح العام للمنتج</td></tr>
    </tbody>
  </table>
  <pre><code>var size = update.DownloadSize &gt; 0 ? $" · {update.DownloadSize / 1024d / 1024d:0.0} MB" : "";
lblTitle.Text = $"Version {update.Version} is available" + (update.IsMandatory ? " (required)" : "");
lblMeta.Text  = $"{update.ReleaseType}{size}";          // "Stable · 67.1 MB"
txtNotes.Text = string.IsNullOrWhiteSpace(update.ReleaseNotes) ? update.Changelog : update.ReleaseNotes;
btnUpdate.Enabled = update.CanInstall;
btnLater.Visible = btnSkip.Visible = !update.IsMandatory;
btnSkip.Click += (_, _) =&gt; { SdkUpdateManager.SkipVersion(update.Version); Close(); };</code></pre>

  <h3 id="progress">3.4 تقدم التنزيل: المنزّل والحجم الكلي</h3>
  <p>تبلّغ <code>DownloadUpdateAsync</code> عن كائن <code>DownloadProgress</code> أثناء التنزيل: <code>BytesDownloaded</code> (المقدار المنجز) و<code>TotalBytes</code> (الحجم الكامل) و<code>Percentage</code>. اعرض الثلاثة: شريط تقدم وسطراً مثل <strong><bdi>Downloading… 54.1 / 67.1 MB</bdi></strong>.</p>
  <pre><code>private async Task UpdateAndRestartAsync(UpdateInfo update)
{
    btnUpdate.Enabled = btnLater.Enabled = btnSkip.Enabled = false;
    progressBar.Visible = true;
    progressBar.Style = ProgressBarStyle.Marquee;   // until the first report arrives
    lblStatus.Text = "Downloading…";

    var progress = new Progress&lt;DownloadProgress&gt;(p =&gt;
    {
        progressBar.Style = ProgressBarStyle.Continuous;
        progressBar.Value = (int)Math.Clamp(p.Percentage, 0, 100);
        lblStatus.Text = $"Downloading… {p.BytesDownloaded / 1024d / 1024d:0.0} / {p.TotalBytes / 1024d / 1024d:0.0} MB";
    });

    // Downloads, then checks size, SHA-256 and your product signature before anything is extracted.
    var package = await SdkUpdateManager.DownloadUpdateAsync(update, progress);
    if (package == null)
    {
        lblStatus.Text = SdkUpdateManager.LastUpdateCheckMessage ?? "The update could not be downloaded.";
        btnUpdate.Enabled = btnLater.Enabled = btnSkip.Enabled = true;
        return;
    }

    lblStatus.Text = "Verified. Installing and restarting…";
    // Starts the installer and closes the app; the installer reopens it on the new version.
    if (!SdkUpdateManager.ApplyUpdateAndRestart(() =&gt; BeginInvoke(Application.Exit)))
        lblStatus.Text = SdkUpdateManager.LastUpdateCheckMessage ?? "The update could not be installed.";
}</code></pre>
  ${fig('update-progress-start.png', 'Update window at the start of the download: moving bar and Downloading without sizes 1', 'قبل أول تقرير تقدم يتحرك الشريط ويقتصر السطر على Downloading… (1). في اختبارنا ظهرت الأحجام بعد نحو 40 ثانية من تنزيل بحجم <bdi>67 MB</bdi>؛ أبقِ شريط marquee حتى ذلك الحين.')}
  <p>نصيحة: اعرض الحجم الكلي (<code>update.DownloadSize</code>) في النافذة قبل أن ينقر العميل، ليعرف كم قد يستغرق التنزيل.</p>

  <h3>3.5 أخبر العميل أن التحديث نجح</h3>
  <pre><code>protected override void OnShown(EventArgs e)
{
    base.OnShown(e);
    if (UpdateRestartInfo is { } restart)
    {
        UpdateRestartInfo = null;
        if (restart.Succeeded)
            MessageBox.Show($"Updated from version {restart.FromVersion} to {SdkUpdateManager.RunningVersion}.", "Update installed");
        else
            MessageBox.Show($"The update was not installed; the previous version is running.\\n\\n{restart.Error}", "Update failed");
    }
}</code></pre>
  <p>النافذة العاملة كاملة موجودة في مثال <bdi>WinForms</bdi> (<code>UpdatePromptForm.cs</code>)؛ راجع <a class="doc-inline-link" href="/sdk/winforms">WinForms</a>.</p>

  <h2>التحديثات الإلزامية</h2>
  <p>حدّد <strong>Mandatory update</strong> في الإصدار، أو اضبط <strong>Minimum supported version</strong> بحيث تقع التطبيقات الأقدم تحته. يبدأ SDK التنزيل في الخلفية فور عثوره على التحديث؛ ولا تعرض نافذتك سوى <strong><bdi>Update &amp; restart</bdi></strong>. وإذا أغلق العميل التطبيق بدلاً من ذلك، يُثبَّت التحديث عند التشغيل التالي.</p>
  ${fig('sdk-update-prompt-mandatory.png', 'Mandatory update window with only Update and restart', 'تحديث إلزامي: بلا Later وبلا Skip وبلا زر إغلاق.')}

  <h2 id="why-no-update">لماذا لا يوجد تحديث؟ السبب بدقة (SDK 1.16)</h2>
  <p>منذ <code>LicenPro.SDK</code> 1.16.0 يرسل فحص التحديث والتنزيل المرخّص مفتاح API الخاص بتطبيقك (من <code>licenpro.settings.json</code>، راجع <a class="doc-inline-link" href="/sdk/move-license">مثال الإعدادات</a>). عندها يذكر الخادم بدقة سبب عدم حصول الترخيص على تحديث، ويضع SDK هذه العبارة في <code>SdkUpdateManager.LastUpdateCheckMessage</code> — اعرضها على العميل.</p>
  <ul>
    <li><strong>بلا مفتاح API</strong> (SDK أقدم، أو لا مفتاح في الإعدادات) يأتي كل رفض بالعبارة نفسها: ${said('This license cannot receive updates. Check the license key or contact the product owner.')}</li>
    <li><strong>Node-Locked:</strong> الترخيص المربوط لا يحصل على تحديثات إلا على الجهاز المربوط به.</li>
    <li><strong>بلا ترخيص</strong> (فحوص على مستوى المنتج بمعرّف المنتج): لا يجيب إلا المنتجات <strong>Opened</strong>، وبإصدارات Stable فقط.</li>
  </ul>

  <h2>قائمة فحص عندما لا يُعرض أي تحديث</h2>
  <table class="doc-table">
    <thead><tr><th>الفحص</th><th>أين</th></tr></thead>
    <tbody>
      <tr><td>الخيار <strong>Offer product updates to clients</strong> محدد</td><td><bdi>Product → Settings → Client product updates</bdi></td></tr>
      <tr><td>الإصدار <strong>Published</strong> ويظهر عليه <strong>Ready for one-click update</strong></td><td><bdi>Releases → the release</bdi></td></tr>
      <tr><td><bdi>"Offered as an update to N active license(s)"</bdi> يشمل ترخيص العميل</td><td>صفحة الإصدار؛ والترخيص عليه <strong>Receives new releases of this product</strong></td></tr>
      <tr><td>مستوى الإصدار مطابق: تحصل التطبيقات على Stable ما لم تطلب قناة (Beta…)</td><td><bdi>Release → Release level</bdi></td></tr>
      <tr><td>اجتاز الترخيص التحقق في هذا التشغيل (الفحص يحتاج إلى مفتاحه)</td><td>يعرض التطبيق ${status('VALID', 'ok')} أو ${status('VALID (AUTO)', 'ok')}</td></tr>
      <tr><td>بُني التطبيق بالمفتاح العام للمنتج؛ وإلا تكون <code>CanInstall</code> قيمتها false</td><td><a class="doc-inline-link" href="/rsa-keys">مفاتيح RSA</a></td></tr>
    </tbody>
  </table>
  <ul>
    <li><strong>Update failed:</strong> يستعيد المثبّت النسخة الاحتياطية ويواصل الإصدار السابق عمله؛ وتذكر الرسالة السبب.</li>
    <li><strong>Program Files:</strong> يطلب <bdi>Windows</bdi> مرة واحدة إذن المسؤول (<bdi>UAC</bdi>) أثناء التثبيت.</li>
    <li><strong>ما يبقى بعد التحديثات:</strong> <code>licenpro.cache</code> و<code>licenpro.settings.json</code>، ليبقى التطبيق مفعّلاً.</li>
    <li><strong>الرجوع:</strong> الدالة <code>SdkUpdateManager.RollbackAndRestart()</code> تعيد الإصدار السابق (تُحفظ نسخة احتياطية واحدة).</li>
  </ul>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>انظر أيضاً</h2>
    <div class="integration-grid">
      <a href="/sdk/updates-logging" class="integration-card"><i class="ki-outline ki-cloud-download"></i><h4>مرجع المحدّث التلقائي</h4><p>كيف يعمل، والأمان، والحزم دون اتصال</p></a>
      <a href="/guides/platform/releases" class="integration-card"><i class="ki-outline ki-cloud-add"></i><h4>الإصدارات</h4><p>إنشاء الإصدارات ونشرها</p></a>
      <a href="/sdk/winforms" class="integration-card"><i class="ki-outline ki-mouse"></i><h4>مثال WinForms</h4><p>نافذة التحديث كاملة</p></a>
    </div>
  </section>
`;
