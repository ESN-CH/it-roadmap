---
layout: section
title: How ESN Switzerland's IT works
nav_title: IT architecture
order: 11
permalink: /sections/architecture/
audience: All local sections
summary: Understand the services behind your section, why we use them and who looks after them.
---

## One network, thirteen sections

ESN Switzerland manages a national Google Workspace for Nonprofits. Local sections have their own domains, such as bern.esn.ch, within the shared organization. National IT coordinates the infrastructure; local teams manage their own work and approved access.

| Service | What it does | Who coordinates it |
| --- | --- | --- |
| Google Workspace | Managed accounts, Gmail, Drive, Groups and collaboration | National IT and designated local managers |
| kos.li hosting | Section websites and retained legacy mail services | National IT and authorized local webmasters |
| Section websites | Local public content, including Satellite where applicable | Local website team |
| International ESN services | International platforms and network tools | Relevant international service team |

The hosting provider uses ISPConfig and a shared Linux, Apache, database and PHP environment. Section hosting users are isolated in their own restricted filesystem environments. This is separate from Google Workspace: changing mail delivery does not itself move a website.

## Why role accounts and personal accounts?

Board positions generally have managed ESN role accounts so that email and organizational work can continue across mandates. Ordinary volunteers use their own Google accounts and receive approved access through the Members group. Students attending events do not need ESN Workspace accounts merely to participate.

Managed accounts offer central password recovery, suspension and security policy management. Personal accounts are outside our administrative control, but we can remove their ESN group-based access. Neither approach prevents every copy or export of data. Role accounts also reduce individual accountability if credentials are shared. Assign an accountable holder and avoid shared passwords.

For co-positions, ask National IT to agree separate identities and mailbox access where needed. Do not assume that sharing one password is the approved solution.

## Different permissions, different jobs

An organizational unit scopes account administration and policies; it does not automatically grant access to files. Google Groups control membership, Shared Drive roles control content access, and delegated Admin Console roles control certain account-management tasks. Holding one role does not automatically grant the others.

See [accounts](../account/), [groups](../groups/), [Shared Drives](../drive/) and [local administration](../admin/).

## Websites and technical services

Local webmasters maintain approved website content and integrations. Coordinate DNS, hosting access, provider-level changes and new technical identities with National IT. Do not change records or server configuration independently. Before a website update, understand the backup and recovery process and test changes safely.

An automated service may need a dedicated identity or credential rather than a board member's account. Request it with the purpose, owner, required permissions, dependencies and recovery plan. National IT assesses the appropriate solution; dedicated technical accounts are not automatically provisioned. Never put secrets in public repositories or handover documents.

## Getting help

Start with your local webmaster or responsible board member for local content and routine access questions. Contact [National IT](mailto:webmaster@esn.ch) for managed accounts, national infrastructure, protected recovery or security incidents. For international platforms, use their official support channels; ask National IT if you are unsure where to escalate.

See [troubleshooting](../help/) and [board handover](../handover/).
