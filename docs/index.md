---
layout: section
title: Your section, connected.
nav_title: Start here
order: 0
permalink: /
summary: Set up your ESN account, find your section's files and manage access. Practical Google Workspace guides for every local board and volunteer.
---

<div class="notice"><strong>During onboarding:</strong> Activate your Google account and start using Drive. Keep sending and receiving mail through kos.li until National IT announces your section's Gmail cutover.</div>

<section class="recommended-tasks" id="recommended-tasks" hidden aria-labelledby="recommended-title">
  <div class="recommendation-heading"><div><h2 id="recommended-title">Recommended for you</h2><p id="recommended-intro"></p></div><a class="text-action" href="#onboarding-role">Change role</a></div>
  <div id="recommended-links" class="recommended-links"></div>
</section>

## Choose a task

<div class="task-columns">
  <section class="task-group" aria-labelledby="connected-heading">
    <h3 id="connected-heading">Get connected</h3>
    <a class="task-link category-blue" href="./sections/account/"><span class="task-icon">{% include guide-icon.html name="1" %}</span><span><strong>Activate your account</strong><small>Setup links, passwords and two-step verification.</small></span>{% include guide-icon.html name="arrow" %}</a>
    <a class="task-link category-blue" href="./sections/drive/"><span class="task-icon">{% include guide-icon.html name="2" %}</span><span><strong>Access your Shared Drive</strong><small>Find your files and understand folder access.</small></span>{% include guide-icon.html name="arrow" %}</a>
    <a class="task-link category-orange" href="./sections/help/"><span class="task-icon">{% include guide-icon.html name="6" %}</span><span><strong>Troubleshooting</strong><small>Resolve sign-in, access and mail problems.</small></span>{% include guide-icon.html name="arrow" %}</a>
  </section>
  <section class="task-group manage-tasks" aria-labelledby="manage-heading">
    <h3 id="manage-heading">Manage your section</h3>
    <a class="task-link category-pink" href="./sections/groups/"><span class="task-icon">{% include guide-icon.html name="3" %}</span><span><strong>Add or remove members</strong><small>Grant individual volunteer access using Groups.</small></span>{% include guide-icon.html name="arrow" %}</a>
    <a class="task-link category-pink" href="./sections/admin/"><span class="task-icon">{% include guide-icon.html name="4" %}</span><span><strong>Local administration</strong><small>Manage existing accounts and request changes.</small></span>{% include guide-icon.html name="arrow" %}</a>
    <a class="task-link category-blue" href="./sections/email/"><span class="task-icon">{% include guide-icon.html name="5" %}</span><span><strong>Email migration and shared inboxes</strong><small>What stays on kos.li and when to use Gmail.</small></span>{% include guide-icon.html name="arrow" %}</a>
  </section>
</div>

## Your onboarding checklist

<p>Choose your role and work through the steps that apply to you. You can return to this checklist whenever you need it.</p>
<p class="role-summary" data-enhance hidden><span id="checklist-role-summary">Showing all roles.</span> <a href="#onboarding-role">Change role</a></p>
{% capture onboarding_items %}
<div class="checklist-items">
  <div class="checklist-item"><label><input type="checkbox" data-task="activate-account" data-roles="board president webmaster hr" disabled><span>Activate your ESN role account and confirm you can sign in.</span></label><a href="./sections/account/">Account guide</a></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="enable-2sv" data-roles="board president webmaster hr" disabled><span>Set up two-step verification (recommended for managed accounts, required for administrators).</span></label><a href="./sections/account/#enable-two-step-verification">Security guide</a></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="confirm-group" data-roles="member" disabled><span>Ask a designated local manager to add your personal Google account to the Members group.</span></label><a href="./sections/drive/">Access guide</a></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="manage-members" data-roles="president webmaster hr" disabled><span>Check your Members group and add approved volunteers if you are a designated group manager.</span></label><a href="./sections/groups/">Groups guide</a></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="access-drive" data-roles="board member president webmaster hr" disabled><span>Open Drive with the correct account and verify access to the expected documents.</span></label><a href="./sections/drive/">Drive guide</a></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="confirm-admin" data-roles="president webmaster" disabled><span>If you are a president or webmaster, confirm your delegated administrator assignment with National IT after enrolling in 2SV.</span></label><a href="./sections/admin/">Admin guide</a></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="mail-cutover" data-roles="board president webmaster hr" disabled><span>Confirm which mail service your section should use. Continue using kos.li until the announced cutover.</span></label><a href="./sections/email/">Email guide</a></div>
</div>
{% endcapture %}
{% include guide-checklist.html id="onboarding" label="Section onboarding checklist" items=onboarding_items %}

## Keep your section running

<div class="long-term-guides">
  <a class="feature-guide category-green" href="./sections/best-practices/"><span class="task-icon">{% include guide-icon.html name="7" %}</span><span><strong>IT best practices</strong><small>Accounts, security, permissions and data protection.</small></span>{% include guide-icon.html name="arrow" %}</a>
  <a class="feature-guide category-orange" href="./sections/handover/"><span class="task-icon">{% include guide-icon.html name="8" %}</span><span><strong>Board transition and IT handover</strong><small>Transfer accounts, files and services securely.</small></span>{% include guide-icon.html name="arrow" %}</a>
  <a class="feature-guide category-pink" href="./sections/training/"><span class="task-icon">{% include guide-icon.html name="9" %}</span><span><strong>Training and workshops</strong><small>Prepare for onboarding workshops and practise key tasks.</small></span>{% include guide-icon.html name="arrow" %}</a>
</div>

{% include section-context.html %}

## Which account should I use?

| I am… | Use… |
| --- | --- |
| A board member with an ESN role | The managed account for your position, e.g. <code data-section-address="president">president@bern.esn.ch</code>. |
| An ordinary volunteer | Your own personal Google account, added to the section's Members group. |
| A president, HR manager or webmaster managing access | Your own designated ESN role account in Google Groups. |

Role accounts are attached to positions to support handovers. They are not intended to be shared by the whole section.

## Existing section arrangements

The standardized Drive setup has been provisioned for Bern, Chur, FHNW, Fribourg, Geneva, Lugano, Luzern, Neuchâtel and Winterthur. Basel, EPFL, UNIL and Zürich retain their pre-existing Drive arrangements; ask your local team which drive and permissions to use. Group-to-drive access is not automatically guaranteed for those existing arrangements.

If a role account or local manager is missing, ask National IT to provision or designate one. Do not create duplicate accounts or shared drives as a workaround.
