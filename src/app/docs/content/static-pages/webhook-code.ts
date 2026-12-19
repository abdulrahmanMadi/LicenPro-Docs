/** Code and payload samples of the Webhooks page: one copy for the three languages. Checked against UsageSigning.WebhookSignature. */

const code = (text: string): string => `<pre><code>${text}</code></pre>`;

export const HOOK_ANOMALY = code(`{
  "id": "739bf847-d693-4849-98f7-26bc77b32e35",
  "type": "usage.anomaly",
  "createdAt": "2026-12-16T09:30:12.544Z",
  "productId": "5f0c...",
  "data": {
    "eventId": "resp_01J9Z8",
    "subject": "customer-123",
    "units": 1550,
    "reason": "Over the hourly cap of 1000 units for this subject",
    "occurredAt": "2026-12-16T09:30:11.204Z"
  }
}`);

export const HOOK_CHECKPOINT = code(`{
  "id": "...", "type": "checkpoint.created", "createdAt": "2026-12-16T00:41:03.1Z", "productId": "5f0c...",
  "data": {
    "day": "2026-12-15T00:00:00", "eventsThatDay": 318,
    "lastSequence": 4210, "lastHash": "9b1f...",
    "payload": "LP-USAGE-CHECKPOINT-V1|...", "signature": "..."
  }
}`);

export const HOOK_STATEMENT = code(`{
  "id": "...", "type": "statement.closed", "createdAt": "2027-01-03T00:20:44.9Z", "productId": "5f0c...",
  "data": {
    "periodStart": "2026-12-01T00:00:00Z", "periodEnd": "2027-01-01T00:00:00Z", ...
    "totalsJson": "[...]",
    "totals": [ { "subject": "customer-123", "model": "gpt-4o-mini", "eventCount": 412,
                  "inputTokens": 512000, "outputTokens": 98000, "units": 610000 } ],
    "payload": "LP-USAGE-STATEMENT-V1|...", "signature": "..."
  }
}`);

export const HOOK_CSHARP = code(`using System.Globalization;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

var app = WebApplication.CreateBuilder(args).Build();
var secret = Environment.GetEnvironmentVariable("LICENPRO_WEBHOOK_SECRET")!;

app.MapPost("/licenpro/usage", async (HttpRequest request) =&gt;
{
    using var buffer = new MemoryStream();
    await request.Body.CopyToAsync(buffer);
    var body = buffer.ToArray();   // the raw bytes, before any JSON parsing

    var id = request.Headers["X-LP-Webhook-Id"].ToString();
    var timestamp = request.Headers["X-LP-Webhook-Timestamp"].ToString();
    var signature = request.Headers["X-LP-Webhook-Signature"].ToString();

    if (!long.TryParse(timestamp, NumberStyles.None, CultureInfo.InvariantCulture, out var sent)
        || Math.Abs(DateTimeOffset.UtcNow.ToUnixTimeSeconds() - sent) &gt; 300)
        return Results.Unauthorized();

    byte[] signed = [.. Encoding.UTF8.GetBytes($"{id}.{timestamp}."), .. body];
    var expected = "v1=" + Convert.ToHexString(
        HMACSHA256.HashData(Encoding.UTF8.GetBytes(secret), signed)).ToLowerInvariant();
    if (!CryptographicOperations.FixedTimeEquals(
            Encoding.ASCII.GetBytes(expected), Encoding.ASCII.GetBytes(signature)))
        return Results.Unauthorized();

    using var json = JsonDocument.Parse(body);
    var type = json.RootElement.GetProperty("type").GetString();
    // Skip the id if you already handled it, save the event, then do the work in the background.
    return Results.Ok();
});

app.Run();`);

export const HOOK_NODE = code(`import http from 'node:http';
import { createHmac, timingSafeEqual } from 'node:crypto';

const secret = process.env.LICENPRO_WEBHOOK_SECRET;

http.createServer((req, res) =&gt; {
  const chunks = [];
  req.on('data', (c) =&gt; chunks.push(c));
  req.on('end', () =&gt; {
    const body = Buffer.concat(chunks);   // the raw bytes, before any JSON parsing
    const id = req.headers['x-lp-webhook-id'] ?? '';
    const timestamp = req.headers['x-lp-webhook-timestamp'] ?? '';
    const signature = Buffer.from(req.headers['x-lp-webhook-signature'] ?? '');

    const fresh = /^\\d+$/.test(timestamp) &amp;&amp; Math.abs(Date.now() / 1000 - Number(timestamp)) &lt;= 300;
    const expected = Buffer.from('v1=' + createHmac('sha256', secret)
      .update(id + '.' + timestamp + '.').update(body).digest('hex'));
    const valid = fresh &amp;&amp; signature.length === expected.length &amp;&amp; timingSafeEqual(signature, expected);
    if (req.method !== 'POST' || !valid) { res.writeHead(401).end(); return; }

    const event = JSON.parse(body.toString('utf8'));
    // Skip event.id if you already handled it, save the event, then do the work in the background.
    res.writeHead(200).end();
  });
}).listen(3000);`);
