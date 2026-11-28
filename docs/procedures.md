# Operating procedures

For national IT and designated local administrators. Examples use GAM7 on PowerShell and placeholders; they are not a script to run blindly. Replace placeholders and validate the scope. Never publish exports or credential material in this public repository.

## 1. Change control and GAM setup

National IT maintains the authorized GAM7 installation. Admin OAuth and service-account domain-wide delegation are separate; grant only necessary scopes, protect credentials in approved restricted storage, and review existing grants. The current rollout used broad authorization; least-privilege review is deferred. See [GAM documentation](https://github.com/GAM-team/GAM/wiki) for version-specific syntax.

Before a write: export the affected users, groups or drives; check the exact OU and IDs against the approved change list; exclude existing infrastructure unless specifically authorized. Test one item when changing security or routing. Record success, errors, and read-back verification privately. Never rerun a creation batch blindly.

Read-only examples:

```powershell
gam print orgs
gam print users fields primaryemail,orgunitpath,suspended,lastlogintime
gam print groups
gam print group-members
gam print admins
gam user <national-admin> print shareddrives adminaccess fields id,name,orgunit
```

## 2. Provision or change a section account

1. Section supplies the current board position, requested address, existing mailbox/aliases and authorized holder. National IT confirms naming, uniqueness, actual legacy address and OU.
2. Create missing users with a randomly generated temporary password and change-at-next-login; retain credentials only in secure handling, never in GitHub. Example: `gam create user <address> firstname "<role>" lastname "ESN <section>" password random changepassword true org "<OU>"`.
3. Add approved role accounts to the Board group. Example: `gam update group <board-group> add member delivery none <address>`.
4. Add president, HR and webmaster as managers of the Members group where relevant; `gam update group <members-group> add manager delivery none <address>`.
5. If a role changes name but represents the same position, rename rather than duplicate: `gam update user <old-address> username <new-address> firstname "<role>"`. Check aliases and group memberships after renaming. The old address is normally retained as an alias in Google; this does not create a kos.li alias.
6. For retired accounts, obtain approval, remove obsolete access, suspend rather than delete until retention and migration are resolved. Do not delete historical mail. Verify all changes against current exports.

For new administrator assignments, confirm the designated holder and two-step verification first. Use the existing Section Administrator custom role and the exact OU:

```powershell
gam create admin <local-admin> "Section Administrator" org_unit "<OU>"
gam print admins
```

Confirm each assignment is ORG_UNIT scoped and no existing national assignments were changed. Escalate administrator account recovery to national IT.

## 3. Provision a new shared drive

Skip sections with an established drive unless explicit consent is given. Use the exact newly created drive ID for all subsequent operations.

```powershell
gam user <national-admin> create shareddrive "<drive-name>" csv
gam user <national-admin> update shareddrive <new-drive-id> adminaccess orgunit "<OU>"
gam user <national-admin> update shareddrive <new-drive-id> adminaccess domainusersonly false drivemembersonly true sharingfoldersrequiresorganizerpermission true adminmanagedrestrictions true
gam user <national-admin> add drivefileacl <new-drive-id> group <board-group> role fileOrganizer
gam user <national-admin> add drivefileacl <new-drive-id> user <designated-local-admin> role organizer
gam user <national-admin> create drivefile mimetype gfolder drivefilename "Board" shareddriveparentid <new-drive-id> inheritedpermissionsdisabled true noduplicate csv
gam user <national-admin> add drivefileacl <board-folder-id> group <board-group> role fileOrganizer
gam user <national-admin> add drivefileacl <new-drive-id> group <members-group> role writer
gam user <national-admin> show fileinfo <board-folder-id> fields id,name,inheritedpermissionsdisabled
gam user <national-admin> print drivefileacls <new-drive-id> fields id,emailaddress,role,type oneitemperrow
gam user <national-admin> print drivefileacls <board-folder-id> fields id,emailaddress,role,type oneitemperrow
```

Add each approved local president/webmaster separately. Confirm Board folder flag true and explicit board grant before adding confidential material. Verify with an ordinary authorized member (no Board access), a board user (can edit), a manager (full access) and a user from another section (no access). Test external access under effective tenant/OU policy. No extra standard folders are required.

## 4. Membership lifecycle (local president, HR or webmaster)

- Obtain the volunteer's personal Google account and approval; add it to access-members via Google Groups with the ordinary Member role.
- Verify that the volunteer can access their section drive and cannot open Board contents. Do not add personal accounts to Board by default.
- Remove departing volunteers promptly. Review membership at each semester and board handover. Escalate external-sharing or group policy issues to national IT.
- Do not share one account password among ordinary members.

## 5. Account activation before email migration

1. Export current section users; identify active, never-signed-in, previously activated and suspended accounts. Exclude technical accounts unless separately approved.
2. Verify every invitation recipient is reachable at kos.li. Renamed addresses may need a legacy alias or a verified alternate recipient.
3. Send the onboarding announcement and individual native Google setup emails. In Admin Console > Directory > Users, select the intended user, Reset password, automatically generate password, ask for change, then use the email-password/setup-link workflow. Verify delivery to the existing reachable inbox. The pilot succeeded; native links expire after 48 hours.
4. Do not automatically reset passwords of already activated accounts. A resend/reset invalidates prior credentials or links; confirm current account state first. A missed deadline requires manual follow-up, but does not itself delete mail.
5. Users set a new password, finish initial sign-in and check Drive. They must continue using kos.li for mail until the section cutover is announced.
6. Track invitation and activation status privately. Escalate missing links to national IT. Enable two-step verification for administrators before operational use; organization-wide enforcement remains future work.

No supported bulk GAM method for native Google setup links was established during rollout. Avoid sending plain-text passwords or using unapproved third-party secret-link services. Verify real recipient delivery before bulk announcements because same-tenant mail may route differently from external mail.

## 6. Handover and support

Local outgoing/incoming holders and national IT agree the role handover, confirm authorized access, review group membership, rotate passwords and recovery factors, revoke old sessions where appropriate, and transfer operational knowledge without sharing secrets in chat or email. Escalate accounts with admin privileges for national recovery. Keep any recovery codes in restricted storage. Log completion privately; do not put personal contact lists or security exports in issues.

Support channel: national IT at webmaster@esn.ch. Report compromised accounts privately and promptly.
