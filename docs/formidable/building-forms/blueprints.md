---
title: Blueprints, export and import
description: Start from a ready-made form, save your own forms as blueprints, and move forms between sites.
keywords:
  - formidable
  - blueprints
  - form templates
  - export form
  - import form
---

# Blueprints, export and import

A **blueprint** is a ready-made form you can start from. Using one creates a normal form that you can change however you like. The blueprint isn't affected.

These are included:

| Blueprint | What it holds |
| --- | --- |
| **Contact Us** | Name, email, subject and message, emailed to your team with a copy to the visitor |
| **Newsletter Signup** | Email, first name and consent to be emailed |
| **Support Request** | A reference number, topic, urgency, details and screenshots, with New, In progress and Resolved statuses and buttons to move a request along |
| **Quote Request** | Contact details, the services needed, budget and timeline |
| **Appointment Request** | A preferred date and time with a second choice, and Confirm and Decline buttons |
| **Event Registration** | Name, ticket type, guests, dietary and accessibility needs, with a confirmation email |
| **Feedback Survey** | An overall rating, an agree-or-disagree grid, a 0–10 "would you recommend us" scale and suggestions |
| **Job Application** | Three pages: the applicant, the role with a CV upload, and past employers as "Add another" rows, with statuses and buttons from Shortlist to Hire or Reject |
| **Volunteer Sign-up** | Contact details, availability, interests and experience |
| **Submit an Event** | People send in an event. Approve makes it a [channel entry](/docs/formidable/automation/channel-entries), and they're told what you decided. |
| **Time-off Request** | First and last day off, the kind of leave and a note. Approve and Decline buttons email the person your answer. |
| **Waiver** | An emergency contact, your terms, an "I agree" box and a signature. You can [print](/docs/formidable/submissions/managing-submissions#print) the signed copy. |
| **Workshop Choices** | A top three, in order. The form's [report](/docs/formidable/submissions/managing-submissions#reports) shows which are wanted most. |
| **Expense Claim** | A row for each expense, a total that adds itself up, and receipts, with buttons for Approve, Mark as paid and Send back |
| **Accessibility Feedback** | What got in someone's way and how they'd like a reply. Only the first question is required. |
| **Privacy Request** | Someone asks to see, correct or delete their information. Their name and the details are encrypted. |
| **Contest Entry** | One entry for each email address, a short answer, your rules to agree to, and a button to pick the winner |
| **Client Intake** | Three pages for a new client: who they are, what they need, and a [review](/docs/formidable/building-forms/fieldtypes#review) of their answers. The private ones are encrypted, and submissions are kept for two years once [deleting old ones](/docs/formidable/submissions/managing-submissions#deleting-old-submissions) is set up. |

Emails to your team are switched off until you choose who gets them. Emails to the visitor work straight away.

Phone fields ask for the country too, starting with the United States. To start with another, change **Country to start with** on the field's **Phone Number** tab.

Four need something from you first. Submit an Event needs you to choose a channel on its **Make the entry** workflow. The Waiver comes with sample terms, so replace them with your own. The Expense Claim's **Receipts** field needs an upload destination, and its total uses a `$` sign that you can change on the field's **Calculation** tab. Contest Entry comes with sample rules to replace, and needs the day it closes, which you set with **Closes** in the form's [limits](/docs/formidable/building-forms/forms#limits-and-access).

You can also save your own forms as blueprints. If you run several sites from one install, they can all use them.

To move a form to another install, export it as a file and import it there. You need the **Manage forms** permission for all of this.

## Starting from a blueprint

1. Open **Formidable › Blueprints**, or choose **New › From a blueprint** on the Forms screen.
2. Choose **Use** on a blueprint. You'll see its fields, workflows, statuses and buttons, and anything that needs setting up.
3. Change the name and handle if you like, then choose **Make the form**.

## Saving a form as a blueprint

Open the form and choose **Save as blueprint** in the menu beside **Save**. Give it a name, a handle and a description. You can then use, download or delete it from the Blueprints screen. You can't delete the included ones.

The blueprint won't change if you edit the form later. To update it, save the form as a new blueprint with a different name. Deleting a blueprint doesn't affect forms made from it.

## Moving a form to another site

1. On the form's page, open the menu beside **Save** and choose **Export** to download a `.formidable.json` file.
2. On the other site, choose **New › Import a form** on the Forms screen. Upload the file or paste its contents, and choose **Check it**.
3. Look over what will and won't be copied, then choose **Make the form**.

You can also use the command line, with `formidable:form:export --form=handle > file.json` and `formidable:form:import --file=file.json`. See [Command line](/docs/formidable/reference/command-line).

## What's copied {#what-comes-across}

| Copied | Not copied |
| --- | --- |
| The form's settings, pages and sections | Submissions, drafts and counts |
| Every field and its settings, including conditions and computed fields | A captured form's link to its template. It becomes a normal form. |
| Statuses and submission actions | Email addresses typed into workflows, and member and role recipients |
| Workflows, with their conditions and email wording | Webhook URLs and secrets, and attached files |
| A connection workflow's list and field mapping, and the connection's name | Connection keys |
| Field recipients ("email the address in the Email field") | |
| An entry workflow's settings and the channel's name | The member chosen as the author |

If a field is linked to your [Field Library](/docs/formidable/building-forms/fields), its current settings are copied. On the new site it's linked again if the library there has a field with the same handle and fieldtype.

## What's matched on the new site {#what-is-matched-on-the-new-site}

Some settings refer to things on your site. Formidable looks for the same name on the new site:

- **Choices from entries, categories or members:** the channel, entry statuses, category group and roles.
- **File fields:** the upload destination and folder.
- **Turnstile, hCaptcha and connection workflows:** the connection.
- **Entry workflows:** the channel.
- **Submission actions:** the roles that can use them.
- **The theme.** If it isn't there, the form uses the site's theme.

If something can't be matched, you'll see it listed before and after the form is created:

- A field is left out if the site doesn't have its fieldtype.
- Other settings are left blank for you to choose.
- A workflow is **switched off** if it has no recipients or URL, or its connection or channel isn't there.
- A workflow that makes entries or members is left out if you don't have the **Set up entry workflows** or **Set up member workflows** permission.
- A submission action is switched off if any of its roles are missing.
- A File field needs an upload destination before it will accept files. Choose one under **File** in its settings.
- If a handle is already used, a number is added.

Files exported from older versions of Formidable can still be imported.

## For developers

You can write blueprints in PHP:

```php
use Nerdgency\Formidable\Library\Blueprint\BlueprintBuilder;

$document = BlueprintBuilder::make('Event RSVP', 'event_rsvp')
    ->description('Who is coming, and how many.')
    ->field('name', 'Name', 'text', ['required' => true], columns: 2)
    ->field('guests', 'Guests', 'number', [], columns: 2)
    ->workflow('Tell the organiser', 'submission_created', 'email', [
        'email_notification_subject' => 'New RSVP from {field:name}',
    ], needsSetup: true)
    ->document();
```

Import the result with `formidable:form:import`, or save it to a file and import it in the control panel. A site can't import a file made by a newer version of Formidable.

Name connections by handle or as `provider:name`. Give a workflow a `key` so that later updates can find it, even if someone renames it:

```php
$document = BlueprintBuilder::make('Newsletter', 'newsletter')
    ->field('email', 'Email', 'email', ['required' => true])
    ->field('captcha', 'Spam check', 'turnstile', connection: 'cloudflare_turnstile')
    ->workflow('Add to Mailjet', 'submission_created', 'connection', [
        'connection_target' => '12345',
        'connection_mapping' => [['name' => 'Email', 'value' => 'email']],
    ], connection: 'mailjet', key: 'mailjet')
    ->document();
```

## Keeping forms in code

If you keep a form's definition in code or version control, you can update the existing form instead of creating a new one:

```bash
php system/ee/eecli.php formidable:form:import --file=forms/newsletter.json --update --check
php system/ee/eecli.php formidable:form:import --file=forms/newsletter.json --update
```

`--check` shows what would change without changing it. In PHP, use `FormImporter::sync($document)` and `FormImporter::checkSync($document)`.

The form with the same handle is updated, or created if there isn't one. Fields, statuses and actions are matched by handle, and workflows by key or name. Submissions and saved views aren't affected. The builder shows that the form is managed in code.

| Change | What happens |
| --- | --- |
| A new field, status, workflow or action | It's added. |
| A changed label, setting, option, condition or layout | It's updated. |
| A field, status, workflow or action missing from the file | It's kept and listed. Use `--prune` to remove it. |
| `--prune` on a field with answers, or a status that's in use | Refused. |
| A field with a different fieldtype | Refused, because the old answers wouldn't fit. Use `--allow-type-changes` to change it anyway. |
| A removed option that has been used in answers | It's updated. The old answers keep their value, and you'll see a note. |
| Blank recipients, webhooks or connections in the file | The site's own are kept. |
| Something changed in the control panel since the last update, which the file would change again | Refused. Copy the change into the file, or use `--overwrite-site-changes` to replace it. |

If anything is refused, nothing is changed. Settings the file doesn't mention stay as they are. The first update after upgrading Formidable can't tell what was changed in the control panel, and says so.

You can't update a captured form this way, because its fields come from its template.
