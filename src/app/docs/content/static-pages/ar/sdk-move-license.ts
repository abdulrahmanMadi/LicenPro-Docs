import { fig, said, status } from '../examples-helpers';

/** دليل SDK: تمكين العملاء من نقل ترخيص Node-Locked إلى جهاز آخر بموافقة مالك المنتج (SDK 1.16.1). */
export const HTML = `<header class="help-page-header">
    <h1>أضف «نقل الترخيص» إلى تطبيقك</h1>
    <p class="lead">
      يعمل ترخيص Node-Locked على جهاز واحد. وعندما يحصل عميلك على جهاز جديد، يستطيع تطبيقك نقل الترخيص إليه بنفسه:
      يطلب الجهاز القديم رمز نقل، ويدخله الجهاز الجديد، ثم يوافق مالك المنتج من صفحة الترخيص، فيتسلّم الجهاز الجديد
      ملف الترخيص الخاص به. تعرض هذه الصفحة الشيفرة، بنافذة التطبيق التجريبي BillCraft Desktop.
    </p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>استدعاءان</h4><p><bdi>RequestTransferAsync</bdi> على الجهاز القديم، و<bdi>CompleteTransferAsync</bdi> على الجديد.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>موافقة المالك</h4><p>يبقى الترخيص على الجهاز القديم حتى يوافق مالك المنتج.</p></div>
    <div class="integration-card"><i class="ki-outline ki-document"></i><h4>ملف ترخيص جديد</h4><p>يسلّم SDK 1.16.1 الجهاز الجديد ملف ترخيصه.</p></div>
  </div>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">ما تحتاج إليه</span>
      <p><code>LicenPro.SDK</code> بالإصدار <strong><bdi>1.16.1</bdi></strong> أو أحدث، وترخيص Node-Locked، ومفتاح API الخاص بك في <code>licenpro.settings.json</code> بجوار التطبيق. يجب أن يتبع المفتاح حساباً يدير المنتج (<bdi>Settings → API keys</bdi>).</p>
    </div>
  </div>
  <pre><code>{
  "ServerBaseEndpoint": "https://licenpro.runasp.net/api",
  "LicensingSecrets": {
    "ApiKey": "paste your API key here"
  }
}</code></pre>

  <h2>النافذة</h2>
  ${fig('move-window.png', 'نافذة Move license في BillCraft: الجزء 1 على الجهاز القديم، الجزء 2 على الجهاز الجديد، مربع Important عليه العلامة 3', 'نافذة Move license في BillCraft Desktop (الملف <code>MoveLicenseForm.cs</code> في نموذج WinForms): (1) على الجهاز الذي عليه الترخيص حالياً، (2) على الجهاز الجديد، (3) القواعد التي يجب أن يعرفها العميل.')}
  <p>نافذة واحدة تخدم الجهازين: على الجهاز القديم يستخدم العميل الجزء 1، وعلى الجديد الجزء 2. افتحها من زر في تطبيقك، مثل <strong><bdi>Move license to another device…</bdi></strong>، ومرّر إليها مفتاح الترخيص المحمّل (<bdi>null</bdi> على الجهاز الجديد).</p>

  <h2>الخطوة 1 — الجهاز القديم: احصل على رمز نقل</h2>
  <pre><code>using LicenPro.SDK;

var result = await NodeLockedDeviceManager.RequestTransferAsync(licenseKey, reason);
if (!result.IsSuccess)
{
    lblStatus.Text = result.ErrorMessage ?? "The transfer code could not be created.";
    return;
}

txtCode.Text = result.TransferCode;                     // e.g. XXXX-XXXX-XXXX
lblHint.Text = $"Enter this code on the new device before {result.ExpiresAt.ToLocalTime():g} (local time).";
// result.TransfersRemaining / result.MaxTransfers: moves left this year (show them only when MaxTransfers &gt; 0)
lblStatus.Text = "Code ready. This device keeps the license until the product owner approves the move.";</code></pre>
  <ul>
    <li>استدعِها على الجهاز المربوط به الترخيص؛ فإذا استُدعيت على جهاز آخر ظهرت ${said('A move can only be requested from the device this license is bound to.')}</li>
    <li>يعمل الرمز 24 ساعة. ولا يمكن فتح أكثر من نقل واحد لكل ترخيص.</li>
  </ul>

  <h2>الخطوة 2 — الجهاز الجديد: أدخل الرمز (ومرة أخرى بعد الموافقة)</h2>
  <pre><code>var result = await NodeLockedDeviceManager.CompleteTransferAsync(code);

if (result.IsSuccess)
{
    // SDK 1.16.1: the license file for THIS PC. Save it and validate with it.
    var file = SaveLicenseFile(result.LicenseKey, result.NewLicenseData);
    lblStatus.Text = "The license moved to this device. Close this window to validate it here.";
    return;
}

if (result.AwaitingApproval)
{
    // "Waiting for the product owner's approval. Try again after they approve moving the license to this device."
    lblStatus.Text = result.ErrorMessage;
    btnComplete.Text = "Check again";                   // same code, call CompleteTransferAsync again later
    return;
}

lblStatus.Text = result.ErrorMessage ?? "The license could not be moved.";</code></pre>
  <pre><code>static string? SaveLicenseFile(string? licenseKey, byte[]? data)
{
    if (data == null || data.Length == 0) return null;
    var folder = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "YourApp", "licenses");
    Directory.CreateDirectory(folder);
    var path = Path.Combine(folder, "license.bin");
    File.WriteAllBytes(path, data);
    return path;
}</code></pre>
  <p>ثم تحقق كالمعتاد بالملف المحفوظ و<code>result.LicenseKey</code> (مثلاً <code>LicenseClient.ValidateAndCacheAsync(file, null, licenseKey)</code>؛ تصلح القيمة <code>null</code> عندما يكون المفتاح العام مدمجاً باسم <code>LicenPro.PublicKey.txt</code>، وإلا فمرّر مفتاحك). استخدم هذا الملف الجديد: فقد يذكر ملف ترخيص نُزّل قبل النقل الجهاز القديم، فيُرفض بالحالة ${status('WRONG DEVICE', 'bad')}.</p>

  <h2>الخطوة 3 — يوافق مالك المنتج</h2>
  ${fig('move-requests-card.png', 'صفحة الترخيص مع بطاقة Device move requests: الطلب 1 والزران Approve move وDecline 2؛ البيانات الشخصية مخفية', '<bdi>Licenses → the license → Device move requests</bdi>: (1) From وTo وRequested وReason، (2) <strong><bdi>Approve move</bdi></strong> أو <strong>Decline</strong> (مع سبب اختياري يراه العميل).')}
  <p>يصل مالك المنتج إشعار. وبعد <strong><bdi>Approve move</bdi></strong> ينجح الاستدعاء التالي لـ <code>CompleteTransferAsync</code> بالرمز نفسه. ينتظر الطلب قراراً مدة تصل إلى 7 أيام. وإذا فات الأوان يرى المالك ${said('This request waited too long for approval. Ask the customer to request the move again.')}؛ وإذا تغيّر جهاز الترخيص في الأثناء يرى ${said('The license changed devices after this request, so the move cannot be approved.')}</p>

  <h2>بعد النقل</h2>
  ${fig('move-old-device-after.png', 'BillCraft على الجهاز القديم بعد النقل: WRONG DEVICE 1 وزر Move license 2؛ المفتاح ومستخدم Windows مخفيان', 'الجهاز القديم: (1) <strong><bdi>WRONG DEVICE</bdi></strong> عند فحصه التالي، (2) الزر الذي يفتح النافذة.')}

  <h2>إلغاء نقل مفتوح</h2>
  <pre><code>bool cancelled = await LicenseTransferManager.CancelTransferAsync(code);</code></pre>
  <p>يعمل بمفتاح API الخاص بتطبيقك (SDK 1.16.1 وخادم بتاريخ 21 نوفمبر 2026 أو بعده)؛ وبعد أن يُدخل الجهاز الجديد الرمز، يستطيع مالك المنتج أيضاً رفض النقل بالزر <strong>Decline</strong> في صفحة الترخيص.</p>

  <h2>النتائج والرسائل</h2>
  <table class="doc-table">
    <thead><tr><th>النتيجة</th><th>الرسالة (<code>ErrorMessage</code>)</th></tr></thead>
    <tbody>
      <tr><td><code>AwaitingApproval = true</code></td><td>${said("Waiting for the product owner's approval. Try again after they approve moving the license to this device.")}</td></tr>
      <tr><td>مرفوض</td><td>${said('The product owner declined moving this license to this device.')} ثم <bdi>"Reason: …"</bdi> إذا ذُكر سبب</td></tr>
      <tr><td>ليس الجهاز المربوط</td><td>${said('A move can only be requested from the device this license is bound to.')}</td></tr>
      <tr><td>ليس Node-Locked</td><td>${said('Only Node-Locked licenses can be moved to another device.')}</td></tr>
      <tr><td>يوجد نقل مفتوح بالفعل وأدخل الجهاز الجديد الرمز (قبل ذلك تحصل على الرمز نفسه من جديد)</td><td>${said("A move of this license to another device is already waiting for the product owner's approval.")}</td></tr>
      <tr><td>الرمز مستخدم على جهاز آخر</td><td>${said('This transfer code is waiting for approval for another device.')}</td></tr>
      <tr><td>مضى على الرمز أكثر من 24 ساعة</td><td>${said('Transfer code has expired')}</td></tr>
      <tr><td>رمز خاطئ</td><td>${said('Transfer code not found')}</td></tr>
      <tr><td>الحدود</td><td>${said('Maximum transfers (3) reached for this year')}، ${said('Transfer cooldown period active. Next transfer available after …')} (30 يوماً بين نقلين)</td></tr>
    </tbody>
  </table>
  <p>منذ SDK 1.16.0 تكون هذه هي عبارات الخادم نفسه؛ أما الإصدارات الأقدم فكانت تعرض الاستجابة الخام.</p>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>انظر أيضاً</h2>
    <div class="integration-grid">
      <a href="/node-locked-license#move" class="integration-card"><i class="ki-outline ki-lock"></i><h4>ترخيص Node-Locked</h4><p>النقل للعملاء وللبائعين</p></a>
      <a href="/sdk/winforms" class="integration-card"><i class="ki-outline ki-mouse"></i><h4>نموذج WinForms</h4><p><bdi>MoveLicenseForm.cs</bdi></p></a>
      <a href="/changelog" class="integration-card"><i class="ki-outline ki-notepad-edit"></i><h4>سجل التغييرات</h4><p><bdi>SDK 1.16.0</bdi> و<bdi>1.16.1</bdi></p></a>
    </div>
  </section>
`;
