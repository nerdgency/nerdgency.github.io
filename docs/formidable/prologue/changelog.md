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

## 1.2.0 — 23 December 2026

Adds previews for workflows, a report for each form, security checks, an access log, opening dates and more ways to duplicate, and fixes one email's attachments being carried over to the next. Copy the new files over the old ones and run ExpressionEngine's update. Nothing in your templates needs to change.

### Added

- **Previewing workflow emails:** a **Preview** tab on the workflow editor shows the email as it would be sent with the settings as they are now, saved or not: who receives it and why, the subject, the message in its email theme and the plain text. Fill it with sample answers or a real submission. Warnings point out unfilled variables, an email nobody would receive, relative links and encrypted answers. See [Previewing an email](/docs/formidable/automation/workflows#previewing-an-email).
- **Send a test:** sends the previewed email to your own address, and nobody else's.
- **Previewing webhooks:** the Preview tab shows where a webhook posts and the exact JSON it would send, without sending it. See [Previewing a webhook](/docs/formidable/automation/workflows#previewing-a-webhook).
- **Previewing connections:** the Preview tab lists each value a connection would send, by the service's key, with the field it comes from. The service isn't contacted. See [Previewing a connection](/docs/formidable/automation/workflows#previewing-a-connection).
- **Reports:** a **Report** tab on each form shows its submissions over time, by status, and how its workflows did. See [Reports](/docs/formidable/submissions/managing-submissions#reports).
- **Duplicating:** copy a single field, workflow or submission action. A copied workflow or action starts switched off. See [Duplicating part of a form](/docs/formidable/building-forms/forms#duplicating-part-of-a-form).
- **Would this run?** The Preview tab says whether any workflow would run for the sample answers or a real submission, and which conditions decide it. See [Would this run?](/docs/formidable/automation/workflows#would-this-run)
- **Security checks:** the [health checks](/docs/formidable/control-panel/configuration#health-checks) now also look at how well your site protects what people send: the encryption key, https, spam protection, sensitive fields that aren't encrypted, encrypted answers sent by email, and upload folders.
- **Access log:** who opened, exported or read through the API the submissions of any form with an encrypted field, and when. See [The access log](/docs/formidable/submissions/spam-and-security#the-access-log). It needs the new [**View access log**](/docs/formidable/control-panel/permissions) permission, which only Super Admins have until you grant it.
- **Opening dates:** a form can start accepting submissions at a date and time, with its own message until then. See [Limits and access](/docs/formidable/building-forms/forms#limits-and-access). The form tag has `{form_not_yet_open}`, `{form_opens_at}` and `{form_opens_in}`, and [form JSON](/docs/formidable/headless/form-json) has `opens_at`.
- **Closing dates have a time:** **Accept submissions until** takes a time as well as a date. Closing dates already set keep closing the form as that day starts.
- **Email themes:** **Preview emails** on the Themes screen shows each of a theme's messages with sample answers. See [Email themes](/docs/formidable/displaying-forms/themes#previewing-an-email-theme).
- **For developers:** [`formidable_workflow_email`](/docs/formidable/extending/hooks#formidable_workflow_email), [`formidable_workflow_should_run`](/docs/formidable/extending/hooks#formidable_workflow_should_run), [`formidable_webhook_payload`](/docs/formidable/extending/hooks#formidable_webhook_payload) and [`formidable_connection_payload`](/docs/formidable/extending/hooks#formidable_connection_payload) have a new last argument, `$preview`, which is true for a preview or test send. Extensions written for earlier versions keep working, but these hooks now run for previews too.

### Changed

- **Stronger encryption:** connection credentials, the workflow log and submission activity are now signed as well as encrypted, as encrypted answers already were, so an altered value is refused instead of misread. What's already stored keeps working. To upgrade it all at once, run **Upgrade encrypted answers** on [Utilities](/docs/formidable/control-panel/utilities). If you later go back to 1.1, connection credentials saved or upgraded in 1.2 have to be entered again.
- **Deleting old submissions:** a form, or the whole site, can delete submissions after a number of days, with their files. Off by default. See [Deleting old submissions](/docs/formidable/submissions/managing-submissions#deleting-old-submissions).
- **Date Range fieldtype:** a start and an end date in one field, with an earliest and latest date and a shortest and longest length. See [Date Range](/docs/formidable/building-forms/fieldtypes#date_range).
- **Ranking fieldtype:** visitors put choices in order, and the Report tab shows how each one did. See [Ranking](/docs/formidable/building-forms/fieldtypes#ranking).
- **"Other, please specify":** Select, Radio Buttons and Checkboxes can offer a last choice with a box to write the answer in. See [Offering "Other"](/docs/formidable/building-forms/fieldtypes#offering-other).
- **Ask for it twice:** an Email or Password can have a second box, and the form is refused if the two differ. See [Email](/docs/formidable/building-forms/fieldtypes#email).
- **International phone numbers:** a Telephone can have a country to choose, check the number could exist there, and store it in full. See [Telephone](/docs/formidable/building-forms/fieldtypes#tel).
- **Encrypted uploads:** a File field can encrypt what it receives before it reaches the upload directory. See [Encrypted uploads](/docs/formidable/building-forms/fields#encrypted-uploads).
- **Sealed forms:** give a form a public key, and its encrypted answers can only be read with the private key you keep. See [Sealed forms](/docs/formidable/submissions/sealed-forms).
- **One person's data:** find, export and erase the submissions of one person, by email address or member. See [One person's data](/docs/formidable/submissions/managing-submissions#one-persons-data).
- **View encrypted answers permission:** a new permission controls who sees the decrypted answers of encrypted fields, in the control panel, exports and the API. Without it, submissions still open, but those answers are masked. Updating grants it to every role with **View submissions** or **Manage submissions**. See [Permissions](/docs/formidable/control-panel/permissions).
- **Encrypt a field after the fact:** a field's **Encrypt Stored Value** can now be turned on at any time, not only when the field is created. Turning it on encrypts every answer already stored for that field. It still can't be turned off. See [Encryption](/docs/formidable/building-forms/fields#encryption).
- **Your own encryption key, and key rotation:** Formidable can now use its own encryption key instead of ExpressionEngine's. Set `$config['formidable_encryption_key']` to key your form data separately, or leave it unset to use ExpressionEngine's key as before. To rotate, set a new key, keep the old one in `$config['formidable_encryption_keys']`, run the new **Re-encrypt under the current key** command, then drop the old key. See [Encryption keys](/docs/formidable/submissions/spam-and-security#encryption-keys). Values written by earlier versions still read.

### Fixed

- **Security, Name and Address fields:** when a form came back with errors, or a submission was edited in a template, an answer holding both kinds of quote could add attributes to its input, and one holding an ExpressionEngine tag reached the template parser. Both are now escaped, as other fields' answers already were.
- **Choices in repeating sections:** Radio Buttons, Checkboxes, Rating, Scale and Image Choice posted every row under one name, so their answers were lost. If you write their inputs yourself in a repeating section, name them with the new `{field_input_name}`.
- **Repeating rows:** editing a submission cleared a row's answer that was no longer one of the field's choices.
- **Computed fields:** a calculation that couldn't be saved gave no reason and left **Save** disabled. The message now says what's wrong.
- **Conditions on Name and Address fields:** the browser didn't see their answers, so a field that depended on one only showed or hid correctly once the form was sent.
- Editing a form with a stored upload printed `{field_files}` before the file and left out the note above it.
- **Workflow emails:** a request that sent more than one workflow email could attach the first email's files to the next. Attachments are now cleared between emails.
- **Image uploads:** a file sent to an upload directory that only accepts images could pass the form's checks and then be turned away by ExpressionEngine as it was saved, so the visitor saw a thank-you while the file was quietly dropped. Formidable now runs the same image check while validating, so the file is refused with a message instead. Ordinary images are unaffected.
- **Closing dates:** a form's closing date was read in each signed-in member's own time zone, so it closed at different moments for different members. It's now the site's time zone for everyone, as it already was for guests.

## 1.1.0 — 18 October 2026

Adds capture-tag success messages and forms kept in code, and fixes the command line on ExpressionEngine 7.5. Copy the new files over the old ones and run ExpressionEngine's update. Nothing in your templates needs to change.

### Added

- **Capture tag:** the same success variables as the form tag, `{form_success}`, `{form_success_message}` and the rest, so a hand-written form can show its thank-you message. See [Saying thank you](/docs/formidable/displaying-forms/capturing-forms#saying-thank-you).
- **Keeping forms in code:** `formidable:form:import --update` updates an existing form from its document instead of making a new one, keeping its submissions. Removed fields are kept unless you ask, a field with answers is never removed, a changed fieldtype is refused, and anything changed in the control panel since the last update is refused rather than silently replaced. See [Keeping forms in code](/docs/formidable/building-forms/blueprints#keeping-forms-in-code).
- **Blueprints:** a connection workflow (Mailchimp, HubSpot and the rest) now travels with its connection, list and field mapping, and arrives switched on when the site has a connection of that name.

### Fixed

- **Condition builder:** in a condition on a field with several options (checkboxes or a multi-select), the options list had no space between each checkbox and its label. The same list in the Submissions columns picker is fixed too.
- **Command line:** every `formidable:*` command, and `php eecli.php list` itself, stopped with a fatal error on ExpressionEngine 7.5.
- **Hand-written markup:** `{value:HANDLE}` and `{error:HANDLE}` printed as literal text until a submission failed. They're now empty on a first visit, in the [capture tag](/docs/formidable/reference/tags/capture) and the [form tag](/docs/formidable/reference/tags/form).
- **Capture tag:** markup with ExpressionEngine conditionals inside an input's tag (`required{if "{error:name}" != ""} aria-invalid="true"{/if}`) was misread, so the field lost "required" and the form was reported as changed on every visit. A Turnstile or hCaptcha field is no longer reported as removed from the markup, a form already captured is read again after updating, and a form rendered with `sync="off"` is no longer shown as changed from an old capture.
- **Control panel:** conditions saved from a field, workflow or action editor were stored as text instead of the list the builder stores. Both still work; new saves store the list.
- **`return=`:** a full URL such as `{page_url}` was doubled into `https://host/https://host/…`, and hosts listed in `formidable_return_hosts` could never be reached. A full URL on the site or an allowed host is now used as written.
- **Capture tag:** with the form's JavaScript honeypot on, every submission was counted as spam and nothing was stored or sent, while the visitor still saw the success page. The tag now loads `formidable.js`. `include_js="no"` leaves it out, as on the form tag.

### Documentation

- `{if error:email}` never matches, because ExpressionEngine reads the part after the colon as a modifier. The examples now use the quoted form, `{if "{error:email}" != ""}`, which works.

## 1.0.0 — 14 October 2026

The first public release. Needs **ExpressionEngine 7.5** or later and **PHP 8.2** or later; the installer refuses anything older. If you ran a pre-release build, read the [upgrade guide](./upgrade-guide.md). See [Installation](/docs/formidable/getting-started/installation).

### Building forms

- **A visual builder** with pages, sections and a twelve-column grid, keyboard equivalents for every drag, and an **Overview** that reads the form's conditions as sentences. See [Forms](/docs/formidable/building-forms/forms).
- **38 fieldtypes**, among them names and addresses in parts, consent, ratings, scales, image choices, a Likert matrix, file uploads, signatures, computed values, CAPTCHA, Turnstile and hCaptcha. See [Fieldtypes](/docs/formidable/building-forms/fieldtypes).
- **Conditions** that show, hide or require fields, skip pages and hide sections, in the browser and on the server. See [Conditions](/docs/formidable/building-forms/conditions).
- **Repeating sections** with conditions inside and across rows, and `sum()`, `count()` and `average()`. See [Repeating sections](/docs/formidable/building-forms/repeating-sections).
- **Computed fields**, worked out as the visitor types and again on the server. See [Computed fields](/docs/formidable/building-forms/computed-fields).
- **Default values with variables** (the member, the page, today, your Template Variables), **built-in option lists**, a **Field Library**, **Duplicate**, and **limits** (a closing date, a maximum number of submissions, members only). See [Fields](/docs/formidable/building-forms/fields#default-values).
- **The Formidable Form channel field**, including inside Grid, Fluid, Bloqs and Pro Variables.

### Displaying forms

- **One tag**, `{exp:formidable:form}`, with every layer replaceable by your own markup. See [Rendering a form](/docs/formidable/displaying-forms/rendering).
- **Default, Tailwind and Bootstrap 5 themes**, plus an Email theme, each copyable and changeable part by part. See [Themes](/docs/formidable/displaying-forms/themes).
- **Regions**: classes and attributes for every part of a form. See [Regions and attributes](/docs/formidable/displaying-forms/regions-and-attributes).
- **Capture** a form from hand-written markup with `{exp:formidable:capture}`. See [Capturing forms](/docs/formidable/displaying-forms/capturing-forms).
- **Accessible by default**: instructions and errors linked with `aria-describedby`, and `aria-invalid` on fields with errors.

### Submissions

- **A submissions listing** with filters, columns, saved views, statuses, editing and bulk deletion. See [Managing submissions](/docs/formidable/submissions/managing-submissions).
- **Exports** to CSV, JSON, XML and plain text, and **encryption at rest** per field.
- **Save and resume**, with autosave, resume links and reminders. See [Save and resume](/docs/formidable/submissions/save-and-resume).
- **Front-end editing** with `submission_handle=`. See [Front-end editing](/docs/formidable/submissions/front-end-editing).

### Automation

- **Workflows** that email, call a signed webhook or push to a connection, each with its own conditions, on create, update, status change and drafts. See [Workflows](/docs/formidable/automation/workflows).
- **Connections** for Mailchimp, Campaign Monitor, Constant Contact, Dotdigital, HubSpot, Salesforce and Mailjet. See [Connections](/docs/formidable/automation/connections).
- **A queue** with retries (using BoldMinded's Queue when installed), and **a workflow log**, encrypted at rest, with **Run again**. See [The workflow log and queue](/docs/formidable/automation/workflow-log).
- **Dynamic recipients** whose addresses never reach the page.

### The control panel

- **A dashboard** with forms, recent submissions, a fourteen-day chart and what needs attention. See [Dashboard](/docs/formidable/control-panel/dashboard).
- **Health checks**, each with its fix, on Configuration and the dashboard. See [Configuration](/docs/formidable/control-panel/configuration#health-checks).
- **Utilities** for API keys and running commands, **eight permissions**, and **Jump Menu** commands. See [Utilities](/docs/formidable/control-panel/utilities) and [Permissions](/docs/formidable/control-panel/permissions).

### For developers

- **A JSON API** with keyless access from your own pages and scoped, hashed keys. See [JSON API](/docs/formidable/headless/json-api).
- **Forms as JSON** with `output="json"`. See [Form JSON](/docs/formidable/headless/form-json).
- **20 extension hooks**, plus your own **fieldtypes** and **connection providers**. See [Extension hooks](/docs/formidable/extending/hooks).
- **Fifteen commands**, also runnable from Utilities. See [Command line](/docs/formidable/reference/command-line).

### Security

Signed and encrypted form meta, CSRF protection (AJAX included), two honeypots, a per-IP rate limit, duplicate detection, a return-URL allow list, and escaped output throughout. See [Spam and security](/docs/formidable/submissions/spam-and-security).

### Known limitations

- **Multi-page forms submit once.** Pages step in the browser and the whole form is submitted at the end. With `page=`, each page renders in its own request as its own submission.
- **One level of repeating.** A repeating section can't contain another, and can't span pages.
