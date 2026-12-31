---
title: Upgrade guide
description: What happens each time Formidable updates, what to check when you move to 1.2, and what changed from the pre-release builds.
keywords:
  - formidable
  - upgrade
  - breaking changes
---

# Upgrade guide

## Every update

Replace the two Formidable folders, then choose **Update** on the **Add-Ons** screen. See [Installation](/docs/formidable/getting-started/installation#updating). The update:

- stops before changing anything if your PHP version is older than 8.2;
- updates the database;
- adds any new fieldtypes. The ones you already have aren't changed;
- clears the Jump Menu cache, so new commands show up.

If you're updating to 1.2.1 or earlier and your site uses Cloudflare or another cache, clear `formidable.js` from it afterwards. In later versions the address changes with each release, so there's nothing to clear.

You can also add new fieldtypes on their own, from the command line or [Utilities](/docs/formidable/control-panel/utilities):

```bash
php system/ee/eecli.php formidable:sync-fieldtypes
```

## From 1.2 to 1.3

You don't need to change your templates. If you're coming from 1.2.2 or earlier, read [From 1.2.2 to 1.2.3](#from-122-to-123) too. After updating, check this:

- **Where settings are.** Nothing was removed, but some tabs were joined. On a form, General and Templating are now **Settings**. On a field, Validation and Conditions are now **Rules**, and Templating is under **Advanced**. In Configuration, all but Emails and API are under **Forms**. Use **Search settings** if you can't find one.
- **HubSpot connections.** They keep using HubSpot's v3 API, which HubSpot stops supporting in September 2027. A health check reminds you. See [how to move them to the new API](/docs/formidable/automation/connections#hubspot).
- **Dotdigital connections.** They keep using v2, which Dotdigital has deprecated. See [how to move them](/docs/formidable/automation/connections#dotdigital).
- **Salesforce and Constant Contact connections.** They can now renew their own access, once you've filled in the new settings. Until you do, they work as before. See [Older Salesforce and Constant Contact connections](/docs/formidable/automation/connections#access-tokens).
- **Edits are recorded.** Formidable now keeps what an answer was when someone changes it. If your privacy policy or retention rules need it off, set `$config['formidable_answer_history'] = 'n'` before you update. See [What an answer used to be](/docs/formidable/submissions/managing-submissions#history).
- **Choices in emails.** `{submission_answers}` now shows a choice's label, such as "Large", where it showed the saved value, such as `l`. If something reads those emails and needs the saved value, use `{field:size}` for that answer. It hasn't changed.
- **Your list of errors.** An error about the whole form, such as "You've sent too many", no longer has "form:" in front of it. If you've copied the `_errors` part or write the list yourself, print `{error_name}` only `{if error_has_field}`.
- **Limits on dates.** The earliest and latest dates you've set are now checked when a form is sent. Before, only the browser checked them, so a form sent through the JSON API could get round them. If something sends old dates on purpose, change the field's limits. Check for ones that have passed, too.
- **Signatures.** In 1.0.0 to 1.2.3, a signature was saved as a blank picture if the form had come back with an error, or if someone edited the submission. This is fixed, but it can't bring back the ones that were lost. If you rely on signatures, look through the ones you have.
- **Honeypot names.** They can now [change every day](/docs/formidable/submissions/spam-and-security#rotating-names). It's off when you update, so turn it on if you'd like it.
- **Theme parts you've copied.** Formidable's email and signature parts now take their words from the language files, so the Themes page says it has changed them. Your copies still work. Update them only if you want to translate those words.

### Settings with new names {#new-names}

Only the names on the screen changed. Everything you've set stays as it was, and so do your templates and `config.php`.

| Where | It was | Now |
| --- | --- | --- |
| **A form** | Return To | Page to go to |
| | Accept Submissions From, Until | Opens, Closes |
| | Store Submissions | Keep submissions |
| | Store Submission Data | Keep the answers |
| | Submission Name | Name of each submission |
| | Disable Submit Button While Processing | Switch off the Submit button while sending |
| | Template Columns | Columns in your grid |
| | Instructions Position | Where instructions go |
| **A field** | Encrypt Stored Value | Encrypt answers |
| | Allow as Workflow Recipient | Let workflows email this address |
| | Cast Storage To | Store the answer as |
| | Upload Destination | Upload directory |
| | Encrypt Uploaded Files | Encrypt uploads |
| | Agreed Value, Not Agreed Value | Answer when it's ticked, Answer when it isn't |
| | Templating | Classes and attributes |
| **A workflow** | Event | When it runs |
| | Action | What it does |
| | Recipients | Who gets it |
| | Field Mapping | What to send |
| **Configuration** | Rate limit window | Time for that limit |
| | Duplicate window | Ignore repeats for |
| | Default Status Name | First status |
| **Utilities** | Upgrade encrypted answers | Update how answers are encrypted |
| | Re-encrypt under the current key | Move to a new encryption key |
| | Run queued workflows | Run waiting workflows |

## From 1.2.2 to 1.2.3

This release fixes a security problem in the control panel, so update when you can. You don't need to change your templates. After updating, check these:

- **Workflows that run after a submission action.** Conditions on the submission's status, such as "status is Approved", didn't work after an action like Approve. They do now, so those workflows will start running.
- **Fields linked to the Field Library.** They stopped following the library once you'd saved them on a form. The update reconnects every setting that still matches the library, and from then on library changes reach your forms again. A setting that no longer matches is left as it is, because it might be yours. To follow the library again, open the field, tick the setting under **Linked to Library** on its **Advanced** tab, and save.
- **Campaign Monitor.** People who unsubscribed now stay off your list unless they send the form again afterwards.
- **Forms you already have** keep the success message, return pages and other settings they were given when they were made. To make one follow the site, clear the setting, or choose **Inherit** or **Site default**.

## From 1.2.1 to 1.2.2

You don't need to change your templates.

**Before you update**, if you've turned on [Formidable's own queue](/docs/formidable/automation/workflow-log#the-workflow-queue), look for **Queued** runs in the workflow log. The worker couldn't run before this release, so the next run of `formidable:workflows:work` sends everything that's waiting, however old.

After updating, check these:

- **Conditions on part of a name.** On a new submission, a workflow condition like "name equals Ada" used to match a first name on its own. It now checks the whole name. Change it to "contains".
- **Webhooks that sent only the event name.** They now send the form, submission and answers. To send less, change **What to send** on the workflow.
- **Saved views that filter by an answer.** "Is not", "does not contain" and "is none of" now include people who didn't answer. "Contains", on a field with choices, now finds only that choice.
- **Passwords in emails.** `{submission_answers}` no longer includes them.

## From 1.1 to 1.2

You don't need to change your templates. After updating, check these:

- **Who can read encrypted answers.** Every role with **View submissions** or **Manage submissions** gets the new **View encrypted answers** permission. If a role shouldn't have it, turn it off under [Permissions](/docs/formidable/control-panel/permissions).
- **Radio buttons and checkboxes in repeating sections.** If you write these inputs in your own template, name them with `{field_input_name}`. If a theme displays them, you don't need to do anything.
- **Extensions that use workflow hooks.** Four hooks now also run when someone previews a workflow. If your extension does something real, such as calling another service, check the new [`$preview`](/docs/formidable/extending/hooks#formidable_workflow_email) argument first.

Keep the database backup you made before updating. If you go back to 1.1, you'll have to re-enter any connection passwords saved in 1.2.

## From a pre-release build to 1.0

### Reinstall instead of updating {#reinstall-rather-than-update}

You can't update a pre-release build to 1.0, because the database tables changed too much.

1. Export the submissions you want to keep from each form's **Submissions** screen.
2. Uninstall Formidable on the **Add-Ons** screen. This deletes every form and submission.
3. Replace both folders with the 1.0 release and choose **Install**.

After that, updates work as described above.

### A form field is a workflow recipient only when you allow it

Workflow emails used to go to any address in the **form field** recipient, so visitors could choose who your site emailed. Now it only works with:

- the addresses in a **Recipients** option list;
- members chosen from a **Members** option list;
- a field with **Allow as Workflow Recipient** turned on.

See [Let visitors choose the recipient](/docs/formidable/automation/email-notifications#let-visitors-choose-the-recipient).

### Rule Method is now part of the tag

The **Rule Method** setting on forms is gone. Rules on the tag are added to the field's saved rules. To replace them, start the value with `=`:

```ee title="templates/default_site/contact.group/index.html"
{exp:formidable:form
    form_handle="contact_us"
    field:email_address:rules="=required|email"
}
```

### URL tags were replaced by the JSON API

The `submissions_url` and `form_json_url` tags were removed. Use the [JSON API](/docs/formidable/headless/json-api) instead. You can get its address with [`{exp:formidable:api_url}`](/docs/formidable/reference/tags/api-url):

```ee title="templates/default_site/contact.group/index.html"
{exp:formidable:api_url form_handle="contact_us" submissions="yes"}
```

### Dates and times are separate fieldtypes

The single **Dates & Times** fieldtype is now five: **Date**, **Date & Time**, **Time**, **Month** and **Week**. Choose the one you need when you rebuild a form.
