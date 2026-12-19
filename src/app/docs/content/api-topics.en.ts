import type { DocTopic } from '../doc-topic.types';

const L = (path: string, label: string) => `<a class="doc-inline-link" href="${path}">${label}</a>`;

/** One route: method badge, path, and a short explanation. */
const EP = (method: 'GET' | 'POST' | 'PUT' | 'DELETE', path: string, html: string) =>
  `<div class="api-endpoint"><div class="endpoint-header"><span class="method ${method.toLowerCase()}">${method}</span><code class="path">${path}</code></div>
      ${html}</div>`;

const HOST = 'https://licenpro.runasp.net';
const API_BASE = `${HOST}/api`;

export const API_TOPICS_EN: Record<string, DocTopic> = {
  'auth-users': {
    title: 'Sign-in & users',
    lead: 'How to sign in to the management routes, and who may call what.',
    body: `
      <p>Base URL: <code>${API_BASE}</code>. Paths are not case-sensitive.</p>
      <h2>Two ways to call the API</h2>
      <ul>
        <li><strong>Your app</strong> sends an <strong>API key</strong> in the <code>X-API-KEY</code> header. It works only on the routes the SDK uses (validate, activate, sessions, credits, trials, updates, moves, app logs, AI usage).</li>
        <li><strong>A person</strong> who uses the dashboard sends a <strong>sign-in token</strong>: <code>Authorization: Bearer &lt;token&gt;</code>. All management routes (products, licenses, institutions) need it. An API key does not work there.</li>
      </ul>
      <h2>Sign-in routes</h2>
      <ul>
        <li><code>POST /api/auth/login</code> — JSON <code>email</code>, <code>password</code>, <code>recaptchaToken</code>. The sign-in page has a reCAPTCHA box, so a script cannot sign in with only an e-mail and a password. Sign-in tokens last 1 hour and refresh tokens 30 days.</li>
        <li><code>POST /api/auth/refresh-token</code> — JSON <code>refreshToken</code>. Returns a new token and a new refresh token. Each refresh token works once: always save the new one.</li>
        <li><code>GET /api/auth/profile</code>, <code>PUT /api/auth/profile</code>, <code>POST /api/auth/change-password</code>, <code>POST /api/auth/logout</code>.</li>
      </ul>
      <h2>Users</h2>
      <ul>
        <li><strong>Product users</strong> — <code>GET</code> and <code>POST /api/Products/{id}/users</code>, <code>PUT .../users/{userId}/access</code>, <code>DELETE .../users/{userId}</code>.</li>
        <li><strong>Institution members and invitations</strong> — see ${L('/api/organizations', 'Institutions API')}.</li>
        <li><strong>Notification preferences</strong> — <code>GET</code> and <code>PUT /api/Notifications/preferences</code>.</li>
        <li><code>/api/Users</code> and <code>/api/roles</code> are for LicenPro staff only.</li>
      </ul>
      <h2>Limits</h2>
      <p>The API allows 100 requests a minute for each IP address, and 6 calls a minute for sign-in and <code>POST /api/Sessions/connect</code> together. Over that it answers <code>429</code> with a <code>Retry-After</code> header.</p>
      <p>${L('/rsa-keys', 'Keys: which one is which')} · ${L('/api/licenses', 'Licenses API')}</p>
    `,
  },
  security: {
    title: 'API keys & security',
    lead: 'Create and revoke API keys, see your own sign-ins, and the key route the SDK uses.',
    body: `
      <p>Prefix: <code>/api/security</code>.</p>
      <h2>API keys (sign-in needed)</h2>
      <ul>
        <li><code>GET /api/security/api-keys</code> — your keys. The full key is never returned again.</li>
        <li><code>POST /api/security/api-keys</code> — <code>name</code>, optional <code>description</code> and <code>expiresOn</code>. The new key is in <code>data.key</code>, only this one time.</li>
        <li><code>POST /api/security/api-keys/{id}/revoke</code> and <code>DELETE /api/security/api-keys/{id}</code> — the key stops working at once.</li>
      </ul>
      <h2>Your own dashboard sign-ins (sign-in needed)</h2>
      <p><code>GET /api/security/sessions</code>, <code>DELETE /api/security/sessions/{id}</code>, <code>DELETE /api/security/sessions</code> (ends all except the current one; add <code>?exceptCurrent=false</code> to end that too). Sessions of your customers' apps are under <code>/api/Sessions</code>.</p>
      <h2>derive-key (no sign-in)</h2>
      <p><code>POST /api/security/derive-key</code> — JSON <code>licenseKey</code> and <code>saltBase64</code> (exactly 16 bytes in Base64). Returns <code>data.derivedKey</code>. The SDK uses it only to open protected files in an older format; you rarely call it yourself.</p>
    `,
  },
  organizations: {
    title: 'Institutions API',
    lead: 'Institutions, members, invitations and their products.',
    body: `
      <p>Prefix: <code>/api/organizations</code>. Every route needs a dashboard sign-in.</p>
      <ul>
        <li><code>GET /api/organizations</code>, <code>GET /api/organizations/{id}</code> — institutions you belong to.</li>
        <li><code>POST /api/organizations</code> — create one. <code>name</code> is required.</li>
        <li><code>POST /api/organizations/{id}/products</code> — assign products. Body: <code>{"productIds":["..."]}</code>. You must own the product and be Owner, Admin or Reseller Admin of the institution. <code>DELETE .../products/{productId}</code> removes one.</li>
        <li><code>POST /api/organizations/{id}/invitations</code> — invite by e-mail (Pro plan). Body: <code>email</code>, <code>role</code> (<code>Member</code>, <code>ProductOwner</code>, <code>Admin</code>, <code>ResellerAdmin</code>; only the Owner can give the last two, and a Product Owner can give only <code>Member</code>), optional <code>customMessage</code>. Also <code>POST .../invitations/{invitationId}/resend</code> and <code>DELETE .../invitations/{invitationId}</code>.</li>
        <li>The invited person signs in and calls <code>GET /api/organizations/my-invitations</code>, then <code>POST /api/organizations/my-invitations/{invitationId}/accept</code> or <code>/decline</code>.</li>
        <li><code>GET /api/organizations/{id}/members</code>, <code>PUT .../members/{memberId}/role</code>, <code>DELETE .../members/{memberId}</code>.</li>
      </ul>
      <p>${L('/guides/platform/organizations', 'Institutions guide')}</p>
    `,
  },
  catalog: {
    title: 'Products, releases, features & entitlements',
    lead: 'Everything you define before issuing a license.',
    body: `
      <p>Every route needs a dashboard sign-in.</p>
      <h2>Products &amp; RSA keys</h2>
      <ul>
        <li><code>GET /api/Products</code>; <code>POST /api/Products</code> as <code>multipart/form-data</code> (<code>name</code> required, <code>initialVersion</code>).</li>
        <li><code>GET /api/Products/{id}/keys/status</code> — <code>hasKeys</code> and <code>keysGeneratedOn</code>.</li>
        <li><code>GET /api/Products/{id}/keys/public</code> — JSON with <code>publicKey</code> (PEM) and <code>publicKeyBase64</code>; <code>.../public/download</code> gives a file. Only the product owner can read it. Build the key into your app: the app does not download it.</li>
        <li><code>POST /api/Products/{id}/keys/generate</code> — makes the key pair (product owner only). A new product already has one, and a product that has keys gets <code>400</code>: to replace them, open a support ticket (${L('/rsa-keys#replace-keys', 'Replacing the keys')}).</li>
      </ul>
      <h2>Releases</h2>
      <p><code>GET /api/software-releases/product/{productId}</code>, <code>POST /api/software-releases</code> (<code>productId</code>, <code>versionNumber</code>), <code>POST /api/software-releases/{id}/publish</code>.</p>
      <h2>Features &amp; entitlement sets</h2>
      <p><code>GET /api/Features/product/{productId}</code>, <code>POST /api/Features</code> (<code>name</code>, <code>productId</code>), <code>PUT</code> and <code>DELETE /api/Features/{id}</code>.</p>
      <p><code>GET /api/entitlement-sets?productId=</code>, <code>POST /api/entitlement-sets</code> (<code>name</code>, <code>productId</code>, <code>featureIds</code>), <code>PUT</code> and <code>DELETE /api/entitlement-sets/{id}</code>.</p>
      <p>${L('/guides/platform/products', 'Products guide')} · ${L('/rsa-keys', 'RSA keys')} · ${L('/guides/platform/features-entitlements', 'Features &amp; entitlements')}</p>
    `,
  },
  licenses: {
    title: 'Licenses API',
    lead: 'Validate a license from an app with an API key, and manage licenses with a dashboard sign-in.',
    body: `
      <div class="help-callout info"><i class="ki-outline ki-key"></i><div>
        <span class="callout-title">API key</span>
        <p>The validate routes need <code>X-API-KEY: &lt;your API key&gt;</code> (the older form <code>Authorization: X-API-KEY &lt;key&gt;</code> also works). Create the key in Settings → API keys. It must belong to an account that manages the license's product; otherwise the answer is <code>403 ApiKeyNotForProduct</code>.</p>
      </div></div>
      <p>Prefix: <code>/api/Licenses</code>. Example: <code>${HOST}/api/Licenses/validate</code>. The SDK calls the first group for you.</p>

      <h2>From your app</h2>
      ${EP('POST', '/api/Licenses/validate', `<p>Checks a license online. Needs <code>X-API-KEY</code>. <code>multipart/form-data</code> with <code>licenseKey</code> and <code>validationParams</code>, a JSON object sent as text. Its names are case-sensitive and every value is text: <code>{"HardwareId":"...","IssuedTo":"...","UserName":"...","DeviceName":"..."}</code>. Node-Locked needs <code>HardwareId</code> and <code>IssuedTo</code>; an online Perpetual license with a customer needs <code>UserName</code>.</p>
      <p>Success is <code>200</code> with <code>data.isValid</code>, <code>status</code>, <code>type</code> and <code>expiresOn</code>. A refusal has an <code>errorCode</code>: <code>404 LicenseNotFound</code>; <code>403 DeviceBlocked</code>, <code>HardwareMismatch</code>, <code>CredentialMismatch</code>; <code>400 LicenseExpired</code>, <code>LicenseInvalid</code> (revoked), <code>BindingPending</code>, <code>BindingRejected</code>, and others.</p>
      <p>This call does not take a Floating or Concurrent seat; <code>POST /api/Activations</code> and <code>POST /api/Sessions/connect</code> do. But the first call for a Node-Locked license or a trial <strong>ties the license to the <code>HardwareId</code> you send</strong>, so never test with a made-up one.</p>`)}
      ${EP('GET', '/api/Licenses/validate/{licenseKey}', `<p>Quick check with <code>X-API-KEY</code>. It answers <code>200</code> for a refused license too: read <code>data.isValid</code> and <code>data.message</code>. It cannot check a device or a customer, so do not use it for Node-Locked licenses or for an online Perpetual license with a customer: they are always refused.</p>`)}
      ${EP('GET', '/api/Licenses/status/{licenseKey}', `<p>No sign-in and no API key: the license key is enough. Always <code>200</code>. Read <code>data.isValid</code>, not only <code>data.status</code>. An unknown key gives <code>data: null</code>; a blocked device (optional <code>?hardwareId=</code>) gives <code>data.status: "DeviceBlocked"</code>.</p>`)}
      ${EP('POST', '/api/Licenses/refresh/{licenseKey}', `<p>The same answer as the status route. It does not make a new license file or change the license.</p>`)}
      ${EP('GET', '/api/Licenses/{licenseKey}/activations', `<p>The devices that use this license key. No sign-in.</p>`)}

      <h2>From the dashboard (sign-in needed)</h2>
      ${EP('GET', '/api/Licenses', `<p>Licenses of the products you manage, in pages. Query: <code>pageNumber</code>, <code>pageSize</code>, <code>search</code>, <code>status</code> (0 Valid, 1 Revoked, 2 Expired, 3 Invalid) and <code>type</code> (0 Perpetual, 1 Concurrent, 2 Node-Locked, 3 Subscription, 4 Floating, 5 Trial, 6 Credit-Based, 7 Usage-Based). Use the numbers.</p>`)}
      ${EP('GET', '/api/Licenses/{id}', `<p>One license by its id.</p>`)}
      ${EP('POST', '/api/Licenses', `<p>Create a license. JSON body:</p>
      <ul>
        <li><code>name</code> and <code>type</code>: <code>Perpetual</code>, <code>Trial</code>, <code>Subscription</code>, <code>NodeLocked</code>, <code>Floating</code>, <code>Concurrent</code>, <code>MeteredToken</code> (Credit-Based) or <code>MeteredCount</code> (Usage-Based). All types except Perpetual and Trial need the Pro plan.</li>
        <li><code>issuedTo</code> — the customer. Required, except for Perpetual. For NodeLocked it must be a user of the product, or someone who already has a license for it, with access to one of the chosen releases. It cannot be the product owner.</li>
        <li>Releases: <code>softwareReleaseId</code> or <code>softwareReleaseIds</code>, or <code>accessAllReleasedProductVersions: true</code> with <code>productId</code>.</li>
        <li><code>maxActiveUsersCount</code> — required for Floating and Concurrent. For Perpetual (1 if you leave it out), Trial and Subscription it is the device limit.</li>
        <li><code>initialMeterBalance</code> or <code>meterPlanId</code> — required for the two metered types.</li>
        <li>Optional: <code>expirationDate</code>, <code>subscriptionDuration</code> or <code>trialPeriod</code> (days), <code>hardwareBindingMode</code> (<code>AutoBind</code> or <code>AdminApproval</code>), <code>requiresOnlineValidation</code>, <code>entitlementSetIds</code>, <code>notes</code>.</li>
      </ul>
      <p>The new <code>licenseId</code> and <code>licenseKey</code> are in <code>data</code>. <code>409 ProductKeysMissing</code> means the product has no RSA keys yet.</p>`)}
      ${EP('PUT', '/api/Licenses/{id}', `<p>Change a license. <code>DELETE</code> on the same path deletes it.</p>`)}
      ${EP('POST', '/api/Licenses/{id}/extend', `<p>Renew a Subscription. Body: <code>additionalDays</code> or <code>newExpiryUtc</code>.</p>`)}
      ${EP('POST', '/api/Licenses/{id}/revoke', `<p>Revoke a license.</p>`)}
      ${EP('GET', '/api/Licenses/{id}/download', `<p>The signed license file, as bytes. For people who manage the license and for the customer it is issued to. <code>POST /api/Licenses/{id}/generate-file</code> gives the same file.</p>`)}
      ${EP('GET', '/api/Licenses/pending-bindings', `<p>Node-Locked devices waiting for your approval. Then <code>POST /api/Licenses/{id}/confirm-binding</code>, <code>/reject-binding</code> or <code>/reset-binding</code>.</p>`)}
      ${EP('GET', '/api/Licenses/{id}/access-attempts', `<p>For people who manage the license. Lists devices that were refused because the license belongs to another device (Node-Locked, and trials used on another device), with both hardware IDs, the IP address and the number of tries. <code>POST .../access-attempts/{attemptId}/acknowledge</code> marks one as reviewed.</p>`)}
      ${EP('GET', '/api/Licenses/my-licenses', `<p>Licenses issued to the e-mail of the signed-in user.</p>`)}
      <p>${L('/guides/platform/licenses', 'Vendor licenses guide')} · ${L('/sdk/license-client', 'SDK LicenseClient')}</p>
    `,
  },
  'activations-sessions': {
    title: 'Activations & sessions',
    lead: 'Which devices use a license, and which apps are running now.',
    body: `
      <ul>
        <li><strong>Activation</strong> — one device uses the license. Activations count the seats of every type except Floating and the two metered types. <strong>Concurrent</strong> seats are activations too.</li>
        <li><strong>Session</strong> — the app is running now. Sessions count the seats of <strong>Floating</strong> licenses.</li>
      </ul>
      <h2>From your app (API key)</h2>
      <p>The SDK does this for you.</p>
      <ul>
        <li><code>POST /api/Activations</code> — <code>licenseKey</code>, <code>deviceName</code> and <code>hardwareId</code> (all required). A Node-Locked license also needs <code>userName</code>: the customer it is issued to. <code>201</code> when done; <code>403 MaxActivationsReached</code> when no seat is free. <code>DELETE /api/Activations/current?licenseKey=&amp;hardwareId=</code> frees the seat.</li>
        <li><code>POST /api/Sessions/connect</code> — <code>licenseKey</code>, <code>hardwareId</code>, <code>userName</code>, <code>deviceName</code>. Returns <code>accessToken</code>, <code>sessionToken</code> and <code>heartbeatIntervalSeconds</code>. <code>403 MaxConcurrentSessionsReached</code> when all seats are used. Save <code>sessionToken</code> and send it when you connect again: after a crash the old session is still open, and connecting without its token gives <code>401</code>.</li>
        <li><code>POST /api/Sessions/heartbeat</code> and <code>POST /api/Sessions/disconnect</code> — <code>licenseKey</code>, <code>hardwareId</code>, <code>sessionToken</code>, with <code>X-API-KEY</code> <strong>and</strong> <code>Authorization: Bearer &lt;accessToken&gt;</code>. Each heartbeat returns a new <code>accessToken</code>; use it next time. <code>404</code> means: connect again. Also read <code>licenseValid</code>: when it is <code>false</code>, stop the app, even if the status is <code>200</code>.</li>
      </ul>
      <h2>From the dashboard (sign-in needed)</h2>
      <ul>
        <li><code>GET /api/Activations/license/{licenseId}</code>, <code>POST /api/Activations/{id}/deactivate</code>, <code>/block</code>, <code>/unblock</code>.</li>
        <li><code>GET /api/Sessions/license/{licenseId}</code>, <code>POST /api/Sessions/force-disconnect/{sessionId}</code>.</li>
      </ul>
      <p>${L('/guides/platform/activations', 'Activations guide')} · ${L('/guides/platform/sessions', 'Sessions guide')} · ${L('/sessions-activations', 'Sessions &amp; activations')} · ${L('/sdk/activation-session', 'SDK managers')}</p>
    `,
  },
  metering: {
    title: 'Metering (credit-based & usage-based)',
    lead: 'Consume, balance, ledger, grants and per-feature pricing for metered licenses.',
    body: `
      <p>Prefix: <code>/api/meter</code>. These routes back the two metered license types — <strong>Credit-Based</strong> (<code>MeteredToken</code>) and <strong>Usage-Based</strong> (<code>MeteredCount</code>). The balance is <strong>only</strong> read and deducted here: validation, activation and session connect never look at it, so a metered license activates even at zero balance.</p>

      <h2>From your app (API key)</h2>
      <p>Called by the SDK on the customer's machine with <code>X-API-KEY</code>. The API key's account must manage the license's product; otherwise the answer is <code>403 ProductAccessDenied</code>.</p>
      ${EP('POST', '/api/meter/consume', `<p>Deducts from the balance. Body: <code>licenseKey</code>, <code>featureName</code>, <code>idempotencyKey</code>, optional <code>quantity</code> (default 1), <code>hardwareId</code>, <code>activationId</code>. <code>hardwareId</code> is needed when the product accepts only activated devices (otherwise <code>403 DeviceNotActivated</code>). Credit-Based deducts <code>TokenCost × quantity</code>; Usage-Based deducts <code>quantity</code>. <strong><code>idempotencyKey</code> is required</strong>: the server charges the same key at most once and answers every later call with <code>idempotentReplay: true</code>, so a retry after a timeout is safe. Using the key again for a different feature, quantity or device returns <code>IdempotencyConflict</code> (409).</p>`)}
      ${EP('GET', '/api/meter/balance', `<p>Current balance for one license key, without deducting. The key goes in the <code>X-License-Key</code> header, so it stays out of URLs and logs; the older <code>?licenseKey=</code> query still works. Returns <code>balance</code>, <code>meteringMode</code>, <code>lowBalanceThreshold</code> and <code>balanceUnitLabel</code>.</p>`)}

      <h2>From the dashboard (sign-in needed)</h2>
      <p>Each route checks that you manage the license's product.</p>
      ${EP('GET', '/api/meter/balance/{licenseId}', `<p>Balance of a license by its id.</p>`)}
      ${EP('GET', '/api/meter/ledger/{licenseId}', `<p>History in pages (<code>pageNumber</code>, <code>pageSize</code>). Entry types: <strong>InitialGrant</strong>, <strong>Consume</strong> (negative), <strong>AdminGrant</strong>, <strong>Adjust</strong>, <strong>AllowanceGrant</strong> (new plan period), <strong>Rollover</strong> (carried to the next period) and <strong>Expire</strong> (unused credits ended).</p>`)}
      ${EP('POST', '/api/meter/grant', `<p>Adds balance. Needs <code>licenseId</code>, a positive <code>amount</code> and a <code>reason</code>. Optional: <code>expiresAt</code>, and <code>externalReference</code> (invoice, PO), which makes a repeated grant safe. There is no payment gateway: you add credits yourself.</p>`)}
      ${EP('POST', '/api/meter/adjust', `<p>Correction or refund. A negative <code>amount</code> takes credits away, a positive one adds them. Needs <code>licenseId</code> and <code>reason</code>. It cannot push the balance below zero.</p>`)}
      ${EP('PUT', '/api/meter/balance/{licenseId}/threshold', `<p>Sets <code>lowBalanceThreshold</code>, used for <code>IsLowBalance</code> in the SDK and for the dashboard alerts.</p>`)}
      ${EP('GET', '/api/meter/reconcile/{licenseId}', `<p>Adds up the history again and says whether it agrees with the balance. Read-only.</p>`)}
      ${EP('GET', '/api/meter/products/{productId}/pricing', `<p>The credit price of each feature of a product.</p>`)}
      ${EP('PUT', '/api/meter/features/{featureId}/pricing', `<p>Sets <code>TokenCost</code> for one feature (Credit-Based only; more than zero). The old price stays in the history. Usage-Based ignores prices. The product's <strong>Features</strong> page edits this too.</p>`)}

      <h2>Error codes</h2>
      <p>A refused consume has its code in <code>data.errorCode</code> (the top-level <code>errorCode</code> is empty), together with the HTTP status. <code>GET /api/meter/balance</code> gives only the HTTP status and a message. The full table, with the codes that are safe to retry, is on the ${L('/credit-based-license', 'Credit-Based')} and ${L('/usage-based-license', 'Usage-Based')} pages.</p>
      <p>${L('/credit-based-license', 'Credit-Based licenses')} · ${L('/usage-based-license', 'Usage-Based licenses')} · ${L('/sdk/features-usage', 'SDK metering')}</p>
    `,
  },
  'trials-transfers': {
    title: 'Trials & moves to a new device',
    lead: 'Start and extend trials, and move a Node-Locked license to another device.',
    body: `
      <h2>Trials</h2>
      <ul>
        <li>From your app (<code>X-API-KEY</code>): <code>GET /api/Trials/eligibility/{releaseId}?hardwareId=</code>; <code>POST /api/Trials/device-start</code> (<code>releaseId</code>, <code>hardwareId</code>) returns <code>licenseKey</code> and <code>licenseFileBase64</code>, once per device and release, when <strong>Self-service trials</strong> is on for the product; <code>POST /api/Trials/request-extension</code> (<code>hardwareId</code> and one of <code>trialId</code>, <code>releaseId</code> or <code>licenseKey</code>; optional <code>requestedDays</code>).</li>
        <li>From the dashboard (sign-in): <code>GET /api/Trials</code>, <code>POST /api/Trials</code> (<code>name</code>, <code>softwareReleaseId</code>, <code>durationDays</code> 1–365), <code>POST /api/Trials/{id}/extend</code> (<code>additionalDays</code>), <code>/end</code>, <code>/convert</code>, and <code>POST /api/Trials/extension-requests/{requestId}/review</code>.</li>
      </ul>
      <h2>Move a Node-Locked license to a new device</h2>
      <ol style="margin-left:1.25rem;">
        <li>Old device: <code>POST /api/Transfers/request</code> (<code>licenseKey</code>, <code>currentHardwareId</code>) returns a <code>transferCode</code>, valid for 24 hours.</li>
        <li>New device: <code>POST /api/Transfers/complete</code> (<code>transferCode</code>, <code>newHardwareId</code>) answers <code>409</code> with <code>awaitingApproval: true</code>.</li>
        <li>You approve: <code>POST /api/Transfers/{transferId}/approve</code> (or <code>/reject</code>) within 7 days. <code>GET /api/Transfers/license/{licenseId}</code> lists the moves of a license with their ids.</li>
        <li>New device: the same <code>complete</code> call now succeeds and returns the new license file in <code>licenseData</code> (Base64).</li>
      </ol>
      <p>Steps 1, 2 and 4 use <code>X-API-KEY</code>; step 3 needs a sign-in. Each license can move up to 3 times a year, with 30 days between moves.</p>
      <p>${L('/guides/platform/trials', 'Trials guide')} · ${L('/trial-license', 'Trial license')} · ${L('/sdk/move-license', 'Move a license with the SDK')}</p>
    `,
  },
  telemetry: {
    title: 'Statistics, logs & notifications',
    lead: 'Numbers for your products, the audit log, app logs and your notifications.',
    body: `
      <ul>
        <li><code>/api/Statistics</code> — numbers for the products you manage: <code>GET /dashboard</code>, <code>/licenses-by-status</code>, <code>/activations</code>, <code>/product/{productId}</code> (product owner only), <code>/meter-usage</code>, and <code>/export/{type}</code> (CSV; <code>licenses</code>, <code>activations</code> or <code>trials</code>).</li>
        <li><code>POST /api/Analytics/export</code> — download a report: <code>reportType</code>, <code>format</code>, <code>dateRange</code>, <code>organizationId</code>. The other number routes under <code>/api/Analytics</code> are for LicenPro staff.</li>
        <li><code>GET /api/audit-logs</code> — who did what. Filters: <code>action</code>, <code>productId</code>, <code>startDate</code>, <code>endDate</code>. Pro plan.</li>
        <li><code>POST /api/sdk/logs</code> with <code>X-API-KEY</code> — your app sends one log line (<code>level</code>, <code>message</code>, <code>exception</code>, <code>app</code>, <code>device</code>). <code>GET /api/sdk/logs</code> with a sign-in — read the logs sent with your own keys.</li>
        <li><code>GET /api/Notifications</code>, <code>GET /api/Notifications/unread/count</code>, <code>POST /api/Notifications/{id}/read</code>, <code>POST /api/Notifications/read-all</code> — your dashboard notifications.</li>
      </ul>
      <p>All of them need a dashboard sign-in, except <code>POST /api/sdk/logs</code>.</p>
      <p>${L('/guides/platform/analytics', 'Analytics guide')}</p>
    `,
  },
  storage: {
    title: 'Storage APIs',
    lead: 'Where your release files are kept.',
    body: `
      <p>Four groups of routes, one for each place. All need a dashboard sign-in.</p>
      <ul>
        <li><code>/api/storage/google-drive/...</code> — Google Drive with LicenPro's own app: <code>connect-url</code> (optional <code>returnUrl</code>, a dashboard path) returns Google's consent URL, <code>callback</code> takes <code>code</code> and the signed <code>state</code>; then <code>status</code>, <code>folders</code>, <code>files</code>, <code>upload</code>, <code>disconnect</code>. Scopes: <code>drive.file</code> (only the files LicenPro creates) and the account's e-mail address. Pro plan.</li>
        <li><code>/api/storage/onedrive/...</code> — OneDrive with LicenPro's own Microsoft app (any personal or work/school account): <code>connect-url</code> (optional <code>returnUrl</code>, a dashboard path) returns Microsoft's consent URL, <code>callback</code> takes <code>code</code> and the signed <code>state</code> and creates the <code>LicenPro</code> folder; then <code>config</code>, <code>test</code>, <code>folders</code>, <code>files</code>, <code>upload</code>, <code>disconnect</code>. Scopes <code>Files.ReadWrite User.Read offline_access</code>. Pro plan.</li>
        <li><code>/api/storage/s3/...</code> — any S3-compatible bucket (Amazon S3, Cloudflare R2, Backblaze B2, Wasabi, MinIO…): <code>config</code>, <code>test</code>, <code>folders</code>, <code>files</code>, <code>upload</code>, <code>disconnect</code>. Pro plan.</li>
        <li><code>/api/storage/custom-server/...</code> — your own server by SFTP, FTP, FTPS or WebDAV (http/https): <code>config</code>, <code>test</code>, <code>folders</code>, <code>files</code>, <code>upload</code>, <code>disconnect</code>. Every plan.</li>
      </ul>
      <p>Methods: <code>connect-url</code>, <code>status</code>, <code>config</code>, <code>test</code>, <code>folders</code> and <code>files</code> are <code>GET</code>; <code>callback</code>, <code>upload</code> and <code>disconnect</code> are <code>POST</code>. To save <code>config</code>, use <code>PUT</code> for OneDrive and <code>POST</code> for S3 and your own server.</p>
      <p>All four list folders and files and accept uploads up to 500 MB. Only Google Drive has a route to delete a file: <code>DELETE /api/storage/google-drive/files/{fileId}</code>.</p>
      <p>${L('/guides/platform/storage', 'Storage guide')}</p>
    `,
  },
  'sdk-host': {
    title: 'Update routes for apps',
    lead: 'How a customer app finds and downloads a new version.',
    body: `
      <p>Customer apps check for updates with <code>/api/Updates</code>. The SDK calls these routes for you.</p>
      <ul>
        <li><code>GET /api/Updates/check</code> — is there a newer version for this license? Headers <code>X-License-Key</code> and <code>X-Current-Version</code> (required), <code>X-Product-Id</code>, <code>X-Release-Channel</code> (optional). <code>X-Hardware-Id</code> is required for a Node-Locked license. Send <code>X-API-KEY</code> too, to get the exact reason when the license is refused.</li>
        <li><code>GET /api/Updates/entitled-download</code> — the newest version this license may download. Header <code>X-License-Key</code>.</li>
        <li><code>GET /api/Updates/download/{releaseId}</code> — the update package (zip). Needs <code>X-API-KEY</code> and <code>X-License-Key</code>, and <code>X-Hardware-Id</code> for a Node-Locked license.</li>
      </ul>
      <p>SDK settings live in your app (<code>licenpro.settings.json</code> or <code>SdkConfiguration.Initialize</code>). No API route sends settings to your app.</p>
      <p>${L('/sdk/auto-updates', 'Add one-click updates')} · ${L('/sdk/updates-logging', 'Auto updater &amp; logging')} · ${L('/sdk/configuration', 'Configuration')}</p>
    `,
  },
  billing: {
    title: 'Your LicenPro plan',
    lead: 'Routes about your own LicenPro subscription and payments.',
    body: `
      <p>These routes are about <strong>your own LicenPro plan</strong>. They do not bill your customers. All need your dashboard sign-in and act only on your account.</p>
      <ul>
        <li><code>GET /api/subscriptions</code> — your plan, limits and usage. <code>GET /api/subscriptions/limits</code> — only the limits.</li>
        <li><code>POST /api/payments/checkout</code> — start the Pro checkout. <code>GET /api/payments/history</code> — your payments.</li>
        <li><code>POST /api/subscriptions/cancel</code>, <code>POST /api/subscriptions/resume-cancel</code>, <code>PUT /api/subscriptions/auto-renew</code> (<code>enabled</code>: turns renewal reminders on or off; nothing is charged automatically).</li>
      </ul>
    `,
  },
  admin: {
    title: 'Support tickets',
    lead: 'Ask LicenPro support from your own tools.',
    body: `
      <p><code>/api/Tickets</code> is open to every signed-in user. It is for questions to LicenPro support.</p>
      <ul>
        <li><code>GET /api/Tickets</code> — your tickets.</li>
        <li><code>POST /api/Tickets</code> — <code>multipart/form-data</code>: <code>title</code>, <code>description</code>, <code>category</code> (<code>general</code>, <code>bug</code>, <code>billing</code>, <code>activation</code>, <code>license</code>, <code>feature-request</code>, <code>account</code>, <code>security</code> or <code>other</code>), <code>priority</code> (<code>low</code>, <code>medium</code>, <code>high</code> or <code>critical</code>).</li>
        <li><code>POST /api/Tickets/{id}/messages</code> — add a message (<code>message</code>).</li>
      </ul>
      <p><code>/api/Admin</code>, <code>/api/Jobs</code>, <code>/api/Settings</code> and <code>/api/Email</code> are for LicenPro staff. A vendor account gets <code>403</code>.</p>
    `,
  },
};

export function getApiTopicEn(slug: string): DocTopic | null {
  return API_TOPICS_EN[slug] ?? null;
}
