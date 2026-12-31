# Google Workspace operating model

Baseline: 28 November 2026. National IT manages one Google Workspace for Nonprofits tenant. Local section autonomy is deliberately limited to the relevant resources.

## Identity

- Role-based managed accounts represent board positions, not individual volunteers (e.g. president@<section>.esn.ch). Assign one accountable holder per role, not a password shared by the entire section.
- National IT creates, renames and retires managed users; exact positions are agreed with each section. Preserve legacy aliases where appropriate, and verify delivery separately on kos.li before MX cutover.
- Ordinary volunteers use their personal Google accounts for shared resources. They do not automatically receive managed mailboxes.
- One OU per section under /sections; see [domain and OU mapping](infrastructure.md). An OU controls policies and delegation, not Drive access by itself.

## Access groups

Every section has two groups, using the actual naming convention:

| Group | Purpose | Membership |
| --- | --- | --- |
| access-board@<section>.esn.ch | Board resources | Approved managed role accounts; national IT controls membership |
| access-members@<section>.esn.ch | General section resources | Individual volunteers' Google accounts; approved local managers maintain membership |

National IT retains group ownership. Local president, HR and webmaster are managers of the members group where those positions exist. Group management is separate from Admin Console and Drive administration. Board group external membership is disabled; members group allows external accounts subject to tenant policy. Access groups primarily control resource permissions; keep membership and group visibility restricted. Luzern's existing Board contact alias is an exception during the mailing-list pilot.


## Mailing lists and communication

Mailing lists let you reach a team without knowing everyone's individual email address. Access groups determine who can open shared resources; mailing lists determine who receives messages. Keeping these purposes separate lets us manage communication without changing Drive permissions.

### Which address should I use?

The following naming scheme has been provisioned across all 13 sections; Luzern was the documented pilot. Delivery remains to be validated before relying on the lists.

| Address (Luzern example) | Intended audience |
| --- | --- |
| board@luzern.esn.ch | Local board; existing public contact alias for the board access group |
| members@luzern.esn.ch | People in the members access group, plus local mailing-list administrators |
| team@luzern.esn.ch | Board and members together |

The Members and Team groups have been created and their nested memberships and basic moderation settings verified. Actual delivery, including to personal accounts, still needs testing. Members may include board accounts; the two audiences are not necessarily mutually exclusive.

### Sending an announcement

During the pilot, Members and Team accept messages from managed ESN Workspace accounts and hold messages for moderation, subject to Google's moderation exceptions. The local president and webmaster own these lists; HR is a manager. They can approve or reject messages. Replies are directed to the original sender.

- Use Board for board-specific communication and Team for announcements relevant to everyone.
- Keep personal data and confidential documents out of broad announcements. Share a restricted Drive link instead.
- If a message is held, wait for a moderator rather than sending it repeatedly.
- Personal-email volunteers are intended recipients, but posting from personal accounts is not yet enabled on the new lists. Contact your local board if you need to circulate an announcement.

### Managing membership

Local HR, president and webmaster should maintain the existing members access group as part of onboarding and offboarding. The new mailing lists reuse these memberships through nested groups, avoiding a second volunteer roster. National IT retains ownership of access groups but is not a direct member of the new Luzern mailing lists. Indirect delivery to National IT, duplicate suppression and delivery to external members still need verification.

Do not change access-group posting settings, subscriptions or membership solely to fix a mailing-list problem without checking the effect on existing communication and resource access. Local mailing-list owners can change list settings; coordinate policy changes with National IT.

### National mailing lists (provisioned; delivery unverified)

National aggregation lists boards@esn.ch (local board access groups), members@esn.ch (local members lists), and team@esn.ch (local team lists plus national participation) have been created. National role lists such as presidents@esn.ch, webmasters@esn.ch and treasurers@esn.ch have also been populated based on known local addresses. The existing board@esn.ch is the National Board address and is separate from boards@esn.ch. Some role mappings and national counterpart subscriptions still need reconciliation.

These are provisioned Google Groups, **not confirmed working end-to-end mailing lists**. Delivery depends on section mail routing, child-group subscriptions and moderation rules; sender and recipient tests are pending. Follow [the rollout issue](https://github.com/ESN-CH/it-roadmap/issues/111) for progress; do not rely on the lists for important announcements until tested.

## Shared drives

Nine new drives were created and assigned to their section OUs. Basel and Zürich retained their existing local arrangements. The Lausanne sections were also excluded from provisioning based on an existing arrangement, but the rollout record does not establish whether that drive serves EPF Lausanne, Uni Lausanne or both. Confirm local coverage before assuming that both sections have separate drives. Do not alter existing drives unless the section agrees.

| Principal | New section drive | Limited-access Board folder |
| --- | --- | --- |
| National IT | Manager | Full access |
| Local president and webmaster (where provisioned) | Manager | Full access |
| Board group | Content manager | Explicit Content manager grant |
| Members group | Contributor | No access unless separately granted |
| Other sections | No access by default | No access by default |

Only one initial folder, **Board**, is standardized. It has limited access enabled and an explicit grant to the board group. Sections organize everything else themselves. Managers retain access to limited-access folders; sensitive records that must be hidden from a drive manager require another restricted drive. Folder names may remain visible even when contents cannot be opened. External access must be verified with an actual authorized personal account; Google account type and tenant settings may affect capabilities.

Configured drive restrictions: external users permitted subject to higher-level policy; non-drive-member sharing restricted; folder sharing requires a manager; restrictions centrally managed. Do not add outside collaborators directly to a drive without following section and national policy. Use the member group for normal access.

## Delegated administration

One custom Section Administrator role, assigned separately at the relevant section OU. Local presidents and webmasters are designated admins where accounts exist. Local HR's responsibility is membership management, not user administration.

Allowed: read users/OUs, access admin dashboard, reset passwords, force password change, suspend/reactivate ordinary local accounts (subject to Google's restrictions). Not allowed: create/delete accounts, manage other sections, change global settings, grant admin roles or manage all groups.

Role definition uses ADMIN_DASHBOARD, ORGANIZATION_UNITS_RETRIEVE, USERS_RETRIEVE, USERS_RESET_PASSWORD, USERS_FORCE_PASSWORD_CHANGE and USERS_SUSPEND. Every assignment must use ORG_UNIT scope; never CUSTOMER. National IT retains recovery and escalation for administrators and protected accounts.

## Security and handover

The chosen role-account model simplifies continuity but reduces individual auditability; avoid simultaneous shared credentials. Keep 2SV, recovery and role handover secure; review delegated access at each board transition. Organization-wide 2SV enforcement, national admin least privilege, recovery standards and GAM credential review are deferred work, not completed controls. Do not assume an account is protected simply because it was provisioned.
