/** Code blocks of the first-time setup (Quick start, .NET page, RSA page): one copy, so the three languages never differ. */

const code = (text: string): string => `<pre><code>${text}</code></pre>`;

/** The two keys in the project: the public key is compiled in, the settings file is copied beside the exe. */
export const CSPROJ_KEYS = code(`&lt;ItemGroup&gt;
  &lt;PackageReference Include="LicenPro.SDK" Version="1.18.0" /&gt;
&lt;/ItemGroup&gt;

&lt;ItemGroup&gt;
  &lt;!-- Public key: compiled into your app --&gt;
  &lt;EmbeddedResource Include="LicenPro.PublicKey.txt" LogicalName="LicenPro.PublicKey.txt" /&gt;

  &lt;!-- API key: copied beside your exe --&gt;
  &lt;None Update="licenpro.settings.json"&gt;
    &lt;CopyToOutputDirectory&gt;PreserveNewest&lt;/CopyToOutputDirectory&gt;
  &lt;/None&gt;
&lt;/ItemGroup&gt;`);

export const CSPROJ_PUBLIC_KEY = code(`&lt;ItemGroup&gt;
  &lt;EmbeddedResource Include="LicenPro.PublicKey.txt" LogicalName="LicenPro.PublicKey.txt" /&gt;
&lt;/ItemGroup&gt;`);

export const CSPROJ_SETTINGS = code(`&lt;ItemGroup&gt;
  &lt;None Update="licenpro.settings.json"&gt;
    &lt;CopyToOutputDirectory&gt;PreserveNewest&lt;/CopyToOutputDirectory&gt;
  &lt;/None&gt;
&lt;/ItemGroup&gt;`);

export const SETTINGS_JSON = code(`{
  "LicensingSecrets": {
    "ApiKey": "paste your API key here"
  }
}`);

export const INSTALL_SDK = code(`dotnet add package LicenPro.SDK`);

export const GITIGNORE_SETTINGS = code(`licenpro.settings.json`);

export const NEW_TEST_APP = code(`dotnet new console -n MyApp
cd MyApp`);

/** Smallest program that validates a license (console app, public key embedded). */
export const VALIDATE_PROGRAM = code(`using LicenPro.SDK;

// Keep this client for as long as your app runs: it owns the online session.
await using var client = new LicenseClient(new LicenseClientOptions
{
    // The file from step 5
    LicenseFilePath = @"C:\\Licenses\\My_App_license.bin",
    // The key your customer types
    LicenseKey = "PASTE-THE-LICENSE-KEY"
});

var result = await client.ValidateAsync();

Console.WriteLine(result.IsValid
    ? $"Licensed: {result.License!.Type}"
    : $"{result.ErrorTitle}: {result.ErrorMessage}");`);

export const DESKTOP_STARTUP = code(`using LicenPro.SDK.AppHosting;

internal static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        SdkBootstrap.OnApplicationStartup();   // settings and pending updates, before any window
        Application.Run(new MainForm());
    }
}`);
