import { HOOK_ANOMALY, HOOK_CHECKPOINT, HOOK_CSHARP, HOOK_NODE, HOOK_STATEMENT } from '../webhook-code';

/** Webhooks of the usage counter, the only webhooks LicenPro sends. */
export const HTML = `<header class="help-page-header">
    <h1>Webhooks</h1>
    <p class="lead">
      A webhook is a message LicenPro sends to your server when something happens. Webhooks belong to the
      <a href="/sdk/usage-counter" class="doc-inline-link">usage counter</a> of a product: your server is told when a day or a month of usage closes,
      or when usage goes over your hourly cap.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Only for the usage counter</span>
      <p>There are no webhooks for licenses, activations, sessions or payments. To see those, use the dashboard or the <a href="/api/overview" class="doc-inline-link">REST API</a>.</p>
    </div>
  </div>

  <h2>Add a webhook</h2>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Turn on the usage counter: <strong>Products → your product → Usage API → Settings</strong>, switch on <strong>Count usage for this product</strong>, and click <strong>Save settings</strong>.</li>
    <li>In <strong>Webhooks</strong>, click <strong>Add webhook</strong>.</li>
    <li>Enter the <strong>Address</strong> on your server and choose the <strong>Events</strong> (all are chosen at first), then click <strong>Add webhook</strong>.</li>
    <li>Copy the <strong>Webhook signing secret</strong> (it starts with <code>whsec_</code>). It is shown only once.</li>
    <li>Click <strong>Send test</strong>. The test arrives within about a minute; see the result in <strong>Deliveries</strong>.</li>
  </ol>
  <p>The address must start with <code>https://</code> and be on the public internet. Private and local addresses are refused, and redirects are not followed. A product can have up to 5 webhooks.</p>

  <h2>Events</h2>
  <table class="doc-table">
    <thead><tr><th>Event</th><th>When it is sent</th></tr></thead>
    <tbody>
      <tr><td><code>usage.anomaly</code></td><td>One report took a customer over the <strong>Hourly cap per customer</strong>. It is held for your review, not counted.</td></tr>
      <tr><td><code>checkpoint.created</code></td><td>A day ended (UTC), also a day with no usage. Sent within about an hour after midnight UTC.</td></tr>
      <tr><td><code>statement.closed</code></td><td>A month is final. It closes after the <strong>Late events</strong> time (48 hours at first).</td></tr>
      <tr><td><code>webhook.test</code></td><td>You clicked <strong>Send test</strong>.</td></tr>
    </tbody>
  </table>
  <p>Every message has <code>id</code>, <code>type</code>, <code>createdAt</code> (UTC), <code>productId</code> and <code>data</code>.</p>
  <h3>usage.anomaly</h3>
  ${HOOK_ANOMALY}
  <h3>checkpoint.created</h3>
  ${HOOK_CHECKPOINT}
  <h3>statement.closed</h3>
  ${HOOK_STATEMENT}
  <p><code>data.signature</code> is the signature of <code>data.payload</code> with your product's key (RSA-SHA256, Base64). Keep both as proof of the numbers. For <code>statement.closed</code>, keep <code>data.totalsJson</code> too, exactly as it arrived: the signed text holds its SHA-256.</p>
  <p><code>...</code> in a sample means that we shortened it: real messages have a few more fields.</p>

  <h2>Check the signature</h2>
  <p>Anyone can send a message to your address, so check each one before you trust it. These headers come with every message:</p>
  <table class="doc-table">
    <thead><tr><th>Header</th><th>Value</th></tr></thead>
    <tbody>
      <tr><td><code>X-LP-Webhook-Id</code></td><td>The same as <code>id</code> in the message. It stays the same when the message is sent again.</td></tr>
      <tr><td><code>X-LP-Webhook-Event</code></td><td>The event name.</td></tr>
      <tr><td><code>X-LP-Webhook-Timestamp</code></td><td>The time of sending, in Unix seconds.</td></tr>
      <tr><td><code>X-LP-Webhook-Signature</code></td><td><code>v1=</code> and the signature.</td></tr>
    </tbody>
  </table>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Join the id, the timestamp and the raw body with dots: <code>{id}.{timestamp}.{body}</code>.</li>
    <li>Compute HMAC-SHA256 of it. The key is the whole secret as text, with <code>whsec_</code>.</li>
    <li>Write the result as lower-case hex, put <code>v1=</code> in front, and compare it with the header.</li>
    <li>Refuse a message whose timestamp is more than 5 minutes old.</li>
  </ol>
  <p>Use the body exactly as it arrived. If you read the JSON and write it again, the signature no longer matches.</p>
  <h3>C# (ASP.NET Core)</h3>
  ${HOOK_CSHARP}
  <h3>Node.js</h3>
  ${HOOK_NODE}
  <p>With Express, use <code>express.raw({ type: 'application/json' })</code> on this route, not <code>express.json()</code>.</p>

  <h2>Your answer, and what happens when it fails</h2>
  <ul style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Answer with any <code>2xx</code> within 10 seconds. Save the message first, then do slow work.</li>
    <li>Any other answer is a failed try. LicenPro tries again after 1 minute, 5 minutes, 30 minutes, 2, 6, 12 and 24 hours: 8 tries in all.</li>
    <li>The same message can arrive twice, and messages can arrive in another order. Skip an <code>id</code> you already handled.</li>
    <li>After 50 failed tries in a row the webhook shows <strong>Turned off</strong>. To turn it on again, click <strong>New secret</strong> and put the new secret on your server.</li>
    <li>You can read what you missed: <code>GET /api/usage/v1/checkpoints</code>, <code>/statements/{periodStart}</code> (one month with its totals) and <code>/quarantine</code> (events still waiting for your review). Sign these requests with a credential that has <strong>Read reports</strong>, as shown in <a href="/sdk/usage-counter" class="doc-inline-link">Count AI usage</a>; an API key does not work here.</li>
  </ul>
  <p><strong>New secret</strong> stops the old secret at once, so change your server at the same time.</p>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>See also</h2>
    <div class="integration-grid">
      <a href="/sdk/usage-counter" class="integration-card"><i class="ki-outline ki-chart-simple"></i><h4>Count AI usage</h4><p>Turn on the counter and send usage</p></a>
      <a href="/api/overview" class="integration-card"><i class="ki-outline ki-data"></i><h4>REST API</h4><p>All routes</p></a>
    </div>
  </section>
`;
