---
title: Changelog
description: Every Formidable release, newest first, with its requirements and what each one added or fixed.
keywords:
  - formidable
  - changelog
  - updates
  - versions
---

# Changelog

Every Formidable release, newest first.

To update, replace the two Formidable folders and choose **Update** on the **Add-Ons** screen. You don't need to change your templates for any 1.x release. The [upgrade guide](./upgrade-guide.md) lists what to check afterwards.

Formidable follows [semantic versioning](https://semver.org/). Patch releases (1.2.x) fix things, and minor releases (1.x.0) add things. Breaking changes wait for 2.0.0.

## 1.2.3 — 30 December 2026

Fixes a security problem in the control panel, workflows that run after a submission action, and Field Library links. See [what to check](./upgrade-guide.md#from-122-to-123).

### Security {#security-in-123}

- **Delete box.** A script in the name of a field, workflow or submission action could run when someone opened the box to delete it. Only people who can edit forms could do this.

### Fixed {#fixed-in-123}

- **Submission actions.** Workflows that run after an action now see the submission's new status. `{status}` was blank in emails, and conditions such as "status is Approved" never matched.
- **Field Library.** Linked fields follow the library again after you save them on a form, and **Revert** works.
- **Campaign Monitor.** People who unsubscribed stay off your list unless they send the form again afterwards. See [Campaign Monitor](/docs/formidable/automation/connections#campaign-monitor).
- **New forms.** They follow the site's settings instead of starting with a copy of them. Forms you already have don't change.
- **Lists of submissions.** With the submissions tag or the [JSON API](/docs/formidable/headless/json-api), a submission could show on two pages, or on none.
- **Workflow emails.** `{field:phone}` is blank, not printed as it is, when the submission is older than the field.
- **JSON API.** Before ExpressionEngine 7.5.16, an invalid answer got a 500 error page instead of a message saying what was wrong, and replies could be cached.
- **Drafts.** Sorting, searching or paging drafts no longer takes you back to finished submissions.
- **Connections.** The help text under a saved key is back.
- **Access log.** It says when a submission has been deleted, instead of linking to it.
- **Light theme.** Some results and counts were too faint to read.
- **Registry.** Creating an attribute no longer shows a PHP warning.

## 1.2.2 — 28 December 2026

Makes forms and the control panel faster, and fixes workflow emails, submission filters and the workflow queue. See [what to check](./upgrade-guide.md#from-121-to-122).

**If you use [Formidable's own queue](/docs/formidable/automation/workflow-log#the-workflow-queue), read the upgrade guide before you update.** Workflows that have been waiting, however long, are sent the next time the queue runs.

### Changed {#changed-in-122}

- **Speed.** Forms, submissions, reports, the dashboard and the workflow editor use far fewer database queries. A 42-field form took about 40% less time in our tests.
- **Filters and unanswered fields.** "Is not", "Does not contain" and "Is none of" now include submissions with no answer. "Less than", "Before" and similar leave them out. Saved views may show different submissions.
- **Filters on fields with choices.** "Contains" finds the whole choice, so "red" doesn't find "redwood".
- **Conditions on names.** "Equals" now checks the whole name, address or date range. To match only a first or last name, use "Contains".
- **`{submission_answers}`.** It leaves out CAPTCHAs, HTML blocks and passwords, and says "Signed" for a signature. To send a password, name its field: `{field:HANDLE}`.

### Fixed {#fixed-in-122}

- **Workflow queue.** Formidable's own queue never sent anything, because it stopped with an error. BoldMinded's Queue wasn't affected.
- **Names, addresses and date ranges in emails and connections.** On a new submission, they were sent as code.
- **Webhooks with no answers.** A webhook with no saved **What to send** setting sent only the event name.
- **Workflows after an edit.** Saving a submission without changing anything could run its "updated" workflows. Changing part of a name or address didn't.
- **Phone numbers.** You can edit an international number with its country. A few Australian and Kazakh numbers changed when a draft was reopened and sent.
- **Filters.** Filtering by an answer stopped with an error on MariaDB. "Equals", "Is any of", numbers and dates didn't work on Checkboxes, Multi-select or repeating sections. "Is empty" missed unsigned signatures. `%` and `_` were treated as wildcards.
- **Sorting.** Some columns in Connections and the Field Library stopped with an error.
- **Choices from members and categories.** Using a custom field as the label or value could leave no choices.
- **Old scripts after an update.** Browsers could keep an old `formidable.js`. Its address now includes the version.
- **Screen readers.** Labels inside Name, Address and Date Range fields repeated the same ID.
- **CAPTCHA.** Its label stayed on the form when there was nothing to answer.
- **Control panel.** Fixed some headings, titles and breadcrumb links. Deleting a fieldtype now says which one.

### For developers {#developers-in-122}

- **Webhooks.** The body now also has [`compound`](/docs/formidable/automation/workflows), with names, addresses and date ranges in the same shape every time.

## 1.2.1 — 27 December 2026

Fixes forms that refused people at the Turnstile check, and sending forms through the JSON API. If your site uses Cloudflare or another cache, clear `formidable.js` from it after you update.

### Fixed {#fixed-in-121}

- **Long forms with Turnstile or hCaptcha.** With **Save on each page** on, choosing **Next** used up the visitor's check, so the form could be refused at the end.
- **Multi-page forms with Turnstile.** A check expires after five minutes. The form now gets a new one if it needs to.
- **Sending too soon.** The form waits a few seconds for Turnstile to finish instead of failing.
- **Clicking Submit twice.** On a form with a CAPTCHA, this could show an error even though the form was sent.
- **Developer log.** It says why Turnstile or hCaptcha refused someone.
- **JSON API.** Sending a form stopped with an error.

## 1.2.0 — 26 December 2026

Gives you more control over the answers people send, and adds two fieldtypes, workflow previews and reports. See [what to check](./upgrade-guide.md#from-11-to-12).

**Update soon if you use Name or Address fields on a public form**, because of the security fix below.

### Security {#security-in-120}

- **Name and Address fields.** What someone typed wasn't always made safe before it was shown again, such as when a form came back with an error.

### Added {#added-in-120}

- **Sealed forms.** Lock a form's encrypted answers with a key only you hold. If you lose it, nobody can recover them. See [Sealed forms](/docs/formidable/submissions/sealed-forms).
- **Encrypted uploads.** A File field can encrypt files before they're saved. See [Encrypted uploads](/docs/formidable/building-forms/fields#encrypted-uploads).
- **View encrypted answers permission.** Choose who can read them. Roles that can already view or manage submissions get it when you update. See [Permissions](/docs/formidable/control-panel/permissions).
- **Access log.** See who opened or exported submissions with encrypted fields. See [The access log](/docs/formidable/submissions/spam-and-security#the-access-log).
- **Your own encryption key.** Keep it separate from ExpressionEngine's, and change it when you need to. See [Encryption keys](/docs/formidable/submissions/spam-and-security#encryption-keys).
- **Automatic deletion.** Delete submissions after the number of days you choose. This is off until you set it. See [Deleting old submissions](/docs/formidable/submissions/managing-submissions#deleting-old-submissions).
- **One person's data.** Find, export or erase it by email address or member. See [One person's data](/docs/formidable/submissions/managing-submissions#one-persons-data).
- **Date Range field.** A start and an end date in one field. See [Date Range](/docs/formidable/building-forms/fieldtypes#date_range).
- **Ranking field.** People put choices in order. See [Ranking](/docs/formidable/building-forms/fieldtypes#ranking).
- **"Other" choices.** Add a box to write in on Select, Radio Buttons and Checkboxes. See [Offering "Other"](/docs/formidable/building-forms/fieldtypes#offering-other).
- **Email and password checks.** Ask people to type either one twice. See [Email](/docs/formidable/building-forms/fieldtypes#email).
- **International phone numbers.** Visitors pick a country, and the number is checked. See [Telephone](/docs/formidable/building-forms/fieldtypes#tel).
- **Workflow previews.** See what an email, webhook or connection would send, and whether the workflow would run. See [Previewing an email](/docs/formidable/automation/workflows#previewing-an-email).
- **Email theme previews.** See each one on the Themes screen. See [Email themes](/docs/formidable/displaying-forms/themes#previewing-an-email-theme).
- **Reports.** Each form has a **Report** tab. See [Reports](/docs/formidable/submissions/managing-submissions#reports).
- **Opening dates.** A form can open at a set time, with a message until then. See [Limits and access](/docs/formidable/building-forms/forms#limits-and-access).
- **Duplicating.** Copy one field, workflow or action. See [Duplicating part of a form](/docs/formidable/building-forms/forms#duplicating-part-of-a-form).

### Changed {#changed-in-120}

- **Encrypting a field.** You can turn it on after the field is made, and the answers you have are encrypted too. You can't turn it off again. See [Encryption](/docs/formidable/building-forms/fields#encryption).
- **Closing dates.** They can have a time, and use the site's time zone instead of each member's. Dates you've already set still close the form at the start of that day.
- **Health checks.** They cover weak encryption keys, forms without spam protection, sensitive fields that aren't encrypted, and more. See [Health checks](/docs/formidable/control-panel/configuration#health-checks).
- **Tampering.** Connection passwords, the workflow log and submission activity are refused if someone has altered them. Run **Upgrade encrypted answers** in [Utilities](/docs/formidable/control-panel/utilities) to protect what you already have.

### Fixed {#fixed-in-120}

- **Lost answers in repeating sections.** Radio Buttons, Checkboxes, Rating, Scale and Image Choice weren't saved. Answers already lost can't be recovered.
- **Removed choices in repeating sections.** Editing a submission could clear an answer if its choice had been removed from the field.
- **Email attachments.** When several emails were sent at once, one could have another's files.
- **Refused images.** A visitor could be thanked for an image that wasn't saved. They're now told about the problem.
- **Calculations.** One with a mistake couldn't be saved, and didn't say why.
- **Conditions on Name and Address fields.** They didn't work until the form was sent.
- **Forms with a saved upload.** Editing one showed `{field_files}` on the page.
- **JSON API.** The message for something a caller isn't allowed to do was garbled.

### For developers {#developers-in-120}

- **Opening dates.** New form tag variables: `{form_not_yet_open}`, `{form_opens_at}` and `{form_opens_in}`. [Form JSON](/docs/formidable/headless/form-json) has `opens_at`.
- **Repeating sections.** If you write your own radio buttons or checkboxes, name them with `{field_input_name}`. Copied theme parts are fixed for you.
- **Theme parts.** `extra-other`, `extra-confirm` and `extra-country` are new.
- **Hooks.** Four now also run for previews and test sends, and have a new last argument, `$preview`: [`formidable_workflow_email`](/docs/formidable/extending/hooks#formidable_workflow_email), [`formidable_workflow_should_run`](/docs/formidable/extending/hooks#formidable_workflow_should_run), [`formidable_webhook_payload`](/docs/formidable/extending/hooks#formidable_webhook_payload) and [`formidable_connection_payload`](/docs/formidable/extending/hooks#formidable_connection_payload).

## 1.1.0 — 18 October 2026

Makes captured forms and keeping forms in code easier, and fixes the command line.

### Added {#added-in-110}

- **Thank-you messages for captured forms.** The capture tag has the form tag's success variables, such as `{form_success_message}`. See [Saying thank you](/docs/formidable/displaying-forms/capturing-forms#saying-thank-you).
- **Update a form from a file.** `formidable:form:import --update` keeps the form's submissions, and never removes a field with answers. See [Keeping forms in code](/docs/formidable/building-forms/blueprints#keeping-forms-in-code).
- **Connections in blueprints.** A workflow keeps its connection when you move a form to a site with a connection of the same name.

### Fixed {#fixed-in-110}

- **Command line.** Every `formidable:*` command, and `php eecli.php list`, stopped with an error on ExpressionEngine 7.5.
- **Captured forms with a JavaScript honeypot.** Every submission was treated as spam. The capture tag now loads `formidable.js`. To leave it out, use `include_js="no"`.
- **Conditionals inside an input.** The capture tag misread them, so a required field could stop being required. Forms you've captured are read again after you update.
- **Changes in captured forms.** Turnstile and hCaptcha fields were reported as removed, and forms with `sync="off"` as changed.
- **`{value:HANDLE}` and `{error:HANDLE}`.** They showed as text until a submission failed.
- **Full addresses in `return=`.** They were doubled, and sites listed in `formidable_return_hosts` didn't work.
- **Checkbox lists.** In the condition builder and column picker, there was no space before each label.

## 1.0.0 — 14 October 2026

The first public release. It needs **ExpressionEngine 7.5** and **PHP 8.2**, or later. See [Installation](/docs/formidable/getting-started/installation). If you used a version from before the release, read the [upgrade guide](./upgrade-guide.md#from-a-pre-release-build-to-10).

### Added {#added-in-100}

- **Form builder.** Build forms with pages, sections and a grid. You can use it with only the keyboard. See [Forms](/docs/formidable/building-forms/forms).
- **38 fieldtypes.** They go from text and file uploads to signatures and calculations. See [Fieldtypes](/docs/formidable/building-forms/fieldtypes).
- **Conditions.** Show, hide or require fields, and skip pages. See [Conditions](/docs/formidable/building-forms/conditions).
- **Repeating sections.** Visitors can fill in a section more than once. One can't contain another. See [Repeating sections](/docs/formidable/building-forms/repeating-sections).
- **Computed fields.** Work out a value from other answers. See [Computed fields](/docs/formidable/building-forms/computed-fields).
- **Field settings.** Use default values, ready-made option lists and a Field Library. See [Fields](/docs/formidable/building-forms/fields).
- **Limits.** Set a closing date or a maximum number of submissions, or accept members only. See [Limits and access](/docs/formidable/building-forms/forms#limits-and-access).
- **One form tag.** Use `{exp:formidable:form}`, or the Formidable Form field in channel entries. See [Rendering a form](/docs/formidable/displaying-forms/rendering).
- **Themes.** Choose Default, Tailwind or Bootstrap 5, with another for emails. You can copy and change them. See [Themes](/docs/formidable/displaying-forms/themes).
- **Capturing.** Use a form you've already written in HTML. See [Capturing forms](/docs/formidable/displaying-forms/capturing-forms).
- **Submissions.** Filter, edit and export them, and give them a status. See [Managing submissions](/docs/formidable/submissions/managing-submissions).
- **Save and resume.** Visitors can come back to a form with a link, and get reminders. See [Save and resume](/docs/formidable/submissions/save-and-resume).
- **Editing on your site.** Visitors can change what they sent. See [Front-end editing](/docs/formidable/submissions/front-end-editing).
- **Workflows.** Send an email, call a webhook or use a connection. See [Workflows](/docs/formidable/automation/workflows).
- **Connections.** Send answers to Mailchimp, Campaign Monitor, Constant Contact, Dotdigital, HubSpot, Salesforce or Mailjet. See [Connections](/docs/formidable/automation/connections).
- **Workflow log and queue.** See what ran, and run it again. See [The workflow log and queue](/docs/formidable/automation/workflow-log).
- **Security.** Forms have spam protection, and you can encrypt the fields you choose. See [Spam protection and security](/docs/formidable/submissions/spam-and-security).
- **Control panel.** There's a dashboard, health checks, Utilities and eight permissions. See [Dashboard](/docs/formidable/control-panel/dashboard).

### For developers {#developers-in-100}

- **JSON.** Use the JSON API, or get a form as JSON. See [JSON API](/docs/formidable/headless/json-api) and [Form JSON](/docs/formidable/headless/form-json).
- **20 extension hooks.** You can also add your own fieldtypes and connections. See [Extension hooks](/docs/formidable/extending/hooks).
- **15 commands.** You can also run them from Utilities. See [Command line](/docs/formidable/reference/command-line).
