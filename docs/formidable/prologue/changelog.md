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

## Next release

This release can turn submissions into channel entries and members, show a form one question at a time, and pass a form from one person to the next. It also adds an accessibility check in the builder, tags, a history of each answer, assigning and notes, messages with whoever sent a form, a board, printable submissions, answers in each form's report, nine blueprints, two new fieldtypes and new options for nearly every other. You can change several fields at once in the builder. It moves HubSpot to its new API, and keeps Salesforce and Constant Contact connected.

To update, replace the two Formidable folders and choose **Update** on the **Add-Ons** screen. You don't need to change your templates. The [upgrade guide](./upgrade-guide.md#from-12-to-13) lists what to check afterwards.

### Added

- **Create or update a channel entry.** A new workflow action turns a submission into an entry. Choose the channel, its status and author, and which answer fills each field. Run it from an Approve action and the entry appears only once someone says yes. If the workflow runs again, it updates the same entry. A repeating section can fill a [Grid field](/docs/formidable/automation/channel-entries#grid), a row each, and [other add-ons' fields](/docs/formidable/automation/channel-entries#other-add-ons) can be filled too. Answers can't add HTML or template tags to your site. See [Create channel entries](/docs/formidable/automation/channel-entries).
- **Set up entry workflows permission.** Only Super Admins can add or change these workflows until you give it to another role. See [Permissions](/docs/formidable/control-panel/permissions).
- **Create or update a member.** Another new workflow action makes a member from a submission, or changes the member who sent it. Use it for a registration form, an application you approve, or a form where members update their details. The form never asks for a password. New members get an email with a link to choose one. See [Create or update members](/docs/formidable/automation/members).
- **Set up member workflows permission.** Only Super Admins can add or change these workflows until you give it to another role, and only a Super Admin can choose a role that can use the control panel. See [Permissions](/docs/formidable/control-panel/permissions).
- **One question at a time.** Show a form a question per screen, with a progress bar and an optional welcome screen. Enter goes to the next question. Turn it on for one form, the whole site, or one tag with `display="one-at-a-time"`. Sections can be kept on one screen, and the browser's Back button goes back a question. See [One question at a time](/docs/formidable/displaying-forms/one-question-at-a-time).
- **Earlier answers in a question.** "Thanks, Ann. What's your email?" Write `{field:first_name}` in a field's new **Question** setting, its instructions, or a page or section's name. It works however the form is shown. See [Questions](/docs/formidable/building-forms/fields#questions).
- **Hand-offs: forms more than one person fills in.** A camper starts a form and their guardian finishes it, or an employee and then their manager. Turn on **Someone else fills in from here** on a page, and choose who. They're emailed a link to their part, and see the earlier answers you choose. They can save their part and come back to it. Nobody can change anyone else's answers. See [Hand-offs](/docs/formidable/submissions/hand-offs).
- **Send a submission back.** A submission action can send one back to whoever filled it in, with a note about what to change. They're emailed a link, and the submission keeps its status and its place. If others filled in the form after them, you can have them asked again. See [Send it back](/docs/formidable/submissions/hand-offs#send-back).
- **Review fieldtype.** Put it on the last page of a form and people see everything they've answered before they send it, with a **Change** link for each page. Passwords are never shown, and answers to encrypted fields only if you say so. See [Review](/docs/formidable/building-forms/fieldtypes#review).
- **Add a submission yourself**, for answers you take by phone or on paper. The control panel shows the form with its pages and conditions, and checks the answers the same way. You choose whether its workflows run, and the submission says who added it. See [Adding one yourself](/docs/formidable/submissions/managing-submissions#adding).
- **Reference Number fieldtype.** Gives each submission a number to quote, such as `APP-2026-0042`. Type a pattern, such as `APP-%Y-####`, with `#` for digits, `@` for random letters and ExpressionEngine's date codes. Numbering can start again each year, month or day. It's given when the form is sent, never changes, and no two are the same. Show it in emails and the success message with `{field:reference}`. `formidable:references:give` numbers the submissions you already have. See [Reference Number](/docs/formidable/building-forms/fieldtypes#reference-number).
- **Unique answers.** Turn on **Can't be used twice** for a field to refuse an answer that's already in another submission, such as one entry per email address. You can compare only with some statuses, such as open requests, or thank people as usual without keeping it, so nobody can find out who's on the list. It works on encrypted fields too. See [Unique answers](/docs/formidable/building-forms/validation#unique).
- **One submission per member.** A signed-in member can send the form once, then sees a message or can change what they sent. See [Limits and access](/docs/formidable/building-forms/forms#limits-and-access).
- **Show part of a form** with `part="page:2"` on the form tag, or a section or some fields. Only those are checked and saved. See [the form tag](/docs/formidable/reference/tags/form#part).
- **Tags on submissions.** Add them on a submission or to several in the list, then filter by them, show them as a column or export them. In templates, use `tags="featured"` and `{submission_tags}`. The person who sent the form never sees them unless your template shows them. See [Tags](/docs/formidable/submissions/managing-submissions#tags).
- **A history of each answer.** When an answer is changed, its page shows what it was, who changed it and when. The Notes and activity tab lists every edit as well as submission actions. It's encrypted, and deleted with the submission. To keep none, set `$config['formidable_answer_history'] = 'n'`. See [What an answer used to be](/docs/formidable/submissions/managing-submissions#history).
- **Assign submissions.** Give a submission to someone on your team from its page, the list, a submission action or a workflow, which can share them out between everyone in a role. Filter by **Assigned to me**, and email people with the new **Submission assigned** event. See [Assigning submissions](/docs/formidable/submissions/managing-submissions#assigning).
- **Notes for your team.** Leave a note on a submission and mention people with @. Whoever sent the form never sees it. Emails to people you mention use the new **Mentioned in a note** event. See [Notes](/docs/formidable/submissions/managing-submissions#notes).
- **Messages with whoever sent the form.** Write to them from the submission's page, and let them reply on your site, like a support ticket. It's off until a form turns it on. They open the conversation from a link in their email, or as a signed-in member, with the new [`{exp:formidable:messages}`](/docs/formidable/reference/tags/messages) tag. A reply can move the submission to a status, and **New replies** shows what's waiting. Notes for your team stay private. See [Messages](/docs/formidable/submissions/messages).
- **Shorter menus.** The events a workflow can run on are in groups. Those for hand-offs and messages, and their columns, are only listed on a form that uses them. See [Workflows](/docs/formidable/automation/workflows).
- **A board for submissions**, with a column for each status. Drag a card to change its status, or use its menu to move it, assign it or run an action. Click one to open the submission beside the board, and when you save, the card changes too. It can fill the screen, like the form builder. See [The board](/docs/formidable/submissions/managing-submissions#board).
- **The form when it was sent.** If a form has changed since a submission was sent, its page links to the form as it was: the questions, the choices, and answers to fields you've deleted since. This starts with submissions sent after you update. See [The form when it was sent](/docs/formidable/submissions/managing-submissions#form-when-sent).
- **Accessibility check.** The builder lists what would make a form hard to use with a screen reader, a keyboard or a small screen, says why, and how to fix it. It finds things such as pictures with no description, two fields with the same label, links that only say "click here", and fields nobody can ever see. You can edit the field from the list, fix the simplest ones with a button, such as adding `autocomplete`, or ignore any of them. Health checks name the forms with problems, and `formidable:accessibility` checks them from the command line. A [captured form's](/docs/formidable/building-forms/accessibility-check#captured-forms) template is checked too, when a Super Admin next views its page. See [Accessibility check](/docs/formidable/building-forms/accessibility-check).
- **Ready-made classes for Bootstrap and Tailwind.** Add either's classes to the Default theme or your own HTML with one setting, or `class_set="bootstrap"` on the tag. See [Ready-made classes](/docs/formidable/displaying-forms/themes#class-sets).
- **A theme part for one field.** Name a template `_field-for-email`, or `_control-for-contact_us--email` for one form. **Change one field** on a theme's page makes it for you. See [One field only](/docs/formidable/displaying-forms/themes#one-field).
- **Leave out Formidable's CSS** with [`include_css="no"`](/docs/formidable/reference/tags/form#include-css) on the form tag.
- **Choose what caught spam sees.** When a honeypot catches something, the form can show a message with the answers still there, instead of a thank-you. So a person caught by mistake can try again. See [When it catches something](/docs/formidable/submissions/spam-and-security#caught).
- **Honeypot names that change every day.** On for new installs. If you're updating, turn it on in **Configuration › Forms › Spam protection**. See [Honeypot names that change](/docs/formidable/submissions/spam-and-security#rotating-names).
- **Change several fields at once.** Tick fields in the builder to make them required, change their width, move them, encrypt them or delete them together. See [Forms](/docs/formidable/building-forms/forms#changing-several-fields).
- **Print a submission, or save it as a PDF.** Use the printer button on a submission, or give visitors a link to their own copy with `{submission_print_url}` or `{print_url}`. The link works for an hour. Nothing changes for visitors unless you add one. See [Managing submissions](/docs/formidable/submissions/managing-submissions#print).
- **Answers in the Report tab.** Each field with choices shows how many people picked each one. Rating and Scale show the average too, and Matrix shows a table. See [Managing submissions](/docs/formidable/submissions/managing-submissions#reports).
- **Nine new blueprints:** Submit an Event, Time-off Request, Waiver, Workshop Choices, Expense Claim, Accessibility Feedback, Privacy Request, Contest Entry and Client Intake. Blueprints with a name, email or phone field now let the browser fill them in, phone fields ask for the country and store the number in full, and Support Request gives each request a reference number. See [Blueprints](/docs/formidable/building-forms/blueprints).
- **Formats for Text fields.** Ask for a Canadian postal code, a US ZIP code, a UK postcode or your own pattern. Postal codes are tidied before they're saved, so `m5v3l9` becomes `M5V 3L9`. See [Fieldtypes](/docs/formidable/building-forms/fieldtypes#text).
- **Character counter** for Text and Textarea fields that have a maximum length. It's off unless you turn it on. See [Fieldtypes](/docs/formidable/building-forms/fieldtypes#text).
- **HubSpot's new API.** New connections use it, and the help text now asks for a Service Key, since HubSpot no longer lets you create the private apps it used to ask for. Connections you already have stay on the old API until you change them. HubSpot stops supporting it in September 2027, and a health check reminds you. See [Connections](/docs/formidable/automation/connections#hubspot).
- **Date limits the server checks.** Limit dates and times to a fixed date, `today` or `+3 months`. Choose which weekdays are open, list closed dates, and offer times every 15 or 30 minutes. The field says which days are open. See [Dates and times](/docs/formidable/building-forms/fieldtypes#dates-and-times).
- **Fewest and most choices.** "Choose 2 to 3" for Checkboxes, Multi-select, Image Choices and a Datalist that takes several, with a count as people choose. See [Options](/docs/formidable/building-forms/fieldtypes#options).
- **Better file uploads.** Set the most files, and say what's allowed under the field. Add a box to drop files on, make big photos smaller before they're sent, and take out where a photo was taken. See [File](/docs/formidable/building-forms/fieldtypes#file).
- **Don't keep a file once it's been sent.** A File field can delete its upload when the form's workflows have finished, such as a passport scan that only has to reach an inbox. If a workflow fails, the file is kept until it works. See [Don't keep the file](/docs/formidable/building-forms/fieldtypes#delete-after-sending).
- **Money and units.** Put `$` or `kg` beside a Number, and show it in emails as `$1,234.50`. You can also limit decimal places, and a Range can show its value. See [Number](/docs/formidable/building-forms/fieldtypes#number).
- **Content fieldtype.** Headings, text, notices and pictures between fields, without writing HTML. It's safe for anyone who can edit a form. See [Content](/docs/formidable/building-forms/fieldtypes#content).
- **Formatted Text fieldtype.** A long answer with bold, italics, links and lists, for an event or a story that becomes an entry. No HTML is saved, so your templates can't print someone else's. Use `{story:html}` to show it formatted. See [Formatted Text](/docs/formidable/building-forms/fieldtypes#formatted-text).
- **Computed fields that choose.** `if({guests} > 10, 50, 0)`, `min`, `max`, `round`, `floor` and `ceil`, comparing with `and`, `or` and `not`, and `{stay:days}` for the days in a Date Range. See [Numbers](/docs/formidable/building-forms/computed-fields#numbers).
- **Calculations in each row.** A Computed field can go in a repeating section, such as miles times a rate for each trip. Totals can work something out in each row, with `sum({miles} * {rate})`, and add up only the rows that match, with `sum({amount}, {billable} = "yes")`. `count`, `average`, `min` and `max` can too. See [In a repeating section](/docs/formidable/building-forms/computed-fields#repeating-sections).
- **An easier way to write formulas.** A Computed field's formula shows each field as a tag with its name, and suggests fields, functions and choices as you type. Choose **Function** for totals, conditions, limits and rounding, each with a few questions to answer. It says what's wrong as you go, can fix the usual mistakes, and **Try it** shows the result with answers you make up. Formulas you already have open the same way. See [Writing a formula](/docs/formidable/building-forms/computed-fields#writing).
- **More in a repeating section.** Name, Address, Date Range, File and Signature fields can go in one, such as a receipt for each line of an expense claim. A section can also be shown as a table. See [Repeating sections](/docs/formidable/building-forms/repeating-sections).
- **Suggested addresses.** People type the start of their address and choose it from a list. It uses your own Google Places, Mapbox, Loqate or Canada Post account, and your key is never in the page. See [Suggesting addresses](/docs/formidable/building-forms/fieldtypes#address-search).
- **Addresses that fit the country.** Start with a country, suggest countries as people type, and use the labels that country uses, such as *Postcode* and *County*. See [Address](/docs/formidable/building-forms/fieldtypes#address).
- **Encrypt names, addresses and date ranges.** Their parts are encrypted too. See [Encryption](/docs/formidable/building-forms/fields#encryption).
- **Search a long list.** **Let people search** on a Select or Multi-select finds a choice as they type. A Datalist can take several answers, like tags. See [Select](/docs/formidable/building-forms/fieldtypes#select).
- **Choices as buttons.** Show Radio Buttons and Checkboxes as buttons, choose how many go across, and add a description to each Image Choice. A Rating can be hearts, thumbs or numbers, and a Scale can say what each end means. See [Options](/docs/formidable/building-forms/fieldtypes#options).
- **Hidden values that stay hidden.** **Keep it out of the page** means nobody can see or change a Hidden field's value, such as a price. See [Hidden](/docs/formidable/building-forms/fieldtypes#hidden).
- **Your own words for a blank field, and what the browser can fill in.** Two settings on every field that takes them. Text, Telephone and Number can now be asked for twice. See [Fields](/docs/formidable/building-forms/fields#autofill).
- **Signatures that can be typed.** For people who can't draw one. See [Signature](/docs/formidable/building-forms/fieldtypes#signature).
- **Sections that start closed.** Only the section's name shows until someone opens it. It opens by itself if something inside needs fixing. See [Sections that start closed](/docs/formidable/building-forms/multi-page-forms#start-closed).
- **Web addresses.** A URL field can add `https://` when it's left off, or take only YouTube and Vimeo videos. See [URL](/docs/formidable/building-forms/fieldtypes#url).
- **More built-in lists.** Time zones, currencies, times of day, survey answers, age ranges, industries and more countries' regions. **Copy into Manual** turns any of them into choices you can change. See [Built-in lists](/docs/formidable/building-forms/fieldtypes#built-in-lists).
- **Numbers in the Report tab.** The average, lowest, highest and total for Number, Range and Computed fields, with a chart. See [Reports](/docs/formidable/submissions/managing-submissions#reports).
- **Design your emails.** A workflow's message can be made of blocks: headings, text, answers, buttons and images. Drag them into order and see the email as you go. See [Design an email](/docs/formidable/automation/email-notifications#design).
- **Your logo and colours on every email.** Set them once in **Configuration › Emails**, with a footer. Until you do, emails look as they did. If your site has its own copy of the email theme's `_layout`, add `{email_header}` and `{email_footer}` to it. See [Your logo and colours](/docs/formidable/automation/email-notifications#look).
- **Some answers in an email.** `{submission_answers:name,email}` lists only those.
- **Answers in emails read as they do on the form.** `{submission_answers}` now lists a choice's label, a total with its `$`, and a file's name, in the form's order. Each repeating section is one table, in its place. Slack and Teams messages match. See [Answers in a message](/docs/formidable/automation/email-notifications#answers).
- **One answer's label.** `{field:size:label}` is what the visitor saw, such as "Large". `{field:size}` is still the saved value, such as `l`.
- **Slack and Microsoft Teams.** A workflow can post a message in a channel, with the answers and a link to the submission. See [Posting in Slack or Teams](/docs/formidable/automation/workflows#chat).
- **Brevo and ActiveCampaign.** Add people to your lists and fill in your own fields. See [Connections](/docs/formidable/automation/connections#brevo).
- **Pick a list from a menu.** A workflow that sends to a connection now lists your audiences, lists or record types, instead of asking for an ID. Its mapping suggests the service's own fields as you type, and says which required ones are missing. See [Workflows](/docs/formidable/automation/workflows#send-to-a-connection).
- **Dotdigital's new API.** New connections use v3. Ones you already have stay on v2, which Dotdigital has deprecated, until you change their **API version**. See [Connections](/docs/formidable/automation/connections#dotdigital).
- **Salesforce and Constant Contact stay connected.** They used to stop working when the access token you pasted ran out, within hours. Give Salesforce your app's Consumer Key and Consumer Secret, or press the new **Connect** button for Constant Contact, and Formidable renews its access by itself. A pasted token still works until it runs out, and a health check names the connections that use one. See [Connections](/docs/formidable/automation/connections#salesforce).
- **A clearer settings layout.** Configuration, a form's settings and every flyout now look and work the same way. Settings are under plain headings that open and close, and a closed one shows what's set. Help is one sentence, with the rest behind **More**. A form's General and Templating tabs are now one **Settings** tab, with a search. A field has three tabs instead of up to six: **Field**, **Rules** and **Advanced**. A setting that differs from the site's is marked, and **Use the site's** changes it back. Settings that depend on another only show when it's on. See [Settings](/docs/formidable/building-forms/settings).
- **Use Formidable in any language.** Everything it says can now be translated with ExpressionEngine language files: the control panel, buttons and errors on forms, emails, countries and other lists, and blueprints. Your files go in `system/user/language`, so updates don't touch them. You can also change only the lines you want to word differently. See [Translating Formidable](/docs/formidable/control-panel/translating).
- **Plainer wording.** Labels, help and error messages have been rewritten in everyday words. Some settings have new names, listed in the [upgrade guide](./upgrade-guide.md#new-names).
- **A tidier form builder.** Duplicate, Export and Save as blueprint are in a menu beside **Save**, and a new **Submissions** button goes to the form's submissions. Saving a blueprint no longer takes you away from the form. Statuses, workflows and actions are laid out the same way, with room to read them. See [Forms](/docs/formidable/building-forms/forms).
- **Full screen form builder.** A button beside **Save** hides ExpressionEngine's menus, so the builder and its tabs have the whole window. See [Full screen](/docs/formidable/building-forms/forms#full-screen).
- **Each form remembers its own view.** The builder or its overview, the list or the board, and full screen used to be the same for every form.
- **Blueprints and Themes are lists**, so more fit on the screen. Blueprints are in alphabetical order.
- **Connection menus are grouped** by kind of service, in alphabetical order. A new connection no longer starts on the first service in the list.
- **For developers:** your add-on can bring its own [workflow actions](/docs/formidable/extending/custom-workflow-actions). New [hooks](/docs/formidable/extending/hooks#formidable_entry_data) let you change an entry or member before it's saved and act on it after: `formidable_entry_data`, `formidable_entry_saved`, `formidable_member_data` and `formidable_member_saved`. Four more tell you when a submission is [assigned](/docs/formidable/extending/hooks#formidable_submission_assigned), [handed on](/docs/formidable/extending/hooks#formidable_submission_handed_off) or [sent back](/docs/formidable/extending/hooks#formidable_submission_sent_back), or someone leaves a [note](/docs/formidable/extending/hooks#formidable_note_added).
- **For developers:** `ListsTargetsInterface` and `ListsFieldsInterface` give your own connection the same menus. See [Custom connections](/docs/formidable/extending/custom-connections#menus). `SendsMessageInterface` is for a service that posts a message. See [Post a message instead](/docs/formidable/extending/custom-connections#messages).
- **For developers:** a connection provider can give a setting a `default` for new connections and an `unset` value for older ones, and can say it's outdated with `isOutdated()`. The `RenewsAccess` trait renews access tokens, and `AuthorisesConnectionInterface` adds a Connect button. See [Custom connections](/docs/formidable/extending/custom-connections#access-tokens).
- **For developers:** `AddressLookupInterface` is for a connection that finds addresses, `AnswersInHtmlInterface` for a fieldtype that can show its answer as HTML, and `GoesInRowsInterface` for one with several inputs that can go in a repeating section. A form's JSON has each field's limits, look and parts. See [Custom connections](/docs/formidable/extending/custom-connections#address-search).

### Fixed

- **Earliest and latest dates** were only checked in the browser, so a form sent another way could get round them. They're now checked when the form is sent, through the JSON API as well.
- **Signatures were lost** when a form came back with an error, or when someone edited a submission. The field looked signed, but a blank picture was saved.
- **A missing signature** switched off the Submit button for 15 seconds.
- **Datalist** refused an answer that wasn't one of its suggestions.
- **`count()` in a Computed field** was blank for a field with words in it, such as names. It now counts the rows that were filled in.
- **Encrypted answers in a repeating section** were kept unencrypted in ExpressionEngine's cache for up to five minutes after an error on the form.
- **HubSpot refusals.** If HubSpot refused a contact but answered as if all was well, the workflow log said it succeeded. It now says it failed, and why.
- **Error messages in repeating sections** now name the field and the row, such as "Date (row 2)", instead of `date[1]`.
- **Settings on a field's own page.** Settings that only apply to one choice, such as those on a Computed field's **Computation** tab, were all shown until you changed something.
- **The Report tab's tables** no longer run past the edge on narrower screens.
- **Saving a form** didn't say that your changes were saved.
- **Missing messages.** Some never appeared, such as the ones for saving a blueprint or deleting a theme.
- **Saving with the keyboard.** With a flyout open, Command+S or Ctrl+S saved the page behind it and lost what you'd typed. It now saves the flyout.
- **Errors about the whole form**, such as "You've sent too many", had "form:" in front of them in the list of errors. If you've copied the `_errors` theme part, see the [upgrade guide](./upgrade-guide.md#from-12-to-13).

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
