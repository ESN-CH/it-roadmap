# Infrastructure and service inventory

Baseline: 28 November 2026. This document distinguishes the existing setup from the planned migration target.

## Architecture

| Layer | Existing / transition state | Target / responsibility |
| --- | --- | --- |
| National identity | ESN CH Google Workspace for Nonprofits, esn.ch | National IT owns tenant, domains, policy and lifecycle |
| Local identity | Section subdomains and newly provisioned role accounts in national Workspace | Central identity, delegated section user administration |
| National email | Gmail for national board and board support | Remain in Workspace |
| Local email | kos.li legacy mailboxes; Workspace accounts provisioned in parallel | Migrate in section-specific cutovers to Gmail |
| Websites | kos.li shared LAMP hosting; separate chrooted section users | Keep hosting independent of email migration; evaluate upgrades separately |
| Collaboration | National shared drives, existing local solutions and nine newly provisioned section drives | Section-controlled content with national access framework |
| Roadmap | GitHub issues and Project automation | Track work by workstream and section |

```mermaid
flowchart TD
  CH[ESN Switzerland national IT] --> GW[Google Workspace for Nonprofits]
  CH --> K[kos.li hosting]
  GW --> N[National board and board support]
  GW --> S[13 section OUs]
  S --> G[Board and member access groups]
  G --> D[Section shared drives]
  K --> W[Section websites: shared LAMP, isolated users]
  K --> M[Legacy section mailboxes]
  M -. planned migration .-> GW
```

National Workspace includes Board, Board Support and Public collaboration areas. Local sections may have their own services or established drives; integration is assessed rather than imposed.

## Section mapping

| Section | Domain | Workspace OU |
| --- | --- | --- |
| Basel | basel.esn.ch | /sections/ESN Basel |
| Bern | bern.esn.ch | /sections/ESN Bern |
| Chur | chur.esn.ch | /sections/ESN Chur |
| EPF Lausanne | epfl.esn.ch | /sections/ESN EPFL |
| FHNW | fhnw.esn.ch | /sections/ESN FHNW |
| Fribourg | fribourg.esn.ch | /sections/ESN Fribourg |
| Geneva | geneva.esn.ch | /sections/ESN Geneva |
| Lugano | lugano.esn.ch | /sections/ESN Lugano |
| Luzern | luzern.esn.ch | /sections/ESN Luzern |
| Neuchâtel | neuchatel.esn.ch | /sections/ESN Neuchatel |
| Uni Lausanne | unil.esn.ch | /sections/ESN UNIL |
| Winterthur | winterthur.esn.ch | /sections/ESN Winterthur |
| Zürich | zurich.esn.ch | /sections/ESN Zürich |

Public section names may differ from existing Workspace OU labels (for example, EPF Lausanne / ESN EPFL and Uni Lausanne / ESN UNIL). Use the exact OU spelling for administrative operations; domain slugs are ASCII. Preserve existing national OUs and services.

## Hosting and DNS

Email and websites are separate services even when using the same domain. Moving mail to Google must not change website A/AAAA/CNAME records or hosting accounts. Record authoritative DNS ownership and current records privately before modifying anything. Local website/Satellite installation and content migration are separate workstreams (#23, #24); confirm applicability for custom websites before changes.

## Private service inventory

Maintain a restricted inventory with service owner, provider, renewal/billing, access/recovery contacts, dependencies, backup/restore procedure, DNS authority, support contact and last verification. Never include secret values in the inventory itself; reference the approved secret store instead. Hosting versions, backups, individual migration state, domain exceptions and service dependencies still need independent verification.
