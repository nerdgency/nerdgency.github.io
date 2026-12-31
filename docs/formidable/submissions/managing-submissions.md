---
title: Managing submissions
description: Find, edit, export and delete submissions, see reports, and handle requests about someone's data.
keywords:
  - formidable
  - submissions
  - export
  - saved views
---

# Managing submissions

To see a form's submissions, open **Submissions** from the **Forms** screen, or type **submissions…** in the Jump Menu. The [dashboard](/docs/formidable/control-panel/dashboard) shows the latest ones from every form.

## The list {#the-listing}

- **Filter** submissions with [conditions](/docs/formidable/building-forms/conditions#operators).
- **Choose columns** from the submission's details and the form's fields.
- **Save a view** to keep a filter with its columns, page size and sort order. Views are saved per form and per member. You can use one in a template with `view=` on [`{exp:formidable:submissions}`](/docs/formidable/reference/tags/submissions), which applies its filter, page size and sort order.
- **Tick several** to delete them, [tag them](#tags), [assign them](#assigning) or run a [submission action](/docs/formidable/submissions/submission-actions#in-bulk).

The list never shows encrypted answers.

<Screenshot
  img={require('@site/static/img/screenshots/formidable/submissions-listing.png')}
  alt="The submissions listing for a contact form, with a filter bar, columns and four submissions"
  caption="A form’s submissions"
  captured="ExpressionEngine 7.5.26, demo data"
/>

## Adding one yourself {#adding}

For answers you got another way, such as by phone or on paper, choose **Add a submission** above the list. Added in 1.3.

You fill in the form as a visitor would, with its pages and conditions, and the answers are checked the same way.

- **Run workflows** is on, so the form does what it always does, such as emailing the person a copy. Turn it off to save the submission quietly.
- **It works after the form has closed**, or is full. It still counts towards the maximum.
- **Nobody is recorded as having sent it.** The **Notes and activity** tab says who added it.
- **CAPTCHAs are left out.** So are defaults about whoever is signed in, such as their email address.
- **For a form that's [handed on](/docs/formidable/submissions/hand-offs)**, you fill in everyone's part at once.

You need the **Manage submissions** permission. The button isn't there for a form that doesn't [save its answers](#storage-choices).

## One submission

Open a submission to read its answers, edit them or change its status. The fields are laid out as they are on the form.

Any [submission actions](/docs/formidable/submissions/submission-actions) you can use are at the top. The **Notes and activity** tab lists the ones that have been used, every edit, and your team's [notes](#notes).

- **Repeating sections** are tables. You can edit, add, remove and move rows.
- **Files** are cards with a thumbnail for images. You can choose a different file, or mark one to be removed when you save.
- **Signatures** can be removed but not redrawn. You'll see when it was signed, if the field records that.
- **Names and addresses** have a box for each part.
- **Dates, times and colours** use the browser's pickers. If the picker can't read an answer, you get a text box instead.
- **Attribution** can't be edited.
- **Computed fields** are recalculated when you save.

Saving can run workflows. Changing an answer triggers **Submission updated**, and changing the status triggers **Submission status changed**. Turn off **Run workflows** if you don't want this. If you save without changing anything, nothing runs.

The **Workflow runs** tab shows what each workflow did with this submission and links to the full log.

<Screenshot
  img={require('@site/static/img/screenshots/formidable/submission-rows.png')}
  alt="A repeating section on a submission page, edited as a table of rows with an Add another employer button"
  caption="Editing repeating rows on a submission"
  captured="ExpressionEngine 7.5.26, demo data"
/>

## Tags

Tags are your team's own labels, such as *Featured* or *Call back*. Type one under **Tags** on a submission and press Enter or a comma, then save. The box suggests tags the form already uses.

To tag several submissions, tick them in the list and choose **Add tags…** or **Remove tags…** from **With selected**.

Once submissions have tags, you can:

- filter the list by them, and save that as a view;
- show them as a column, and export them;
- list tagged submissions in a template with [`tags="featured"`](/docs/formidable/reference/tags/submissions), such as testimonials you've chosen to publish;
- get them from the [JSON API](/docs/formidable/headless/json-api#reading-submissions).

A submission can have up to 20 tags. The person who sent the form doesn't see them unless your template shows them. You need the **Manage submissions** permission to change them. Added in 1.3.

## Assigning submissions {#assigning}

Choose who's dealing with a submission under **Assigned to** on its page. To assign several, tick them in the list and choose from **With selected**. Added in 1.3.

You can choose anyone whose role can view submissions. **Assigned to me** and **Not assigned**, above the list, show those. You can also show the person as a column, export it, or filter by it. **Me** in a saved view means whoever is looking at it.

To do it automatically:

- a [submission action](/docs/formidable/submissions/submission-actions) can assign the submission to whoever uses it, or to someone you choose;
- a [workflow](/docs/formidable/automation/workflows#assign-the-submission) can assign new submissions to one person, or to everyone in a role in turn.

Nobody is emailed unless you [add a workflow for it](/docs/formidable/automation/workflows#tell-your-team).

## Notes

Leave a note for your team on the **Notes and activity** tab. Type `@` to mention someone. They're only emailed if the form has a [workflow for it](/docs/formidable/automation/workflows#tell-your-team). Added in 1.3.

<Screenshot
  img={require('@site/static/img/screenshots/formidable/submission-notes.png')}
  alt="The Notes and activity tab with a box to leave a note, and two notes from different people"
  caption="Notes on a submission"
  captured="ExpressionEngine 7.5.27, demo data"
/>

- Whoever sent the form never sees notes. They aren't in templates, exports, the API or the printed page. To write to them, turn on [messages](/docs/formidable/submissions/messages).
- They're encrypted, and deleted with the submission.
- You can delete your own notes but not edit them. Super Admins can delete anyone's.

## The board {#board}

Choose **Board** above the list to see submissions as cards, in a column for each status. Added in 1.3.

<Screenshot
  img={require('@site/static/img/screenshots/formidable/submissions-board.png')}
  alt="A board of expense claims filling the screen, with columns for Submitted, Approved, Paid and Sent back. One card says New reply."
  caption="Expense claims on the board, full screen"
  captured="ExpressionEngine 7.5.27, demo data"
/>

- **Click a card** to open the submission beside the board, with everything its page has. When you save, use a submission action or leave a note, the card changes too. To open it in a tab instead, hold Command or Ctrl as you click.
- **Drag a card** to another column to change its status. You can also do it from the card's **…** menu, which can assign it and run [submission actions](/docs/formidable/submissions/submission-actions) too.
- **Filters and saved views** work as they do in the list.
- **Cards show answers** from the columns you've chosen, up to four.
- **Moving a card runs workflows**, just like changing the status on the submission's page. Turn off **Run workflows** above the board to tidy up without emailing anyone.

The button beside **Export** makes the board fill the screen. Press Escape to go back.

<Screenshot
  img={require('@site/static/img/screenshots/formidable/submissions-board-open.png')}
  alt="An expense claim open in a panel beside the board, with buttons to approve it, mark it as paid or send it back, and its name, status and who it's assigned to"
  caption="A submission open beside the board"
  captured="ExpressionEngine 7.5.27, demo data"
/>

Formidable remembers whether you last used the list or the board, for each form. You need **Manage submissions** to move cards, assign them or leave notes. With only **View submissions**, you can look.

## What an answer used to be {#history}

If someone changes an answer, **Changed once** appears under it. Open it to see what the answer was, who changed it and when. The **Notes and activity** tab lists every edit, including edits visitors make [on your site](/docs/formidable/submissions/front-end-editing) and computed fields you've recalculated.

<Screenshot
  img={require('@site/static/img/screenshots/formidable/submission-history.png')}
  alt="A submission with two tags, a link to the form as it was when sent, and an answer showing what it was before it was changed"
  caption="Tags, and an answer that’s been changed"
  captured="ExpressionEngine 7.5.27, demo data"
/>

- The history is encrypted, and kept as long as the submission is. Deleting the submission or erasing someone's data deletes it.
- Earlier answers to encrypted fields are hidden unless you have the **View encrypted answers** permission.
- For passwords and [sealed answers](/docs/formidable/submissions/sealed-forms), you'll only see that they changed.
- It starts from version 1.3. Edits made before you updated aren't listed.

To stop keeping it, set `$config['formidable_answer_history'] = 'n'`. [Submission actions](/docs/formidable/submissions/submission-actions) are still recorded.

## The form when it was sent {#form-when-sent}

If you've changed a form since a submission was sent, the submission's page says so. Choose **See it as it was** to see the questions, instructions and choices the person was given, with their answers, and a list of what's changed. Answers to fields you've deleted since are there too.

<Screenshot
  img={require('@site/static/img/screenshots/formidable/form-when-sent.png')}
  alt="The form as it was, with a list of four things that have changed since, and an answer to a field that has been deleted"
  caption="The form when it was sent"
  captured="ExpressionEngine 7.5.27, demo data"
/>

- It shows the form's words, not its design.
- The answers are the ones stored now. If one's been edited, see its [history](#history).
- Choices that come from entries, categories, members or roles aren't kept, because they change by themselves.
- It works for submissions sent after you update to 1.3.

## Print or save as a PDF {#print}

Choose the printer button at the top of a submission. It opens a page with only the form's name, the date and the answers. Choose **Print or save as PDF** there, then pick a printer, or **Save as PDF** in your browser's print window.

Signatures are printed as drawn, repeating sections as tables and files by name. Passwords are left out. Encrypted answers are hidden unless you have the **View encrypted answers** permission.

You can also give visitors a link to their own copy:

- `{submission_print_url}` in the [form tag](/docs/formidable/reference/tags/form#after-a-successful-submission), after they submit
- `{print_url}` in the [submissions tag](/docs/formidable/reference/tags/submissions#variables)

:::warning Anyone with the link can read the answers
The page shows every answer, including encrypted ones and any your template doesn't show. Fields the form hides from visitors are left out, and so is the status. The link stops working after an hour. Only add one to a page that the right person can see.
:::

## Export

**Export** downloads every submission that matches the current filter, with the columns you can see.

| Format | What you get |
| --- | --- |
| CSV | One row per submission. |
| JSON | `columns` with each column's label, `submissions` with one object each, and `count`. |
| XML | One element per submission. |
| TXT | Plain text with labels. |

Forms with a [repeating section](/docs/formidable/building-forms/repeating-sections) also have **Export as CSV, with a line for each row**. The submission's other answers are repeated on each line.

Exports include encrypted answers if you have the **View encrypted answers** permission. Without it, those answers are hidden.

## Statuses

Statuses track progress, such as "New", "In progress" and "Done". Each has a name, a handle and a colour. Set up the site's in **Configuration › Forms › What's kept**, or a form's own on its **Statuses** tab. You can reorder them.

In templates, filter with `status="new|read"` on `{exp:formidable:submissions}`. The JSON API has `status=` too.

## Choosing what's saved {#storage-choices}

Two form settings control this:

- Turn off **Enable storage** to save nothing. Emails and connections still run.
- Turn off **Keep the answers** to save the submission's name, status, member and dates without the answers. Workflows still get the answers.

To encrypt answers, turn on **Encrypt answers** on a field's **Advanced** tab. See [Encryption](/docs/formidable/building-forms/fields#encryption).

## In templates and through the API

- [`{exp:formidable:submissions}`](/docs/formidable/reference/tags/submissions) lists submissions, or shows one by its handle.
- [`submission_handle=`](/docs/formidable/reference/tags/form#submission-handle) on the form tag lets visitors [edit their answers](/docs/formidable/submissions/front-end-editing).
- The [JSON API](/docs/formidable/headless/json-api) can list, read and create submissions.

## Waiting for someone else {#waiting}

On a form with [hand-offs](/docs/formidable/submissions/hand-offs), a submission is listed as soon as the first person has done their part. **Waiting for** says who's next. See [When someone doesn't finish](/docs/formidable/submissions/hand-offs#in-the-control-panel).

## Reports

A form's **Report** tab covers the last 7 days, 30 days, 12 weeks or 12 months:

- **Submissions** compared with the period before, along with the all-time total, unfinished drafts and spam caught.
- **Submissions over time** by day, week or month. Point at a bar for its number, or choose **Show as a table**.
- **By status**, using the status each submission has now.
- **Workflow runs** that succeeded, failed or were skipped. The [workflow log](/docs/formidable/automation/workflow-log) only keeps 30 days unless you change `formidable_workflow_log_days`, so longer periods may be incomplete. The tab tells you if so.
- **Answers** to each field with choices or numbers:
  - Select, Checkboxes, Radio Buttons and other fields with **Options** show how many people picked each choice, and what share of the answers that is. When people can pick more than one, the shares add up to more than 100%. The 15 most picked are shown if there are more.
  - Rating and Scale also show the average.
  - [Matrix](/docs/formidable/building-forms/fieldtypes#matrix) fields show a table with a row for each statement.
  - [Ranking](/docs/formidable/building-forms/fieldtypes#ranking) fields show each choice's average position, how often it came first and how many people ranked it.
  - Number, Range and Computed fields show the average, lowest, highest and total, and how many answers were in each group, such as 0 to 10.

The answers come from the newest 5,000 submissions in the period. Encrypted fields aren't counted.

Drafts, spam and deleted submissions aren't counted as submissions.

You need the **View submissions** [permission](/docs/formidable/control-panel/permissions). The workflow figures also need **View workflow log**.

## Deleting old submissions

Set **Delete submissions after (days)** under **What's kept** on a form's **Settings** tab, or for the whole site in **Configuration › Forms**. The form's setting is used first, and `0` keeps that form's submissions forever. Nothing is deleted unless you set this.

Run this command every day from cron:

```bash
php system/ee/eecli.php formidable:submissions:prune
```

It permanently deletes older submissions with their files and [workflow log](/docs/formidable/automation/workflow-log) entries. Add `--dry-run` to see how many would be deleted.

If submissions are overdue because the command isn't running, the [health checks](/docs/formidable/control-panel/configuration#health-checks) will say so. Unfinished drafts have [their own setting](/docs/formidable/submissions/save-and-resume).

Deleting submissions lowers the form's count, so a form that was full can open again.

## One person's data

If someone asks what you hold about them, or asks you to delete it, use the **Privacy** commands on **Formidable › Utilities** or the [command line](/docs/formidable/reference/command-line). Enter their email address, member ID or both. You'll get submissions and drafts that:

- they sent while logged in; or
- have their address in an email field, including encrypted ones.

1. **Find** lists them and explains why each one matched. Check the list, because their address might be in someone else's submission, such as a referral.
2. **Export** gives you their answers as JSON, with your tags and what any changed answers used to be. It doesn't include your team's [notes](#notes). If the law where you are gives people a right to see those, copy them from the submission's page.
3. **Erase** lists them again. Tick **Erase them now** to delete them with their files and workflow log entries. To erase only some, enter their submission numbers.

You can't undo this. It also doesn't cover:

- emails already sent, and data sent to other services;
- your backups;
- submissions from guests on forms with no email field;
- files that weren't uploaded with the submission. You'll see how many were left;
- [sealed answers](/docs/formidable/submissions/sealed-forms). You'll see which forms have them. Open an export with your private key to search it, then erase by submission number.

You need the **Manage submissions**, **View encrypted answers** and **Run commands** permissions.
