---
layout: section
title: Your section, connected.
nav_title: Start here
order: 0
permalink: /
summary: New to ESN's digital tools, or just looking for a quick answer? Here's how to get your account, files and team working together.
---

<div class="notice"><span class="migration-only" title="Temporary guidance for the email migration" style="display:inline-block;white-space:nowrap;font-size:.72em;font-weight:600;opacity:.85;border:1px solid currentColor;border-radius:.4em;padding:.05em .4em;vertical-align:middle"><span aria-hidden="true">◷</span> Migration only</span> <strong>A quick note about email:</strong> You can set up your Google account and start using Drive now. Keep using kos.li for email until National IT tells your section it's time to switch to Gmail.</div>

<section class="recommended-tasks" id="recommended-tasks" hidden aria-labelledby="recommended-title">
  <div class="recommendation-heading"><div><h2 id="recommended-title">Your next steps</h2><p id="recommended-intro"></p></div><a class="text-action" href="#profile-settings">Change setup</a></div>
  <div id="recommended-links" class="recommended-links"></div>
</section>

## Choose a task

<div class="task-columns">
  <section class="task-group" aria-labelledby="connected-heading">
    <h3 id="connected-heading">Get connected</h3>
    <a class="task-link category-blue" href="./sections/account/"><span class="task-icon">{% include guide-icon.html name="1" %}</span><span><strong>Activate your account</strong><small>Get signed in and keep your account safe.</small></span>{% include guide-icon.html name="arrow" %}</a>
    <a class="task-link category-blue" href="./sections/drive/"><span class="task-icon">{% include guide-icon.html name="2" %}</span><span><strong>Access your Shared Drive</strong><small>Find your team's files and see who can open them.</small></span>{% include guide-icon.html name="arrow" %}</a>
    <a class="task-link category-orange" href="./sections/help/"><span class="task-icon">{% include guide-icon.html name="6" %}</span><span><strong>Troubleshooting</strong><small>Something not working? Start here.</small></span>{% include guide-icon.html name="arrow" %}</a>
  </section>
  <section class="task-group manage-tasks" aria-labelledby="manage-heading">
    <h3 id="manage-heading">Manage your section</h3>
    <a class="task-link category-pink" href="./sections/groups/"><span class="task-icon">{% include guide-icon.html name="3" %}</span><span><strong>Add or remove members</strong><small>Help new volunteers get to the files they need.</small></span>{% include guide-icon.html name="arrow" %}</a>
    <a class="task-link category-pink" href="./sections/admin/"><span class="task-icon">{% include guide-icon.html name="4" %}</span><span><strong>Local administration</strong><small>For presidents and webmasters looking after accounts.</small></span>{% include guide-icon.html name="arrow" %}</a>
    <a class="task-link category-blue" href="./sections/email/"><span class="task-icon">{% include guide-icon.html name="5" %}</span><span><strong>Moving to Gmail</strong> <span class="migration-only" title="Temporary guidance for the email migration" style="display:inline-block;white-space:nowrap;font-size:.72em;font-weight:600;opacity:.85;border:1px solid currentColor;border-radius:.4em;padding:.05em .4em;vertical-align:middle"><span aria-hidden="true">◷</span> Migration only</span><small>Find out what changes, and when.</small></span>{% include guide-icon.html name="arrow" %}</a>
  </section>
</div>

## Your onboarding checklist

