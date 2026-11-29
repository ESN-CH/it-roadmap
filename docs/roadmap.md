# IT roadmap and rollout baseline

Snapshot: 28 November 2026. Issues and the GitHub Project are the live task tracker; this page records the operating context and next steps. Do not infer completion from a planned date or a provisioned account.

## Workspace progress

| Workstream | Baseline | Next action |
| --- | --- | --- |
| OUs (#18) | 13 section OUs created and verified | Maintain mapping |
| Board accounts (#19) | Initial 110 section accounts provisioned | Reconcile updated role lists and legacy addresses |
| Groups and policies (#20) | 26 access groups; memberships and local managers configured | Confirm external access and review policies |
| Shared drives (#8) | Nine new drives, OU mappings, restrictions, ACLs and limited Board folders configured | Local acceptance and external member tests; preserve existing drives |
| Delegated administration (#20, #12) | Custom Section Administrator role; 23 scoped assignments created | Verify effective permissions, recovery and missing local roles |
| Account onboarding (#7, #22) | Initial export: 107 never signed in, three previously signed in; native invitation delivery pilot successful; onboarding announcement issued | Send/track setup links, confirm activation; avoid resetting active users |
| Historical mail (#21) | Migration work started previously; full section-level reconciliation not established here | Verify source/target coverage and resolve failures |
| Cutover (#7) | No new cutover verified in this rollout | Agree per-section dates, test routing and DNS; retain legacy mail until accepted |
| Security and 2SV (#12, #20) | Deferred as a future workstream, not complete | Review admin 2SV, recovery, national least privilege, GAM DWD |
| Central documentation (#2) | Initial public handbook proposed | Review, maintain restricted inventory and handover (#1) |

## Section matrix

Configured means the new drive and Board folder were provisioned and read back, not that volunteer acceptance has been tested. Preserved means no changes were made to existing drives; this is not a claim that local access is already equivalent.

| Section | OU / initial accounts / groups | Drive | Delegated administration | Email |
| --- | --- | --- | --- | --- |
| Basel | Provisioned | Existing preserved | President + webmaster | Verify |
| Bern | Provisioned | Configured | President + webmaster | Verify |
| Chur | Provisioned | Configured | President + webmaster | Verify |
| EPF Lausanne | Provisioned | Existing arrangement preserved; confirm coverage | President + webmaster | Verify |
| FHNW | Provisioned | Configured | President; webmaster pending | Verify |
| Fribourg | Provisioned; role update requested | Configured | President + webmaster | Reconcile revised address list |
| Geneva | Provisioned | Configured | President + webmaster | Verify |
| Lugano | Provisioned | Configured | President + webmaster | Verify |
| Luzern | Provisioned; additional roles/board mailbox to clarify | Configured; local manager pending | Pending | Verify |
| Neuchâtel | Provisioned | Configured | President + webmaster | Verify |
| Uni Lausanne | Provisioned | Existing arrangement preserved; confirm coverage | President + webmaster | Verify |
| Winterthur | Provisioned | Configured | President + webmaster | Verify |
| Zürich | Provisioned | Existing preserved | President + webmaster | Verify |

The Fribourg change request authorizes two role-account renames, three additions and retention of the treasurer. The obsolete position's retirement and actual command execution have not been confirmed. Luzern's board mailbox address/type and additional roles need clarification. Keep detailed account lists and invitation tracking private.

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
