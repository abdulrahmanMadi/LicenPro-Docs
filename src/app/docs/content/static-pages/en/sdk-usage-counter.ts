import { fig, said } from '../examples-helpers';

/** Guide: count AI tokens and other usage with the usage counter, from the vendor's server or from the app (SDK 1.17). */
export const HTML = `<header class="help-page-header">
    <h1>Count AI usage (Usage API)</h1>
    <p class="lead">
      The usage counter keeps a tamper-evident record of what your customers use, for example the tokens of every AI
      request in your app. LicenPro counts and reports; it never prices or bills. You read the totals and bill your
      customers yourself. Usage can come from your own server or from your app on the customer's PC, and both land in
      the same counter.
    </p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-chart-simple"></i><h4>Any license type</h4><p>Works next to every license, not only Credit-Based or Usage-Based.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>Nobody can edit it</h4><p>Append-only record, hash chain, signed daily checkpoints and monthly statements.</p></div>
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>Two ways in</h4><p>Your server with a signed request, or your app with the SDK.</p></div>
  </div>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Not the same as credits</span>
      <p>A <a href="/credit-based-license">Credit-Based</a> or <a href="/usage-based-license">Usage-Based</a> license has a
      balance that LicenPro takes from and that can run out. The usage counter has no balance: it only records what was
      used, so you can bill it later. A product can use both.</p>
    </div>
  </div>

  <h2>Which way to report</h2>
  <table class="doc-table">
    <thead><tr><th></th><th>Your server (signed)</th><th>Your app (SDK)</th></tr></thead>
    <tbody>
      <tr><td>Who sends</td><td>Your backend, after each model call it makes</td><td>The app on the customer's PC, for its own license</td></tr>
      <tr><td>Authentication</td><td>Ed25519 key pair: every request is signed, one nonce per request</td><td>Your API key and the license key, like every SDK call</td></tr>
      <tr><td>Who the usage belongs to</td><td>The <code>subject</code> you send (your customer id); optional license key</td><td>Always the license that is loaded; the app cannot choose</td></tr>
      <tr><td>Best for</td><td>Billing that must be beyond the customer's reach</td><td>Desktop apps that call the AI model themselves, no server</td></tr>
      <tr><td>Turn on</td><td>Create a server credential</td><td>Settings → Let the app report usage</td></tr>
    </tbody>
  </table>
  <p>The app runs on your customer's device, so a modified app could report less than it used. Where the numbers bill customers, prefer your server.</p>

  <h2>Step 1 — Turn on the counter</h2>
  ${fig('usage-api-guide.png', 'Product Usage API tab: Counting 1 and the four-step guide with the server credential or app reporting step 2', 'Products → your product → Usage API. (1) The counter is on. (2) The guide counts a server credential or app reporting as the sender.')}
  <p>The tab shows on every product. The guide walks you through four steps: turn on the counter, add a sender, send the first event and, optionally, a webhook.</p>

  <h2 id="app">Step 2a — Let your app report (SDK 1.17)</h2>
  ${fig('usage-api-settings.png', 'Usage API Settings: Count usage for this product 1, Let the app report usage 2, the warning about apps on customer devices 3', 'Usage API → Settings: (1) count usage for this product, (2) let the app report usage, (3) the reminder that a modified app could report less.')}
  <p>Turn on both switches and save. Then, after a successful validation, report what each AI request used. <code>LicenPro.SDK</code> <strong>1.17.0</strong> or later:</p>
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
    <li>Every report has an event id. Sending the same id again is ${said('already counted')} and never counted twice, so a retry is always safe; temporary failures are retried for you with the same id.</li>
    <li>To keep a report through a lost connection, build a <code>UsageEvent</code> (<code>using LicenPro.Models.Usage;</code>) yourself (<code>UsageEvent.ForAiRequest</code> gives it a new id), keep it, and send it again later with <code>client.ReportUsageAsync(evt)</code>. Set <code>OccurredAt</code>, or it counts on the day it arrives; it must arrive within the <strong>Late events</strong> time (48 hours at first).</li>
    <li>Up to 100 events go in one request; longer lists are split for you.</li>
  </ul>
  <p>VB.NET:</p>
  <pre><code>Imports LicenPro.SDK
Imports LicenPro.Models.Usage

Dim result As UsageReportResult = Await client.ReportAiUsageAsync("gpt-4o-mini", 1200, 300)
Dim usage As LicenseUsageResult = Await client.GetUsageAsync()</code></pre>
  <p>Python (the <code>licenpro</code> package, same native library):</p>
  <pre><code>from licenpro import LicenseClient, LicenProError

with LicenseClient("license.bin", public_key=PUBLIC_KEY, license_key=LICENSE_KEY) as client:
    if client.validate().is_valid:
        try:
            client.report_ai_usage("gpt-4o-mini", 1200, 350)   # model, input tokens, output tokens
            print(client.usage().total["totalTokens"])
        except LicenProError as error:
            print(error.code, error.message)                   # offline, or app reporting is off</code></pre>

  <h3>What your customer sees</h3>
  ${fig('usage-app-ai-window.png', 'BillCraft AI assistant window: Ask 1, Reported 304 tokens for this license 2, the session list with counted 3', 'The AI assistant window in BillCraft Desktop 1.8.1 (<code>AiAssistantForm.cs</code> in the WinForms sample; the answers are simulated): (1) ask, (2) the tokens are reported right after the answer, (3) each request and what the counter said.')}
  ${fig('usage-app-ai-totals.png', 'BillCraft AI assistant window: 1,076 tokens this month 1 and the totals per model 2', 'The same window below: (1) this license\'s tokens this month, from <code>GetUsageAsync</code>, (2) per model.')}

  <h2 id="server">Step 2b — Report from your server</h2>
  <p>Create a credential under <strong>Usage API → Credentials</strong>: paste your Ed25519 public key or let LicenPro generate the pair (the private key is shown once and not kept). Give it <strong>Record usage</strong> (<code>write</code>), and restrict it to your servers' addresses. Then sign every request:</p>
  <pre><code>POST /api/usage/v1/events
X-LP-Key-Id: lpu_...
X-LP-Timestamp: 1764871200          (Unix seconds, within 5 minutes)
X-LP-Nonce: 9fQ2...                 (16-64 characters, never reused)
X-LP-Content-SHA256: (hex of the body)
X-LP-Signature: (Base64 Ed25519 of "LP-USAGE-V1\\nPOST\\n/api/usage/v1/events\\n\\n" + timestamp + "\\n" + nonce + "\\n" + sha256)

{ "events": [ { "eventId": "resp_01J9Z8...", "subject": "customer-123", "model": "gpt-4o-mini",
                "inputTokens": 1200, "outputTokens": 350 } ] }</code></pre>
  <p>The Developer reference section of the tab has ready Python and Node.js code with your server address. A mistake is fixed with a reversal (<code>POST /api/usage/v1/events/{eventId}/reverse</code>, needs <strong>Correct records</strong>, <code>admin</code>; body: <code>reversalEventId</code> and <code>reason</code>) while the month is open; no event is ever edited or deleted.</p>

  <h2>Step 3 — Read the results</h2>
  ${fig('usage-api-events-source.png', 'Latest events table: the license of an app report 1 and the Source column App or Server 2; license ids hidden', 'Usage API → Overview → Latest events: (1) app reports belong to the license, (2) Source shows App or Server.')}
  ${fig('usage-license-card.png', 'License page AI and usage counter card: App reporting on 1, tokens this month 2, by model 3', 'Licenses → the license → AI &amp; usage counter: (1) whether the app may report, (2) this month\'s tokens with input, output and requests, (3) per model.')}
  <ul>
    <li><strong>Overview</strong>: totals per customer (and per model), the latest events, daily and event CSV exports.</li>
    <li><strong>Monthly statements</strong>: a month closes 48 hours after it ends (the late-events window); its totals are final and signed with the product key.</li>
    <li><strong>Webhooks</strong>: LicenPro tells your server when a day or a month closes, or when usage goes over the hourly cap: <a class="doc-inline-link" href="/webhooks">Webhooks</a>.</li>
    <li>Your server can read the same data with a credential that has <strong>Read reports</strong> (<code>read</code>): <code>GET /api/usage/v1/usage</code>, <code>/events</code>, <code>/statements</code>, <code>/checkpoints</code>, <code>/export</code>.</li>
  </ul>

  <h2>Safety limits</h2>
  <table class="doc-table">
    <thead><tr><th>Setting</th><th>What it does</th></tr></thead>
    <tbody>
      <tr><td>Late events (hours)</td><td>How late an event may arrive; a month closes this long after it ends (default 48).</td></tr>
      <tr><td>Largest count per field</td><td>A bigger value in one event is refused (${said('ValueTooLarge')}).</td></tr>
      <tr><td>Hourly cap per customer</td><td>Usage over it is held for review, never counted silently: release it or discard it in the Overview.</td></tr>
      <tr><td>Allowed models</td><td>Events for other models are refused (${said('UnknownModel')}).</td></tr>
    </tbody>
  </table>

  <h2>Results and messages (app reporting)</h2>
  <table class="doc-table">
    <thead><tr><th>Code</th><th>Meaning</th></tr></thead>
    <tbody>
      <tr><td><code>accepted</code> / <code>duplicate</code></td><td>Counted now / received earlier with the same event id, so not counted again</td></tr>
      <tr><td><code>quarantined</code></td><td>Over the hourly cap, held for your review: <strong>Count it</strong> or <strong>Discard</strong></td></tr>
      <tr><td><code>rejected</code></td><td>This event was refused, for example an unknown model or a value that is too large. <code>result.Success</code> is still true: read <code>result.Rejected</code> and <code>result.Results</code></td></tr>
      <tr><td><code>Unauthorized</code></td><td>The API key is missing or wrong</td></tr>
      <tr><td><code>AppReportingDisabled</code></td><td>${said('This product does not accept usage reported by the app')}</td></tr>
      <tr><td><code>UsageDisabled</code></td><td>The counter is turned off for the product</td></tr>
      <tr><td><code>LicenseInvalid</code> / <code>LicenseExpired</code></td><td>The license is revoked, suspended or expired</td></tr>
      <tr><td><code>ApiKeyNotForProduct</code></td><td>The API key does not belong to the license's product</td></tr>
      <tr><td><code>NetworkError</code>, <code>ServerError</code>, <code>RateLimited</code></td><td>Temporary (<code>IsRetryable</code>): send the same events again</td></tr>
    </tbody>
  </table>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>See also</h2>
    <div class="integration-grid">
      <a href="/credit-based-license#plans" class="integration-card"><i class="ki-outline ki-wallet"></i><h4>Credit-Based license</h4><p>Balances and meter plans</p></a>
      <a href="/sdk/python" class="integration-card"><i class="ki-outline ki-code"></i><h4>Python SDK</h4><p>report_ai_usage and usage</p></a>
      <a href="/changelog" class="integration-card"><i class="ki-outline ki-notepad-edit"></i><h4>Changelog</h4><p>SDK 1.17.0</p></a>
    </div>
  </section>
`;
