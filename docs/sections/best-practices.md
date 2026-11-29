---
layout: section
title: IT best practices for local sections
nav_title: 7. IT best practices
order: 7
permalink: /sections/best-practices/
audience: Local boards, webmasters and HR managers
summary: A practical baseline for managing accounts, passwords, documents and access across board mandates.
---

## How to use this guide

This guide describes the existing ESN CH operating model and recommended local practices. It is not a new binding national IT or data protection policy. Sections retain autonomy over their internal organization, subject to applicable law, existing national requirements and centrally configured service restrictions.

- **Current setup:** how ESN CH has configured or intends to operate the managed services; actual assignments and migration status must be confirmed.
- **Required:** restrictions already imposed by the service or applicable rules, such as Google's two-step verification requirement for administrators.
- **Recommended:** practices proposed for consistent, secure operation. A future national policy may formalize these separately.

## 1. Give each person the right identity

Use the centrally provisioned ESN role account for an approved board position and a personal Google account for an ordinary volunteer's group-based access. Assign one accountable holder to each managed role account. Do not distribute its credentials to the whole board.

For a team mailbox, request Gmail delegation or another approved shared-inbox arrangement rather than sharing the password. These features need separate configuration and should be coordinated with the email migration.

If board support roles are added or positions change, send National IT the proposed role, responsibilities, requested address, authorized holder and existing addresses or aliases to preserve. Not every support role needs a managed mailbox; access through an individual Google account may be sufficient. Confirm the required access before provisioning.

| Task | Responsible role |
| --- | --- |
| Approve local access and identify account holders | Local president or authorized board representative |
| Maintain the Members group | Designated president, HR or webmaster |
| Maintain local Drive content and approved permissions | Designated Drive Managers |
| Reset or suspend ordinary local managed accounts | Assigned Section Administrator, within delegated permissions |
| Create, rename or retire managed accounts; change Board group membership or admin privileges | National IT |
| Global policies, domain changes, mail migration and national hosting coordination | National IT |

A Google Groups Manager, Drive Manager and Workspace administrator are different roles. Request only the access needed for the task.

## 2. Protect passwords and recovery

- Use a unique, long password for each account. A reputable password manager can generate and store it securely.
- Use an organization-approved password manager or secure credential storage arrangement for operational secrets; do not use a shared spreadsheet, email or chat. Do not store credentials in ordinary handover documents.
- Turn on two-step verification (2SV) for every managed account where available. It is required for administrator accounts; organization-wide enforcement for ordinary users is not asserted here.
- Prefer passkeys or security keys where supported; keep recovery arrangements documented securely with National IT. Do not depend exclusively on an outgoing holder's phone or private email.
- Never disclose a password, setup link, backup code or one-time verification code in a support request.
- Change the password and replace obsolete recovery factors at handover, or promptly if compromise is suspected. Routine forced rotation without a reason is not proposed here.
- Keep browsers, operating systems and apps updated; use a screen lock and avoid saving ESN credentials on shared public devices.

See [account activation and 2SV](../account/) and [local administration](../admin/) for the actual setup and recovery steps.

## 3. Manage access as a lifecycle

**When a volunteer joins:** confirm their identity and role; ask for their individual Google account; add them as an ordinary member of the correct Members group; test access.

**When responsibilities change:** review existing permissions and request changes to managed roles through National IT. Avoid accumulating elevated rights. Use the Board group only for approved managed board accounts.

**When a volunteer leaves:** remove obsolete group memberships and check direct grants, other groups, third-party services and delegated mail access. Arrange transfer of section material before removing access when feasible; do not delay revoking access for a security incident.

**At every board transition and semester:** review the Members group, Board group with National IT, Drive Managers, administrator assignments, mailbox delegates and website accounts. Record who is responsible and the date of review in restricted section storage.

See [group management](../groups/) and the [board handover checklist](../handover/).

## 4. Organize files for continuity

Store long-lived section documents in the section Shared Drive instead of a volunteer's personal My Drive. Use consistent file names and a clear archive by semester or mandate. One possible structure:

| Example folder | Content |
| --- | --- |
| Events | Planning, reusable templates and event resources |
| Communications | Approved graphics, campaign assets and calendars |
| Partnerships | Non-confidential working material |
| Archive | Previous semesters' material retained for a valid purpose |
| Board (limited access) | Internal board documents that only authorized board accounts and Drive Managers should access |

This is an example, not a mandatory folder hierarchy. The restricted Board folder is the only standardized initial folder on the newly provisioned drives. Its contents are not accessible to ordinary members by default; Drive Managers retain access. Sensitive records that must be hidden even from Managers need another suitable restricted location coordinated with National IT.

Prefer group-based permissions. Do not make files public or relax central sharing restrictions to resolve access problems. Before sharing with an external partner, check that sharing is permitted, that the partner needs the material and that only the necessary files are included. Ask the Drive Manager or National IT if the existing restrictions prevent the intended collaboration.

Before moving material from another drive, review ownership, permissions, links and confidential content. Test with a small batch, verify access from both board and ordinary member accounts, and retain the source until the transfer is accepted. Do not copy old personal data without a continuing purpose.

## 5. Handle personal data responsibly

Collect only the information needed for a legitimate section activity; explain its purpose and limit access to people who need it. Avoid keeping membership lists, event registrations, emergency information, financial details or complaints in general-access folders.

Use restricted storage and appropriate retention periods. Review old exports, registration lists and obsolete copies. Agree retention and deletion needs with the responsible board member and National IT; legal obligations or an investigation may require preservation. If sensitivity labels are available, use the agreed labels, but remember that a label alone does not guarantee access restrictions.

Do not publish personal information in GitHub issues, documentation examples, public links or screenshots. If unsure whether a disclosure or processing activity is appropriate, seek guidance before proceeding. This guide is not a substitute for ESN CH's formal privacy guidance or applicable Swiss data protection obligations.

## 6. Know how to react to incidents

If you suspect phishing, unauthorized access, a leaked credential or an unintended data disclosure:

1. Stop the suspicious activity; do not approve unexpected authentication prompts.
2. Contact National IT promptly through a trusted channel. If the account is compromised, use a separate safe account or device.
3. Preserve relevant times, error messages and evidence privately; never publish credentials or affected personal information.
4. Coordinate containment: password reset, revocation of sessions and obsolete recovery factors, review of forwarding rules, group memberships and sharing permissions as applicable.
5. Verify that access has been restored safely and record follow-up actions with the responsible people.

## 7. Maintain a small IT inventory

Keep a restricted section inventory of services, responsible roles, account ownership, recovery contact, renewal dates, dependencies and handover status. Include website hosting, domain-related requests, event tools, calendars, shared mailboxes and external integrations where used. Record where secrets are securely stored, not the secrets themselves.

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
