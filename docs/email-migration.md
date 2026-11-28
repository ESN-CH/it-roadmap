# Email migration runbook

Goal: migrate each local section from kos.li mail to Google Workspace without disrupting websites or losing mail. Account provisioning is not mail migration. Status is confirmed per section in [roadmap](roadmap.md).

## Phase 1 — Inventory and readiness

- Identify actual kos.li mailboxes, aliases, forwards, catch-alls, distribution lists, technical addresses and applications that send mail. Document source-to-target mapping; pay special attention to corrected spellings, renamed roles and historical addresses.
- Confirm Workspace secondary domain ownership, Gmail service and destination accounts, storage, recipients, and local sign-off. Resolve domain disputes or exceptions before scheduling.
- Send native account setup links before cutover, verify activation and confirm section contacts. Keep kos.li live. Do not reset already activated users without approval.
- Classify each address as a managed user, alias, group, forwarding rule, or technical sender; recreate supported equivalents. Confirm delivery and permissions for shared mailboxes rather than assuming aliases are separate accounts.
- Record authoritative DNS, current mail routing, MX priorities, SPF, DKIM, DMARC and TTLs privately; identify other senders and website dependencies. Prepare rollback records and a maintenance window.

## Phase 2 — Historical import

Use Google's supported data migration service or approved migration tooling. For IMAP migration, validate provider-supported authentication with a pilot, map source mailbox to its destination user, and keep credentials in a restricted secret store. Follow provider guidance and [Google data migration documentation](https://support.google.com/a/topic/6245191). Never commit migration CSVs containing secrets.

- Start with a pilot; confirm inbox, sent mail, labels/folders, attachments and historical coverage.
- Run initial imports while kos.li remains active. Record job summaries, time range, skipped messages and errors in restricted storage.
- Investigate and retry failures; use a delta migration where supported. An import with unresolved folder errors is not complete.
- Reconcile representative counts and samples; counts alone may differ due to label mapping or deduplication. Preserve source mail and obtain local acceptance.

## Phase 3 — Cutover

1. Confirm recipients/aliases, account activation, import status, tested sending/receiving, backup and rollback plan. Obtain national and local approval. Lower TTL ahead of time where appropriate.
2. Configure the correct Google MX record(s) per current Admin Console guidance; do not change website records. Use the values provided for the domain, not stale copied settings.
3. Ensure a single SPF policy authorizes all legitimate transition senders. Configure Google DKIM and verify signing; review DMARC alignment and policy with all sending systems before tightening it.
4. Test external inbound/outbound delivery, same-section and cross-section delivery, aliases, groups and application-generated mail. Check logs, spam and rejection reports. DNS propagation is not instantaneous.
5. Announce the actual transition date and switch users to Gmail. Keep kos.li reachable for late-arriving mail and delta import until acceptance.

## Phase 4 — Verification, rollback and retirement

- Run final delta import after traffic stabilizes. Recheck missing folders/messages, aliases and forwarding. Confirm users can sign in and send/receive.
- If significant delivery failures occur, stop further cutovers; restore recorded DNS/routing if appropriate, account for messages delivered to either system, and reconcile before retry. Rollback does not automatically move delivered messages back.
- Retain kos.li mailboxes and backups until reconciliation, retention decisions and local/national sign-off. Remove legacy mail services only after checking website and technical sender dependencies. Keep website hosting unaffected.
- Update each section issue with non-sensitive evidence, completion dates, blockers and owner. Do not expose user-level logs or migration credentials.

## Definition of done (per section)

- [ ] Inventory, destination addresses and aliases confirmed.
- [ ] Account activation and owner/contact confirmed.
- [ ] Historical import and delta reconciliation accepted.
- [ ] DNS/mail authentication validated; inbound/outbound tests passed.
- [ ] Local sign-off and support handover complete.
- [ ] Legacy retirement approved and executed, or tracked separately with a retention plan.

The migration tool, mailbox coverage and cutover status must be verified per section. No global completion is asserted.
