import type { DocTopic } from '../doc-topic.types';

const link = (path: string, label: string) =>
  `<a class="doc-inline-link" href="${path}">${label}</a>`;

/** Dashboard screenshot with lightbox (full-resolution asset, no compression). */
const screenshot = (file: string, alt: string) =>
  `<figure class="doc-figure doc-figure-card">
    <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/${file}" data-doc-image-alt="${alt}" aria-label="View screenshot full size">
      <img src="assets/docs/${file}" alt="${alt}" loading="lazy" decoding="async" />
    </button>
    <figcaption class="doc-figure-caption">Click image to open full-resolution preview.</figcaption>
  </figure>`;

const HOST = 'https://licenpro.runasp.net';

export const PLATFORM_GUIDES_EN: Record<string, DocTopic> = {
  overview: {
    title: 'System overview',
    lead: 'How the LicenPro dashboard, hosted REST API, and client SDKs fit together—from first product setup through runtime validation in your shipped application. SDK guides exist today for .NET, VB.NET and Python (pip install licenpro); Java and C++ are in preview.',
    body: `
      <figure class="doc-figure doc-figure--hero doc-figure-card">
        <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/overview1.png" data-doc-image-alt="LicenPro workflow: Dashboard for vendor setup, REST API for runtime operations, and client SDKs in customer applications" aria-label="View workflow diagram full size">
          <img src="assets/docs/overview1.png" alt="LicenPro workflow: Dashboard for vendor setup, REST API for runtime operations, and client SDKs in customer applications" loading="lazy" decoding="async" />
        </button>
        <figcaption class="doc-figure-caption">Click image to open full-resolution preview.</figcaption>
      </figure>
      <div class="help-callout info help-callout--plain"><i class="ki-outline ki-information" aria-hidden="true"></i><div>
        <span class="callout-title">Three surfaces</span>
        <p><strong>Dashboard</strong> (JWT) is where vendors define products, releases, keys, and licenses.
        The <strong>REST API</strong> is the automation and runtime boundary for validation, activations, sessions, and telemetry.
        <strong>Client SDKs</strong> ship inside your app and verify signed license material using the product public key. SDKs are available for <strong>.NET</strong>, <strong>VB.NET</strong> and <strong>Python</strong> (<code>pip install licenpro</code>); Java and C++ are in preview. Any other language can call the REST API.</p>
      </div></div>
      <div class="help-callout info help-callout--plain"><i class="ki-outline ki-key" aria-hidden="true"></i><div>
        <span class="callout-title">Credentials at a glance</span>
        <p><strong>Sign-in token (JWT)</strong> — for people who use the dashboard. All management routes (institutions, products, licenses) need it: <code>Authorization: Bearer &lt;token&gt;</code>. Never put it in a customer app.</p>
        <p><strong>API key</strong> — for your app. Create it in <strong>Settings → API keys</strong>; one key works for all the products your account manages. The SDK sends it as <code>X-API-KEY</code>. It works only on the routes the SDK uses, such as <code>POST /api/Licenses/validate</code>. ${link('/quick-start#api-key', 'Where to put it')}.</p>
        <p><strong>Public key</strong> — one per product, built into your app to check license files. <strong>Private key</strong> — stays on the LicenPro server and signs the files.</p>
      </div></div>
      <p>Hosted API base (cloud): <code>${HOST}/api</code>. Route-by-route summaries: ${link('/api/overview', 'REST API overview')}.</p>

      <h2>Who does what</h2>
      <figure class="doc-figure doc-figure--hero doc-figure-card">
        <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/platform-overview-who-does-what.png" data-doc-image-alt="Who does what: vendor operators in the dashboard, integrators and automation from CI and billing, and customer applications with SDK or HTTPS—all via the LicenPro REST API" aria-label="View who does what diagram full size">
          <img src="assets/docs/platform-overview-who-does-what.png" alt="Who does what: vendor operators in the dashboard, integrators and automation from CI and billing, and customer applications with SDK or HTTPS—all via the LicenPro REST API" loading="lazy" decoding="async" />
        </button>
        <figcaption class="doc-figure-caption">Click image to open full-resolution preview.</figcaption>
      </figure>
      <ul style="margin-left:1.25rem;">
        <li><strong>Vendor operators</strong> — the people in your institution who use the dashboard to create products, releases and licenses.</li>
        <li><strong>Integrators</strong> — call the management routes from internal tools with a dashboard sign-in token. An API key does not work on those routes.</li>
        <li><strong>Customer applications</strong> — use the SDK (.NET, VB.NET, Python) or call the REST API; verify <code>license.bin</code> offline with the public key and optionally refresh state online against <code>${HOST}/api</code>.</li>
      </ul>

      <h2>Phase 1 — Configure (dashboard)</h2>
      <p>This is the left side of the diagram: everything you do before a customer machine ever runs your app.</p>
      <ol style="margin-left:1.25rem;">
        <li><strong>Institution</strong> (optional) — for a team: its members, invitations, and products.</li>
        <li><strong>Product</strong> — anchor for signing keys, releases, entitlements, and every issued license.</li>
        <li><strong>Releases</strong> — version lines so licenses and update checks target a specific build or channel.</li>
        <li><strong>Features &amp; entitlement sets</strong> — optional packaging of capabilities into SKUs you assign to licenses.</li>
        <li><strong>RSA keys</strong> — created with the product; copy the public key into your app.</li>
        <li><strong>API key</strong> — create it in <strong>Settings → API keys</strong> and put it beside your app (${link('/quick-start#api-key', 'how')}).</li>
        <li><strong>Licenses</strong> — choose model (perpetual, trial, subscription, floating, concurrent, node-locked, credit-based, usage-based, …), set limits, export <code>license.bin</code> and the license key.</li>
      </ol>
      <p>Deeper reads: ${link('/guides/platform/organizations', 'Institutions')} · ${link('/first-organization', 'First institution')} · ${link('/guides/platform/products', 'Products')} · ${link('/guides/platform/releases', 'Releases')} · ${link('/guides/platform/features-entitlements', 'Features &amp; entitlements')} · ${link('/rsa-keys', 'RSA keys')} · ${link('/guides/platform/licenses', 'Licenses (vendor)')} · ${link('/first-product', 'First product')} · ${link('/first-license', 'First license')}.</p>

      <h2>Dashboard navigation map</h2>
      <p>Main sidebar areas and where to read more:</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Dashboard</strong> (<code>/dashboard</code>) — totals, charts, recent activations, top products and licenses that end soon.</li>
        <li><strong>Institutions</strong> — ${link('/guides/platform/organizations', 'Institutions guide')} · tabs: Overview, Products, Members, Invitations, Audit Logs, Settings.</li>
        <li><strong>Products</strong> — ${link('/guides/platform/products', 'Products guide')} · tabs: Overview, Features, Entitlement Sets, Usage API, Releases, Licenses, Users, Access Matrix, Audit Logs, Settings. Meter Plans appears when the product has a Credit-Based or Usage-Based license.</li>
        <li><strong>Releases</strong> — ${link('/guides/platform/releases', 'Releases guide')} (global + per-product tab).</li>
        <li><strong>Licenses</strong> — ${link('/guides/platform/licenses', 'Licenses guide')} · wizard + detail tabs (Overview, Activations, Active Sessions, Device Binding, Access Attempts, Usage).</li>
        <li><strong>Activations</strong> — ${link('/guides/platform/activations', 'Activations guide')}.</li>
        <li><strong>Sessions</strong> — ${link('/guides/platform/sessions', 'Sessions guide')}.</li>
        <li><strong>Trials</strong> — ${link('/guides/platform/trials', 'Trials guide')}.</li>
        <li><strong>Storage</strong> — ${link('/guides/platform/storage', 'Storage guide')} (Drive, OneDrive, custom server, S3-compatible).</li>
        <li><strong>Analytics</strong> — ${link('/guides/platform/analytics', 'Analytics guide')}.</li>
        <li><strong>Settings</strong> — ${link('/guides/platform/account-settings', 'Account settings')} (profile, security, plan, API keys).</li>
        <li><strong>My Audit Logs</strong> (<code>/dashboard/audit-logs</code>) — your actions, and what your apps do with your API keys (Pro plan).</li>
      </ul>

      <p>A customer who has no product of their own sees a shorter menu: Dashboard, My Licenses, Downloads, Support and Settings.</p>

      <h2>Phase 2 — Operate (REST API)</h2>
      <p>The middle of the diagram: the LicenPro server at <code>${HOST}/api</code>.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Online validation</strong> — <code>POST /api/Licenses/validate</code> with your <code>X-API-KEY</code>: the server checks the license, the device and whether it was revoked.</li>
        <li><strong>Activations &amp; sessions</strong> — optional seat enforcement, floating concurrency, and heartbeat-style visibility for support and compliance.</li>
        <li><strong>Telemetry &amp; updates</strong> — routes the SDK uses to find updates and to send its errors (on by default; set your own <code>Logger</code> to change it).</li>
        <li><strong>Automation</strong> — the management routes need the sign-in token of a user who manages the product.</li>
      </ul>
      <p>Start here: ${link('/api/overview', 'REST API overview')} · ${link('/api/licenses', 'Licenses API')} · ${link('/api/activations-sessions', 'Activations &amp; sessions')} · ${link('/api/telemetry', 'Telemetry &amp; logs')}.</p>

      <h2>Phase 3 — Enforce (client SDKs)</h2>
      <p>The right side of the diagram: code that ships inside your app. The steps below use the <strong>.NET</strong> names; VB.NET and Python follow the same steps.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Start once</strong> — run <code>SdkBootstrap.OnApplicationStartup()</code> on desktop apps before the first window. The server address is built in.</li>
        <li><strong>Offline trust</strong> — <code>LicenseClient</code> verifies the RSA signature on <code>license.bin</code> using the embedded public key material; no private key in the client.</li>
        <li><strong>Server checks</strong> — an Online license asks the server; when the server cannot be reached, most types keep working for ${link('/sdk/offline-grace#online-days', 'the days you allow')}. An Offline license needs the server once on each device; after that the app checks the file.</li>
      </ul>
      <p>Continue with ${link('/sdk/overview', '.NET SDK overview')} · ${link('/sdk/configuration', 'Configuration &amp; bootstrap')} · ${link('/sdk/dotnet', '.NET integration')} · ${link('/sdk/license-client', 'LicenseClient lifecycle')}.</p>

      <h2>Optional runtime paths</h2>
      <p>After the core loop works, teams usually add one or more of the following:</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Activations &amp; sessions</strong> — ${link('/sessions-activations', 'Sessions &amp; activations guide')} and ${link('/guides/platform/activations', 'Activations')} / ${link('/guides/platform/sessions', 'Sessions')} platform pages.</li>
        <li><strong>License models</strong> — perpetual, trial, subscription, floating, concurrent, node-locked, credit-based, usage-based (sidebar <em>License models</em>).</li>
        <li><strong>Webhooks</strong> — ${link('/webhooks', 'Webhooks')} of the usage counter: your server is told when a day or a month of usage closes.</li>
        <li><strong>Updates &amp; logging</strong> — ${link('/sdk/updates-logging', 'SDK updates &amp; logging')} for license-aware update checks and structured logs.</li>
      </ul>
    `,
  },
  organizations: {
    title: 'Institutions',
    lead: 'Tenant boundary for your team, products, invitations, and audit context. Understand org roles, each dashboard tab, and the member lifecycle from invite through removal.',
    body: `
      <p>An <strong>institution</strong> groups your people and the products assigned to it. It is <strong>optional</strong>: you can create products and licenses without one. Create it when other people should manage your products too; it decides who in your team can see and manage them.</p>
      <p>Onboarding walkthrough: ${link('/first-organization', 'Create your first institution')}.</p>

      <h2>Role model (read this first)</h2>
      <p>LicenPro uses <strong>three permission layers</strong>. Dashboard docs often mention “admin” in more than one sense—map each action to the correct layer:</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>System JWT role</strong> — <code>Admin</code> (platform operator) or <code>User</code> (registered vendor). Controls sidebar items like system logs, tickets, and subscribers. Does <em>not</em> automatically make someone a product owner.</li>
        <li><strong>Institution role</strong> — your membership in a tenant: <strong>Owner</strong>, <strong>Institution Admin</strong>, <strong>Reseller Admin</strong>, <strong>Product Owner</strong> or <strong>Member</strong>.</li>
        <li><strong>Product ownership</strong> — the person who created the product. Only this person sees its Users, Access Matrix, Audit Logs and Settings (signing keys). The institution Owner, Admin and Reseller Admin can manage licenses, releases and features of products assigned to the institution; a Product Owner can do this for the products assigned to them.</li>
      </ul>
      <div class="help-callout info help-callout--plain"><i class="ki-outline ki-information" aria-hidden="true"></i><div>
        <span class="callout-title">UI vs API</span>
        <p>Some route guards only verify that you are a signed-in platform user. <strong>Authoritative checks run on the API.</strong> If a button appears but the server returns 403, your org or product role lacks that permission.</p>
      </div></div>

      <h2>Institution lifecycle</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Create</strong> — wizard at <code>/dashboard/organizations</code> (Identity: name, website, default entry role; Branding: logo and description).</li>
        <li><strong>Configure</strong> — settings tab: default member role (preselected when you invite someone), branding. People join only by invitation.</li>
        <li><strong>Invite</strong> (Pro plan) — an invitation with a role, also for people who already have a LicenPro account: nobody is added before they accept. Accounts see it in LicenPro (notification, then <strong>Institutions → Invitations for you</strong>: Accept or Decline); anyone can accept from the email link <code>/auth/accept-invitation?token=…</code> (login required).</li>
        <li><strong>Assign products</strong> — link products to the org; add product owners and access-matrix rows per release.</li>
        <li><strong>Operate</strong> — members work with the products they have access to; admins manage the team.</li>
        <li><strong>Delete</strong> — only the Owner can delete the institution. Ownership cannot be moved to another person.</li>
      </ol>

      <h2>Institution tabs</h2>
      <p>Each tab is a child route under the org layout. Tabs for <strong>Members</strong>, <strong>Invitations</strong>, <strong>Audit Logs</strong>, and <strong>Settings</strong> appear only when <code>myRole</code> is <code>Owner</code>, <code>Admin</code>, <code>ProductOwner</code>, or <code>ResellerAdmin</code>. <strong>Overview</strong> and <strong>Products</strong> are visible to all members.</p>

      <h3>Overview</h3>
      <p>The first tab when you open an institution: a quick look at what is happening.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Cards</strong> — members, assigned products, active members.</li>
        <li><strong>Charts</strong> — activations over time, and licenses by status (valid, expired, revoked).</li>
        <li><strong>Context switch</strong> — if you belong to multiple orgs, confirm the org name in the header before acting on data.</li>
      </ul>
      <p><strong>Typical tasks:</strong> weekly health check, executive snapshot before a renewal call, verify a new product assignment landed.</p>

      <h3>Products</h3>
      <p>The products assigned to this institution. Assignment here does <em>not</em> issue licenses—it grants the org (and its members) visibility and access paths to products you already created in your vendor account.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Assign product</strong> — the Owner, an Admin or a Reseller Admin can assign products that they own: click <strong>Assign Product</strong> and choose one or more. Members see the products they have access to on this tab and on the <strong>Products</strong> page.</li>
        <li><strong>Unassign</strong> — removes org linkage; does not delete the product or its licenses platform-wide.</li>
        <li><strong>Member view</strong> — Members only see products they are assigned to or granted via per-release access matrix rows—not every product in your account.</li>
        <li><strong>Next step</strong> — after assignment, product owners add users and matrix rows on the product workspace (${link('/guides/platform/products', 'Products guide')}).</li>
      </ul>
      ${screenshot('platform-organization-assign-product.png', 'Assign Product modal: select products to link to the organization')}

      <h3>Members</h3>
      <p>The members of the institution: who they are, their role, and when they joined.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Add Member</strong> (Pro plan) — email + role: Member, Product Owner, Admin or Reseller Admin. Only the Owner can give Admin or Reseller Admin.</li>
        <li><strong>Modify Role</strong> — you can only give or change roles below your own. Nobody can be made Owner.</li>
        <li><strong>Remove</strong> — the same rule: only people below your own role. A Product Owner can invite and remove Members only.</li>
        <li><strong>Role vs product access</strong> — org role controls org tabs; product owners and access matrix control per-product license work.</li>
      </ul>
      <p><strong>Role quick guide:</strong> Member = uses the products they have access to; Product Owner = manages the products assigned to them; Admin and Reseller Admin = team, settings and all assigned products, except what only the Owner can do.</p>
      ${screenshot('platform-organization-invite-member.png', 'Invite Team Member modal: email, assigned role, and invitation message')}

      <h3>Invitations</h3>
      <p>Operational queue for people who have not yet accepted. Use it when someone did not receive the invitation, or to cancel a mistake.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Status</strong> — Pending. An invitation is valid for 7 days. Search by email.</li>
        <li><strong>Resend</strong> — generates a fresh token email without changing the chosen role.</li>
        <li><strong>Cancel Invitation</strong> — stops the link at once.</li>
        <li><strong>Expiry</strong> — each row shows when the invitation ends. After that it leaves the list: invite the person again.</li>
        <li><strong>Roles in UI</strong> — the same roles as the Members tab; Admin and ResellerAdmin are greyed out for everyone but the Owner.</li>
      </ul>
      ${screenshot('platform-organization-invitations.png', 'Institution Team Invitations tab: pending invites with role, status, and expiry')}

      <h3>Audit Logs</h3>
      <p>The tab shows <strong>your own actions</strong> in this institution. It needs the Pro plan.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Columns</strong> — timestamp, action (e.g. InvitationSent, LicenseCreated), product, entity type, entity name, IP address.</li>
        <li><strong>Filters</strong> — action type, entity type, date range, and free-text search.</li>
        <li><strong>Export CSV</strong> — download the filtered view for SIEM or spreadsheet analysis.</li>
        <li><strong>Details</strong> — eye icon opens structured payload for a single event.</li>
        <li><strong>Pair with Analytics</strong> — audit is point-in-time; ${link('/guides/platform/analytics', 'Analytics')} shows trends over time.</li>
      </ul>
      ${screenshot('platform-organization-audit-logs.png', 'Institution Audit Logs tab: license and invitation activity with filters and export')}

      <h3>Settings</h3>
      <p>Owner-focused configuration split into sub-sections (left nav inside Settings):</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>General Settings</strong> — institution name, description, and website.</li>
        <li><strong>Branding</strong> — the institution logo (PNG, JPG, GIF or WebP, up to 2 MB).</li>
        <li><strong>Invitations</strong> — the role that is already chosen when you open the invite window.</li>
        <li><strong>Delete institution</strong> — delete the institution (Owner only; irreversible): its members, product assignments and pending invitations are removed; products, releases and licenses stay with their owners.</li>
      </ul>
      <p><strong>Before you save:</strong> your members see the description and the website on the institution page; the default role applies to the next invitation, not to existing members.</p>
      ${screenshot('platform-organization-settings-general.png', 'Institution Settings General Configuration: name, description, website, and branding sub-nav')}

      <h2>Institution roles matrix</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Owner</strong> — everything, including deleting the institution and giving the Admin and Reseller Admin roles.</li>
        <li><strong>Institution Admin</strong> — invites, changes and removes Product Owners and Members; manages settings and all assigned products. Cannot delete the institution.</li>
        <li><strong>Product Owner</strong> — invites and removes Members; manages the products assigned to them.</li>
        <li><strong>Member</strong> — sees the overview and the products they have access to; no member management.</li>
        <li><strong>Reseller Admin</strong> — same rights as Admin: members, products, settings, and licenses of the institution's products. Meant for a partner who sells your products; given by the Owner only.</li>
      </ul>

      <h2>Invitation workflow (step-by-step)</h2>
      <ol style="margin-left:1.25rem;">
        <li>Open <strong>Members</strong> → <strong>Add Member</strong>, or <strong>Invitations</strong> → <strong>Invite Member</strong>. Inviting people needs the Pro plan.</li>
        <li>Enter email, pick role, optional message → send.</li>
        <li>Recipient receives the email with a token link. If they already have an account, they also get a notification and see the invitation under <strong>Institutions → Invitations for you</strong>.</li>
        <li>Recipient accepts or declines in LicenPro, or signs in (or registers) from the email link → <code>/auth/accept-invitation?token=…</code>.</li>
        <li>On accept, the user joins with the chosen role and the admins are notified. On decline, the inviter and admins are notified and the email can be invited again.</li>
        <li>Operator can resend or cancel pending rows from <strong>Invitations</strong>.</li>
      </ol>

      <h2>REST automation</h2>
      <p>Routes under <code>/api/organizations</code> do the same as the dashboard. They need your sign-in token (JWT). API keys do not work here: they are for your app and the SDK.</p>
      <p>${link('/api/organizations', 'Institutions API')} · ${link('/api/auth-users', 'Sign-in &amp; users')} · ${link('/guides/platform/products', 'Products')} · ${link('/guides/platform/overview', 'System overview')}</p>
    `,
  },
  products: {
    title: 'Products',
    lead: 'The anchor for RSA keys, releases, entitlements and licenses. Every product tab, owner rule, and settings section explained.',
    body: `
      <p>A <strong>product</strong> is the software you license. Its license files, releases and RSA signing keys belong to it alone. Institutions group products for a team; <strong>product owners</strong> run day-to-day licensing.</p>
      <p>Walkthrough: ${link('/first-product', 'Create your first product')} · ${link('/rsa-keys', 'RSA keys &amp; API key')}.</p>

      <h2>Product lifecycle</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Create</strong> — name, initial release version/level, optional description and image.</li>
        <li><strong>Configure</strong> — Features, entitlement sets, client updates; copy the public key from Settings into your app.</li>
        <li><strong>Staff</strong> — add org members on <strong>Users</strong> tab; refine release access on <strong>Access Matrix</strong>.</li>
        <li><strong>Release</strong> — ship version lines under <strong>Releases</strong> tab (${link('/guides/platform/releases', 'Releases guide')}).</li>
        <li><strong>Issue licenses</strong> — <strong>Licenses</strong> tab or global list (${link('/guides/platform/licenses', 'Licenses guide')}).</li>
        <li><strong>Operate</strong> — activations, sessions, analytics filtered to this product.</li>
        <li><strong>Retire</strong> — make it inactive with <strong>Edit product</strong>, or delete it in Settings → <strong>Critical zone</strong> (its releases and licenses are deleted too).</li>
      </ol>

      <h2>Who can see a product</h2>
      <p>In LicenPro, only your team and your customers see a product:</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Your team</strong> — the product owner; the Owner, Admins and Reseller Admins of the institution it is assigned to; and the members you add to the product.</li>
        <li><strong>Your customers</strong> — people who hold a license for it. They do not have to be members of your institution.</li>
      </ul>

      <h2>Product tabs (full owner view)</h2>
      <p>The tabs you see depend on the product and on your role:</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Customer or member</strong> — Overview, Releases, Licenses.</li>
        <li><strong>Institution Owner, Admin, Reseller Admin, and a Product Owner assigned to the product</strong> — also Features, Entitlement Sets and Usage API.</li>
        <li><strong>Owner of the product</strong> — all tabs, with Users, Access Matrix, Audit Logs and Settings.</li>
        <li><strong>Meter Plans</strong> shows after the product has a Credit-Based or Usage-Based license.</li>
      </ul>

      <h3>Overview</h3>
      <p>Default tab after opening a product. Shows the owners, current release line, and license counts before you issue keys or edit entitlements.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Status badge</strong> — Active or Inactive. If your Pro plan ended and the product is locked, a message with <strong>Renew Pro</strong> shows above.</li>
        <li><strong>Quick counts</strong> — releases, licenses, activations, users and features.</li>
        <li><strong>Owners</strong> — who can open Users, Access Matrix, Audit Logs and Settings.</li>
        <li><strong>End-user landing</strong> — assigned Members often start here then open Releases or Licenses.</li>
      </ul>

      <h3>Features</h3>
      <p>Capability catalog for this product. Your app checks a feature by its <strong>name</strong> with the SDK <code>FeatureManager</code>.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Create Feature</strong> — name, description, and the entitlement sets it belongs to.</li>
        <li><strong>Search</strong> — filter long catalogs before bundling into sets.</li>
        <li><strong>Do not rename</strong> a feature after you ship your app: your code looks for the exact name, capital letters included.</li>
      </ul>
      <p>Deep dive: ${link('/guides/platform/features-entitlements', 'Features &amp; entitlements')}.</p>

      <h3>Entitlement Sets</h3>
      <p>Reusable SKUs that bundle features for license issuance. Operators pick a set in the license wizard instead of toggling dozens of flags per customer.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Create Set</strong> — name, included features, description.</li>
        <li><strong>Link it to a release</strong> — edit the release and pick the set in its <strong>Entitlement Sets</strong> step.</li>
        <li><strong>License wizard</strong> — pick sets in the last step, Details. A set that is not linked to the chosen release does not show there.</li>
      </ul>

      <h3>Releases</h3>
      <p>The versions of this product. A license covers one or more releases, and by default it also gets every new published version.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>New Release</strong> — multi-step wizard: basic info, entitlement sets, files, notes.</li>
        <li><strong>Table columns</strong> — version, type (Stable/Beta/…), status, created and released dates, linked licenses, devices.</li>
        <li><strong>Sidebar Releases page</strong> — the versions of all the products you own.</li>
      </ul>
      <p>See ${link('/guides/platform/releases', 'Releases guide')} for draft vs published and artifact linking.</p>

      <h3>Licenses</h3>
      <p>Issue, edit, revoke, and download license material for this product.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>New License</strong> — four steps: License Type, Activation, Basic Info, Details.</li>
        <li><strong>Distribute</strong> — license key string + signed <code>license.bin</code> from detail view.</li>
        <li><strong>Member view</strong> — members see licenses issued to them; only people who manage the product can create or change licenses.</li>
        <li><strong>Types</strong> — perpetual, trial, subscription, floating, concurrent, node-locked, credit-based, usage-based (${link('/guides/platform/licenses', 'Licenses guide')}).</li>
      </ul>

      <h3>Users</h3>
      <p>Add members of your institution to this product. Users added here gain product scope but <strong>no release access until the Access Matrix grants versions</strong>.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Select Institution</strong> — the institutions this product is assigned to.</li>
        <li><strong>Multi-select members</strong> — pick people who are not already on the product.</li>
        <li><strong>Empty state</strong> — when every org member is already assigned, the modal explains that onboarding is complete.</li>
        <li><strong>Owners</strong> — they are in the list with the role Owner and cannot be removed here.</li>
      </ul>
      ${screenshot('platform-product-add-user.png', 'Add User window: choose the institution and its members')}

      <h3>Access Matrix</h3>
      <p>Fine-grained per-user, per-release grants. Essential when members should see only some versions.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Manage Access</strong> — a list of all versions, plus <strong>Grant to all versions</strong> (includes future releases).</li>
        <li><strong>Search versions</strong> — filter long release lists inside the modal.</li>
        <li><strong>Status banner</strong> — shows how many versions a user already has vs total available.</li>
        <li><strong>Without access</strong> — a member cannot open or download that version, unless they hold a valid license that covers it. The matrix does not stop a license key from being activated in your app. For <strong>Node-Locked</strong>, it also decides who you can pick as the customer.</li>
      </ul>
      ${screenshot('platform-product-access-matrix-manage.png', 'Manage Access modal: grant version access per user including future releases')}

      <h3>Audit Logs</h3>
      <p>Product-scoped audit trail—narrower than org audit but includes license lifecycle events tied to this software. Audit logs need the Pro plan.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Typical actions</strong> — License Created, License Deleted, License File Download.</li>
        <li><strong>Filters &amp; export</strong> — same pattern as org audit: action, entity type, date range, CSV export.</li>
        <li><strong>Support workflow</strong> — correlate customer ticket with IP and timestamp before revoking a key.</li>
      </ul>
      ${screenshot('platform-product-audit-logs.png', 'Product Audit Logs tab: who did what, and when')}

      <h3>Settings</h3>
      <p>Product owners configure runtime behavior and cryptographic material. End users and non-owners never see this tab.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>General</strong> — edit the description here. Click <strong>Edit product</strong> to change the name, image or status.</li>
        <li><strong>Client product updates</strong> — toggle <strong>Offer product updates to clients</strong>; when disabled, update APIs return no upgrade for this product.</li>
        <li><strong>Self-service trials</strong> — let a computer start its own trial from your app, with no account (${link('/trial-license', 'Trial')}).</li>
        <li><strong>Working without internet</strong> — how many days Online licenses keep working when the server cannot be reached (0 to 30, 7 at first), and whether Offline devices must connect once every few days (${link('/sdk/offline-grace#online-days', 'Offline &amp; grace')}).</li>
        <li><strong>License signing keys (RSA)</strong> — copy the public key for your app; the private key never leaves the server (${link('/rsa-keys', 'RSA guide')}).</li>
        <li><strong>Critical zone</strong> — delete the product with its releases and licenses.</li>
      </ul>
      <p>The keys are made once; there is no Regenerate button. If they must be replaced, open a support ticket: apps built with the old key refuse new license files. See ${link('/rsa-keys#replace-keys', 'Replacing the keys')}.</p>
      ${screenshot('product-keys-build-into-app.png', 'Product Settings, License signing keys (RSA): the Build into your app part with the Public key and its Copy button')}

      <h2>Who can do what on products</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Owner of the product</strong> — everything: licenses, releases, features, Users, Access Matrix, Audit Logs, Settings.</li>
        <li><strong>Institution Owner, Admin, Reseller Admin</strong> — licenses, releases, features and sets of every product assigned to the institution.</li>
        <li><strong>Product Owner (institution role)</strong> — the same, for the products assigned to them.</li>
        <li><strong>Member</strong> — sees the product and its published versions, opens only the versions they have access to, and sees their own licenses.</li>
      </ul>

      <h2>REST &amp; runtime</h2>
      <p><code>/api/Products/…</code> — products, keys and settings, with your sign-in token. Your app uses an API key (<code>X-API-KEY</code>) on the SDK routes.</p>
      <p>${link('/api/catalog', 'Products &amp; releases API')} · ${link('/api/licenses', 'Licenses API')} · ${link('/sdk/dotnet', '.NET SDK')} · ${link('/guides/platform/overview', 'System overview')}</p>
    `,
  },
  releases: {
    title: 'Releases',
    lead: 'Software version lines that licenses target and the update checker uses. Global list vs product tab, release levels, and the way from draft to published.',
    body: `
      <p>A <strong>software release</strong> is a version line under a product—e.g. <code>1.0.0 Stable</code> or <code>2.0.0-beta</code>. Every issued license references a release id so validation, entitlements, and update checks know which build channel applies.</p>

      <h2>Why releases matter in the lifecycle</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Product create</strong> — initial version seeds the first release (see ${link('/first-product', 'First product')}).</li>
        <li><strong>License create</strong> — you pick the release in the Basic Info step of the wizard.</li>
        <li><strong>SDK validation</strong> — the license file says which releases it covers.</li>
        <li><strong>Updates</strong> — SDK update managers and <code>/api/Updates/…</code> compare client version to release catalog.</li>
        <li><strong>Access matrix</strong> — decide which versions each member can see and download.</li>
      </ol>

      <h2>Product Releases tab</h2>
      <p>Primary operator surface for version management inside a product workspace. The sidebar <strong>Releases</strong> page lists the versions of all the products you own.</p>
      ${screenshot('platform-product-releases-list.png', 'Product Releases tab: version list with type, status, and license counts')}

      <h2>Release fields (typical)</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Version string</strong> — semantic (<code>1.0.0</code>), pre-release (<code>1.0.0-alpha.1</code>), simple (<code>1</code>), or build-based (<code>1.0.0.1</code>) depending on wizard choice.</li>
        <li><strong>Release level</strong> — Stable (production), Beta, Alpha, RC—signals support expectations and update policy.</li>
        <li><strong>Status</strong> — Draft: customers cannot see it. Published: customers with access can get it. The first release, made with the product, is a draft too.</li>
        <li><strong>Changelog</strong> — your customers see it in the app's update window. <strong>Release notes</strong> — longer text on the release page.</li>
        <li><strong>Entitlement sets</strong> — link sets that apply to this version line (see wizard step 2).</li>
        <li><strong>Artifacts</strong> — installers via ${link('/guides/platform/storage', 'Storage connectors')} (Google Drive, OneDrive, custom server, S3-compatible bucket) instead of large API uploads.</li>
      </ul>

      <h2>Operator workflow</h2>
      <ol style="margin-left:1.25rem;">
        <li>Open product → <strong>Releases</strong> tab (or global Releases list).</li>
        <li><strong>Create release</strong> — step 1: versioning format, version number and release level.</li>
        <li>Step 2: pick the entitlement sets that apply to this version.</li>
        <li>Step 3: upload your release file (<code>.zip</code> for one-click updates, up to 500 MB) or pick one from your storage.</li>
        <li>Step 4: changelog and release notes.</li>
        <li>A new release is always a draft. When it is ready, open the release page and click <strong>Publish Release</strong>.</li>
        <li>To move customers to it, use a <strong>Mandatory update</strong> or a <strong>Minimum supported version</strong> if needed (below).</li>
      </ol>
      ${screenshot('platform-create-release-basic-info.png', 'Create Release wizard step 1: versioning format, version number and release level')}

      <h2>Release detail page</h2>
      <p>Opened from a row in the releases table or global release list. Shows everything support needs for a single version line.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Header badges</strong> — versioning style (Semantic), level (Stable), and Published status.</li>
        <li><strong>Changelog &amp; release notes</strong> — editable narrative for operators and customers.</li>
        <li><strong>Entitlement sets</strong> — which SKUs apply to this release.</li>
        <li><strong>Files card</strong> — linked storage artifact with cloud download action (e.g. Google Drive file).</li>
        <li><strong>Edit</strong> — update metadata without re-creating the release id (prefer new release for breaking version bumps).</li>
      </ul>
      ${screenshot('platform-release-detail.png', 'Release detail page: changelog, notes, entitlement sets, and Google Drive file download')}

      <h2>Update package (one-click updates)</h2>
      <p>Upload a <strong>zip of the files inside your app folder</strong> as the release file to let licensed apps install this version with "Update &amp; restart". The <code>.exe</code> must be at the top level of the zip, not inside a folder, and its file version must be the same as the release version. When you publish, LicenPro hashes the zip (SHA-256) and signs it with the product's RSA key; the <strong>Update package</strong> card on the release page then shows "Ready for one-click update".</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Main executable</strong> — the file at the root of the zip that is started after the update. Leave it empty to use the running app's executable name.</li>
        <li><strong>Mandatory update</strong> — users cannot postpone or skip it; once downloaded it is installed at the next start.</li>
        <li><strong>Minimum supported version</strong> — clients older than this must install this update.</li>
        <li><strong>Verify package</strong> — after replacing the file of a published release, verify it so it is hashed and signed again.</li>
        <li><strong>Audience</strong> — the card shows how many active licenses are offered the update. A license gets new releases when <strong>Receives new releases</strong> is on (the default for new licenses); Beta and other levels reach only apps on that channel.</li>
      </ul>
      <p>Release files come from your ${link('/guides/platform/storage', 'storage connectors')}. App side: ${link('/sdk/auto-updates', 'Add one-click updates')} (step by step) and ${link('/sdk/updates-logging', 'Auto updater')} (reference).</p>

      <h2>Roles</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>People who manage the product</strong> — create, edit and publish releases. Only a draft can be deleted.</li>
        <li><strong>Member</strong> — sees and downloads the published versions they have access to.</li>
      </ul>

      <h2>API &amp; SDK</h2>
      <p>Routes: <code>/api/software-releases</code> (${link('/api/catalog', 'catalog API')}).</p>
    `,
  },
  'features-entitlements': {
    title: 'Features & entitlement sets',
    lead: 'Define capabilities, bundle them into SKUs, assign sets to licenses, and enforce them in the SDK at runtime.',
    body: `
      <p>A <strong>feature</strong> is one capability of your app, for example <code>ExportPdf</code>. An <strong>entitlement set</strong> is a group of features. You put sets on a license, and your app asks the SDK which features the license has.</p>

      <h2>Steps</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Create the features</strong> — product → <strong>Features</strong> → <strong>Create Feature</strong>.</li>
        <li><strong>Create a set</strong> — product → <strong>Entitlement Sets</strong> → <strong>Create Set</strong>, and choose its features.</li>
        <li><strong>Link the set to a release</strong> — edit the release and pick the set in its <strong>Entitlement Sets</strong> step.</li>
        <li><strong>Put it on a license</strong> — in the license wizard, pick sets in the last step, <strong>Details</strong>. Only sets linked to the chosen release show there. You can pick more than one.</li>
        <li><strong>Check it in your app</strong> — <code>FeatureManager.IsFeatureEnabled("ExportPdf")</code>.</li>
      </ol>

      <h2>Features tab</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Name</strong> — your code checks this exact name; capital letters matter. Do not rename a feature after you ship your app.</li>
        <li><strong>Description</strong> — for you and your team.</li>
        <li><strong>Entitlement sets</strong> — the blue tags show the sets the feature is in.</li>
        <li><strong>Token cost</strong> — shown for products with Credit-Based licenses: how many credits one use costs.</li>
      </ul>
      <p>A feature is only on or off. To give different limits, make one feature for each level, for example <code>Projects10</code> and <code>ProjectsUnlimited</code>.</p>
      ${screenshot('platform-product-features.png', 'Product Features tab: the features and the entitlement sets they belong to')}

      <h2>Entitlement Sets tab</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Create Set</strong> — name, included features, description.</li>
        <li><strong>Releases</strong> — the tags show the releases the set is linked to. You link it from the release, not here.</li>
        <li><strong>Features</strong> — how many features the set has.</li>
        <li><strong>After you change a set</strong> — every license with this set gets the change in its next license file. Download the file again and send it to the customer; until then the app keeps the old features.</li>
      </ul>
      ${screenshot('platform-product-entitlement-sets.png', 'Entitlement Sets tab: sets with their features and linked releases')}

      <h2>Metered licenses</h2>
      <p>To charge credits or uses for a feature, call <code>LicenseClient.ConsumeMeterAsync</code>: see ${link('/credit-based-license', 'Credit-Based')} and ${link('/usage-based-license', 'Usage-Based')}. Do not use <code>FeatureUsageTracker</code> for billing: it sends nothing to the server.</p>

      <h2>Roles</h2>
      <p>People who manage the product see these two tabs. Members and customers do not.</p>

      <p>${link('/sdk/features-usage', 'SDK: Features &amp; usage')} · ${link('/api/catalog', 'REST catalog')} · ${link('/guides/platform/licenses', 'Licenses (vendor)')} · ${link('/guides/platform/products', 'Products')}</p>
    `,
  },
  licenses: {
    title: 'Licenses (vendor workspace)',
    lead: 'Issue, distribute, revoke, and monitor licenses from the dashboard. Covers the four-step create wizard, detail tabs (including Usage for metered types), license types, and vendor vs end-user views.',
    body: `
      <p>Vendors create <strong>licenses</strong> against a product and software release, then distribute the <strong>license key</strong> and signed <code>license.bin</code>. License <em>type</em> drives expiry, seats, activations, sessions, and SDK validation rules.</p>
      <p>Walkthrough: ${link('/first-license', 'Generate your first license')} · Model guides: ${link('/perpetual-license', 'Perpetual')}, ${link('/trial-license', 'Trial')}, ${link('/subscription-license', 'Subscription')}, ${link('/floating-license', 'Floating')}, ${link('/concurrent-license', 'Concurrent')}, ${link('/node-locked-license', 'Node-locked')}, ${link('/credit-based-license', 'Credit-Based')}, ${link('/usage-based-license', 'Usage-Based')}.</p>

      <h2>License models at a glance</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Perpetual</strong> — pay once; never expires; online or offline; device limit (1 by default).</li>
        <li><strong>Trial</strong> — time-boxed evaluation; extend or convert to paid.</li>
        <li><strong>Subscription</strong> — recurring term; renew or revoke on churn.</li>
        <li><strong>Floating</strong> — shared pool; seats enforced by <em>live sessions</em>; always online.</li>
        <li><strong>Concurrent</strong> — shared team key; seats enforced by <em>device activations</em>.</li>
        <li><strong>Node-locked</strong> — one machine per license; hardware bind + transfer; auto-bind or owner approval; sharing attempts from other machines are recorded and reported to the owner.</li>
        <li><strong>Credit-Based</strong> (<code>MeteredToken</code>) — online-only; shared credit wallet; per-feature token pricing. ${link('/credit-based-license', 'Full guide')}.</li>
        <li><strong>Usage-Based</strong> (<code>MeteredCount</code>) — online-only; shared use counter; one use per consume. ${link('/usage-based-license', 'Full guide')}.</li>
      </ul>

      <p>On the <strong>Free</strong> plan you can create Perpetual and Trial licenses (up to 7 licenses and 7 activations). All other types need the Pro plan of the product owner.</p>

      <h2>License lifecycle (vendor view)</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Prerequisites</strong> — a product with a release. Its RSA keys are created with it.</li>
        <li><strong>Create</strong> — four-step wizard (License Type → Activation → Basic Info → Details).</li>
        <li><strong>Distribute</strong> — copy license key; download <code>license.bin</code> from detail view.</li>
        <li><strong>Activate (customer)</strong> — your app validates the license with the SDK and your API key.</li>
        <li><strong>Operate</strong> — monitor activations/sessions; extend trials; adjust seats where allowed.</li>
        <li><strong>Revoke / delete</strong> — immediate invalidation for online paths; offline files fail on next online refresh.</li>
        <li><strong>Transfer</strong> — reassign issued-to user or node-locked device where policy allows.</li>
      </ol>

      <h2>Where to work in the dashboard</h2>
      <p>Use the sidebar <strong>Licenses</strong> list for cross-product search, or open a product → <strong>Licenses</strong> tab when you already know the software context. Customers use <strong>My Licenses</strong> for the licenses issued to their email.</p>
      ${screenshot('platform-licenses-list.png', 'Licenses list — Type, Mode and Status columns')}

      <h2>Create wizard — Step 1: License Type</h2>
      <p>Choose a type first; <strong>Next</strong> stays off until you do. Everything after it (seats, sessions, credits, device binding) follows this choice. Types your plan does not include show a <strong>Pro</strong> badge.</p>
      ${screenshot('license-type-perpetual.png', 'Step 1, License Type: the cards, with the Perpetual card marked')}

      <h2>Create wizard — Step 2: Activation</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Online</strong> — the server checks the license; activations and sessions show in the dashboard. Without internet, Perpetual, Trial, Subscription and Node-Locked keep working for ${link('/sdk/offline-grace#online-days', 'the days you allow')} (7 at first).</li>
        <li><strong>Offline</strong> — the app checks the signed license file. Each device needs internet once, at first activation. Works for Perpetual, Trial, Subscription, Node-Locked and Concurrent (with a limit: see ${link('/concurrent-license#offline', 'Offline Concurrent')}).</li>
      </ul>
      <p>Floating, Credit-Based and Usage-Based always work online.</p>
      ${screenshot('walkthrough-activation-mode.png', 'Step 2, Activation: the Online and Offline cards')}

      <h2>Create wizard — Step 3: Basic Info</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>License name</strong> — required; shows in lists. The file you download is named <code>&lt;license name&gt;_license.bin</code>.</li>
        <li><strong>Product</strong> — filled in already when you start from a product. <strong>Software release</strong> — always choose it.</li>
        <li><strong>Receives new releases</strong> — on by default: the license gets every new published version.</li>
        <li><strong>Customer</strong> — for Perpetual: <strong>Customer email (optional)</strong>. For Node-Locked: <strong>Enduser Customer</strong>, chosen from the list. For the other types: <strong>Customer / Institution</strong>, required; type the customer's email.</li>
        <li><strong>Issuer</strong> — your company name, optional; the app can show it.</li>
      </ul>
      ${screenshot('vendor-basic-info.png', 'Step 3, Basic Info: (1) product, (2) release, (3) customer, (4) license name')}

      <h2>Create wizard — Step 4: Details</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Time</strong> — the trial period or the subscription length. Perpetual has no end date.</li>
        <li><strong>Seats</strong> — Perpetual: <strong>Device limit</strong>, required. Subscription: <strong>Device limit</strong>, 1 by default; blank means unlimited. Trial: leave it at 1, because a trial works on one PC. Concurrent and Floating: <strong>Max Users</strong>, required. Node-Locked: always one device.</li>
        <li><strong>Credits or uses</strong> — Credit-Based and Usage-Based: <strong>Initial credits balance</strong> or <strong>Initial uses balance</strong>, and a <strong>Meter plan</strong> if you want an amount every month.</li>
        <li><strong>Device binding mode</strong> — Node-Locked only: <em>Auto-bind</em> or <em>Product owner approval</em>.</li>
        <li><strong>Entitlement Sets</strong> — the features this license has. Only sets linked to the chosen release show.</li>
        <li><strong>Notes</strong> — for your team.</li>
      </ul>
      <p>Click <strong>Generate License</strong>. Then copy the license key and download the license file.</p>
      ${screenshot('vendor-details-perpetual.png', 'Step 4, Details of a Perpetual license: (1) the device limit')}

      <h2>License detail tabs (vendor)</h2>
      <p>Opened from any license row. Which tabs you see depends on the license type.</p>

      <h3>Overview (always)</h3>
      <p>Single-pane summary for day-to-day vendor ops.</p>
      <ul style="margin-left:1.25rem;">
        <li>License key, status badge, type, release, issued-to, expiry.</li>
        <li>Download <code>license.bin</code>, revoke, delete, transfer user, edit link.</li>
        <li>Copy key for email delivery; audit log correlates downloads with IP.</li>
      </ul>

      <h3>Activations</h3>
      <p>The devices that use this license. The tab shows for Online licenses of every type except Floating, and for Concurrent in both modes.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>View</strong> opens the device; <strong>Deactivate</strong> frees its seat.</li>
        <li>To <strong>block</strong> a device, use the sidebar <strong>Activations</strong> page.</li>
        <li>To <strong>approve</strong> a Node-Locked device, use the <strong>Device Binding</strong> tab.</li>
      </ul>
      ${screenshot('platform-node-locked-activations-tab.png', 'License detail — Activations tab with device rows and status')}
      <p>See ${link('/guides/platform/activations', 'Activations')}.</p>

      <h3>Active Sessions</h3>
      <p>Live online connections with heartbeat timestamps. Shown for online-capable licenses—especially ${link('/floating-license', 'Floating')} where seats follow <em>live sessions</em>, and for ${link('/perpetual-license', 'Perpetual online')} / ${link('/node-locked-license', 'Node-Locked online')} monitoring.</p>
      <ul style="margin-left:1.25rem;">
        <li>Disconnect stale clients holding seats after app crash.</li>
        <li>Click the eye icon to open a session: app version, IP address, location and hardware ID, and <strong>Disconnect</strong>.</li>
        <li>Filter by online or offline.</li>
      </ul>
      ${screenshot('platform-node-locked-sessions-tab.png', 'License detail — Active Sessions tab with one open session')}
      <p>See ${link('/guides/platform/sessions', 'Sessions')}.</p>

      <h3>Usage</h3>
      <p><strong>Credit-Based</strong> and <strong>Usage-Based</strong> licenses only: token balance or metered counters, consumption history, and operator adjustments. See ${link('/credit-based-license', 'Credit-Based')} and ${link('/usage-based-license', 'Usage-Based')} guides.</p>

      <h3>Device Binding and Access Attempts</h3>
      <p><strong>Node-Locked</strong> licenses only. <strong>Device Binding</strong> shows the bound device and its history; when a device waits for you, click <strong>Approve Device</strong> or <strong>Reject</strong> here. To unbind or move the license, use the <strong>Transfer</strong> card on <strong>Overview</strong>.</p>
      <p><strong>Access Attempts</strong> lists other devices that tried the same license and were refused, with the hardware ID of the refused device, the IP address and the number of tries. You get a notification, and can mark each one as reviewed. See ${link('/node-locked-license', 'Node-locked license sharing detection')}.</p>

      <h2>License status lifecycle</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Valid</strong> — the license works.</li>
        <li><strong>Expired</strong> — the end date passed; renew or extend it.</li>
        <li><strong>Revoked</strong> — stopped for good. This cannot be undone.</li>
        <li><strong>Invalid</strong> — suspended. Set it back to Valid in <strong>Edit</strong> to let it work again.</li>
      </ul>

      <h2>Roles</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>People who manage the product</strong> — create, edit, revoke and delete licenses.</li>
        <li><strong>Member</strong> — sees licenses issued to them; cannot create.</li>
        <li><strong>Customer</strong> — sees the <strong>My Licenses</strong> page, with the licenses issued to their email.</li>
      </ul>

      <h2>What your app calls</h2>
      <p>Apps call <code>POST ${HOST}/api/Licenses/validate</code> with your API key (<code>X-API-KEY</code>); the SDK does this for you.</p>
      <p>${link('/api/licenses', 'Licenses API')} · ${link('/sdk/license-client', 'SDK LicenseClient')} · ${link('/guides/platform/products', 'Products')}</p>
    `,
  },
  activations: {
    title: 'Activations',
    lead: 'Devices and environments that consumed a license seat. Global monitoring, per-license tab, block and unblock, and how each license type counts devices.',
    body: `
      <p>An <strong>activation</strong> records that a specific machine, user, or environment has claimed capacity on a license. Node-locked and concurrent models depend on activations; perpetual online tracks them for compliance and audit.</p>
      <p>Combined walkthrough with sessions: ${link('/sessions-activations', 'Sessions & activations guide')} · ${link('/perpetual-license', 'Perpetual')} · ${link('/node-locked-license', 'Node-Locked')}.</p>

      <h2>Activation lifecycle</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Client activates</strong> — SDK validation or <code>ActivationManager</code> with hardware fingerprint / device id.</li>
        <li><strong>Server records</strong> — activation row: license id, device info, timestamp, status (active, inactive, blocked).</li>
        <li><strong>Enforcement</strong> — seat limits block new activations when max reached.</li>
        <li><strong>Node-Locked approval</strong> — the device waits until you approve it in the license, <strong>Device Binding</strong> tab (when the license needs approval).</li>
        <li><strong>Block</strong> — operator blocks suspicious device; client fails on next online check.</li>
        <li><strong>Deactivate</strong> — client or operator releases seat for reuse.</li>
      </ol>

      <h2>Global Activations page</h2>
      <p>Sidebar: <strong>Activations</strong>. Cross-product view when you do not yet know which license key is involved.</p>
      ${screenshot('platform-activations-global-list.png', 'Global Activations — search, filters, device, user, IP address and status columns')}
      <ul style="margin-left:1.25rem;">
        <li><strong>Search</strong> — device name, fingerprint, IP address, system user.</li>
        <li><strong>Status filter</strong> — Active, Inactive, Blocked.</li>
        <li><strong>Date presets</strong> — 7D / 30D / 90D / all / custom range for incident windows.</li>
        <li><strong>Block / unblock</strong> — at the end of the row click <strong>View Details</strong> (the arrow icon), then <strong>Block Device</strong> or <strong>Remove Block</strong>. A blocked device is refused at its next online check, for every license on it.</li>
        <li><strong>Edit notes</strong> — open the license → <strong>Activations</strong> → <strong>View</strong> → <strong>Edit Details</strong>.</li>
        <li><strong>License of a device</strong> — in the same window, <strong>View license</strong> opens it.</li>
      </ul>
      <p>You see the devices of the products you own or manage.</p>

      <h2>Per-license Activations tab</h2>
      <p>Faster path when support already has the license key. It shows the devices of one license, with <strong>View</strong> and <strong>Deactivate</strong>.</p>
      ${screenshot('platform-node-locked-activations-tab.png', 'Per-license Activations tab — device rows for a single license')}

      <h2>By license model</h2>
      <table>
        <thead><tr><th>Model</th><th>Activations role</th><th>Typical list display</th></tr></thead>
        <tbody>
          <tr><td><strong>Node-Locked</strong></td><td>One bound device</td><td><code>1/1</code></td></tr>
          <tr><td><strong>Concurrent</strong></td><td>Seat cap on registered devices</td><td><code>3/5</code></td></tr>
          <tr><td><strong>Perpetual online</strong></td><td>Device limit, 1 by default</td><td><code>1/1</code></td></tr>
          <tr><td><strong>Floating</strong></td><td>Not used; seats come from sessions</td><td><code>2/5</code> (open sessions / Max Users)</td></tr>
          <tr><td><strong>Credit-Based / Usage-Based</strong></td><td>Every device is recorded; there is no device limit</td><td>number of devices</td></tr>
          <tr><td><strong>Offline</strong> licenses (except Concurrent)</td><td>No Activations tab, and the device limit is not enforced</td><td><code>0/1</code></td></tr>
        </tbody>
      </table>

      <h2>Roles</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>People who manage the product</strong> — see the list, block, unblock and deactivate devices.</li>
        <li><strong>Member</strong> — no Activations page.</li>
      </ul>

      <p>${link('/api/activations-sessions', 'Activations &amp; sessions API')} · ${link('/sdk/activation-session', 'SDK activation')} · ${link('/guides/platform/sessions', 'Sessions')}</p>
    `,
  },
  sessions: {
    title: 'Sessions',
    lead: 'Live online connections for heartbeat enforcement, floating concurrency, Perpetual/Node-Locked monitoring, and real-time support visibility.',
    body: `
      <p>A <strong>session</strong> represents an active online client connection—user, device, app version, last heartbeat. Sessions complement activations: floating licenses limit <em>concurrent</em> sessions; perpetual and node-locked online licenses use sessions so you can see who is online.</p>
      <p>Combined walkthrough: ${link('/sessions-activations', 'Sessions & activations guide')} · ${link('/perpetual-license', 'Perpetual online')} · ${link('/node-locked-license', 'Node-Locked online')}.</p>

      <h2>Session lifecycle</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Start</strong> — SDK <code>SessionManager</code> opens session after successful validation/activation.</li>
        <li><strong>Heartbeat</strong> — periodic ping keeps session alive; stale heartbeats mark offline.</li>
        <li><strong>Seat check</strong> — for Floating, the open sessions are counted against <strong>Max Users</strong>.</li>
        <li><strong>End</strong> — client shutdown or explicit end call releases seat.</li>
        <li><strong>Disconnect (operator)</strong> — force terminate from dashboard for stuck sessions.</li>
              </ol>

      <h2>Global Sessions page</h2>
      <p>Sidebar: <strong>Sessions</strong> (Active Sessions). It shows who is online right now. It needs the Pro plan of the product owner.</p>
      ${screenshot('platform-sessions-global-list.png', 'Global Active Sessions — Live toggle, search, heartbeat age, disconnect')}
      <ul style="margin-left:1.25rem;">
        <li><strong>Live</strong> — auto-refresh while enabled (release weekends, license migrations).</li>
        <li><strong>Search</strong> — user, device, license name, IP address, operating system.</li>
        <li><strong>Disconnect</strong> — click the arrow icon at the end of the row, then <strong>Disconnect</strong>. Floating: the seat is free and the app stops at its next heartbeat. Other types: only the session ends; the license stays valid and the app connects again at its next validation.</li>
        <li><strong>Details</strong> — app version, IP address, location and hardware ID.</li>
      </ul>

      <h2>Per-license Sessions tab</h2>
      <p>Same data as the global page scoped to one license—ideal for a single perpetual, node-locked, or floating key.</p>
      ${screenshot('platform-node-locked-sessions-tab.png', 'Per-license Active Sessions tab with heartbeat and disconnect actions')}

      <h2>When sessions matter</h2>
      <table>
        <thead><tr><th>Model</th><th>Sessions role</th></tr></thead>
        <tbody>
          <tr><td><strong>Floating</strong></td><td>Primary enforcement — concurrent live sessions = seat count</td></tr>
          <tr><td><strong>Perpetual online</strong></td><td>Visibility, abuse detection, support disconnect</td></tr>
          <tr><td><strong>Node-Locked online</strong></td><td>One active session typical; heartbeat proves client still running</td></tr>
          <tr><td><strong>Subscription</strong></td><td>Shows who is using the app now</td></tr>
          <tr><td><strong>Credit-Based / Usage-Based</strong></td><td>Always a session while the app runs; credits and uses are on the Usage tab</td></tr>
        </tbody>
      </table>

      <h2>Roles</h2>
      <p>The product owner and the institution's Owner, Admins and Reseller Admins see sessions here. A Product Owner of the institution sees them on each license page. Members do not see them.</p>

      <p>${link('/api/activations-sessions', 'REST topic')} · ${link('/sdk/activation-session', 'SDK sessions')} · ${link('/guides/platform/activations', 'Activations')}</p>
    `,
  },
  trials: {
    title: 'Trials',
    lead: 'Time-bound evaluation licenses, trial campaigns, extension and conversion workflows, and how trials differ from subscription licenses.',
    body: `
      <p><strong>Trial licenses</strong> are time-limited entitlements for evaluation. The dashboard <strong>Trials</strong> page shows one running trial for each release, and its ended trials. All Trial licenses are in <strong>Licenses</strong>, with the type filter.</p>

      <h2>Trial lifecycle</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Issue</strong> — license wizard type Trial + trial duration (days/hours).</li>
        <li><strong>Activate</strong> — the customer uses the key. The time starts when you create the trial license, not when the customer activates it.</li>
        <li><strong>Monitor</strong> — <code>/dashboard/trials</code> filters Active, Expired, Converted, Cancelled.</li>
        <li><strong>Extend</strong> — operator adds time for sales follow-up (API + UI).</li>
        <li><strong>End early</strong> — operator cancels trial before natural expiry.</li>
        <li><strong>Convert</strong> — creates a <strong>new license</strong> (Perpetual, Node-Locked or Subscription) with a <strong>new key</strong>. The entitlement sets are copied. LicenPro emails the new key when the trial has the customer's email; otherwise send it yourself.</li>
      </ol>

      <h2>Trials page operations</h2>
      <p>Sidebar: <strong>Trials</strong>. Extend and Convert show only while the trial is <strong>Active</strong>.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Filter by status</strong> — Active, Expired, Converted, Cancelled.</li>
        <li><strong>Search</strong> — trial name, version, product, license name, license key.</li>
        <li><strong>Extend trial</strong> — push expiry date; writes an audit entry.</li>
        <li><strong>End trial</strong> — the app stops at its next online check. An Offline trial that does not connect runs until its end date.</li>
        <li><strong>Create trial license</strong> — opens the license wizard with the type <strong>Trial</strong> chosen.</li>
        <li><strong>Open license detail</strong> — full activations/sessions context for escalations.</li>
      </ul>

      <h2>Trial vs subscription</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Trial</strong> — evaluation SKU; often single-seat; marketing funnels; may auto-expire without payment.</li>
        <li><strong>Subscription</strong> — recurring term tied to billing renewal; see ${link('/subscription-license', 'Subscription model')}.</li>
      </ul>

      <h2>Roles</h2>
      <p>The owner of the product can extend, end and convert its trials. Members cannot.</p>

      <p>${link('/api/trials-transfers', 'Trials &amp; transfers API')} · ${link('/trial-license', 'Trial license model')} · ${link('/guides/platform/licenses', 'Licenses (vendor)')} · ${link('/guides/platform/analytics', 'Analytics')}</p>
    `,
  },
  analytics: {
    title: 'Analytics & statistics',
    lead: 'Adoption KPIs, activation trends, license mix and exports, for the products of an institution.',
    body: `
      <p>The <strong>Analytics</strong> dashboard consolidates operational metrics: how many licenses are active, where activations spike, trial conversion pressure, and product-level adoption. It complements point-in-time lists (Licenses, Activations) with time-series views.</p>

      <h2>Dashboard route</h2>
      <p>Open <strong>Analytics</strong> from the sidebar. Single page with filterable sections—no sub-tabs.</p>

      <h2>Page sections</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Institution</strong> — you need an institution. The page counts the products assigned to the one you choose.</li>
        <li><strong>Period</strong> — 7D, 30D, 90D, 1Y or All.</li>
        <li><strong>Charts</strong> — activations over time, license types, licenses by status, and the products with the most licenses.</li>
        <li><strong>Trials and tickets</strong> — trial numbers and your support tickets.</li>
        <li><strong>Credits and usage</strong> — for Credit-Based and Usage-Based licenses.</li>
      </ul>

      <h2>Export</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Export</strong> — choose the institution, format (PDF, CSV, Excel) and dates in the export window. The quick PDF, CSV and Excel buttons export all your institutions.</li>
      </ul>

      <h2>Related audit surfaces</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>My Audit Logs</strong> (<code>/dashboard/audit-logs</code>) — your actions, and what your apps do with your API keys, such as license checks.</li>
        <li>The <strong>Audit Logs</strong> tab of an institution or a product.</li>
      </ul>

      <p>Audit logs need the Pro plan.</p>

      <h2>Data sources (API)</h2>
      <p>The same numbers are under <code>/api/Statistics</code>: ${link('/api/telemetry', 'Statistics, logs &amp; notifications')}.</p>

      <h2>Roles</h2>
      <p>The Owner, Admins and Reseller Admins of the institution see its analytics. A Product Owner sees only the products assigned to them. Members see none.</p>

      <p>${link('/guides/platform/organizations', 'Institutions')} · ${link('/guides/platform/activations', 'Activations')} · ${link('/guides/platform/overview', 'System overview')}</p>
    `,
  },
  storage: {
    title: 'Storage connectors',
    lead: 'Keep your release files in your own storage: Google Drive, OneDrive, your own server, or an S3-compatible bucket.',
    body: `
      <p>LicenPro does not keep your release files. You connect a storage, and the <code>.zip</code> file of each release stays there.</p>

      <h2>Storage lifecycle</h2>
      <ol style="margin-left:1.25rem;">
        <li><strong>Connect</strong> — open <strong>Storage</strong> and choose a provider.</li>
        <li><strong>Upload</strong> — upload the file in the release form. With OneDrive, S3 or your own server you can also pick a file that is already there.</li>
        <li><strong>Publish</strong> — publish the ${link('/guides/platform/releases', 'release')}: LicenPro checks and signs the file.</li>
        <li><strong>Update</strong> — the app downloads the update from LicenPro, after the license check.</li>
        <li><strong>Disconnect</strong> — files of releases that use this storage cannot be downloaded until you connect it again.</li>
      </ol>

      <h2>Storage hub</h2>
      <p>Sidebar: <strong>Storage</strong>. Connect a storage before you add files to releases.</p>

      <h2>Provider comparison</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Google Drive</strong> — one click with LicenPro's own Google app (no Google Cloud project); LicenPro sees only the files it creates; upload/list/delete via <code>/api/storage/google-drive/…</code>; Pro plan.</li>
        <li><strong>OneDrive</strong> — one click with LicenPro's own Microsoft app (no Azure app registration); personal and work or school accounts; a <code>LicenPro</code> folder is created on connect; list/upload via <code>/api/storage/onedrive/…</code>; Pro plan.</li>
        <li><strong>Custom server</strong> — your own server over SFTP, FTPS, FTP or HTTP(S) WebDAV; list/upload via <code>/api/storage/custom-server/…</code>; included on every plan (the Free plan's only storage).</li>
        <li><strong>S3-compatible</strong> — your own bucket on Amazon S3, Cloudflare R2, Backblaze B2, Wasabi, DigitalOcean Spaces, Hetzner or MinIO; access key instead of OAuth; list/upload via <code>/api/storage/s3/…</code>; Pro plan.</li>
      </ul>

      <h2>Google Drive</h2>
      <p>Open <strong>Storage → Google Drive</strong> (or pick Google Drive in a release) and click <strong>Connect Google Drive</strong>. Choose the Google account for your release files (any account, not necessarily the one you use for LicenPro) and approve one consent screen. No Google Cloud project, client ID or secret is needed.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>What LicenPro can access</strong> — only the files and folders it creates in your Drive (Google's <code>drive.file</code> permission). It cannot see or change your other files. A <code>LicenPro</code> folder is created for your releases.</li>
        <li><strong>Upload through LicenPro</strong> — files you add to Drive yourself are not visible to LicenPro, so upload release files from the release form.</li>
        <li><strong>Connected before October 2026 with your own Google Cloud client?</strong> Click <strong>Connect</strong> once more. Release files linked before the change keep downloading for your customers; upload one again from its release to move it to the new connection.</li>
        <li>Tokens are stored encrypted. <strong>Disconnect</strong> removes LicenPro's access; you can also remove it from your Google account's third-party access page.</li>
      </ul>

      <h2>OneDrive</h2>
      <p>Open <strong>Storage → OneDrive</strong> (or pick OneDrive in a release) and click <strong>Connect OneDrive</strong>. Sign in with the Microsoft account for your release files (personal, or work or school; not necessarily the one you use for LicenPro) and approve one consent screen. No Azure app registration, client ID, secret or redirect URI is needed.</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>What LicenPro can access</strong> — your own OneDrive files (Microsoft's <code>Files.ReadWrite</code> permission, shown as "read and write your files"), your email (<code>User.Read</code>) and a lasting connection (<code>offline_access</code>). LicenPro works only in the folders you use for releases.</li>
        <li><strong>LicenPro folder</strong> — created at the root of your OneDrive when you connect; an existing <code>LicenPro</code> folder is reused.</li>
        <li><strong>Work or school accounts</strong> — some organizations let only an admin approve new apps. If Microsoft asks for admin approval, ask your Microsoft 365 admin to approve "LicenPro Storage", or connect a personal account. A work account also needs a OneDrive (SharePoint Online) license.</li>
        <li><strong>Connected earlier with your own Azure app?</strong> Click <strong>Connect</strong> once more with the same Microsoft account: your folder and the release files already linked keep working.</li>
        <li>Tokens are stored encrypted and refreshed automatically. <strong>Disconnect</strong> removes LicenPro's access; you can also remove it at <code>account.microsoft.com/privacy/app-access</code> (personal) or <code>myapps.microsoft.com</code> (work).</li>
      </ul>

      <h2>S3-compatible storage</h2>
      <p>One connector covers every service that speaks the S3 API. Each service (Amazon S3, Cloudflare R2, Backblaze B2, Wasabi, DigitalOcean Spaces, Hetzner, MinIO) has its own card under <strong>Storage → Connect a provider</strong>; <strong>Connect</strong> opens the setup with that service picked, its endpoint format and addressing style already filled in (and the region for R2).</p>
      <ol style="margin-left:1.25rem;">
        <li><strong>Cloudflare R2</strong> — create a bucket, then an R2 API token with <em>Object Read &amp; Write</em> limited to that bucket. Endpoint <code>https://&lt;account-id&gt;.r2.cloudflarestorage.com</code>, region <code>auto</code>. R2 charges no egress fees, which suits update delivery.</li>
        <li><strong>Amazon S3</strong> — create a bucket and an IAM user whose policy allows <code>s3:ListBucket</code> on the bucket (limited to your prefix with an <code>s3:prefix</code> condition) and <code>s3:GetObject</code>, <code>s3:PutObject</code>, <code>s3:DeleteObject</code> on <code>arn:aws:s3:::BUCKET/PREFIX*</code>. No endpoint needed; enter the bucket's region. The setup page generates this policy for you.</li>
        <li><strong>Others</strong> (B2, Wasabi, Spaces, Hetzner, MinIO) — enter the endpoint and the region shown with your bucket; path-style addressing is on by default.</li>
        <li>Optionally set a <strong>folder prefix</strong> (default <code>licenpro/</code>): LicenPro only lists and uploads under it.</li>
        <li><strong>Save &amp; Test</strong> — LicenPro lists the prefix, then writes, reads and deletes a small probe object. The secret key is stored encrypted and never shown again.</li>
      </ol>
      <ul style="margin-left:1.25rem;">
        <li>The endpoint must be <code>https</code> on a public address; private, loopback and cloud-metadata addresses are refused.</li>
        <li>The bucket can stay private. SDK update packages download through the LicenPro API after the license check, as for every provider, and are verified (size, SHA-256, signature) before install.</li>
        <li>Customers download through LicenPro, after the license check.</li>
        <li>Changing the endpoint or bucket while releases use it asks for confirmation; those releases must have their update package verified again.</li>
      </ul>

      <h2>Operator workflow</h2>
      <ol style="margin-left:1.25rem;">
        <li>Open <strong>Storage</strong> in the sidebar.</li>
        <li>Choose a provider. Google Drive and OneDrive: sign in and approve. Your own server: host name or IP address, port, user name, password and base path. S3: endpoint, region, bucket and access key.</li>
        <li>Your own server: click <strong>Test Connection</strong>. S3: <strong>Save &amp; Test</strong>.</li>
        <li>In the release form, step <strong>Files</strong>, click <strong>Upload</strong> or <strong>Browse</strong>.</li>
        <li>Test the update with one license before you offer it to everyone.</li>
      </ol>

      <h2>Roles &amp; plans</h2>
      <ul style="margin-left:1.25rem;">
        <li><strong>Product owners</strong> — typically configure storage used by their releases.</li>
        <li><strong>Free plan</strong> — Custom Server only.</li>
        <li><strong>Pro plan</strong> — Custom Server, Google Drive, OneDrive and every S3-compatible service.</li>
        <li><strong>Existing connections</strong> — an account on Free that is already connected to Google Drive, OneDrive or S3 can still manage or disconnect it.</li>
      </ul>

      <p>${link('/api/storage', 'Storage REST topic')} · ${link('/guides/platform/releases', 'Releases')} · ${link('/sdk/updates-logging', 'SDK updates')}</p>
    `,
  },
  'account-settings': {
    title: 'Account settings',
    lead: 'Operator profile, security, notifications, subscription plan, billing, API keys, and account deletion—separate from per-product RSA keys.',
    body: `
      <p><strong>Account settings</strong> manage <em>you</em> as a platform user—not a product or an institution. Product signing keys live under Product → Settings (${link('/rsa-keys', 'RSA keys guide')}); the <strong>API key</strong> your app needs is here, in your account.</p>

      <h2>Route</h2>
      <p>Open <strong>Settings</strong> (gear icon) from the sidebar. The menu has My Profile, Security, Notifications, Manage plan, Billing, API keys and Danger zone. Billing is its own page.</p>

      <h2>Settings sections</h2>

      <h3>My Profile</h3>
      <p>Photo, full name, company, phone, date of birth, country, address and a short text about you. The email cannot be changed here.</p>

      <h3>Security</h3>
      <p>Change your password (accounts that sign in with Google or Microsoft change it there), and see where your account is signed in.</p>
      <p><strong>Signed-in devices</strong> lists every browser signed in to your account: the browser and system, the IP address, the last activity, and <strong>This device</strong> for the one you are using. <strong>Sign out</strong> ends one sign-in; <strong>Sign out of all other devices</strong> ends all but this one. A signed-out browser stops working within a minute. Sign out any device you do not recognize, then change your password.</p>
      ${screenshot('account-signed-in-devices.png', 'Account Settings, Security, Signed-in devices: This device 1, Sign out 2, Sign out of all other devices 3; IP addresses hidden')}

      <h3>Notifications</h3>
      <p>Turn these on or off: Email Notifications (all emails), Product Updates, License Alerts, Security Alerts, Marketing Emails, and automatic update checks. Critical security emails are always sent.</p>

      <h3>Manage plan</h3>
      <p>Your plan and its limits, and the upgrade to Pro. The <strong>Free</strong> plan has: 1 institution, 1 product, 3 releases per product, 7 licenses, 7 activations, 2 entitlement sets per product with 5 features each, Perpetual and Trial licenses, and Custom Server storage. <strong>Pro</strong> has no such limits, and adds all license types, invitations, audit logs, the Sessions page, advanced analytics and cloud storage. If Pro ends, extra products are locked until you renew.</p>

      <h3>Billing</h3>
      <p>Unpaid items, recent payments, renewal reminders, and cancelling the plan.</p>

      <h3>API keys</h3>
      <p>Your app needs an API key to activate and validate licenses. Click <strong>Generate API Key</strong>:</p>
      <ul style="margin-left:1.25rem;">
        <li><strong>Name</strong>, <strong>Description</strong> (optional), <strong>Expiration Date</strong> (leave it empty for a key inside an app you ship).</li>
        <li>The key works for all the products your account manages. There are no scopes to choose.</li>
        <li>It is shown only once: copy it into <code>licenpro.settings.json</code> (${link('/quick-start#api-key', 'step by step')}).</li>
        <li><strong>Revoke Key</strong> and <strong>Delete key</strong> — new checks with the key are refused at once. An app that is already open keeps running until its next start.</li>
      </ul>

      <h3>Danger zone</h3>
      <p><strong>Sign Out Everywhere</strong> ends all your sign-ins. <strong>Deleting your account</strong> is for ever: it also deletes the institutions you own and all your products, with their releases and licenses.</p>

      <p>${link('/api/auth-users', 'Sign-in &amp; users API')} · ${link('/api/security', 'Security API')} · ${link('/api/billing', 'Your plan (API)')} · ${link('/guides/platform/overview', 'System overview')}</p>
    `,
  },
};

export function getPlatformTopicEn(slug: string): DocTopic | null {
  return PLATFORM_GUIDES_EN[slug] ?? null;
}
