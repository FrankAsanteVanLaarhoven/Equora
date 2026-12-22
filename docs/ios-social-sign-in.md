# Optional linked sign-in on iPhone

This integration is dormant until a Supabase Auth project and provider
registrations are available. No external accounts were created in development.
Only the simulated bridge has exercised linking. Do not enable for production
until every enabled provider has passed device testing.

1. Register the approved Apple, Google and Facebook applications with the
   identity provider. In Supabase Auth enable only the configured providers.
   Use the callback URL shown by Supabase for each provider. Keep all client
   secrets and Apple signing material in the provider configuration.
2. Allow the exact app redirect URL in Supabase. For bundle identifier
   `example.app` this is `example.app.auth://login/finish`. Substitute the
   actual signed bundle identifier. Do not use a wildcard.
3. Configure the App target locally with the public build settings below.
   Keep credentials and personal build settings out of Git.

| Build setting | Value |
|---|---|
| EQUORA_AUTH_PROJECT | Supabase project reference, 20 lowercase letters or digits |
| EQUORA_AUTH_PUBLISHABLE_KEY | Public sb_publishable_ key only |
| EQUORA_AUTH_PROVIDERS | Comma-separated enabled names, e.g. apple,google,facebook |

The broker host is restricted to the project under supabase.co. Never put
a secret, service role key or private signing key in the app. The system
authentication browser receives an authorization code through its private
callback. Native code exchanges it using PKCE, fetches the authenticated user,
attempts a local session logout, and passes only issuer and account ID back.
No provider tokens are saved by Equora. The provider names used to offer
login choices are visible in the local vault envelope when online access is
enabled. The account IDs are in the encrypted workspace.

## Acceptance

- Create or unlock a local workspace. Disable external blocking in Settings
  only if you want network access. Open Linked sign-ins and connect a provider.
- Lock via the Equora logo. Select the linked provider, supply the workspace
  password and any separate key, then complete the system sign-in and enabled
  device authentication. Verify a different broker account cannot open it.
- Cancel, retry, test offline fallback with local credentials, disconnect,
  relock and verify the provider choice disappears. Disconnecting locally
  does not delete or revoke the provider account.
- Test callback rejection and system cancellation on each device. Verify that
  no credentials or personal content appear in any diagnostics.

This is account linking for an existing encrypted workspace. It cannot restore
a vault, reset a password, sign up on another device or replace Face ID.

[Supabase PKCE flow](https://supabase.com/docs/guides/auth/sessions/pkce-flow)
and [Apple web sign-in configuration](https://developer.apple.com/help/account/capabilities/configure-sign-in-with-apple-for-the-web)
cover the authorization flow and Apple registration.
