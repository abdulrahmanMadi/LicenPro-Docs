import { HOOK_ANOMALY, HOOK_CHECKPOINT, HOOK_CSHARP, HOOK_NODE, HOOK_STATEMENT } from '../webhook-code';

/** Webhooks du compteur d'usage, les seuls que LicenPro envoie. */
export const HTML = `<header class="help-page-header">
    <h1>Webhooks</h1>
    <p class="lead">
      Un webhook est un message que LicenPro envoie à votre serveur quand quelque chose se passe. Les webhooks appartiennent au
      <a href="/sdk/usage-counter" class="doc-inline-link">compteur d'usage</a> d'un produit : votre serveur est prévenu quand un jour ou un mois d'usage se ferme,
      ou quand l'usage dépasse votre plafond horaire.
    </p>
  </header>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Seulement pour le compteur d'usage</span>
      <p>Il n'y a pas de webhooks pour les licences, les activations, les sessions ou les paiements. Pour les suivre, utilisez le tableau de bord ou l'<a href="/api/overview" class="doc-inline-link">API REST</a>.</p>
    </div>
  </div>

  <h2>Ajouter un webhook</h2>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Activez le compteur d'usage : <strong>Products → votre produit → Usage API → Settings</strong>, activez <strong>Count usage for this product</strong>, et cliquez sur <strong>Save settings</strong>.</li>
    <li>Dans <strong>Webhooks</strong>, cliquez sur <strong>Add webhook</strong>.</li>
    <li>Saisissez l'adresse (<strong>Address</strong>) sur votre serveur et choisissez les événements (<strong>Events</strong> ; tous sont choisis au départ), puis cliquez sur <strong>Add webhook</strong>.</li>
    <li>Copiez le <strong>Webhook signing secret</strong> (il commence par <code>whsec_</code>). Il n'est affiché qu'une fois.</li>
    <li>Cliquez sur <strong>Send test</strong>. Le test arrive en une minute environ ; voyez le résultat dans <strong>Deliveries</strong>.</li>
  </ol>
  <p>L'adresse doit commencer par <code>https://</code> et être accessible sur Internet. Les adresses privées et locales sont refusées, et les redirections ne sont pas suivies. Un produit peut avoir jusqu'à 5 webhooks.</p>

  <h2>Événements</h2>
  <table class="doc-table">
    <thead><tr><th>Événement</th><th>Quand il est envoyé</th></tr></thead>
    <tbody>
      <tr><td><code>usage.anomaly</code></td><td>Un rapport a fait dépasser à un client le <strong>Hourly cap per customer</strong>. Il est retenu pour votre vérification, pas compté.</td></tr>
      <tr><td><code>checkpoint.created</code></td><td>Un jour est terminé (UTC), même sans usage. Envoyé dans l'heure environ qui suit minuit UTC.</td></tr>
      <tr><td><code>statement.closed</code></td><td>Un mois est définitif. Il se ferme après le délai <strong>Late events</strong> (48 heures au départ).</td></tr>
      <tr><td><code>webhook.test</code></td><td>Vous avez cliqué sur <strong>Send test</strong>.</td></tr>
    </tbody>
  </table>
  <p>Chaque message contient <code>id</code>, <code>type</code>, <code>createdAt</code> (UTC), <code>productId</code> et <code>data</code>.</p>
  <h3>usage.anomaly</h3>
  ${HOOK_ANOMALY}
  <h3>checkpoint.created</h3>
  ${HOOK_CHECKPOINT}
  <h3>statement.closed</h3>
  ${HOOK_STATEMENT}
  <p><code>data.signature</code> est la signature de <code>data.payload</code> avec la clé de votre produit (RSA-SHA256, Base64). Gardez les deux comme preuve des chiffres. Pour <code>statement.closed</code>, gardez aussi <code>data.totalsJson</code>, exactement comme il est arrivé : le texte signé contient son SHA-256.</p>
  <p><code>...</code> dans un exemple veut dire que nous l'avons raccourci : les vrais messages ont quelques champs de plus.</p>

  <h2>Vérifier la signature</h2>
  <p>N'importe qui peut envoyer un message à votre adresse : vérifiez donc chaque message avant de lui faire confiance. Ces en-têtes accompagnent chaque message :</p>
  <table class="doc-table">
    <thead><tr><th>En-tête</th><th>Valeur</th></tr></thead>
    <tbody>
      <tr><td><code>X-LP-Webhook-Id</code></td><td>Le même que <code>id</code> dans le message. Il ne change pas quand le message est renvoyé.</td></tr>
      <tr><td><code>X-LP-Webhook-Event</code></td><td>Le nom de l'événement.</td></tr>
      <tr><td><code>X-LP-Webhook-Timestamp</code></td><td>L'heure d'envoi, en secondes Unix.</td></tr>
      <tr><td><code>X-LP-Webhook-Signature</code></td><td><code>v1=</code> suivi de la signature.</td></tr>
    </tbody>
  </table>
  <ol style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Reliez l'id, l'heure et le corps brut par des points : <code>{id}.{timestamp}.{body}</code>.</li>
    <li>Calculez le HMAC-SHA256 de ce texte. La clé est le secret entier en texte, avec <code>whsec_</code>.</li>
    <li>Écrivez le résultat en hexadécimal minuscule, mettez <code>v1=</code> devant, et comparez-le à l'en-tête.</li>
    <li>Refusez un message dont l'heure date de plus de 5 minutes.</li>
  </ol>
  <p>Utilisez le corps exactement comme il est arrivé. Si vous lisez le JSON puis le réécrivez, la signature ne correspond plus.</p>
  <h3>C# (ASP.NET Core)</h3>
  ${HOOK_CSHARP}
  <h3>Node.js</h3>
  ${HOOK_NODE}
  <p>Avec Express, utilisez <code>express.raw({ type: 'application/json' })</code> sur cette route, pas <code>express.json()</code>.</p>

  <h2>Votre réponse, et ce qui se passe en cas d'échec</h2>
  <ul style="margin: 0.5rem 0 1rem 1.25rem;">
    <li>Répondez par n'importe quel <code>2xx</code> en moins de 10 secondes. Enregistrez d'abord le message, puis faites le travail lent.</li>
    <li>Toute autre réponse est un essai raté. LicenPro réessaie après 1 minute, 5 minutes, 30 minutes, puis 2, 6, 12 et 24 heures : 8 essais en tout.</li>
    <li>Le même message peut arriver deux fois, et les messages peuvent arriver dans un autre ordre. Ignorez un <code>id</code> déjà traité.</li>
    <li>Après 50 essais ratés de suite, le webhook affiche <strong>Turned off</strong>. Pour le réactiver, cliquez sur <strong>New secret</strong> et mettez le nouveau secret sur votre serveur.</li>
    <li>Vous pouvez lire ce que vous avez manqué : <code>GET /api/usage/v1/checkpoints</code>, <code>/statements/{periodStart}</code> (un mois avec ses totaux) et <code>/quarantine</code> (les événements qui attendent encore votre vérification). Signez ces requêtes avec un identifiant (credential) qui a <strong>Read reports</strong>, comme montré dans <a href="/sdk/usage-counter" class="doc-inline-link">Compter l'usage IA</a> ; une clé API ne fonctionne pas ici.</li>
  </ul>
  <p><strong>New secret</strong> arrête l'ancien secret tout de suite : changez votre serveur en même temps.</p>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>Voir aussi</h2>
    <div class="integration-grid">
      <a href="/sdk/usage-counter" class="integration-card"><i class="ki-outline ki-chart-simple"></i><h4>Compter l'usage IA</h4><p>Activer le compteur et envoyer l'usage</p></a>
      <a href="/api/overview" class="integration-card"><i class="ki-outline ki-data"></i><h4>API REST</h4><p>Toutes les routes</p></a>
    </div>
  </section>
`;
