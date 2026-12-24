---
title: Managing submissions
description: Reviewing, filtering, editing and exporting submissions in the control panel, with saved views and statuses.
keywords:
  - formidable
  - submissions
  - export
  - saved views
---

# Managing submissions

## Introduction

Every stored submission belongs to one form and has a status. The [dashboard](/docs/formidable/control-panel/dashboard) shows the latest across all your forms. For everything else, open a form's **Submissions** from the **Forms** listing, or type **submissions…** in the Jump Menu and pick the form.

## The listing

- **Filter** with the same condition builder used everywhere in Formidable. A field's operators match its kind of answer. See [Conditions](/docs/formidable/building-forms/conditions#operators).
- **Choose columns**: the submission's own details (name, status, member, dates) and any of the form's fields.
- **Save a view.** A saved view is a named filter, set of columns, page size and sort, stored for one form and one member. Switch between views from the listing. A view can also be used from a template: `view=` on [`{exp:formidable:submissions}`](/docs/formidable/reference/tags/submissions) applies its filter, page size and sort.
- **Delete** submissions in bulk, or run one of the form's [submission actions](/docs/formidable/submissions/submission-actions#in-bulk) on them.

Answers are shown the way they read, with an option's label rather than its stored value, and a file's name. Encrypted answers are not decrypted in the listing, so a glance at the list never discloses them in bulk.

<Screenshot
  img={require('@site/static/img/screenshots/formidable/submissions-listing.png')}
  alt="The submissions listing for a contact form, with a filter bar, columns and four submissions"
  caption="A form’s submissions"
  captured="ExpressionEngine 7.5.26, demo data"
/>

## One submission

Opening a submission shows every answer, decrypted, and lets you change its status and edit its answers. The page has two tabs: the submission, with its details and every answer (headed by page on a multi-page form), and its workflow runs. The form's [submission actions](/docs/formidable/submissions/submission-actions) you may run appear above the details, and an **Activity** tab lists the ones that have run. Each answer is as wide as its field is in the form builder, so the page reads like the form.

- **Repeating sections** appear as a table of rows. Edit any row, move rows up and down, add rows and remove them, within the section's minimum and maximum. Rows keep the order the visitor gave them.
- **File uploads** appear as cards with the file's name, type and size, and a thumbnail for images. Choose a different file from ExpressionEngine's file picker, or mark one to remove when you save.
- **Signatures** show the signature itself, whether it was saved with the submission or as a file, with when it was signed when the field records that. You can remove a signature but not draw a new one: signing on a visitor's behalf isn't the same as fixing a typo.
- **Names and addresses** have a box per part. Saving rebuilds the whole answer from the parts, so `{field:name:first}` and the full name always agree.
- **Dates, times and colours** use the browser's own pickers. An answer the picker can't read, such as a date typed in another format, stays in a text box so saving never loses it.
- **Attribution** is shown, not edited: it records where the visitor came from.
- **Saving works out computed answers again**, so correcting a quantity corrects its total.
- **Saving can run workflows.** A changed answer raises **Submission Updated**, and a new status raises **Submission Status Changed**. The **Run workflows** switch decides whether they run for this save. Saving without changing anything runs nothing.

The **Workflow runs** tab shows the form's workflows, read-only, as **Simple**, **Detailed** and **Recent runs**. It opens on the runs for this submission: what each workflow did, whether it succeeded, and a link to this submission in the full log.

<Screenshot
  img={require('@site/static/img/screenshots/formidable/submission-rows.png')}
  alt="A repeating section on a submission page, edited as a table of rows with an Add another employer button"
  caption="Editing repeating rows on a submission"
  captured="ExpressionEngine 7.5.26, demo data"
/>

## Export

**Export** downloads exactly what the listing shows: every submission that matches the current filter (not just one page), with the columns of the current view. Formats:

