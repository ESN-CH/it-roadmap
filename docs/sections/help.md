---
layout: section
title: Troubleshooting and support
nav_title: 6. Troubleshooting
order: 6
permalink: /sections/help/
audience: All local sections
summary: Can't sign in, find your files or get your email working? Here are a few things to try.
---

## Common problems

Something not working quite as expected? Pick the problem that sounds familiar to see what you can try next.

<div class="problem-list">
<details class="problem-item" id="problem-missing-invitation"><summary>I haven't received my setup email {% include guide-icon.html name="chevron" %}</summary><p>Look in the inbox agreed with National IT, including spam. Still nothing? Ask National IT for help.</p><a href="#contact-national-it" data-problem-link="missing-invitation">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-expired-link"><summary>My setup link has expired {% include guide-icon.html name="chevron" %}</summary><p>Ask National IT privately for a new link. You don't need to create another account, and an expired link doesn't delete your old email.</p><a href="#contact-national-it" data-problem-link="expired-link">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-sign-in-2sv"><summary>Google won't let me sign in because of two-step verification {% include guide-icon.html name="chevron" %}</summary><p>Get in touch with National IT. If you're a local administrator, IT may need to temporarily remove your admin rights so you can sign in and set up two-step verification before getting those rights back. Don't try to bypass the security check.</p><a href="#contact-national-it" data-problem-link="sign-in-2sv">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-admin-console"><summary>I can't open the Admin Console {% include guide-icon.html name="chevron" %}</summary><p>Check that you're using your ESN account and have set up two-step verification. If you're a president or webmaster, ask National IT to check your admin permissions. Just managing members in Google Groups? You don't need Admin Console access for that.</p><a href="#contact-national-it" data-problem-link="admin-console">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-groups"><summary>I can't find my group or the Add members button {% include guide-icon.html name="chevron" %}</summary><p>First, check the profile icon to make sure you're using your ESN account. If you're supposed to manage the Members group, ask IT to check that you've been given the Manager role.</p><a href="#contact-national-it" data-problem-link="groups">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-shared-drive"><summary>I can't see my section's Shared Drive {% include guide-icon.html name="chevron" %}</summary><p>Make sure you're using the same Google account that your local manager added to the group. Check whether you still need to accept an invitation. Ask your manager to check your membership and send the Drive link. Access changes can take a little while.</p><a href="#contact-national-it" data-problem-link="shared-drive">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-board-folder"><summary>I can see the Board folder but can't open it {% include guide-icon.html name="chevron" %}</summary><p>If you're an ordinary volunteer, this is expected. If you're using an approved board account and should have access, ask National IT to check your Board group membership.</p><a href="#contact-national-it" data-problem-link="board-folder">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-existing-drive"><summary>My section's Drive looks different from this guide {% include guide-icon.html name="chevron" %}</summary><p>Ask your local team which drive to use. Basel and Zürich kept their existing arrangements. The Lausanne Drive mapping still needs confirmation for EPF Lausanne and Uni Lausanne, so check locally which drive your section uses.</p><a href="#contact-national-it" data-problem-link="existing-drive">Still need help? Contact IT</a></details>
<details class="problem-item" id="problem-email" data-migration-only><summary>My new emails still arrive at kos.li {% include status-label.html kind="migration" %} {% include guide-icon.html name="chevron" %}</summary><p>Being able to open Gmail doesn't mean your mail has moved. Check whether National IT has announced your section's switch. Until then, keep using kos.li and don't change the mail settings yourself.</p><a href="#contact-national-it" data-problem-link="email">Still need help? Contact IT</a></details>
</div>

## Board handover checklist

1. Agree the incoming holder and handover date for every managed role.
2. Contact National IT for a secure password and recovery-factor handover; coordinate changes to 2SV, administrator roles and active sessions.
3. Review Members group membership and remove former volunteers when appropriate. Ask National IT to review Board group and delegated administrator assignments.
4. Transfer section documents, operational knowledge and outstanding tasks through the shared drive. Keep confidential material appropriately restricted.
5. Confirm that the incoming holder can sign in, use Drive and receive mail through the section’s current mail service. Verify that outgoing holders no longer have unauthorized access.

Avoid distributing passwords, setup links, backup codes or one-time verification codes. Use an approved secure recovery process rather than handing over personal authentication factors.

Passing your role on to someone new? The [board handover guide](../handover/) has a full checklist, who can help with each step and what to check before you finish.

## Who should I contact?

For routine local membership, files or website content, start with the responsible local manager or webmaster. For managed account recovery, administrator permissions, domain or hosting changes, and security incidents, contact National IT. For international ESN platforms, use the official service support channel; ask National IT if you are unsure. Local webmasters can also ask their national IT contact how to join the ESN HIT community for general technical discussion. Never share credentials or private incident details in community chats.

## Contact National IT

Email [webmaster@esn.ch](mailto:webmaster@esn.ch). For suspected account compromises or urgent security incidents, contact National IT directly rather than waiting for routine troubleshooting.

<div class="support-builder" hidden data-enhance data-search-ignore>
  <h3>Prepare a support email</h3>
  <p>Pick a problem and we'll put together a draft email for you. Your section and role choices stay on this device. You can edit the draft before sending it yourself.</p>
  <label for="support-problem">Problem category</label>
  <select id="support-problem">
    <option value="other">Other or not sure</option>
    <option value="missing-invitation">I haven't received my setup email</option>
    <option value="expired-link">My setup link has expired</option>
    <option value="sign-in-2sv">Google won't let me sign in because of two-step verification</option>
    <option value="admin-console">I can't open the Admin Console</option>
    <option value="groups">I can't find my group or the Add members button</option>
    <option value="shared-drive">I can't see my section's Shared Drive</option>
    <option value="board-folder">I can see the Board folder but can't open it</option>
    <option value="existing-drive">My section's Drive looks different from this guide</option>
    <option value="email">Email delivery or migration problem</option>
  </select>
  <p class="support-context" id="support-context"></p>
  <div class="support-builder-actions">
    <a class="primary-button" id="support-email" href="mailto:webmaster@esn.ch">{% include guide-icon.html name="5" %} Open email draft</a>
    <button type="button" class="secondary-button" id="support-copy">{% include guide-icon.html name="copy" %} Copy email template</button>
  </div>
  <p class="inline-status" id="support-copy-status" role="status"></p>
  <p class="support-privacy">In your email app, fill in the affected address and error message, with private information removed. Never include passwords, setup links, recovery codes or verification codes.</p>
</div>

Include:

- Your section and affected ESN address.
- The task you attempted and when.
- The exact error message, with sensitive details removed.
- Whether you are signed in with a personal or ESN account.

Send screenshots privately and redact setup links, passwords, tokens, recovery codes and other people's information. Do not post personal access or security incidents in public GitHub issues.

Spotted a typo or have an idea for a better guide? You can suggest a non-sensitive improvement in our [documentation repository](https://github.com/ESN-CH/it-roadmap).

[Return to the onboarding overview](../../).
