---
title: Dashboard
description: See your forms, recent submissions, workflow results and anything that needs fixing.
keywords:
  - formidable
  - dashboard
  - control panel
---

# Dashboard

## Introduction

The dashboard is the first screen in Formidable. What you see depends on your [permissions](./permissions.md).

<Screenshot
  img={require('@site/static/img/screenshots/formidable/dashboard.png')}
  alt="The Formidable dashboard: totals across the top, a fourteen-day chart, workflow results, the latest submissions and links to the documentation"
  caption="Formidable › Dashboard"
  captured="ExpressionEngine 7.5.26, demo data"
/>

## At a glance

The top row shows how many forms you have, how many submissions in total and in the last seven days, and how many drafts are unfinished. You need **View submissions** for the submission figures.

## Submissions, last 14 days

A chart of submissions per day in the site's time zone. Hover over a bar for the date and number.

## Latest submissions

The eight newest submissions, with their status, form and time. Click one to open it. Drafts aren't included.

Choose a form from **Show submissions of** to see only its submissions in the list and the chart. **All submissions to…** opens its full list. You need **View submissions** for this.

## Forms

The six forms that were submitted most recently, with their totals, this week's count and the latest submission. **Edit** opens the builder and **Submissions** opens the list. If you don't have any forms yet, you'll see a card to help you build one.

## Needs attention

If you have **Manage forms**, this lists:

- captured forms whose HTML has changed. Open the form to see what's different. See [Capturing forms](/docs/formidable/displaying-forms/capturing-forms);
- forms whose Computed answers are out of date. The link opens the **Recalculate** page, which needs **Manage submissions**. See [Computed fields](/docs/formidable/building-forms/computed-fields#when-the-calculation-changes).

## Set-up needs attention

If you have **Manage registry**, this lists any [health checks](./configuration.md#health-checks) that found a problem. Each one links to **Configuration**, which explains how to fix it.

## Workflows, last 7 days

If you have **View workflow log**, this shows how many runs succeeded, failed or had nothing to do, how many are waiting in the [queue](/docs/formidable/automation/workflow-log#the-workflow-queue), and the three latest failures.

## Documentation

Links to these docs. The address comes from `FORMIDABLE_DOCS_URL` in the add-on's `addon.setup.php`.

## Support

Links for reporting a bug, asking for a feature and reporting a security problem. See [Getting help](/docs/formidable/getting-started/support).

## Guided tours

Several screens have a short tour that points out what each part does. Each one starts by itself the first time you open the screen. The dashboard's waits until you've finished or skipped the [setup wizard](./configuration.md#the-setup-wizard).

To see a tour again, choose **Take the tour** at the bottom of the page. **Docs for this page** is beside it. Use **Next** and **Back** or the arrow keys, and press Esc to close it.
