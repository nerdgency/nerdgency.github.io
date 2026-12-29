---
title: Settings
description: Where Formidable's settings are, and which one is used when they differ.
keywords:
  - formidable
  - settings
  - configuration
  - inheritance
---

# Settings

You can make most settings for the whole site, for one form, or on a tag. A setting on the tag overrides the form, and one on the form overrides the site. If you leave a setting blank, the next one is used.

## The four levels {#the-four-layers}

| Level | Where | Applies to |
| --- | --- | --- |
| 1. Tag | `return="thanks"` or `form:setting:return="thanks"` on `{exp:formidable:form}` | The form in that template |
| 2. Form | The form's own settings | That form, everywhere |
| 3. Site | **Formidable › Configuration** | Every form on the site |
| 4. Default | Built into Formidable | Anything you haven't set |

## Settings that inherit {#what-inherits}

These can be set at every level. The tag parameter has the same name as the setting, so `return=` and `form:setting:return=` do the same thing.

| Setting | What it does | Default |
| --- | --- | --- |
| `return` | Where visitors go after submitting | The page they submitted from |
| `return_on_error` | Where they go if something needs fixing | The page they submitted from |
| `success_message` | The message shown after a successful submission. It can include a [Reference Number](/docs/formidable/building-forms/fieldtypes#reference-number), as `{field:reference}`. | "Thank you — your submission has been received." |
| `members_only`, `members_only_message` | Whether only members can submit, and what guests see | Open to everyone |
| `theme` | The theme forms use | Default |
| `email_theme` | The theme workflow emails use | Email |
| `template_columns` | How many columns your site's grid has. `{field_columns}` is a field's width on that grid. | 12 |
| `show_instructions` | Whether instructions go above (`t`) or below (`b`) the input | Above |

These are set on the form, or on the tag with `form:setting:NAME=`:

| Setting | What it does |
| --- | --- |
| `enable_storage` | Whether submissions are saved. When it's off, workflows still run but nothing is kept. |
| `store_submission_data` | Whether the answers are saved with the submission. Workflows get the answers either way. |
| `submission_name` | How submissions are named in the list. |
| `enable_honeypot`, `enable_honeypot_js` | The two honeypots. See [Spam protection and security](/docs/formidable/submissions/spam-and-security). |
| `disable_submit_on_process` | Disables the submit button while the form is sending, so it can't be sent twice. |

Visitors can't change settings made on the tag.

## The Configuration screen

**Formidable › Configuration** holds the settings for the whole site:

| Tab | What's there |
| --- | --- |
| **Forms** | How every form works unless it says otherwise, under the same headings as a form's own **Settings** tab: what happens after it's sent, who can send it, save and finish later, what's kept and for how long, spam protection, the theme and layout, and [classes and attributes](/docs/formidable/displaying-forms/regions-and-attributes). |
| **Emails** | The logo, colours and footer on every workflow email, and the email theme. See [Your logo and colours](/docs/formidable/automation/email-notifications#look). |
| **API** | Whether your own pages can use the JSON API without a key, and whether members can read their own submissions. See [JSON API](/docs/formidable/headless/json-api). |

<Screenshot
  img={require('@site/static/img/screenshots/formidable/form-settings.png')}
  alt="A form's Settings tab, with one heading open and the closed ones showing what's set under them"
  caption="A form's Settings tab"
  captured="ExpressionEngine 7.5.27, demo data"
/>

A closed heading shows what's set under it. On a form, a dot marks a setting that differs from the site's, and **Use the site's** changes it back.

## config.php

Some settings go in `system/user/config/config.php`, and start with `formidable_`. You can also change `formidable_rate_limit`, `formidable_rate_window` and `formidable_duplicate_window` in **Configuration › Forms › Spam protection**. If you set them in both places, `config.php` is used.

```php title="system/user/config/config.php"
$config['formidable_rate_limit'] = 20;     // submissions per IP per window; 0 turns the limit off
$config['formidable_workflow_log_days'] = 90;
```

See [Configuration](/docs/formidable/reference/configuration) for the full list.
