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

National IT retains group ownership. Local president, HR and webmaster are managers of the members group where those positions exist. Group management is separate from Admin Console and Drive administration. Board group external membership is disabled; members group allows external accounts subject to tenant policy. Access groups are not general mailing lists; keep membership and group visibility restricted.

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
