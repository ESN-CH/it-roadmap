# IT roadmap and rollout baseline

**Updated 31 December 2026.** This page combines the original 28 November rollout baseline with the most recent section-account GAM audits, local onboarding reports and GitHub migration records. GitHub issues remain the operational tracker. **Signing in, having 2SV, receiving an administrator role, completing an IMAP import, and switching MX are separate milestones.** None implies the others.

## Workspace progress

| Workstream | Verified or reported progress | Next action |
| --- | --- | --- |
| OUs (#18) | 13 section organizational units established | Maintain mapping |
| Section accounts (#19) | 128 Google accounts across the 13 section domains in the latest snapshot; roles still need local reconciliation | Provision approved missing roles; do not recreate existing users |
| Account activation (#7, #22) | 31/128 accounts have a recorded login (ever) as of 31 Dec; this is not proof of current access or migration | Prioritize sections without leadership activation, then remaining role accounts |
| Local leadership onboarding | President and webmaster both logged in in 3 sections; one of the two in 6; neither in 4 | Restore missing logins and confirm recovery |
| Delegated admin / 2SV (#20, #12) | 11 delegated admin account flags across 9 sections; all 11 had 2SV enabled in the latest audit | Grant/verify only after 2SV; check role scope and effective permissions |
| Access groups (#20) | All 26 Board/Members access groups created; selected section policies verified | Validate approvals, group ownership and effective file access |
| Local/national communication (#111) | Local Members/Team lists and national aggregation/role lists provisioned and populated | Validate routing, sender permissions and nested delivery |
| Shared drives (#8) | Nine new drives provisioned; Basel/Zürich arrangements preserved; Lausanne mapping unresolved | Obtain effective access tests and local acceptance |
| Historical mail (#7) | Luzern migration reported operationally complete (25 Dec, #38); UNIL source inventory collected and migration being prepared | Verify KoS IMAP authentication, import/reconciliation and per-section scope |
| DNS cutover (#7) | Luzern live reported and DNS verified in #38; UNIL MX confirmed pointing to KoS on 31 Dec | Do not mark other sections Gmail-live without verified cutover |
| Documentation (#2) | Public Help Centre and operational handbook available | Keep dates, evidence levels and section details synchronized |

## Section status matrix

**Snapshot:** 30–31 December 2026 GAM audit. Login counts mean **ever logged in**, not login during December, migration readiness or approval to retire legacy mail. A 'both' status covers only the president and webmaster role accounts, not every board member. Administrator counts are directory flags, not independently tested scopes. No individual account details or login timestamps are published here.

| Section | Google accounts ever signed in | President + webmaster onboarding | Delegated admin accounts | Shared Drive arrangement | Mail migration |
| --- | ---: | --- | ---: | --- | --- |
| Basel | 3/7 | Both logged in | 2 | Existing preserved | Cutover unverified |
| Bern | 0/10 | Neither logged in | 0 | Configured; acceptance pending | Cutover unverified |
| Chur | 0/7 | Neither logged in | 0 | Configured; acceptance pending | Cutover unverified |
| EPF Lausanne | 2/13 | One logged in | 1 | Lausanne arrangement; mapping unresolved | Cutover unverified |
| FHNW | 1/10 | One logged in | 1 | Configured; acceptance pending | Cutover unverified |
| Fribourg | 1/10 | One logged in | 1 | Configured; acceptance pending | Cutover unverified |
| Geneva | 2/13 | One logged in | 1 | Configured; acceptance pending | Cutover unverified |
| Lugano | 0/6 | Neither logged in | 0 | Configured; acceptance pending | Cutover unverified |
| Luzern | 3/10 | One logged in | 1 | Configured; acceptance pending | Gmail live reported, #38; final checks pending |
| Neuchâtel | 2/3 | One logged in | 1 | Configured; acceptance pending | Cutover unverified |
| Uni Lausanne | 14/17 | Both logged in | 2 | Lausanne arrangement; mapping unresolved | Preparing; MX at KoS (31 Dec) |
| Winterthur | 0/5 | Neither logged in | 0 | Configured; acceptance pending | Cutover unverified |
| Zürich | 3/17 | Both logged in | 1 | Existing preserved | Cutover unverified |
| **Total** | **31/128** | **3 both · 6 one · 4 neither** | **11 in 9 sections** | **Nine new · two preserved · two Lausanne exceptions** | **One reported live · one preparing · eleven unverified** |

### What is verified vs what remains

- **Luzern:** Issue #38 records an operational Google mail transition, four historical imports, MX/SPF/DKIM DNS verification and a 25 December national IT confirmation. Follow-up checks (DMARC, actual signing, final/delta mail validation and local acceptance) remain open. Do not confuse the webmaster's outstanding Google activation with an uncompleted email cutover.
- **Uni Lausanne:** Both local leadership accounts are logged in, 2SV enrolled and delegated admins; 14/17 Google accounts have signed in. The newly provisioned Welcome Week account has not signed in; Communication and Titanic remain unused but preserved. KoS has 15 listed IMAP-enabled mailboxes plus a reported webmaster mailbox (credentials and IMAP access still to verify). The MX still pointed to KoS on 31 December. Initial import and DNS cutover **have not been confirmed**.
- **Winterthur:** Five role accounts have been provisioned but none has logged in yet. A local IT contact requested renewed onboarding; extra board roles remain to be reconciled before migration.
- **Bern, Chur and Lugano:** No section accounts recorded a login in the audit. Together with Winterthur, they are the highest-priority activation follow-ups.
- **EPF Lausanne, FHNW, Fribourg, Geneva, Neuchâtel:** A webmaster has logged in and has delegated admin/2SV; the president has not. **Luzern** is the reverse (president activated, webmaster not).
- **Basel:** Both local leads have 2SV and delegated admin. **Zürich:** both leads logged in and have 2SV, but only the webmaster is a delegated administrator.

The individual role-holder status, mailbox credentials, raw logins and Drive identifiers belong in restricted national IT records, not this public repository. These figures are a dated audit, not automatically synchronized live data.

## Workstreams beyond Workspace

| Workstream | Existing issues | Direction |
| --- | --- | --- |
| IT governance, handover, community and support | #1, #2, #3, #4 | Maintain documentation, inventory, support intake and community calls |
| Hosting and national website | #5, #6, #25, #26 | Evaluate alternatives; harden hosting, consider external protection |
| Local Satellite 5 | #23, #24 | Technical installation before content migration; confirm applicability per section |
| Data protection / FADP | #9, #10, #11, #12, #13, #28 | Assess processing, guidance, role transitions, officer feasibility and workshops |
| Automation and AI | #14, #15, #16, #17 | Identify low-risk opportunities, governance, knowledge base and pilot |
| GA App and external event systems | #27, #29 | Resolve hosting/funding and continuity of externally maintained services |

These are existing roadmap tasks; their completion and dates are not established by the Workspace rollout.

## Tracking conventions

Existing parent issues #7 (email), #8 (Drive), #20 (security groups), #23 (Satellite technical), #24 (Satellite content) have section-level child issues. Maintain one issue per section per workstream; do not duplicate them. Existing workflow uses scope: section, section slug, parent and status labels; statuses include backlog, ready, in progress, waiting on sections, blocked, in review, done. Closed issues synchronize to done. Use one status label for open issues and preserve other labels. Verify Project sync after changes; a workflow file alone does not prove the Project is synchronized.

For each issue record responsible role, current evidence, next action, dependencies and acceptance criteria. Mark unknown explicitly. Close only when criteria are satisfied or work is explicitly not planned; keep reasons clear. Do not paste private data in public issues.

## Next sequence

1. Reconcile local account and alias lists; send and track activation invitations.
2. Confirm section Drive acceptance and open exceptions.
3. Verify historical email migrations; resolve failures and prepare cutover.
4. Cut over mail section by section with local approval, tests, delta imports and rollback.
5. Complete handover, retention and legacy retirement.
6. Track security review and two-step verification as a separate deferred workstream; protect privileged accounts before use regardless.
7. Continue website/Satellite and other national workstreams in parallel when dependencies permit.

No exact cutover dates are committed in this baseline.
