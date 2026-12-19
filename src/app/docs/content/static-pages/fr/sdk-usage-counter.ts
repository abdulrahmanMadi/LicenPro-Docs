import { fig, said } from '../examples-helpers';

/** Guide : compter les jetons IA et tout autre usage avec le compteur d'usage, depuis votre serveur ou depuis l'application (SDK 1.17). */
export const HTML = `<header class="help-page-header">
    <h1>Compter l'usage IA (Usage API)</h1>
    <p class="lead">
      Le compteur d'usage tient un registre, où toute modification se voit, de ce que vos clients utilisent, par exemple les jetons de chaque
      requête IA de votre application. LicenPro compte et rapporte ; il ne fixe aucun prix et ne facture rien. Vous lisez les
      totaux et facturez vous-même vos clients. L'usage peut venir de votre serveur ou de votre application sur le PC du
      client, et les deux arrivent dans le même compteur.
    </p>
  </header>

  <div class="integration-grid">
    <div class="integration-card"><i class="ki-outline ki-chart-simple"></i><h4>Tout type de licence</h4><p>Fonctionne à côté de chaque licence, pas seulement Credit-Based ou Usage-Based.</p></div>
    <div class="integration-card"><i class="ki-outline ki-shield-tick"></i><h4>Personne ne peut le modifier</h4><p>Registre en ajout seul, chaîne de hachage, points de contrôle quotidiens et relevés mensuels signés.</p></div>
    <div class="integration-card"><i class="ki-outline ki-arrows-circle"></i><h4>Deux voies d'entrée</h4><p>Votre serveur avec une requête signée, ou votre application avec le SDK.</p></div>
  </div>

  <div class="help-callout info">
    <i class="ki-outline ki-information"></i>
    <div>
      <span class="callout-title">Ce ne sont pas des crédits</span>
      <p>Une licence <a href="/credit-based-license">Credit-Based</a> ou <a href="/usage-based-license">Usage-Based</a> a un
      solde que LicenPro débite et qui peut s'épuiser. Le compteur d'usage n'a pas de solde : il enregistre seulement ce qui a
      été utilisé, pour que vous le facturiez plus tard. Un produit peut utiliser les deux.</p>
    </div>
  </div>

  <h2>Quelle voie choisir</h2>
  <table class="doc-table">
    <thead><tr><th></th><th>Votre serveur (signé)</th><th>Votre application (SDK)</th></tr></thead>
    <tbody>
      <tr><td>Qui envoie</td><td>Votre backend, après chaque appel au modèle</td><td>L'application sur le PC du client, pour sa propre licence</td></tr>
      <tr><td>Authentification</td><td>Paire de clés Ed25519 : chaque requête est signée, un nonce par requête</td><td>Votre clé API et la clé de licence, comme tout appel du SDK</td></tr>
      <tr><td>À qui revient l'usage</td><td>Le <code>subject</code> que vous envoyez (votre identifiant client) ; clé de licence facultative</td><td>Toujours la licence chargée ; l'application ne peut pas choisir</td></tr>
      <tr><td>Idéal pour</td><td>Une facturation hors de portée du client</td><td>Les applications de bureau qui appellent le modèle elles-mêmes, sans serveur</td></tr>
      <tr><td>Activation</td><td>Créer un identifiant serveur</td><td>Settings → Let the app report usage</td></tr>
    </tbody>
  </table>
  <p>L'application tourne sur l'appareil de votre client : une version modifiée pourrait déclarer moins que l'usage réel. Si ces chiffres servent à facturer, préférez votre serveur.</p>

  <h2>Étape 1 — Activer le compteur</h2>
  ${fig('usage-api-guide.png', "Onglet Usage API du produit : Counting 1 et le guide en quatre étapes avec l'identifiant serveur ou la déclaration par l'application 2", "Products → votre produit → Usage API. (1) Le compteur est actif. (2) Le guide accepte un identifiant serveur ou la déclaration par l'application comme émetteur.")}
  <p>L'onglet apparaît sur chaque produit. Le guide vous mène en quatre étapes : activer le compteur, ajouter un émetteur, envoyer le premier événement et, si vous le souhaitez, un webhook.</p>

  <h2 id="app">Étape 2a — Laisser votre application déclarer (SDK 1.17)</h2>
  ${fig('usage-api-settings.png', "Paramètres Usage API : Count usage for this product 1, Let the app report usage 2, l'avertissement sur les applications des clients 3", "Usage API → Settings : (1) compter l'usage de ce produit, (2) laisser l'application déclarer, (3) le rappel qu'une version modifiée pourrait déclarer moins.")}
  <p>Activez les deux interrupteurs et enregistrez. Puis, après une validation réussie, déclarez ce que chaque requête IA a utilisé. <code>LicenPro.SDK</code> <strong>1.17.0</strong> ou plus récent :</p>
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
    <li>Chaque déclaration a un identifiant d'événement. Renvoyer le même identifiant donne ${said('already counted')} et ne compte jamais deux fois : réessayer est toujours sûr, et les échecs temporaires sont réessayés pour vous avec le même identifiant.</li>
    <li>Pour garder une déclaration malgré une coupure, créez vous-même un <code>UsageEvent</code> (<code>using LicenPro.Models.Usage;</code> ; <code>UsageEvent.ForAiRequest</code> lui donne un nouvel identifiant), conservez-le et renvoyez-le plus tard avec <code>client.ReportUsageAsync(evt)</code>. Définissez <code>OccurredAt</code>, sinon il compte pour le jour où il arrive ; il doit arriver dans le délai <strong>Late events</strong> (48 heures au départ).</li>
    <li>Jusqu'à 100 événements par requête ; les listes plus longues sont découpées pour vous.</li>
  </ul>
  <p>VB.NET :</p>
  <pre><code>Imports LicenPro.SDK
Imports LicenPro.Models.Usage

Dim result As UsageReportResult = Await client.ReportAiUsageAsync("gpt-4o-mini", 1200, 300)
Dim usage As LicenseUsageResult = Await client.GetUsageAsync()</code></pre>
  <p>Python (le paquet <code>licenpro</code>, même bibliothèque native) :</p>
  <pre><code>from licenpro import LicenseClient, LicenProError

with LicenseClient("license.bin", public_key=PUBLIC_KEY, license_key=LICENSE_KEY) as client:
    if client.validate().is_valid:
        try:
            client.report_ai_usage("gpt-4o-mini", 1200, 350)   # model, input tokens, output tokens
            print(client.usage().total["totalTokens"])
        except LicenProError as error:
            print(error.code, error.message)                   # offline, or app reporting is off</code></pre>

  <h3>Ce que voit votre client</h3>
  ${fig('usage-app-ai-window.png', 'Fenêtre AI assistant de BillCraft : Ask 1, Reported 304 tokens for this license 2, la liste de la session avec counted 3', "La fenêtre AI assistant de BillCraft Desktop 1.8.1 (<code>AiAssistantForm.cs</code> dans l'exemple WinForms ; les réponses sont simulées) : (1) poser la question, (2) les jetons sont déclarés juste après la réponse, (3) chaque requête et la réponse du compteur.")}
  ${fig('usage-app-ai-totals.png', 'Fenêtre AI assistant de BillCraft : 1,076 jetons ce mois-ci 1 et les totaux par modèle 2', 'La même fenêtre plus bas : (1) les jetons de cette licence ce mois-ci, via <code>GetUsageAsync</code>, (2) par modèle.')}

  <h2 id="server">Étape 2b — Déclarer depuis votre serveur</h2>
  <p>Créez un identifiant sous <strong>Usage API → Credentials</strong> : collez votre clé publique Ed25519 ou laissez LicenPro générer la paire (la clé privée s'affiche une seule fois et n'est pas conservée). Donnez-lui <strong>Record usage</strong> (<code>write</code>) et limitez-le aux adresses de vos serveurs. Signez ensuite chaque requête :</p>
  <pre><code>POST /api/usage/v1/events
X-LP-Key-Id: lpu_...
X-LP-Timestamp: 1764871200          (Unix seconds, within 5 minutes)
X-LP-Nonce: 9fQ2...                 (16-64 characters, never reused)
X-LP-Content-SHA256: (hex of the body)
X-LP-Signature: (Base64 Ed25519 of "LP-USAGE-V1\\nPOST\\n/api/usage/v1/events\\n\\n" + timestamp + "\\n" + nonce + "\\n" + sha256)

{ "events": [ { "eventId": "resp_01J9Z8...", "subject": "customer-123", "model": "gpt-4o-mini",
                "inputTokens": 1200, "outputTokens": 350 } ] }</code></pre>
  <p>La section Developer reference de l'onglet contient du code Python et Node.js prêt à l'emploi avec l'adresse de votre serveur. Une erreur se corrige par une annulation (<code>POST /api/usage/v1/events/{eventId}/reverse</code>, demande <strong>Correct records</strong>, <code>admin</code> ; corps : <code>reversalEventId</code> et <code>reason</code>) tant que le mois est ouvert ; aucun événement n'est jamais modifié ni supprimé.</p>

  <h2>Étape 3 — Lire les résultats</h2>
  ${fig('usage-api-events-source.png', "Tableau des derniers événements : la licence d'une déclaration de l'application 1 et la colonne Source App ou Server 2 ; identifiants de licence masqués", "Usage API → Overview → Latest events : (1) les déclarations de l'application appartiennent à la licence, (2) Source indique App ou Server.")}
  ${fig('usage-license-card.png', 'Carte compteur IA de la page de licence : App reporting on 1, jetons du mois 2, par modèle 3', "Licenses → la licence → AI &amp; usage counter : (1) l'application peut-elle déclarer, (2) les jetons du mois avec entrée, sortie et requêtes, (3) par modèle.")}
  <ul>
    <li><strong>Overview</strong> : totaux par client (et par modèle), derniers événements, exports CSV quotidiens et par événement.</li>
    <li><strong>Monthly statements</strong> (relevés mensuels) : un mois se clôt 48 heures après sa fin (la fenêtre des événements tardifs) ; ses totaux deviennent définitifs et signés avec la clé du produit.</li>
    <li><strong>Webhooks</strong> : LicenPro prévient votre serveur quand un jour ou un mois se clôt, ou quand l'usage dépasse le plafond horaire : <a class="doc-inline-link" href="/webhooks">Webhooks</a>.</li>
    <li>Votre serveur peut lire les mêmes données avec un identifiant qui a <strong>Read reports</strong> (<code>read</code>) : <code>GET /api/usage/v1/usage</code>, <code>/events</code>, <code>/statements</code>, <code>/checkpoints</code>, <code>/export</code>.</li>
  </ul>

  <h2>Limites de sécurité</h2>
  <table class="doc-table">
    <thead><tr><th>Paramètre</th><th>Effet</th></tr></thead>
    <tbody>
      <tr><td>Late events (hours)</td><td>Retard maximal d'un événement ; un mois se clôt ce délai après sa fin (48 par défaut).</td></tr>
      <tr><td>Largest count per field</td><td>Une valeur plus grande dans un événement est refusée (${said('ValueTooLarge')}).</td></tr>
      <tr><td>Hourly cap per customer</td><td>Ce qui le dépasse est mis de côté pour revue, jamais compté en silence : comptez-le ou rejetez-le dans Overview.</td></tr>
      <tr><td>Allowed models</td><td>Les événements des autres modèles sont refusés (${said('UnknownModel')}).</td></tr>
    </tbody>
  </table>

  <h2>Résultats et messages (déclaration par l'application)</h2>
  <table class="doc-table">
    <thead><tr><th>Code</th><th>Signification</th></tr></thead>
    <tbody>
      <tr><td><code>accepted</code> / <code>duplicate</code></td><td>Compté maintenant / reçu plus tôt avec le même identifiant d'événement, donc pas compté de nouveau</td></tr>
      <tr><td><code>quarantined</code></td><td>Au-dessus du plafond horaire, mis de côté pour votre revue : <strong>Count it</strong> ou <strong>Discard</strong></td></tr>
      <tr><td><code>rejected</code></td><td>Cet événement a été refusé, par exemple un modèle inconnu ou une valeur trop grande. <code>result.Success</code> vaut toujours true : lisez <code>result.Rejected</code> et <code>result.Results</code></td></tr>
      <tr><td><code>Unauthorized</code></td><td>La clé API est absente ou incorrecte</td></tr>
      <tr><td><code>AppReportingDisabled</code></td><td>${said('This product does not accept usage reported by the app')}</td></tr>
      <tr><td><code>UsageDisabled</code></td><td>Le compteur est désactivé pour le produit</td></tr>
      <tr><td><code>LicenseInvalid</code> / <code>LicenseExpired</code></td><td>La licence est révoquée, suspendue ou expirée</td></tr>
      <tr><td><code>ApiKeyNotForProduct</code></td><td>La clé API n'appartient pas au produit de la licence</td></tr>
      <tr><td><code>NetworkError</code>, <code>ServerError</code>, <code>RateLimited</code></td><td>Temporaire (<code>IsRetryable</code>) : renvoyez les mêmes événements</td></tr>
    </tbody>
  </table>

  <section class="next-steps-section" style="margin-top: 2rem;">
    <h2>Voir aussi</h2>
    <div class="integration-grid">
      <a href="/credit-based-license#plans" class="integration-card"><i class="ki-outline ki-wallet"></i><h4>Licence Credit-Based</h4><p>Soldes et plans de compteur</p></a>
      <a href="/sdk/python" class="integration-card"><i class="ki-outline ki-code"></i><h4>SDK Python</h4><p>report_ai_usage et usage</p></a>
      <a href="/changelog" class="integration-card"><i class="ki-outline ki-notepad-edit"></i><h4>Journal des modifications</h4><p>SDK 1.17.0</p></a>
    </div>
  </section>
`;
