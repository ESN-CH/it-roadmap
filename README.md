# ESN Switzerland — IT roadmap and handbook

This repository is the public documentation and work-tracking home for ESN Switzerland (ESN CH) IT. It describes national infrastructure, the responsibilities of national IT and 13 local sections, and the transition to centrally managed Google Workspace.

## Section onboarding help centre

Local board members and volunteers can use the [section onboarding guides](docs/index.md) for account activation, Google Groups, shared drives, local administration, email migration and troubleshooting, as well as [IT best practices](docs/sections/best-practices.md), [board handover](docs/sections/handover.md) and [training and workshops](docs/sections/training.md).

### Help Centre features and maintenance

The static site offers guide and heading-level search, section-specific public address examples, position-aware recommendations and guidance throughout the guides, a personalized home dashboard, role-filtered onboarding, article contents and reusable checklists. The section and position selectors remain available on every page. Search loads a small public guide index, then resolves heading links against the rendered public pages when a search is entered. Guide links remain usable if the search index or individual pages cannot be fetched.

Section and position preferences and checklist progress are browser-local only; they are not synchronized or sent to National IT and do not confer permissions. The position selector includes common section board roles and maps them to the relevant guidance category. Recommendations are guidance only: actual account provisioning, group-manager rights, Drive membership and delegated administrator assignments must be confirmed separately. Onboarding progress is stored by section and task (legacy role-specific progress is migrated once). Changing roles filters tasks without clearing completed steps; resetting clears only the visible tasks. Support templates contain the selected public context and prompts, not stored personal details. The user reviews and sends any email themselves.

Section names, domains and existing-Drive exceptions live in `docs/_data/sections.yml`. Guide categories, labels and icons are maintained in `docs/_data/guide_navigation.yml`; add an entry there when expanding navigation. Existing guide routes and previous/next order remain unchanged. Shared layout, styles and checklist markup live in `docs/_layouts/` and `docs/_includes/`. Browser enhancements live in `docs/assets/help-centre.js`; Jekyll generates `search-index.json` from public guide pages. No framework, third-party search service, account login or new browser-check workflow is required. Core guides remain usable without JavaScript.

### Writing for the Help Centre

Write like an ESN volunteer who enjoys technology and wants to help another member. Most readers are not IT specialists. Start with what the reader wants to achieve, explain why it helps, and use direct, conversational English, short paragraphs and practical examples. Explain unfamiliar terms the first time you use them. Prefer everyday language over infrastructure jargon. Keep exact Google button names and service names so readers can follow along.

Save deeper technical explanations for administration, website management, hosting and webmaster tasks. Link to those guides rather than making every volunteer learn the infrastructure. Use a friendly tone even in technical reference material. Distinguish advice from requirements, keep security and privacy warnings unambiguous, and do not imply that accounts, permissions, migrations or workshops are confirmed when they are not. Preserve existing heading anchors, checklist IDs and guide URLs when editing.

### Publish with GitHub Pages

The section help centre uses Jekyll in `docs/`, with a shared navigation layout and no custom build plugins. To publish after merging:

1. Open repository **Settings → Pages**.
2. Select **Deploy from a branch**.
3. Select branch `main` and folder `/docs`, then save.
4. Confirm the Pages build succeeds and open the URL shown by GitHub. The expected default project URL is `https://esn-ch.github.io/it-roadmap/`.

If Pages already uses another publishing source or custom domain, review it before changing settings. The national handbook below remains available in GitHub; its administrative runbooks are excluded from this section-facing site. Excluding files from the site does not make them private in a public repository.

## Handbook

| Document | Purpose |
| --- | --- |
| [Infrastructure and service inventory](docs/infrastructure.md) | Current and target architecture, providers and section mapping |
| [Workspace structure and access](docs/workspace.md) | Accounts, OUs, groups, shared drives and delegated administration |
| [Operating procedures](docs/procedures.md) | Provisioning, account changes, onboarding, permissions and handover |
| [Email migration runbook](docs/email-migration.md) | Section-by-section migration, DNS cutover, validation and rollback |
| [Roadmap and rollout baseline](docs/roadmap.md) | Workstreams, dependencies, section-level progress and next steps |

## Work tracking

Use [GitHub issues](https://github.com/ESN-CH/it-roadmap/issues) as the operational source of truth. National parent issues describe shared work; section child issues record applicability, evidence, blockers and acceptance. The existing roadmap-sync workflow links section issues to their parents and can synchronize the Project when configured.

## Documentation policy

This is a **public** repository. Never commit passwords, activation links, OAuth tokens, service account keys, live administrative exports, personal membership lists, private support messages, internal identifiers or migration credentials. Keep such material in an access-controlled national IT workspace. Use examples and role names rather than personal information. Report security incidents privately to national IT.

The initial baseline reflects rollout evidence available on 28 November 2026. Planned steps are not claims of completion. Update documentation through pull requests when the operating model changes.
