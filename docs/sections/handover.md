---
layout: section
title: Board transition and IT handover
nav_title: 8. Board handover
order: 8
permalink: /sections/handover/
audience: Incoming and outgoing boards
summary: A repeatable handover process for accounts, Drive access, websites and other section services.
---

<div class="notice"><strong>Do not simply forward the old password.</strong> A role account belongs to the section's position, not its outgoing holder. Coordinate password changes, authentication factors, recovery and active sessions so the incoming holder gains access and the departing holder loses access without losing section data.</div>

## Who does what?

| Role | Responsibility |
| --- | --- |
| Outgoing holder | Prepare documents, record dependencies, identify existing access and explain outstanding tasks. |
| Incoming holder | Activate or recover authorized access, configure authentication and test the services they will use. |
| Local president | Confirm approved role holders, coordinate dates, review the checklist and sign off locally. |
| HR and webmaster | Review member access and technical dependencies; coordinate website and service handovers. |
| National IT | Handle managed account changes, Board group and delegated admin assignments, protected account recovery and national infrastructure. |

## Before the transition

Ideally start one to two weeks before the agreed handover date. Adapt the timeline to your election and mandate calendar.

1. Confirm incoming positions and their authorized holders. Identify added, renamed or retired roles, including new board support positions.
2. Contact National IT about changes to managed accounts, aliases, Board group membership or administrator privileges. Allow time for coordination.
3. Review the inventory: managed and legacy mailboxes, shared drives, Members and Board groups, calendars, website hosting, social accounts, event tools, external services and integrations. Include deadlines and renewals.
4. Move section-owned documents out of personal storage where appropriate. Keep material with a valid retention purpose; do not copy unrelated personal files.
5. Document current tasks, workflows, contacts and known issues in appropriately restricted section storage. Never write passwords, backup codes or tokens in these documents.
6. Agree how each account will be recovered and protected after handover. Arrange a secure reset with National IT if needed, particularly for administrator accounts.

## On the handover date

### A. Managed role accounts

1. Confirm the incoming holder's authorization and a reachable, verified contact address.
2. Coordinate the password change or secure reset. If a setup email is used, verify the recipient can access it and use the link before expiry.
3. Incoming holder: sign in with the role address and set a new unique password.
4. Coordinate enrollment of the incoming holder's 2SV methods and removal of obsolete factors, passkeys, recovery email addresses, recovery phones and backup codes as applicable. Confirm working recovery before removing the last usable factor; administrator recovery must be coordinated with National IT.
5. Revoke former sessions, obsolete app passwords, tokens and unneeded connected applications where applicable. Changing a password alone is not proof that every prior access route is revoked.
6. Review delegated mailbox access, forwarding rules and filters if the role's mail is on Gmail. During the transition, review legacy kos.li access separately; Google credentials do not control kos.li.

### B. Groups, Drive and delegated administration

- Remove former volunteers from the Members group if they no longer require access. If they remain active volunteers, keep only the permissions relevant to that role.
- Ask National IT to review approved Board accounts and administrator assignments. The incoming president or webmaster must enroll in 2SV before a delegated administrator assignment is granted or restored.
- Confirm the designated local managers can manage the Members group. Verify Drive Manager assignments separately.
- Review direct file sharing and third-party permissions, not just group membership. Transfer or remove obsolete access with the responsible manager.
- Test the Board folder with authorized and ordinary accounts on the standardized drives. The ordinary member must not be able to open confidential contents. Existing section drives may have different arrangements.

### C. Website and external services

- Confirm who maintains the section website, Satellite installation or content administration if applicable.
- Review hosting access, website administrator accounts, integrations, domain-related requests and renewal contacts. Coordinate provider-level access and changes through National IT.
- Where possible, replace obsolete personal service accounts with authorized organization-controlled accounts or individually assigned access. Rotate secrets only with a plan to update dependent integrations and test them.
- Ensure an authorized successor has access to any backup process and knows how to request recovery. Do not publish hosting credentials or backup contents.
- Review social channels, event platforms, shared calendars and other tools used by the section. Remove obsolete access and confirm continuity.

## Acceptance tests

| Test | Expected outcome |
| --- | --- |
| Incoming holder signs in | Works using their authorized role account and configured authentication |
| Ordinary member opens general Drive material | Access matches current membership |
| Ordinary member tries Board contents | Access denied on the standardized limited-access folder |
| Incoming local group manager opens Google Groups | Can add/remove approved members |
| Assigned Section Administrator opens Admin Console | Access is limited to the section's delegated privileges |
| Incoming role sends/receives mail | Works through the service currently designated for the section |
| Website or critical integration | Authorized successor can maintain it; service still works |
| Departing holder | No unauthorized residual access through sessions, factors, delegates, groups or direct grants |

If a test fails, record the blocker and contact National IT. Do not mark a handover complete until critical access and continuity are verified. A suspected compromise requires immediate escalation rather than a routine handover.

## Copyable handover record

Keep this record in your restricted section workspace. One record per transition is sufficient; attach a private role-by-role inventory if needed.

- Section:
- Mandate / transition date:
- Outgoing responsible role:
- Incoming responsible role:
- National IT requests pending:
- Known issues / follow-up owner and date:

**Checklist**

{% capture checklist_items %}
<div class="checklist-items">
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-1" disabled><span>Approved role list and incoming holders confirmed.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-2" disabled><span>New roles, renamed accounts and legacy aliases requested.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-3" disabled><span>Section files and open tasks transferred.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-4" disabled><span>Passwords changed or secure resets completed.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-5" disabled><span>2SV, recovery factors and old sessions reviewed.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-6" disabled><span>Members group and direct permissions reviewed.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-7" disabled><span>Board group, delegated admin and Drive Manager access reviewed.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-8" disabled><span>Mailboxes, forwarding and delegation reviewed for the active mail service.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-9" disabled><span>Websites, hosting, calendars and external services reviewed.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-10" disabled><span>Integrations, renewal contacts and backups handed over.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-11" disabled><span>Incoming holder and ordinary-member access tested.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-12" disabled><span>Outgoing access removed where no longer authorized.</span></label></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="handover-13" disabled><span>Remaining blockers recorded with responsible owner.</span></label></div>
</div>
{% endcapture %}
{% include guide-checklist.html id="handover" label="Board handover checklist" items=checklist_items %}

The local president should confirm completion with the incoming board and escalate unresolved national changes privately to [National IT](mailto:webmaster@esn.ch).

See also [IT best practices](../best-practices/) and [troubleshooting](../help/).