<p>Your checklist follows the position you selected above. Tick off each step as you go; your progress stays in this browser for the section you selected.</p>
<p class="role-summary" data-enhance hidden><span id="checklist-role-summary">Showing all roles.</span> <a href="#profile-settings">Change position</a></p>
{% capture onboarding_items %}
<div class="checklist-items">
  <div class="checklist-item"><label><input type="checkbox" data-task="activate-account" data-roles="board president webmaster hr" disabled><span>Set up your ESN account and check that you can sign in.</span></label><a href="./sections/account/">Account guide</a></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="enable-2sv" data-roles="board president webmaster hr" disabled><span>Set up two-step verification (recommended for managed accounts, required for administrators).</span></label><a href="./sections/account/#enable-two-step-verification">Security guide</a></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="confirm-group" data-roles="member" disabled><span>Ask your local group manager to add your own Google account to the Members group.</span></label><a href="./sections/drive/">Access guide</a></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="manage-members" data-roles="president webmaster hr" disabled><span>If you manage your Members group, check who's in it and add approved volunteers.</span></label><a href="./sections/groups/">Groups guide</a></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="access-drive" data-roles="board member president webmaster hr" disabled><span>Open Drive with the right account and check that you can find the files you need.</span></label><a href="./sections/drive/">Drive guide</a></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="confirm-admin" data-roles="president webmaster" disabled><span>If you're a president or webmaster, set up two-step verification and ask National IT to confirm your admin access.</span></label><a href="./sections/admin/">Admin guide</a></div>
  <div class="checklist-item"><label><input type="checkbox" data-task="mail-cutover" data-roles="board president webmaster hr" disabled><span>Check where your section should send and receive email. Stay on kos.li until the announced switch to Gmail. <span class="migration-only" title="Temporary guidance for the email migration" style="display:inline-block;white-space:nowrap;font-size:.72em;font-weight:600;opacity:.85;border:1px solid currentColor;border-radius:.4em;padding:.05em .4em;vertical-align:middle"><span aria-hidden="true">◷</span> Migration only</span></span></label><a href="./sections/email/">Email guide</a></div>
</div>
{% endcapture %}
{% include guide-checklist.html id="onboarding" label="Section onboarding checklist" items=onboarding_items %}

## Keep your section running

<div class="long-term-guides">
  <a class="feature-guide category-green" href="./sections/best-practices/"><span class="task-icon">{% include guide-icon.html name="7" %}</span><span><strong>IT best practices</strong><small>Small habits that keep your section's digital life organized and safe.</small></span>{% include guide-icon.html name="arrow" %}</a>
  <a class="feature-guide category-green" href="./sections/file-sensitivity/"><span class="task-icon">{% include guide-icon.html name="7" %}</span><span><strong>File sensitivity and privacy</strong><small>Label files and look after student and volunteer information.</small></span>{% include guide-icon.html name="arrow" %}</a>
  <a class="feature-guide category-orange" href="./sections/handover/"><span class="task-icon">{% include guide-icon.html name="8" %}</span><span><strong>Board transition and IT handover</strong><small>Give the next board a head start without losing access or files.</small></span>{% include guide-icon.html name="arrow" %}</a>
  <a class="feature-guide category-pink" href="./sections/training/"><span class="task-icon">{% include guide-icon.html name="9" %}</span><span><strong>Training and workshops</strong><small>Learn together and try the tools for yourself.</small></span>{% include guide-icon.html name="arrow" %}</a>
</div>

## Which account should I use?

| I am… | Use… |
| --- | --- |
| A board member with an ESN role | Your ESN account for your board position, e.g. <code data-section-address="president">president@bern.esn.ch</code>. |
| An ordinary volunteer | Your own Google account, once your section adds you to its Members group. |
| A president, HR manager or webmaster managing access | Your own designated ESN role account in Google Groups. |

Your ESN board account belongs to your position, so it can stay with the section when the next board takes over. It isn't an account for everyone to share.

## Existing section arrangements

New standardized Shared Drives have been provisioned for Bern, Chur, FHNW, Fribourg, Geneva, Lugano, Luzern, Neuchâtel and Winterthur. Basel and Zürich kept their existing arrangements. There is also an existing Lausanne Drive arrangement, but its coverage of EPF Lausanne, Uni Lausanne or both has not yet been confirmed. If you're in Basel, Zürich or either Lausanne section, ask your local team which drive to use and whether your access groups are connected.

Missing an account for your board position or not sure who manages your group's access? Get in touch with National IT. We'll help you sort it out rather than creating duplicate accounts or drives.
