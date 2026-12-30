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

Every release and every change a site might notice, newest first. Formidable follows [semantic versioning](https://semver.org/):

- **Patch releases** (1.0.x) fix things.
- **Minor releases** (1.x.0) add things without breaking anything.
- **Nothing breaking** ships before 2.0.0, so any 1.x update is a matter of copying the files and running ExpressionEngine's update. See the [upgrade guide](./upgrade-guide.md).

## Next release

This release can turn submissions into channel entries and members, show a form one question at a time, and pass a form from one person to the next. It also adds an accessibility check in the builder, tags, a history of each answer, assigning and notes, a board, printable submissions, answers in each form's report, nine blueprints and new options for text fields. You can change several fields at once in the builder. It moves HubSpot to its new API, keeps Salesforce and Constant Contact connected, and fixes workflows that run after a submission action.

To update, replace the two Formidable folders and choose **Update** on the **Add-Ons** screen. You don't need to change your templates. The [upgrade guide](./upgrade-guide.md#from-12-to-13) lists what to check afterwards.

### Added

- **Create or update a channel entry.** A new workflow action turns a submission into an entry. Choose the channel, its status and author, and which answer fills each field. Run it from an Approve action and the entry appears only once someone says yes. If the workflow runs again, it updates the same entry. Answers can't add HTML or template tags to your site. See [Create channel entries](/docs/formidable/automation/channel-entries).
- **Set up entry workflows permission.** Only Super Admins can add or change these workflows until you give it to another role. See [Permissions](/docs/formidable/control-panel/permissions).
- **Create or update a member.** Another new workflow action makes a member from a submission, or changes the member who sent it. Use it for a registration form, an application you approve, or a form where members update their details. The form never asks for a password. New members get an email with a link to choose one. See [Create or update members](/docs/formidable/automation/members).
- **Set up member workflows permission.** Only Super Admins can add or change these workflows until you give it to another role, and only a Super Admin can choose a role that can use the control panel. See [Permissions](/docs/formidable/control-panel/permissions).
- **One question at a time.** Show a form a question per screen, with a progress bar and an optional welcome screen. Enter goes to the next question. Turn it on for one form, the whole site, or one tag with `display="one-at-a-time"`. Sections can be kept on one screen. See [One question at a time](/docs/formidable/displaying-forms/one-question-at-a-time).
- **Hand-offs: forms more than one person fills in.** A camper starts a form and their guardian finishes it, or an employee and then their manager. Turn on **Someone else fills in from here** on a page, and choose who. They're emailed a link to their part, and see the earlier answers you choose. Nobody can change anyone else's answers. See [Hand-offs](/docs/formidable/submissions/hand-offs).
- **Review fieldtype.** Put it on the last page of a form and people see everything they've answered before they send it, with a **Change** link for each page. Passwords are never shown, and answers to encrypted fields only if you say so. See [Review](/docs/formidable/building-forms/fieldtypes#review).
- **Add a submission yourself**, for answers you take by phone or on paper. The control panel shows the form with its pages and conditions, and checks the answers the same way. You choose whether its workflows run, and the submission says who added it. See [Adding one yourself](/docs/formidable/submissions/managing-submissions#adding).
- **Reference Number fieldtype.** Gives each submission a number to quote, such as `APP-2026-0042`. Choose what it starts with, whether to include the year, and whether to start again each year. It's given when the form is sent, never changes, and no two are the same. Show it in emails and the success message with `{field:reference}`. `formidable:references:give` numbers the submissions you already have. See [Reference Number](/docs/formidable/building-forms/fieldtypes#reference-number).
- **Unique answers.** Turn on **Can't be used twice** for a field to refuse an answer that's already in another submission, such as one entry per email address. You can compare only with some statuses, such as open requests, or thank people as usual without keeping it, so nobody can find out who's on the list. It works on encrypted fields too. See [Unique answers](/docs/formidable/building-forms/validation#unique).
- **One submission per member.** A signed-in member can send the form once, then sees a message or can change what they sent. See [Limits and access](/docs/formidable/building-forms/forms#limits-and-access).
- **Show part of a form** with `part="page:2"` on the form tag, or a section or some fields. Only those are checked and saved. See [the form tag](/docs/formidable/reference/tags/form#part).
- **Tags on submissions.** Add them on a submission or to several in the list, then filter by them, show them as a column or export them. In templates, use `tags="featured"` and `{submission_tags}`. The person who sent the form never sees them unless your template shows them. See [Tags](/docs/formidable/submissions/managing-submissions#tags).
- **A history of each answer.** When an answer is changed, its page shows what it was, who changed it and when. The Notes and activity tab lists every edit as well as submission actions. It's encrypted, and deleted with the submission. To keep none, set `$config['formidable_answer_history'] = 'n'`. See [What an answer used to be](/docs/formidable/submissions/managing-submissions#history).
- **Assign submissions.** Give a submission to someone on your team from its page, the list, a submission action or a workflow, which can share them out between everyone in a role. Filter by **Assigned to me**, and email people with the new **Submission assigned** event. See [Assigning submissions](/docs/formidable/submissions/managing-submissions#assigning).
- **Notes for your team.** Leave a note on a submission and mention people with @. Whoever sent the form never sees it. Emails to people you mention use the new **Mentioned in a note** event. See [Notes](/docs/formidable/submissions/managing-submissions#notes).
- **A board for submissions**, with a column for each status. Drag a card to change its status, or use its menu to move it, assign it or run an action. See [The board](/docs/formidable/submissions/managing-submissions#board).
- **The form when it was sent.** If a form has changed since a submission was sent, its page links to the form as it was: the questions, the choices, and answers to fields you've deleted since. This starts with submissions sent after you update. See [The form when it was sent](/docs/formidable/submissions/managing-submissions#form-when-sent).
- **Accessibility check.** The builder lists what would make a form hard to use with a screen reader, a keyboard or a small screen, says why, and how to fix it. It finds things such as pictures with no description, two fields with the same label, links that only say "click here", and fields nobody can ever see. You can edit the field from the list, fix the simplest ones with a button, such as adding `autocomplete`, or ignore any of them. Health checks name the forms with problems, and `formidable:accessibility` checks them from the command line. See [Accessibility check](/docs/formidable/building-forms/accessibility-check).
- **Change several fields at once.** Tick fields in the builder to make them required, change their width, move them, encrypt them or delete them together. See [Forms](/docs/formidable/building-forms/forms#changing-several-fields).
- **Print a submission, or save it as a PDF.** Use the printer button on a submission, or give visitors a link to their own copy with `{submission_print_url}` or `{print_url}`. The link works for an hour. Nothing changes for visitors unless you add one. See [Managing submissions](/docs/formidable/submissions/managing-submissions#print).
- **Answers in the Report tab.** Each field with choices shows how many people picked each one. Rating and Scale show the average too, and Matrix shows a table. See [Managing submissions](/docs/formidable/submissions/managing-submissions#reports).
- **Nine new blueprints:** Submit an Event, Time-off Request, Waiver, Workshop Choices, Expense Claim, Accessibility Feedback, Privacy Request, Contest Entry and Client Intake. Blueprints with a name, email or phone field now let the browser fill them in, phone fields ask for the country and store the number in full, and Support Request gives each request a reference number. See [Blueprints](/docs/formidable/building-forms/blueprints).
- **Formats for Text fields.** Ask for a Canadian postal code, a US ZIP code, a UK postcode or your own pattern. Postal codes are tidied before they're saved, so `m5v3l9` becomes `M5V 3L9`. See [Fieldtypes](/docs/formidable/building-forms/fieldtypes#text).
- **Character counter** for Text and Textarea fields that have a maximum length. It's off unless you turn it on. See [Fieldtypes](/docs/formidable/building-forms/fieldtypes#text).
- **HubSpot's new API.** New connections use it, and the help text now asks for a Service Key, since HubSpot no longer lets you create the private apps it used to ask for. Connections you already have stay on the old API until you change them. HubSpot stops supporting it in September 2027, and a health check reminds you. See [Connections](/docs/formidable/automation/connections#hubspot).
- **Design your emails.** A workflow's message can be made of blocks: headings, text, answers, buttons and images. Drag them into order and see the email as you go. See [Design an email](/docs/formidable/automation/email-notifications#design).
- **Your logo and colours on every email.** Set them once in **Configuration › Emails**, with a footer. Until you do, emails look as they did. If your site has its own copy of the email theme's `_layout`, add `{email_header}` and `{email_footer}` to it. See [Your logo and colours](/docs/formidable/automation/email-notifications#look).
- **Some answers in an email.** `{submission_answers:name,email}` lists only those.
- **Slack and Microsoft Teams.** A workflow can post a message in a channel, with the answers and a link to the submission. See [Posting in Slack or Teams](/docs/formidable/automation/workflows#chat).
- **Brevo and ActiveCampaign.** Add people to your lists and fill in your own fields. See [Connections](/docs/formidable/automation/connections#brevo).
- **Pick a list from a menu.** A workflow that sends to a connection now lists your audiences, lists or record types, instead of asking for an ID. Its mapping suggests the service's own fields as you type, and says which required ones are missing. See [Workflows](/docs/formidable/automation/workflows#send-to-a-connection).
- **Dotdigital's new API.** New connections use v3. Ones you already have stay on v2, which Dotdigital has deprecated, until you change their **API version**. See [Connections](/docs/formidable/automation/connections#dotdigital).
- **Salesforce and Constant Contact stay connected.** They used to stop working when the access token you pasted ran out, within hours. Give Salesforce your app's Consumer Key and Consumer Secret, or press the new **Connect** button for Constant Contact, and Formidable renews its access by itself. A pasted token still works until it runs out, and a health check names the connections that use one. See [Connections](/docs/formidable/automation/connections#salesforce).
- **A clearer settings layout.** Configuration, a form's settings and every flyout now look and work the same way. Settings are under plain headings that open and close, and a closed one shows what's set. Help is one sentence, with the rest behind **More**. A form's General and Templating tabs are now one **Settings** tab, with a search. A field has three tabs instead of up to six: **Field**, **Rules** and **Advanced**. A setting that differs from the site's is marked, and **Use the site's** changes it back. Settings that depend on another only show when it's on. See [Settings](/docs/formidable/building-forms/settings).
- **Use Formidable in any language.** Everything it says can now be translated with ExpressionEngine language files: the control panel, buttons and errors on forms, emails, countries and other lists, and blueprints. Your files go in `system/user/language`, so updates don't touch them. You can also change only the lines you want to word differently. See [Translating Formidable](/docs/formidable/control-panel/translating).
- **Plainer wording.** Labels, help and error messages have been rewritten in everyday words. Some settings have new names, listed in the [upgrade guide](./upgrade-guide.md#new-names).
- **Blueprints and Themes are lists**, so more fit on the screen. Blueprints are in alphabetical order.
- **Connection menus are grouped** by kind of service, in alphabetical order. A new connection no longer starts on the first service in the list.
- **For developers:** your add-on can bring its own [workflow actions](/docs/formidable/extending/custom-workflow-actions). New [hooks](/docs/formidable/extending/hooks#formidable_entry_data) let you change an entry or member before it's saved and act on it after: `formidable_entry_data`, `formidable_entry_saved`, `formidable_member_data` and `formidable_member_saved`. Three more tell you when a submission is [assigned](/docs/formidable/extending/hooks#formidable_submission_assigned) or [handed on](/docs/formidable/extending/hooks#formidable_submission_handed_off), or someone leaves a [note](/docs/formidable/extending/hooks#formidable_note_added).
- **For developers:** `ListsTargetsInterface` and `ListsFieldsInterface` give your own connection the same menus. See [Custom connections](/docs/formidable/extending/custom-connections#menus). `SendsMessageInterface` is for a service that posts a message. See [Post a message instead](/docs/formidable/extending/custom-connections#messages).
- **For developers:** a connection provider can give a setting a `default` for new connections and an `unset` value for older ones, and can say it's outdated with `isOutdated()`. The `RenewsAccess` trait renews access tokens, and `AuthorisesConnectionInterface` adds a Connect button. See [Custom connections](/docs/formidable/extending/custom-connections#access-tokens).

### Fixed

- **New forms follow the site.** A new form was given copies of the site's success message, return pages, members only, save and resume, theme and grid, so later changes in Configuration didn't reach it. They now start blank. Forms you already have keep what they were given. To make one follow the site, choose **Use the site's** beside the setting.
- **Campaign Monitor and people who unsubscribed.** Every submission put them back on the list, even an old one run again from the log. Now they're put back only if they sent the form after they unsubscribed. Otherwise the run is skipped, and the log says why. See [Connections](/docs/formidable/automation/connections#campaign-monitor).
- **Workflows after a submission action.** After an action such as Approve moved a submission, workflows couldn't see its new status. `{status}` was blank in emails, and conditions such as "status is Approved" never matched. They work now, so workflows with those conditions will start running.
- **Field Library links.** Once you saved a linked field on a form, it stopped following the library, and **Revert** did nothing. Both work now. The update also reconnects settings that still match the library. If a field shows changes you didn't make, tick them under **Linked to the library** and save. See the [upgrade guide](./upgrade-guide.md#from-12-to-13).
- **Names in the delete box (security).** The "are you sure?" box for a field, workflow or submission action showed its name as HTML, so a script in a name would run for whoever opened the box. Names are now shown as plain text.
- **Workflow emails.** `{field:phone}` was printed as it is when the submission was sent before you added the field. It's blank now.
- **Drafts.** Sorting, searching or paging a form's drafts took you back to its finished submissions.
- **Hard to read in the light theme:** the green result of a recent workflow run, the number beside **Recent runs**, and the green number on the dashboard.
- **Connections with a saved key** showed text like `connection.hubspot.access_token_desc` under the key box. The help text is back.
- **HubSpot refusals.** If HubSpot refused a contact but answered as if all was well, the workflow log said it succeeded. It now says it failed, and why.
- **Error messages in repeating sections** now name the field and the row, such as "Date (row 2)", instead of `date[1]`.
- **Settings on a field's own page.** Settings that only apply to one choice, such as those on a Computed field's **Computation** tab, were all shown until you changed something.
- **The Report tab's tables** no longer run past the edge on narrower screens.
- **The JSON API on older ExpressionEngine 7.5 releases.** If an answer wasn't valid, it replied with a 500 error page instead of saying what was wrong. Its replies could also be kept by a cache. ExpressionEngine 7.5.16 and later weren't affected.
- **Lists of submissions on a page.** With `{exp:formidable:submissions}` or the API, submissions with the same status, name or time could show on two pages, or on none. Each now shows once.
- **The access log** linked to submissions that had since been deleted. It now says they're deleted.
- Creating an attribute in the Registry showed a PHP warning on sites that display them.

## 1.2.2 — 28 December 2026

This release makes forms and the control panel faster. It also fixes workflow emails, submission filters and the built-in workflow queue.

To update, replace the two Formidable folders and choose **Update** on the **Add-Ons** screen. The update adds two database indexes. You don't need to change your templates. The [upgrade guide](./upgrade-guide.md#from-121-to-122) lists what to check afterwards.

**If you turned on [Formidable's own queue](/docs/formidable/automation/workflow-log#the-workflow-queue), read this first.** The worker has never been able to run, so workflows may have been waiting for a long time. Once you update, the next run of `formidable:workflows:work` sends them. Look for **Queued** runs in the workflow log before you update.

### Fixed {#fixed-in-122}

- **The built-in workflow queue.** With `formidable_workflow_queue` on, workflows were queued but never sent, because the worker stopped with an error. This has been broken since 1.0.0. Sites using BoldMinded's Queue, or no queue, weren't affected.
- **Editing an international phone number.** A submission's edit screen now shows the country list, as the form does. It used to show one plain box.
- Saving a submission without changing anything could run its "updated" workflows, if it had an answer to a multi-select field or an "Other" answer. Changing only part of a name or address didn't run them, and now does.
- A few Australian and Kazakh phone numbers changed when a saved draft was opened and sent.
- **Names, addresses and date ranges in workflow emails.** On a new submission, `{field:name}` printed the parts as code and `{field:name:first}` didn't work. Connections were sent the same. Emails sent after an edit were right.
- **`{submission_answers}` lists only answers.** It included CAPTCHA responses, HTML blocks, passwords and a second copy of each part of a name. A drawn signature now says "Signed" instead of printing the image as text. To send a password, name the field: `{field:HANDLE}`.
- **Workflow conditions on names, addresses and date ranges.** On a new submission, "name equals Ada Lovelace" never matched, because the condition checked first and last name separately. It now checks the whole name, as it already did after an edit. If you have a condition that matches only a first or last name with "Equals", change it to "Contains".
- **Names in webhooks.** `values` has a name in parts on a new submission and as one text after an edit. That can't change without breaking receivers, so the body now also has `compound`, with both, the same every time.
- **Webhooks that sent no answers.** A webhook with no saved **What to send** setting sent only the event name. That can be one saved before 0.9.1, or made by a blueprint that leaves it out. It now sends the form, submission and answers.
- **Filtering submissions by an answer on MariaDB.** It stopped with a database error. MySQL wasn't affected.
- **Filters and unanswered fields.** "Is not", "Does not contain" and "Is none of" now include submissions with no answer. "Less than", "Before" and similar no longer include them. Workflow conditions already worked this way. Saved views that use these filters may show different submissions.
- **Filtering Checkboxes, Multi Select and repeating sections.** "Equals", "Is any of", numbers and dates now work on these. "Contains" on a field with choices finds that choice only, so "red" no longer finds "redwood".
- A `%` or `_` in a filter is now that character, not a wildcard. "Between" works with its two values either way round.
- "Is empty" missed signature fields that weren't signed.
- Sorting Connections by Provider or Enabled, or the Field Library by Fieldtype, Available To or Linked Fields, stopped with a database error.
- The Fieldtypes and Fieldtype Groups lists had headings like `registry.name`.
- Some breadcrumb links went to a page that doesn't exist.
- A CAPTCHA field left its label on the form when there was nothing to answer.
- The labels inside Name, Address and Date Range fields repeated the same ID, which could confuse screen readers.
- A form's Actions tab now looks like its other tabs when it's empty.
- Using a custom member field or category field as a choice's label or value didn't work: the preview was blank and the form could show no choices.
- Browsers and CDNs could keep an old `formidable.js` after an update. The address of each script and stylesheet now includes the version.
- Name, Address and Date Range fields on one form each loaded the same stylesheet.
- Deleting a fieldtype asked for confirmation without saying which one.
- The list, rule and attribute editors were all titled "Fieldtype".

### Performance {#performance-in-122}

- Forms, submissions, reports, the dashboard and the workflow editor run far fewer queries. In our tests a 42-field form took about 40% less time.
- On sites with a lot of submissions, opening one and opening the dashboard are much faster.

## 1.2.1 — 27 December 2026

This release fixes forms that sometimes refused people at the Turnstile check, and sending forms through the JSON API.

To update, replace the two Formidable folders and choose **Update** on the **Add-Ons** screen. If your site uses Cloudflare or another cache, clear `formidable.js` from it. You don't need to change your templates.

### Fixed {#fixed-in-121}

- **Turnstile and hCaptcha on long forms.** With **Save on each page** on, choosing **Next** used up the visitor's check, so the form could be refused when they sent it. One check now covers the saves and one submission.
- **Turnstile on multi-page forms.** Checks expire after five minutes. If a visitor reaches the Turnstile page later than that, the form now gets a new one.
- If someone sends a form before Turnstile has finished, the form waits a few seconds for it instead of failing.
- Clicking Submit twice on a form with a CAPTCHA could show an error even though the form was sent. The second click is now ignored, as it is on other forms.
- The developer log now says why Turnstile or hCaptcha refused someone.
- Sending a form through the [JSON API](/docs/formidable/headless/json-api) stopped with an error. This has been broken since 1.0.0.

## 1.2.0 — 26 December 2026

This release is mostly about looking after the answers people send you. It also adds two fieldtypes, previews for workflows and a report for every form.

To update, replace the two Formidable folders and choose **Update** on the **Add-Ons** screen. You don't need to change your templates. The [upgrade guide](./upgrade-guide.md#from-11-to-12) lists what to check afterwards.

**Please update soon if you use Name or Address fields on a public form.** See the first item under [Fixed](#fixed).

### Security and privacy

- **Sealed forms.** Lock a form's encrypted answers with a key only you hold. The site can save them but can't read them. If you lose the key, the answers can't be recovered. See [Sealed forms](/docs/formidable/submissions/sealed-forms).
- **Encrypted uploads.** A File field can encrypt each file before it's saved. See [Encrypted uploads](/docs/formidable/building-forms/fields#encrypted-uploads).
- **Choose who can read encrypted answers.** The new **View encrypted answers** permission covers the control panel, exports and the API. People without it can still open submissions, but those answers are hidden. When you update, every role that can already view or manage submissions gets it. See [Permissions](/docs/formidable/control-panel/permissions).
- **Access log.** See who opened, exported or read the submissions of any form with an encrypted field. Only Super Admins can see the log until you give a role **View access log**. See [The access log](/docs/formidable/submissions/spam-and-security#the-access-log).
- **Encrypt a field at any time.** You can turn on **Encrypt Stored Value** after a field is created, and the answers you already have are encrypted too. You can't turn it off again. See [Encryption](/docs/formidable/building-forms/fields#encryption).
- **Use your own encryption key, and change it when you need to.** Formidable can have a key separate from ExpressionEngine's. A new command moves your data from an old key to a new one. See [Encryption keys](/docs/formidable/submissions/spam-and-security#encryption-keys).
- **Delete old submissions automatically.** Set a number of days for a form or the whole site. This is off by default and needs a daily cron job. See [Deleting old submissions](/docs/formidable/submissions/managing-submissions#deleting-old-submissions).
- **Find, export or erase one person's data**, by email address or member. See [One person's data](/docs/formidable/submissions/managing-submissions#one-persons-data).
- **More health checks.** Formidable now warns you about weak encryption keys, forms without spam protection, sensitive fields that aren't encrypted, and similar problems. See [Health checks](/docs/formidable/control-panel/configuration#health-checks).
- **Tampering is noticed.** Connection passwords, the workflow log and submission activity were already encrypted. Now, if one has been altered, Formidable refuses it. To upgrade what's already stored, run **Upgrade encrypted answers** on [Utilities](/docs/formidable/control-panel/utilities).

### New fields and field options

- **Date Range:** a start and an end date in one field, with limits on how early, late, short or long. See [Date Range](/docs/formidable/building-forms/fieldtypes#date_range).
- **Ranking:** people put choices in order by dragging or with buttons. See [Ranking](/docs/formidable/building-forms/fieldtypes#ranking).
- **"Other" with a box to write in**, on Select, Radio Buttons and Checkboxes. See [Offering "Other"](/docs/formidable/building-forms/fieldtypes#offering-other).
- **Ask for an email or password twice**, and refuse the form if they don't match. See [Email](/docs/formidable/building-forms/fieldtypes#email).
- **International phone numbers:** visitors pick a country, and the number is checked and saved in full. See [Telephone](/docs/formidable/building-forms/fieldtypes#tel).

### Workflows

- **Preview an email before it goes out.** See who gets it, the subject and the message, using sample answers or a real submission. You can send a test to yourself. See [Previewing an email](/docs/formidable/automation/workflows#previewing-an-email).
- **Preview webhooks and connections.** See what would be sent without sending it. See [webhooks](/docs/formidable/automation/workflows#previewing-a-webhook) and [connections](/docs/formidable/automation/workflows#previewing-a-connection).
- **Would this run?** Check a workflow's conditions against a submission and see which ones pass. See [Would this run?](/docs/formidable/automation/workflows#would-this-run)
- **Preview your email themes** on the Themes screen. See [Email themes](/docs/formidable/displaying-forms/themes#previewing-an-email-theme).

### Forms

- **Reports.** Each form has a **Report** tab with its submissions over time, by status, and how its workflows did. See [Reports](/docs/formidable/submissions/managing-submissions#reports).
- **Opening dates.** A form can open at a set date and time, with a message until then. See [Limits and access](/docs/formidable/building-forms/forms#limits-and-access).
- **Closing times.** Closing dates can now have a time. Dates you've already set still close the form at the start of that day.
- **Copy one field, workflow or action.** Copied workflows and actions start switched off. See [Duplicating part of a form](/docs/formidable/building-forms/forms#duplicating-part-of-a-form).

### Fixed

- **Security: Name and Address fields.** What someone typed wasn't always made safe before it was shown again, such as when a form came back with an error or a submission was edited on a page. It is now.
- **Lost answers in repeating sections.** Radio Buttons, Checkboxes, Rating, Scale and Image Choice weren't saved inside a repeating section. New answers are kept. Answers already lost can't be recovered.
- Editing a submission could clear an answer in a repeating section if that choice had since been removed from the field.
- Sending several workflow emails at once could attach the first email's files to the next one.
- A visitor could be thanked for an image that ExpressionEngine then refused to save. They're now told there's a problem with the file.
- Closing dates used each member's own time zone, so a form could close at different times for different people. They now use the site's.
- A calculation with a mistake in it couldn't be saved, with no explanation. You now see what's wrong.
- Conditions that depended on a Name or Address field didn't work until the form was sent.
- Editing a form with a saved upload showed `{field_files}` on the page.
- The [JSON API](/docs/formidable/headless/json-api)'s message when a caller isn't allowed to do something was garbled. It now reads, for example, "This caller may not read submissions." The `forbidden` code hasn't changed.

### For developers and theme authors

- New form tag variables for opening dates: `{form_not_yet_open}`, `{form_opens_at}` and `{form_opens_in}`. [Form JSON](/docs/formidable/headless/form-json) has `opens_at`.
- If you write your own radio buttons or checkboxes in a repeating section, name them with the new `{field_input_name}`. Copied theme parts are fixed for you.
- Themes have three new parts, `extra-other`, `extra-confirm` and `extra-country`, for the new field options. Themes with their own controls get them automatically.
- Four hooks have a new last argument, `$preview`, which is true for a preview or a test send: [`formidable_workflow_email`](/docs/formidable/extending/hooks#formidable_workflow_email), [`formidable_workflow_should_run`](/docs/formidable/extending/hooks#formidable_workflow_should_run), [`formidable_webhook_payload`](/docs/formidable/extending/hooks#formidable_webhook_payload) and [`formidable_connection_payload`](/docs/formidable/extending/hooks#formidable_connection_payload). Existing extensions keep working, but these hooks now also run for previews.

## 1.1.0 — 18 October 2026

To update, copy the new files over the old ones and run ExpressionEngine's update. You don't need to change your templates.

### Added

- **Thank-you messages for captured forms.** The capture tag now has the form tag's success variables, such as `{form_success}` and `{form_success_message}`. See [Saying thank you](/docs/formidable/displaying-forms/capturing-forms#saying-thank-you).
- **Keep forms in code.** `formidable:form:import --update` updates an existing form from a file and keeps its submissions. Fields missing from the file are kept unless you ask to remove them, and a field with answers is never removed. It won't change a field's type or replace changes made in the control panel unless you tell it to. See [Keeping forms in code](/docs/formidable/building-forms/blueprints#keeping-forms-in-code).
- **Connections in blueprints.** Workflows that use a connection, such as Mailchimp or HubSpot, now keep their connection, list and field mapping when you move a form. They start switched on if the new site has a connection with the same name.

### Fixed

- Every `formidable:*` command, and `php eecli.php list`, stopped with an error on ExpressionEngine 7.5.
- If a captured form's JavaScript honeypot was on, every submission was treated as spam, but the visitor still saw the success page. The capture tag now loads `formidable.js`. To leave it out, use `include_js="no"`.
- `{value:HANDLE}` and `{error:HANDLE}` showed as text until a submission failed. They're now blank, in the [capture tag](/docs/formidable/reference/tags/capture) and the [form tag](/docs/formidable/reference/tags/form).
- The capture tag misread inputs with an ExpressionEngine conditional inside them, such as `required{if "{error:name}" != ""} aria-invalid="true"{/if}`. The field was no longer required, and the form was reported as changed on every visit. Forms you've already captured are read again after you update.
- The capture tag reported Turnstile and hCaptcha fields as removed, and forms with `sync="off"` as changed.
- A full URL in `return=`, such as `{page_url}`, was doubled into `https://host/https://host/…`. Sites listed in `formidable_return_hosts` didn't work either.
- Conditions saved from a field, workflow or action were stored in a different format from the builder's. Both formats work.
- Lists of options in the condition builder and the Submissions column picker had no space between each checkbox and its label.

### Documentation

- `{if error:email}` is always false in ExpressionEngine. The examples now use `{if "{error:email}" != ""}`, which works.

## 1.0.0 — 14 October 2026

The first public release. You need **ExpressionEngine 7.5** and **PHP 8.2**, or later. See [Installation](/docs/formidable/getting-started/installation). If you used a version from before the release, read the [upgrade guide](./upgrade-guide.md).

### Building forms

- **A form builder** with pages, sections and a twelve-column grid. You can do everything with the keyboard, and **Overview** describes the form's conditions in sentences. See [Forms](/docs/formidable/building-forms/forms).
- **38 fieldtypes**, including names, addresses, consent, ratings, scales, image choices, a matrix, file uploads, signatures, calculations, CAPTCHA, Turnstile and hCaptcha. See [Fieldtypes](/docs/formidable/building-forms/fieldtypes).
- **Conditions** to show, hide or require fields, skip pages and hide sections. See [Conditions](/docs/formidable/building-forms/conditions).
- **Repeating sections**, with conditions, `sum()`, `count()` and `average()`. See [Repeating sections](/docs/formidable/building-forms/repeating-sections).
- **Computed fields** that calculate a value from other answers. See [Computed fields](/docs/formidable/building-forms/computed-fields).
- **Default values** from the member, the page, today's date or your Template Variables. See [Fields](/docs/formidable/building-forms/fields#default-values).
- **Built-in option lists**, a **Field Library** and a **Duplicate** option.
- **Limits:** a closing date, a maximum number of submissions, and members only.
- **A Formidable Form channel field**, which also works in Grid, Fluid, Bloqs and Pro Variables.

### Displaying forms

- **One tag**, `{exp:formidable:form}`. You can replace any part of its HTML. See [Rendering a form](/docs/formidable/displaying-forms/rendering).
- **Default, Tailwind and Bootstrap 5 themes**, and an Email theme. You can copy and change them. See [Themes](/docs/formidable/displaying-forms/themes).
- **Classes and attributes** for every part of a form. See [Regions and attributes](/docs/formidable/displaying-forms/regions-and-attributes).
- **Capturing** a form you've already written in HTML, with `{exp:formidable:capture}`. See [Capturing forms](/docs/formidable/displaying-forms/capturing-forms).
- **Accessibility:** instructions and errors are linked to their fields with `aria-describedby`, and fields with errors have `aria-invalid`.

### Submissions

- **A list of submissions** with filters, columns, saved views and statuses. You can edit submissions, and delete several at once. See [Managing submissions](/docs/formidable/submissions/managing-submissions).
- **Exports** to CSV, JSON, XML and plain text.
- **Encryption** for the fields you choose.
- **Save and resume**, with links, reminders and automatic saving. See [Save and resume](/docs/formidable/submissions/save-and-resume).
- **Editing on your site** with `submission_handle=`. See [Front-end editing](/docs/formidable/submissions/front-end-editing).

### Automation

- **Workflows** that send an email, call a webhook or use a connection when a submission or draft is created or updated, or its status changes. See [Workflows](/docs/formidable/automation/workflows).
- **Connections** for Mailchimp, Campaign Monitor, Constant Contact, Dotdigital, HubSpot, Salesforce and Mailjet. See [Connections](/docs/formidable/automation/connections).
- **A queue** that retries failed workflows. It uses BoldMinded's Queue if that's installed.
- **An encrypted workflow log**, with **Run again**. See [The workflow log and queue](/docs/formidable/automation/workflow-log).
- **Recipients chosen by the visitor**, without showing any email addresses.

### The control panel

- **A dashboard** with your forms, recent submissions, a 14-day chart and anything that needs attention. See [Dashboard](/docs/formidable/control-panel/dashboard).
- **Health checks** that explain how to fix each problem. See [Configuration](/docs/formidable/control-panel/configuration#health-checks).
- **Utilities** for API keys and commands. See [Utilities](/docs/formidable/control-panel/utilities).
- **Eight permissions**, and **Jump Menu** commands. See [Permissions](/docs/formidable/control-panel/permissions).

### For developers

- **A JSON API.** Your own pages don't need a key, and you choose what each key can do. See [JSON API](/docs/formidable/headless/json-api).
- **Forms as JSON** with `output="json"`. See [Form JSON](/docs/formidable/headless/form-json).
- **20 extension hooks**, and support for your own **fieldtypes** and **connections**. See [Extension hooks](/docs/formidable/extending/hooks).
- **Fifteen commands**, which you can also run from Utilities. See [Command line](/docs/formidable/reference/command-line).

### Security

Signed and encrypted form details, CSRF protection, two honeypots, a limit per IP address, duplicate detection, a list of allowed return sites, and escaped output. See [Spam protection and security](/docs/formidable/submissions/spam-and-security).

### Known limitations

- **Multi-page forms are submitted once, at the end.** With `page=`, each page is its own submission.
- **A repeating section can't contain another one**, or continue onto another page.