| Format | Shape |
| --- | --- |
| CSV | One row per submission, one column per chosen column. |
| JSON | An object with `columns` (each key's label), `submissions` (one object per submission, keyed by field handle) and `count`. |
| XML | One element per submission, one child element per column. |
| TXT | A plain-text record per submission, with aligned labels. |

A form with a [repeating section](/docs/formidable/building-forms/repeating-sections) also offers **Export as CSV, one line per row**. Each row gets its own line, with the submission's other answers repeated on every line, which is what a spreadsheet pivot wants.

Exports decrypt encrypted answers, because they are a file someone with the **Manage submissions** permission deliberately asked for. Large forms export in batches, so memory use stays flat however many submissions match.

## Statuses

A status has a name, a handle and a colour. Define the site's statuses on **Configuration › Statuses**, and a form's own on its **Statuses** tab. New submissions get the default status. Statuses can be reordered.

Use them to track progress ("New", "In progress", "Done") and to filter the listing. Templates can filter by status with `status="new|read"` on `{exp:formidable:submissions}`, and the JSON API accepts the same with `status=`.

## Storage choices

Two form settings decide what is kept:

- **Enable storage** off means **workflows only**. Emails and connections still run, but no submission is stored.
- **Store submission data** off keeps the submission row (its name, status, member and dates) but not the answers. Workflows still receive every answer.

Fields with **Encrypt Stored Value** on (Advanced tab) are encrypted before they are written. See [Fieldtypes](/docs/formidable/building-forms/fieldtypes#which-fields-can-be-encrypted).

## In templates and through the API

- [`{exp:formidable:submissions}`](/docs/formidable/reference/tags/submissions) lists submissions in a template, or one submission by its public handle.
- [`submission_handle=`](/docs/formidable/reference/tags/form#submission-handle) on the form tag pre-fills a form from a stored submission, so a visitor can [edit their answers](/docs/formidable/submissions/front-end-editing).
- The [JSON API](/docs/formidable/headless/json-api) lists and reads submissions, and creates new ones.

## Reports

A form's **Report** tab shows how it has been doing over the last 7 days, 30 days, 12 weeks or 12 months:

- **Submissions** in the period, compared with the period before, beside the all-time total, unfinished drafts and spam caught.
- **Submissions over time**, per day, week or month in the site's time zone. Point at a bar for its number, or choose **Show as a table**.
- **By status**: the status the period's submissions have now.
- **Workflow runs**: how many of each workflow's runs succeeded, failed or were skipped, from the [workflow log](/docs/formidable/automation/workflow-log). The log keeps 30 days unless you change `formidable_workflow_log_days`, so longer periods may not count every run. The tab says when that's the case.
- **Rankings:** for each [Ranking](/docs/formidable/building-forms/fieldtypes#ranking) field, every choice's average position, how often it was put first and how many people ranked it, most preferred first. Worked out from the newest 5,000 submissions in the period.

Drafts and spam aren't counted as submissions, and deleted submissions are no longer counted.

The tab needs the **View submissions** [permission](/docs/formidable/control-panel/permissions), and the workflow figures need **View workflow log** too.

## Deleting old submissions

To keep submissions only as long as you need them, set **Delete Submissions After (Days)** on a form's **General** tab, or for the whole site in **Configuration › Forms**. A form's own setting wins, `0` keeps that form's submissions forever, and by default nothing is deleted.

Submissions past that age are deleted for good, along with the files uploaded to them and their entries in the [workflow log](/docs/formidable/automation/workflow-log). Deleting is done by a command, so run it daily from cron:

```bash
php system/ee/eecli.php formidable:submissions:prune
```

Add `--dry-run` to see how many would go. If submissions become overdue because it isn't running, the [health checks](/docs/formidable/control-panel/configuration#health-checks) say so. Unfinished drafts have [their own expiry](/docs/formidable/submissions/save-and-resume).

Deleting submissions lowers the form's count, so a form that closed at its submission limit can open again.

## One person's data

When someone asks what you hold about them, or asks you to delete it, use the **Privacy** commands on **Formidable › Utilities**, or the [command line](/docs/formidable/reference/command-line). Give an email address, a member ID or both. They find submissions, drafts included, that:

- the member sent while signed in, including the member with that email address
- have the address in an email field, even an encrypted one

1. **Find** lists them and says why each matched. Check the list: an address can be in a submission somebody else sent, such as a referral.
2. **Export** prints them as JSON with their answers, to pass on.
3. **Erase** lists them again. Tick **Erase them now** to delete them with their files and workflow log entries. To erase only some, give their submission numbers.

Erasing can't be undone. It doesn't reach emails already sent, other services your workflows sent answers to, your backups, or a form with no email field that was filled in by a guest. A file is left in the file manager if it wasn't uploaded with the submission, and the result says how many were.

An address in a [sealed answer](/docs/formidable/submissions/sealed-forms) can't be found either. The commands say which forms that applies to. Open an export of those forms with your private key to search it, then erase by submission number from the submissions list.

These commands need **Manage submissions**, **View encrypted answers** and **Run commands**.
