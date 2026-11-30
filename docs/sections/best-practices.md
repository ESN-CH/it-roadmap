---
layout: section
title: IT best practices for local sections
nav_title: 7. IT best practices
order: 7
permalink: /sections/best-practices/
audience: Local boards, webmasters and HR managers
summary: A few good habits now can save your section a lot of time and headaches later.
---

## How to use this guide

Think of this as a collection of tips for keeping your section's digital life organized and safe. Your section can still decide how to work internally, within existing national requirements, service restrictions and applicable law. These tips are not a new national IT or data protection policy.

- **How things work today:** the ESN CH setup described in these guides. Check your actual access and email migration status with the team.
- **Things you must do:** existing rules, such as Google's requirement for administrators to use two-step verification.
- **Good habits:** suggestions to make things easier and safer for your team. A future national policy may make some of these formal requirements.

## 1. Give each person the right identity

If you're on the board, use the ESN account created for your position. If you're a regular volunteer, you can use your own Google account to access the section's files through the Members group. Each ESN role account should have one person responsible for it. Don't share its password with the rest of the board.

Need several people to answer your contact inbox? Ask about Gmail delegation (opening another mailbox from your own account) or an approved shared inbox. These need to be set up separately as part of the move to Gmail. Don't share the password.

If board support roles are added or positions change, send National IT the proposed role, responsibilities, requested address, authorized holder and existing addresses or aliases to preserve. Not every support role needs a managed mailbox; access through an individual Google account may be sufficient. Confirm the required access before provisioning.

| Task | Responsible role |
| --- | --- |
| Approve local access and identify account holders | Local president or authorized board representative |
| Maintain the Members group | Designated president, HR or webmaster |
| Maintain local Drive content and approved permissions | Designated Drive Managers |
| Reset or suspend ordinary local managed accounts | Assigned Section Administrator, within delegated permissions |
| Create, rename or retire managed accounts; change Board group membership or admin privileges | National IT |
| Global policies, domain changes, mail migration and national hosting coordination | National IT |

One thing worth knowing: managing a Google Group, managing a Drive and administering Workspace accounts are three different jobs. You only need the permissions for the job you actually do.

## 2. Protect passwords and recovery

- Give each account its own long, unique password. A good password manager can create and remember it for you.
- For passwords and other secrets your section needs to keep, use an approved password manager or another secure storage method. A spreadsheet, email, chat or ordinary handover document is not a safe place for them.
- Turn on two-step verification (2SV) for your ESN account where available. It adds an extra check when you sign in. Google requires it for administrators; for other managed accounts we recommend it, without assuming it is enforced everywhere.
- Prefer passkeys or security keys where supported; keep recovery arrangements documented securely with National IT. Do not depend exclusively on an outgoing holder's phone or private email.
- Never disclose a password, setup link, backup code or one-time verification code in a support request.
- Change passwords and replace old recovery methods when someone takes over a role, or straight away if you suspect someone has gained unauthorized access. There's no recommendation here to change a password regularly for no reason.
- Keep browsers, operating systems and apps updated; use a screen lock and avoid saving ESN credentials on shared public devices.

See [account activation and 2SV](../account/) and [local administration](../admin/) for the actual setup and recovery steps.

## 3. Manage access as a lifecycle

**When someone joins:** confirm who they are and what they do, ask which Google account they use, add them as a Member of the right Members group, and check they can open the files they need.

**When someone changes role:** check what they can already access, and ask National IT for any account changes. Remove access they no longer need. The Board group is only for approved ESN board accounts.

**When someone leaves:** remove access they no longer need. Check groups, files shared directly with them, other tools and shared mailboxes. Where possible, arrange to keep the section's files before removing access; if there's a security incident, don't delay removing unauthorized access.

**At every board transition and semester:** review the Members group, Board group with National IT, Drive Managers, administrator assignments, mailbox delegates and website accounts. Record who is responsible and the date of review in restricted section storage.

See [group management](../groups/) and the [board handover checklist](../handover/).

## 4. Organize files for continuity

Imagine the next board trying to find last year's event plan. Help them out by saving section files in the Shared Drive instead of someone's personal My Drive. Give files useful names and archive them by semester or board term. Here's one way to organize things:

