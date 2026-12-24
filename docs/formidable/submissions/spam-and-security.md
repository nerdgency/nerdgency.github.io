---
title: Spam and security
description: Honeypots, rate limiting, duplicate detection and CAPTCHA, and the protections every form has without configuration.
keywords:
  - formidable
  - spam
  - honeypot
  - captcha
  - security
---

# Spam and security

## Introduction

Every form is protected from the moment you create it. Most of that protection is invisible to visitors, and none of it needs setting up. This page covers what's on by default, what you can turn up, and how Formidable keeps a submission honest.

## Spam protection

| Protection | On by default | How it works | Settings |
| --- | --- | --- | --- |
| **Honeypot** | Yes | A text input hidden from people. Bots that fill in every field fill it in, and the submission is refused. | **Enable honeypot** on the form or in **Configuration › Spam**. Rename the input with `honeypot=` to make it harder to fingerprint. Its default name is `formidable_hp`. |
| **JavaScript honeypot** | No | An input the browser fills in with a script. A scripted post that never ran the page's JavaScript leaves it empty and is refused. | **Enable JavaScript honeypot**. Rename it with `honeypot_js=`. Its default name is `_formidable_js_ok`. |
| **Rate limit** | Yes: 5 per 60 seconds | Submissions per IP address within a time window. | **Configuration › Spam**, or `$config['formidable_rate_limit']` and `$config['formidable_rate_window']`. `0` turns it off. |
| **Duplicate detection** | Yes: 30 seconds | The same answers from the same IP within the window are accepted once. Later copies get the same success response, but nothing more is stored or sent. | **Configuration › Spam**, or `$config['formidable_duplicate_window']`. `0` turns it off. |
| **CAPTCHA** | Add the field | Three fieldtypes: **Captcha** (ExpressionEngine's own), **Turnstile** (Cloudflare) and **hCaptcha**. They are validated like any required field. | Add the field to the form. Turnstile and hCaptcha need a [connection](/docs/formidable/automation/connections). |

The rate limit is on by default for a reason. A form that can email an address the visitor typed is otherwise a mail relay.

A caught submission gets the same response as a real one, so a bot learns nothing from it. Each form counts the submissions its honeypots and rate limit catch, shown as **Spam Count** on the **Forms** listing. The [`formidable_spam_caught`](/docs/formidable/extending/hooks) hook lets a site keep its own record. Formidable stores no IP addresses for it.

## Built in to every form

These need no configuration.

- **A signed form.** Each rendered form carries a `_formidable_meta` value that is encrypted *and* signed. It says which form this is, where to return the visitor, and any settings or rules the tag changed. A tampered, expired or foreign value is rejected, so a visitor cannot change those settings by editing the page. The value stays valid for 30 days, so a form left open in a tab, or served from a long-lived cache, still submits (`$config['formidable_meta_ttl']`).
- **CSRF protection.** Every submission, including AJAX submissions, must carry the session's single-use CSRF token. `{form_meta}` includes it.
- **Server-side validation.** Required fields, rules, conditions, page flow, closing dates and limits are all decided again on the server. Nothing the browser sends can mark a field hidden or a page skipped.
- **Option values are checked.** An answer that is not one of a field's choices fails validation.
- **Return URLs are checked.** `return=` may only send visitors to your own site, unless you allow other hosts with `$config['formidable_return_hosts']`. Anything else falls back to the site index.
- **Encrypted fields** are encrypted before they are stored, and decrypted only where they are displayed.
- **Failed uploads are held briefly.** When a submission with uploads fails validation, the files are held for 15 minutes so the visitor need not choose them again, then discarded (`$config['formidable_upload_quarantine_ttl']`).
- **Answers are escaped on output.** `{exp:formidable:submissions}` HTML-escapes every answer and encodes `{` and `}`, so a stored `{exp:…}` tag can never run in your template.
- **The workflow log, submission activity and connection credentials are encrypted at rest** too, because they hold copies of answers or passwords.
- **Encrypted values are signed.** One altered in the database is refused instead of being misread. Values stored by an earlier version have no signature but still work; **Upgrade encrypted answers** on [Utilities](/docs/formidable/control-panel/utilities) signs them.
- **API keys are stored as hashes.** A key is shown once, when it is issued.

### Encryption keys

By default everything is encrypted with ExpressionEngine's own `encryption_key`, from `system/user/config/config.php`. Back it up somewhere other than the database's backups: without it, encrypted answers can't be read, and anyone with both can read them.

To key Formidable's data separately from the rest of ExpressionEngine — so that changing `encryption_key` doesn't make your form answers unreadable — set your own:

```php title="system/user/config/config.php"
$config['formidable_encryption_key'] = 'a long random string';
```

Leave it unset and Formidable uses `encryption_key`, exactly as before.

**Rotating the key.** Every encrypted value records which key it was written with, so you can change keys without losing anything:

1. Put a new value in `formidable_encryption_key`, and keep the previous one so stored data still reads:
   ```php
   $config['formidable_encryption_key']  = 'the new key';
   $config['formidable_encryption_keys'] = ['the old key'];
   ```
2. Run **Formidable › Utilities › Re-encrypt under the current key** (or `php eecli.php formidable:rotate-key`). It rewrites answers, credentials, the workflow log and activity under the new key, and is safe to run again.
3. Once it reports nothing left to move, remove the old key from `formidable_encryption_keys`.

### Answers only you can read

Encrypted answers can be read by the site, since it has the key. To keep them from the site too, give the form a [Sealing Key](/docs/formidable/submissions/sealed-forms).

## Checking your site

**Formidable › Configuration** checks your site's security along with its [health](/docs/formidable/control-panel/configuration#health-checks): fields that look sensitive but aren't encrypted, encrypted answers going out by email, forms with no spam protection, and more. It names each form and field to look at.

## The access log

When a form has at least one encrypted field, Formidable records who reads its submissions. **Formidable › Access Log** lists, newest first:

| What | When it's recorded |
| --- | --- |
| **Opened a submission** | Someone opens a submission in the control panel. |
| **Exported** | An export includes an encrypted field. The number of submissions is filled in when the export finishes, so one cancelled partway shows 0. |
| **Opened a workflow run** | Someone opens a run in the [workflow log](/docs/formidable/automation/workflow-log), which holds copies of answers. |
| **Previewed a workflow** | A workflow's **Preview** tab is filled with a real submission. |
| **Opened a file** | Someone opens an [encrypted upload](/docs/formidable/building-forms/fields#encrypted-uploads) from a submission. |
| **Read through the API** | Submissions are read with an API key or by a member with **View submissions**. |

Each row has the member or API key, the form, the submission, how many submissions were read and the IP address. The answers themselves are never recorded. Opening the same submission again within ten minutes doesn't add another row.

A page of yours that shows answers with `{exp:formidable:submissions}` isn't recorded, and neither is a member reading their own submissions through the API.

Seeing the decrypted answers of encrypted fields needs the **View encrypted answers** [permission](/docs/formidable/control-panel/permissions); without it, a member who can read submissions sees those answers masked in the control panel, exports and the API. Seeing the log needs the **View access log** permission. Rows are kept for 365 days. Change that with `$config['formidable_access_log_days']`, where `0` keeps them forever, or switch the log off with `$config['formidable_access_log'] = 'n'`. If your privacy policy covers staff activity, the log is worth a mention in it.

## Things to be careful with

- **The HTML fieldtype outputs its content exactly as written**, scripts included. Give it only to people you would trust with a template.
- **Hidden fields are not trusted fields.** A visitor can change any input on the page.
- **`submission_handle=` is unguessable, but it is not authorisation.** Anyone holding a submission's handle can see its answers on a page that uses it. Restrict those templates. See [Edit a submission](/docs/formidable/submissions/front-end-editing).
- **`{exp:formidable:submissions}` lists every member's submissions unless you say otherwise.** Use `member_id="{logged_in_member_id}"` on member-facing pages.
- **Allow as Workflow Recipient** lets anyone who submits the form choose an address for your site to email. Turn it on only for fields that should do that, such as "email me a copy".
