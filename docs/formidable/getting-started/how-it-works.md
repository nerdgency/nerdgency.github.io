---
title: How it works
description: The parts of Formidable, and what happens when someone submits a form.
keywords:
  - formidable
  - architecture
  - concepts
---

# How it works

This page explains the terms used in the rest of the docs, and what happens when someone submits a form.

## The parts {#the-pieces}

| Part | What it is | Where to find it |
| --- | --- | --- |
| **Form** | A set of fields arranged in pages and sections, with its own settings. | **Formidable › Forms** |
| **Field** | One question on a form. | The form's builder |
| **Fieldtype** | The kind of field, such as Text, Email, Select or File. | **Registry › Fieldtypes** |
| **Registry** | The fieldtypes, validation rules, attributes and option lists your forms share. | **Formidable › Registry** |
| **Field Library** | Fields you can reuse on several forms. A linked field follows the library, except for settings you change on the form. | **Formidable › Field Library** |
| **Theme** | The HTML a form is displayed with. Three are included. To change one, copy it into a template group. | **Formidable › Themes** |
| **Submission** | One person's answers to one form. | The form's **Submissions** |
| **Workflow** | Something that happens after a submission, such as an email or a webhook. | The form's **Workflows** tab |
| **Connection** | The saved login for another service, used by workflows and CAPTCHA fields. | **Formidable › Connections** |

<Screenshot
  img={require('@site/static/img/screenshots/formidable/registry.png')}
  alt="The Registry: fieldtypes by group with how many fields use each, and cards for validation rules, lists, attributes and themes"
  caption="Formidable › Registry"
  captured="ExpressionEngine 7.5.26, demo data"
/>

## Two ways to put a form on a page

**Build it first.** Build the form in the control panel, then add [`{exp:formidable:form}`](/docs/formidable/reference/tags/form) to a template. The HTML comes from a [theme](/docs/formidable/displaying-forms/themes), and you can replace any of it.

**Write the HTML first.** Wrap an ordinary HTML form in [`{exp:formidable:capture}`](/docs/formidable/reference/tags/capture). Formidable reads it and creates or updates a form to match. Your HTML isn't changed.

Both kinds of form are submitted, checked and stored the same way.

## What happens when a form is submitted {#the-life-of-a-submission}

1. The form tag puts a signed, encrypted `_formidable_meta` value in the page. It records which form this is, where it was displayed, and any settings changed on the tag.
2. The visitor fills in the form. `formidable.js` shows and hides fields and moves between pages.
3. When they submit it, Formidable runs its spam checks: the honeypots, the limit per IP address, and duplicate detection. CAPTCHA, Turnstile and hCaptcha are fields, so they're checked with the answers.
4. Formidable checks that the form is still open and that this visitor may use it. This also catches forms submitted from a cached page.
5. It checks the answers. Fields hidden by conditions, or on skipped pages and sections, are ignored and saved as blank.
6. If something is wrong, the visitor goes back to the form with the errors shown and their answers still filled in.
7. If everything is fine, the submission is saved, unless the form is set not to store them. Encrypted fields are encrypted first.
8. The [`formidable_submission_complete`](/docs/formidable/extending/hooks) hook runs, so other add-ons can respond.
9. Workflows run if their conditions are met, either straight away or from a queue. Each run is recorded in the [workflow log](/docs/formidable/automation/workflow-log).
10. The visitor goes to the `return=` page, or back to the form to see its success message.

The [JSON API](/docs/formidable/headless/json-api) works the same way, but replies with JSON.

## Settings are inherited

You can make most settings for the whole site in **Formidable › Configuration**, for one form, or on a tag. The tag overrides the form, and the form overrides the site. A blank setting uses the one above it. See [Settings](/docs/formidable/building-forms/settings).

## Getting around

Formidable's sidebar shows the screens you have permission to use. The [dashboard](/docs/formidable/control-panel/dashboard) is the first one.

You can also use ExpressionEngine's **Jump Menu** (<kbd>Cmd</kbd> or <kbd>Ctrl</kbd> + <kbd>J</kbd>). Type **forms**, **workflow log**, **themes** or **utilities** to go to that screen. With **edit form…**, **submissions…**, **export…** and **workflow log for…** you pick a form next. **find submission…** finds one by number (`31` or `#31`) or by its name.