| Example folder | Content |
| --- | --- |
| Events | Planning, reusable templates and event resources |
| Communications | Approved graphics, campaign assets and calendars |
| Partnerships | Non-confidential working material |
| Archive | Previous semesters' material retained for a valid purpose |
| Board (limited access) | Internal board documents that only authorized board accounts and Drive Managers should access |

This is just an example. Use a structure that makes sense for your section. The restricted Board folder is the only standardized initial folder on the newly provisioned drives. Its contents are not accessible to ordinary members by default; Drive Managers retain access. Sensitive records that must be hidden even from Managers need another suitable restricted location coordinated with National IT.

Whenever possible, give people access through the right group rather than sharing each file separately. Do not make files public or relax central sharing restrictions to resolve access problems. Before sharing with an external partner, check that sharing is permitted, that the partner needs the material and that only the necessary files are included. Ask the Drive Manager or National IT if the existing restrictions prevent the intended collaboration.

Moving files from another drive? Check who owns them, who can open them, whether links will still work and whether they contain private information. Try a few files first, check access with board and ordinary member accounts, and keep the originals until the team has confirmed the move. Don't copy old personal information unless you still need it.

## 5. Handle personal data responsibly

Running an event or welcoming new volunteers? Only ask for information you actually need for a legitimate section activity, explain why you need it, and share it only with people who need to use it. Avoid keeping membership lists, event registrations, emergency information, financial details or complaints in general-access folders.

Use restricted storage and appropriate retention periods. Review old exports, registration lists and obsolete copies. Agree retention and deletion needs with the responsible board member and National IT; legal obligations or an investigation may require preservation. ESN Switzerland has published File Sensitivity and Personal Data labels in Workspace. Use both where available, but remember that a label alone does not guarantee access restrictions. See [File sensitivity and privacy](../file-sensitivity/) for the current options, examples and instructions.

Do not publish personal information in GitHub issues, documentation examples, public links or screenshots. If unsure whether a disclosure or processing activity is appropriate, seek guidance before proceeding. This guide is not a substitute for ESN CH's formal privacy guidance or applicable Swiss data protection obligations.

## 6. Know how to react to incidents

Received a suspicious email, lost a password, noticed someone accessing an account without permission or shared something private by mistake? Here's what to do:

1. Stop the suspicious activity; do not approve unexpected authentication prompts.
2. Contact National IT promptly through a trusted channel. If the account is compromised, use a separate safe account or device.
3. Preserve relevant times, error messages and evidence privately; never publish credentials or affected personal information.
4. Work with National IT to stop the problem. Depending on what happened, this may mean resetting passwords, signing out old sessions, removing old recovery methods, or checking email forwarding, groups and file access.
5. Verify that access has been restored safely and record follow-up actions with the responsible people.

## 7. Maintain a small IT inventory

Keep a private list of the digital tools your section uses: who looks after each one, who owns the accounts, who to contact for recovery, renewal dates, what depends on each tool and what needs to be handed over. Include website hosting, domain-related requests, event tools, calendars, shared mailboxes and external integrations where used. Record where secrets are securely stored, not the secrets themselves.

Review the inventory with the next board. For hosting and domains, coordinate changes with National IT; never change mail or DNS settings independently during migration.

## Recommended recurring checklist

{% capture checklist_items %}
<div class="checklist-items">
  <div class="checklist-item"><label><input type="checkbox" data-task="best-practices-1" disabled><span>Active role holders and account list are accurate.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="best-practices-2" disabled><span>Members and Board access match current responsibilities.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="best-practices-3" disabled><span>Admin and Drive Manager access is necessary and verified.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="best-practices-4" disabled><span>2SV and recovery arrangements are working for privileged accounts.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="best-practices-5" disabled><span>Section documents live in appropriate shared storage.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="best-practices-6" disabled><span>Personal data is restricted and retention needs have been reviewed.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="best-practices-7" disabled><span>Website, external tools and integration owners are documented.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="best-practices-8" disabled><span>Handover and support contacts are current.</span></label></div>
</div>
{% endcapture %}
{% include guide-checklist.html id="best-practices" label="Recurring IT review checklist" items=checklist_items %}

Continue with the [board handover guide](../handover/) or [training and workshops](../training/).
