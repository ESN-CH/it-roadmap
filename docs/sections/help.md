---
layout: section
title: Troubleshooting and support
nav_title: 6. Troubleshooting
order: 6
permalink: /sections/help/
audience: All local sections
summary: Solve common onboarding problems and know when to ask National IT for help.
---

## Common problems

Choose the situation that matches what you see. Expand it for the recommended next step.

<div class="problem-list">
<details class="problem-item" id="problem-missing-invitation"><summary>No setup email received {% include guide-icon.html name="chevron" %}</summary><p>Check the existing kos.li inbox, spam and any agreed alternate recipient. Contact National IT if missing.</p><a href="#contact-national-it" data-problem-link="missing-invitation">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-expired-link"><summary>Setup link expired {% include guide-icon.html name="chevron" %}</summary><p>Request a replacement privately. Do not create a new Google account.</p><a href="#contact-national-it" data-problem-link="expired-link">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-sign-in-2sv"><summary>Google says sign-in does not meet the organization's 2-Step Verification policy {% include guide-icon.html name="chevron" %}</summary><p>Contact National IT. A delegated administrator assignment may need to be temporarily removed during activation; enroll in 2SV before restoration.</p><a href="#contact-national-it" data-problem-link="sign-in-2sv">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-admin-console"><summary>Cannot open the Admin Console {% include guide-icon.html name="chevron" %}</summary><p>Confirm your account and 2SV enrollment; ask IT to confirm your scoped administrator assignment. Google Groups management does not require this role.</p><a href="#contact-national-it" data-problem-link="admin-console">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-groups"><summary>My groups is empty or Add members is missing {% include guide-icon.html name="chevron" %}</summary><p>Switch to the correct ESN account and verify your Members group Manager role.</p><a href="#contact-national-it" data-problem-link="groups">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-shared-drive"><summary>Volunteer cannot see the Shared Drive {% include guide-icon.html name="chevron" %}</summary><p>Check the exact Google account, membership, pending invitation and propagation; ask the manager for the drive link.</p><a href="#contact-national-it" data-problem-link="shared-drive">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-board-folder"><summary>Board folder visible but cannot be opened {% include guide-icon.html name="chevron" %}</summary><p>This is expected for ordinary members. For an approved board account, ask National IT to check its Board group membership.</p><a href="#contact-national-it" data-problem-link="board-folder">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-existing-drive"><summary>Existing section drive does not follow these instructions {% include guide-icon.html name="chevron" %}</summary><p>Ask your local team. Basel, EPFL, UNIL and Zürich retain their existing arrangements.</p><a href="#contact-national-it" data-problem-link="existing-drive">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-email"><summary>Gmail is empty or mail still arrives at kos.li {% include guide-icon.html name="chevron" %}</summary><p>Check your section's announced cutover status. Do not change mail routing yourself.</p><a href="#contact-national-it" data-problem-link="email">Still need help? Contact IT</a></details>
</div>

## Board handover checklist

1. Agree the incoming holder and handover date for every managed role.
2. Contact National IT for a secure password and recovery-factor handover; coordinate changes to 2SV, administrator roles and active sessions.
3. Review Members group membership and remove former volunteers when appropriate. Ask National IT to review Board group and delegated administrator assignments.
4. Transfer section documents, operational knowledge and outstanding tasks through the shared drive. Keep confidential material appropriately restricted.
5. Confirm that the incoming holder can sign in, use Drive and, after migration, receive mail. Verify that outgoing holders no longer have unauthorized access.

Avoid distributing passwords, setup links, backup codes or one-time verification codes. Use an approved secure recovery process rather than handing over personal authentication factors.

For a complete transition procedure, role responsibilities, acceptance tests and a copyable checklist, see the [dedicated board handover guide](../handover/).

## Contact National IT

Email [webmaster@esn.ch](mailto:webmaster@esn.ch). For suspected account compromises or urgent security incidents, contact National IT directly rather than waiting for routine troubleshooting.

<div class="support-builder" hidden data-enhance data-search-ignore>
  <h3>Prepare a support email</h3>
  <p>Choose a problem to prepare a draft. Your selected section and role are used only on this device. Nothing is sent automatically.</p>
  <label for="support-problem">Problem category</label>
  <select id="support-problem">
    <option value="other">Other or not sure</option>
    <option value="missing-invitation">No setup email received</option>
    <option value="expired-link">Setup link expired</option>
    <option value="sign-in-2sv">Google says sign-in does not meet the organization's 2-Step Verification policy</option>
    <option value="admin-console">Cannot open the Admin Console</option>
    <option value="groups">My groups is empty or Add members is missing</option>
    <option value="shared-drive">Volunteer cannot see the Shared Drive</option>
    <option value="board-folder">Board folder visible but cannot be opened</option>
    <option value="existing-drive">Existing section drive does not follow these instructions</option>
    <option value="email">Gmail is empty or mail still arrives at kos.li</option>
  </select>
  <p class="support-context" id="support-context"></p>
  <div class="support-builder-actions">
    <a class="primary-button" id="support-email" href="mailto:webmaster@esn.ch">{% include guide-icon.html name="5" %} Open email draft</a>
    <button type="button" class="secondary-button" id="support-copy">{% include guide-icon.html name="copy" %} Copy email template</button>
  </div>
  <p class="inline-status" id="support-copy-status" role="status"></p>
  <p class="support-privacy">Fill in affected account details and redacted error information privately in your email client. Never include passwords, setup links, recovery codes or verification codes.</p>
</div>

Include:

- Your section and affected ESN address.
- The task you attempted and when.
- The exact error message, with sensitive details removed.
- Whether you are signed in with a personal or ESN account.

Send screenshots privately and redact setup links, passwords, tokens, recovery codes and other people's information. Do not post personal access or security incidents in public GitHub issues.

For non-sensitive improvements to these guides, use the [documentation repository](https://github.com/ESN-CH/it-roadmap).

[Return to the onboarding overview](../../).
