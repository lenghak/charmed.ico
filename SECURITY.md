# Security Policy

## Supported versions

Only the latest release is supported with security fixes. Older versions are not patched; please upgrade before reporting.

| Version                                                                          | Supported |
| -------------------------------------------------------------------------------- | --------- |
| Latest release (see [Releases](https://github.com/Lenghak/charmed.ico/releases)) | ✅        |
| Older releases                                                                   | ❌        |

## Scope

charmed.ico is a local VS Code file-icon theme extension. `src/main.ts` only watches VS Code configuration changes and rewrites local theme JSON; the extension has no network, telemetry, or credential-handling code paths. Reports about the generated icon themes, extension activation, or the release pipeline (for example a compromised build artifact) are in scope.

## Reporting a vulnerability

Please **do not** open a public issue for security reports. Use [GitHub private vulnerability reporting](https://github.com/Lenghak/charmed.ico/security/advisories/new):

1. Describe the issue, affected versions, and impact.
2. Include reproduction steps or proof-of-concept code if available.
3. Do not attach secrets, tokens, or personal data.

This is a solo-maintained project, so acknowledgement is best-effort, aimed at within 7 days. If reporting privately is not possible for you, open a regular issue asking for a private contact channel (without disclosing the vulnerability itself).

## Disclosure

Please give maintainers reasonable time to investigate and ship a fix before public disclosure. Coordinated fixes are released as a patch version and noted in the changelog without exploit details.
