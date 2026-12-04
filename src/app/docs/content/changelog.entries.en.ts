import type { ChangelogEntry } from './changelog.types';

export const CHANGELOG_ENTRIES_EN: ChangelogEntry[] = [
    {
      version: '2.9.0',
      date: 'December 4, 2026',
      type: 'minor',
      highlights: [
        'Usage counter: count AI tokens and any other usage, from your server (signed) or from your app (SDK 1.17); LicenPro counts and reports, you bill',
        'Meter plans give Credit-Based and Usage-Based licenses a balance that renews, with carry-over and usage alerts',
        'SDK 1.17.0: ReportAiUsageAsync and GetUsageAsync in .NET, VB.NET and Python'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Product → Usage API tab (every product): setup guide, totals per customer and model, latest events with their Source (Server or App), CSV exports, signed daily checkpoints and monthly statements, webhooks',
            'Signed server reporting: Ed25519 credentials with write, read and admin scopes, optional IP allow-list, one nonce per request, reversals instead of edits',
            'App reporting (off by default): Settings → Let the app report usage; the license decides who the usage belongs to',
            'License page: AI & usage counter card with this month\'s tokens, requests and models',
            'Meter Plans tab: recurring allowance (day, week, month, year), periods from the license start or on the calendar, carry-over rules, alerts at 50–100 %',
            'SDK 1.17.0: UsageEvent, UsageReportManager, LicenseClient.ReportUsageAsync, ReportAiUsageAsync and GetUsageAsync; native lp_client_report_usage and lp_client_usage; Python report_usage, report_ai_usage and usage',
            'BillCraft Desktop 1.8: Credits & usage window and AI assistant window'
          ]
        },
        {
          category: 'security',
          items: [
            'The usage record is append-only (database triggers) and hash-chained; a month closes after the late-events window and its statement is final',
            'Safety limits per product: largest count per field, hourly cap per customer (held for review, never counted silently), allowed models'
          ]
        },
        {
          category: 'improved',
          items: [
            'BillCraft Desktop 1.8.1: the AI assistant and Credits windows open at the top on small screens and their info boxes show every line'
          ]
        }
      ]
    },
    {
      version: '2.8.0',
      date: 'November 22, 2026',
      type: 'minor',
      highlights: [
        'Customers move a Node-Locked license to a new PC from the app; the product owner approves on the license page',
        'SDK 1.16.1: after an approved move the new PC receives its own license file',
        'Account Settings → Security lists signed-in devices and can sign them out'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Device move requests card on the license page (From, To, Requested, Reason) with Approve move and Decline (optional reason shown to the customer); the product owner is notified',
            'SDK 1.16.0: CompleteTransferAsync returns AwaitingApproval = true while the move waits for approval; call it again with the same code after approval',
            'SDK 1.16.1: NodeLockedTransferCompletionResult.NewLicenseData (the license file for the new PC) and TransferCompletionResult.LicenseKey',
            'Signed-in devices: browser, IP address, last activity and This device; Sign out one device or all other devices (stops within a minute)',
            'BillCraft Desktop sample: Move license to another device window (MoveLicenseForm.cs)'
          ]
        },
        {
          category: 'improved',
          items: [
            'SDK 1.16.0: update checks and the licensed download send the app API key, so the server returns the exact reason a license gets no update',
            'SDK 1.16.0: transfer and update refusals show the server sentence instead of the raw response',
            'SDK 1.16.1: LicenseTransferManager.CancelTransferAsync works with the app API key',
            'SDK 1.15.0: when the server refuses to restore a session (seat taken while offline, device blocked, license withdrawn) the SDK unloads the license and raises SessionDisconnected with Reason SessionRefused',
            'Moves are limited to 3 per license per year with 30 days between moves; a transfer code works 24 hours and an approval request 7 days'
          ]
        },
        {
          category: 'fixed',
          items: [
            'A Floating PC that came back online after its seat was taken kept showing valid, retrying (SDK 1.15.0)',
            'After a move, a license file downloaded earlier could name the old PC and was refused on the new one (SDK 1.16.1 hands over a fresh file)'
          ]
        }
      ]
    },
    {
      version: '2.7.0',
      date: 'October 29, 2026',
      type: 'minor',
      highlights: [
        'Offline Perpetual licenses can be issued from the dashboard',
        'The SDK stops licensed features as soon as a license is revoked or rejected',
        'Customers see only the licenses issued to them, with the full key'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Perpetual is available in Offline mode in the license wizard, including for Opened products',
            'New products are created with RSA signing keys',
            'The license wizard warns when the selected product has no signing keys and links to its settings',
            'SessionDisconnected reports an unreachable server (reason Unreachable) after 3 unanswered heartbeats'
          ]
        },
        {
          category: 'improved',
          items: [
            'Generate Another resets every field except product and release',
            'Product without signing keys: license create and file download return 409 ProductKeysMissing and the dashboard shows RSA Keys Required instead of a generic error',
            'License updates are audited field by field (old -> new), with a separate entry for status changes'
          ]
        },
        {
          category: 'fixed',
          items: [
            'An expiry date left over from Trial or Subscription was saved on Perpetual and Node-Locked licenses',
            'SDK: features stayed enabled after a revoke, a failed activation or a rejected license',
            'SDK: an expired license on the wrong device or with the wrong key could be accepted during the grace period, and the grace period restarted with every app launch',
            'Blocking a device and SDK deactivation did not release the seat counter',
            'Session connect accepted license keys that have no license record'
          ]
        },
        {
          category: 'security',
          items: [
            'Unassigning a product from an organization no longer revokes licenses; it used to revoke every license of the product',
            'A license and its key can be read only by its managers or its holder; customers no longer see licenses issued to other customers',
            'Revocation is final: the edit form can suspend a license but cannot revoke or reactivate it',
            'Product private keys are never returned by the API'
          ]
        }
      ]
    },
    {
      version: '2.6.0',
      date: 'August 16, 2026',
      type: 'minor',
      highlights: [
        'License sharing detection for node-locked licenses',
        'Unauthorized Access Attempts on the Device Binding tab',
        'In-app alerts for product owners when a license is used from another machine'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Node-locked licenses now record every machine denied because the license is bound elsewhere',
            'Unauthorized Access Attempts card on the license Device Binding tab, showing attempted and bound hardware IDs, IP address, entry point, attempt count and timestamps',
            'In-app notification to product owners on the first attempt from each unrecognized machine',
            'Mark attempts as reviewed to clear the license warning banner and tab badge',
            'API: GET /api/Licenses/{id}/access-attempts and POST /api/Licenses/{id}/access-attempts/{attemptId}/acknowledge'
          ]
        },
        {
          category: 'security',
          items: [
            'Access-attempt detail is restricted to product owners and administrators; hardware IDs stay masked in logs and notification text',
            'Owner alerts are throttled to one per offending machine per day, so a client retrying in a loop cannot flood notifications'
          ]
        },
        {
          category: 'improved',
          items: [
            'Detection is observational only — validation error codes, client messages and binding state are unchanged, and nothing is revoked automatically'
          ]
        }
      ]
    },
    {
      version: '2.5.0',
      date: 'January 10, 2026',
      type: 'minor',
      highlights: [
        'New Help & Documentation Center',
        'Enhanced Profile Page UI',
        'Improved Navigation with Mega Dropdown'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Comprehensive Help & Documentation Center with categorized guides',
            'Mega dropdown menu for quick access to documentation',
            'FAQ page with searchable questions and answers',
            'Changelog page to track updates and improvements',
            'About Us page with company information',
            'Quick Start Guide for new users',
            'License type documentation (Standard, Trial, Floating, etc.)',
            'SDK integration guides for .NET, WinForms, and WPF'
          ]
        },
        {
          category: 'improved',
          items: [
            'Profile page redesigned with modern card-based layout',
            'Navigation bar with better organization and dropdowns',
            'Account settings link added to navigation',
            'Better visual hierarchy in dashboard components'
          ]
        },
        {
          category: 'fixed',
          items: [
            'Fixed dropdown menu z-index issues',
            'Resolved mobile navigation overflow problems',
            'Fixed profile image upload error handling'
          ]
        }
      ]
    },
    {
      version: '2.4.0',
      date: 'December 15, 2025',
      type: 'minor',
      highlights: [
        'Session Management Dashboard',
        'Real-time Heartbeat Monitoring',
        'Improved License Analytics'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Session management page to view and manage active sessions',
            'Real-time heartbeat monitoring for floating licenses',
            'Session disconnect functionality for administrators',
            'Active users count display on license details',
            'Session history and audit logging'
          ]
        },
        {
          category: 'improved',
          items: [
            'License list now shows active session count',
            'Better error messages for session-related issues',
            'Optimized heartbeat interval configuration'
          ]
        },
        {
          category: 'fixed',
          items: [
            'Fixed session cleanup for expired heartbeats',
            'Resolved race condition in concurrent session handling'
          ]
        }
      ]
    },
    {
      version: '2.3.0',
      date: 'November 20, 2025',
      type: 'minor',
      highlights: [
        'Google Drive Integration',
        'File Sharing with Licenses',
        'Storage Management'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Google Drive integration for release file storage',
            'Automatic file sharing when generating licenses',
            'Storage management dashboard',
            'File upload progress indicators',
            'Support for multiple file attachments per release'
          ]
        },
        {
          category: 'improved',
          items: [
            'Release form now supports file attachments',
            'Better file type validation',
            'Improved upload error handling'
          ]
        },
        {
          category: 'security',
          items: [
            'Added OAuth2 scope validation for Google Drive',
            'Implemented secure file sharing permissions'
          ]
        }
      ]
    },
    {
      version: '2.2.0',
      date: 'October 5, 2025',
      type: 'minor',
      highlights: [
        'Notification System',
        'Email Alerts',
        'In-App Notifications'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'In-app notification center',
            'Email notifications for important events',
            'Notification preferences in settings',
            'License expiration reminders',
            'New activation alerts'
          ]
        },
        {
          category: 'improved',
          items: [
            'Dashboard header now shows notification badge',
            'Better notification grouping and filtering'
          ]
        }
      ]
    },
    {
      version: '2.1.0',
      date: 'September 1, 2025',
      type: 'minor',
      highlights: [
        'API Key Management',
        'REST API Improvements',
        'Webhook Support'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'API key generation and management',
            'Webhook configuration for license events',
            'API usage analytics',
            'Rate limiting controls',
            'API documentation improvements'
          ]
        },
        {
          category: 'improved',
          items: [
            'REST API response times reduced by 40%',
            'Better API error messages and codes',
            'Pagination support for all list endpoints'
          ]
        },
        {
          category: 'security',
          items: [
            'API key rotation support',
            'IP whitelist for API access',
            'Enhanced API authentication'
          ]
        }
      ]
    },
    {
      version: '2.0.0',
      date: 'August 1, 2025',
      type: 'major',
      highlights: [
        'Complete UI Redesign',
        'New Dashboard Experience',
        'Angular 18 Migration'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Completely redesigned dashboard with modern UI',
            'Dark mode support',
            'Responsive design for mobile devices',
            'New product management interface',
            'Enhanced license generation wizard',
            'Audit log viewer'
          ]
        },
        {
          category: 'improved',
          items: [
            'Migrated to Angular 18 with standalone components',
            'Improved performance with lazy loading',
            'Better accessibility compliance',
            'Streamlined navigation'
          ]
        },
        {
          category: 'deprecated',
          items: [
            'Legacy dashboard UI (will be removed in v3.0)',
            'Old API v1 endpoints (use v2 instead)'
          ]
        }
      ]
    },
    {
      version: '1.5.0',
      date: 'June 15, 2025',
      type: 'minor',
      highlights: [
        'Floating License Support',
        'Concurrent User Management',
        'License Pooling'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Floating license type for concurrent users',
            'License pool management',
            'Real-time seat availability tracking',
            'Automatic session cleanup'
          ]
        },
        {
          category: 'improved',
          items: [
            'SDK now supports all license types',
            'Better documentation for floating licenses'
          ]
        }
      ]
    },
    {
      version: '1.0.0',
      date: 'March 1, 2025',
      type: 'major',
      highlights: [
        'Initial Release',
        'Core Licensing Features',
        '.NET SDK'
      ],
      changes: [
        {
          category: 'added',
          items: [
            'Perpetual license generation',
            'Trial license support',
            'RSA key management',
            'License file encryption',
            '.NET SDK for license validation',
            'Basic dashboard for license management',
            'User authentication and registration'
          ]
        }
      ]
    }
  ];
