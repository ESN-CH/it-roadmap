---
layout: section
title: Board transition and IT handover
nav_title: 8. Board handover
order: 8
permalink: /sections/handover/
audience: Incoming and outgoing boards
summary: Give the next board a great start by handing over the accounts, files and tools they'll need.
---

<div class="notice"><strong>A handover is more than passing on a password.</strong> Your ESN account belongs to the position, not the person leaving it. Work with National IT to change the password, update sign-in and recovery methods and end old sessions. The new board should be able to get in, the previous holder should lose access they no longer need, and the section should keep its files and mail.</div>

## Who does what?

| Role | Responsibility |
| --- | --- |
| Outgoing holder | Prepare documents, record dependencies, identify existing access and explain outstanding tasks. |
| Incoming holder | Activate or recover authorized access, configure authentication and test the services they will use. |
| Local president | Confirm approved role holders, coordinate dates, review the checklist and sign off locally. |
| HR and webmaster | Review member access and technical dependencies; coordinate website and service handovers. |
| National IT | Handle managed account changes, Board group and delegated admin assignments, protected account recovery and national infrastructure. |

## Before the transition

If possible, start a week or two before the handover. Give yourselves time to check access and sort out questions before the new board takes over.

1. Make a list of who is taking over each position. Note which roles are new, changing names or ending, including board support roles.
2. Contact National IT about changes to managed accounts, aliases, Board group membership or administrator privileges. Allow time for coordination.
3. Go through the tools your section actually uses: current and any retained legacy mailboxes, Shared Drives, Members and Board groups, calendars, websites, social media, event tools and connected services. Note upcoming deadlines and renewals.
4. Move section-owned documents out of personal storage where appropriate. Keep material with a valid retention purpose; do not copy unrelated personal files.
5. Leave the next board a useful guide to ongoing tasks, how things work, contacts and anything that isn't working yet. Save it somewhere private within your section's storage. Never put passwords, backup codes or access tokens in it.
6. Agree how each account will be recovered and protected after handover. Arrange a secure reset with National IT if needed, particularly for administrator accounts.

If a role has two holders or changes between one and two holders, agree the account and mailbox arrangement with National IT before the transition. Review each person's access separately and remove only access that is no longer authorized. Do not solve co-positions by circulating a shared password.

## On the handover date

### A. Managed role accounts

1. Confirm the incoming holder's authorization and a reachable, verified contact address.
2. Coordinate the password change or secure reset. If a setup email is used, verify the recipient can access it and use the link before expiry.
3. Taking over the role? Sign in with its ESN address and choose a new, unique password.
4. Set up the new holder's two-step verification (2SV) and review the old holder's sign-in and recovery options with National IT: passkeys, recovery email addresses, phone numbers and backup codes. Make sure the new holder has a working recovery method before removing the last usable one. National IT must coordinate administrator recovery.
5. Ask the responsible IT person to end old sign-in sessions and remove old app passwords, access tokens and unnecessary connected apps where applicable. Changing the password alone doesn't prove all old access is gone.
6. If the account uses Gmail, check who else can open its inbox, and review forwarding and filters.

<div data-migration-only markdown="1">

{% include status-label.html kind="migration" %} If you're still using kos.li, check that access separately; the Google password doesn't control your kos.li mailbox.

</div>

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

Something not working? Write down what still needs fixing and ask National IT for help. Only tick off the handover when important services and access have been checked. If you suspect someone has unauthorized access, contact National IT immediately rather than waiting for the handover.

## Copyable handover record

Keep a copy of this record somewhere private in your section's Shared Drive. One per board transition is enough, with a private list of each role's tools and access if needed.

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
