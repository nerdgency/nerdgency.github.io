---
title: Spam and security
description: Spam protection, encryption keys, the access log, and what Formidable does to keep submissions safe.
keywords:
  - formidable
  - spam
  - honeypot
  - captcha
  - security
---

# Spam and security

Every form has spam protection and security checks from the start. This page explains what they are and which ones you can change.

## Spam protection

| Protection | On by default | What it does | Settings |
| --- | --- | --- | --- |
| **Honeypot** | Yes | Adds a hidden text box. People can't see it, but bots fill it in and are refused. | **Honeypot** on the form or in **Configuration › Forms › Spam protection**. It's called `formidable_hp`. Rename it with `honeypot=`. |
| **JavaScript honeypot** | No | Adds a box that a script fills in. Bots that don't run JavaScript are refused. | **JavaScript honeypot**. It's called `_formidable_js_ok`. Rename it with `honeypot_js=`. |
| **Rate limit** | Yes, 5 per 60 seconds | Limits how many submissions one IP address can send. | **Configuration › Forms › Spam protection**, or `$config['formidable_rate_limit']` and `$config['formidable_rate_window']`. `0` turns it off. |
| **Duplicate detection** | Yes, 30 seconds | Ignores the same answers sent again from the same IP address. The visitor still sees the success message. | **Configuration › Forms › Spam protection**, or `$config['formidable_duplicate_window']`. `0` turns it off. |
| **CAPTCHA** | No | Adds a **Captcha** (ExpressionEngine's own), **Turnstile** or **hCaptcha** field. | Add the field to the form. Turnstile and hCaptcha need a [connection](/docs/formidable/automation/connections). |

Keep the rate limit on. Without it, a form that emails visitors could be used to send spam.

### When it catches something {#caught}

Bots see the usual thank-you, so they don't learn anything. Now and then a honeypot catches a person, such as someone whose browser filled in the hidden box, and they'd never know. If that matters more, set **When a honeypot catches something** to **A message, with their answers still there**. It's under **Spam protection**, for the site or one form. They can try again, or you can tell them another way to reach you. Added in 1.3.

### Honeypot names that change {#rotating-names}

A bot that has seen your form before may have learned to leave `formidable_hp` alone. **Change the honeypots' names every day** gives them a new name each day, such as `topic_4f9a1c`. It's on for new installs from 1.3. If you're updating, turn it on in **Configuration › Forms › Spam protection**, unless a script on your site uses the old names. Cached pages still work.

The **Forms** screen shows how much spam each form has caught in the **Spam** column. To keep your own record, use the [`formidable_spam_caught`](/docs/formidable/extending/hooks) hook. Formidable doesn't save the IP addresses.

## What's built in {#built-in-to-every-form}

You don't need to set these up:

- **Signed forms.** Each form includes an encrypted, signed `_formidable_meta` value, so visitors can't change its settings. It works for 30 days, so forms left open or cached can still be submitted. Change this with `$config['formidable_meta_ttl']`.
- **CSRF protection.** Every submission needs ExpressionEngine's CSRF token, which `{form_meta}` adds.
- **Server checks.** Required fields, rules, conditions, dates and limits are all checked on the server.
- **Choices.** Answers that aren't one of a field's choices are refused.
- **Return URLs.** `return=` only works for your own site and any you've allowed in `$config['formidable_return_hosts']`. Others go to the site index.
- **Uploads.** If a submission has an error, its files are kept for 15 minutes so the visitor doesn't have to choose them again. Change this with `$config['formidable_upload_quarantine_ttl']`.
- **Answers in templates.** `{exp:formidable:submissions}` escapes every answer, so HTML or template tags in one can't run.
- **Encryption.** The workflow log, submission activity and connection details are always encrypted, along with any fields you choose. Altered values are refused. Values from earlier versions still work. Run **Update how answers are encrypted** on [Utilities](/docs/formidable/control-panel/utilities) to protect them too.
- **API keys.** Only a hash is saved. You see the key once, when you create it.

### Encryption keys

Formidable uses ExpressionEngine's `encryption_key` from `system/user/config/config.php`. Back it up separately from your database. Without it, encrypted answers can't be read. Anyone who has both can read them.

You can give Formidable its own key. Changing ExpressionEngine's key then won't affect your forms:

```php title="system/user/config/config.php"
$config['formidable_encryption_key'] = 'a long random string';
```

If you don't set this, Formidable uses `encryption_key`. If your site already has encrypted answers, they can still be read. Run step 2 below to move them to the new key before you change `encryption_key`.

To change the key later:

1. Set the new key and keep the old one:
   ```php
   $config['formidable_encryption_key']  = 'the new key';
   $config['formidable_encryption_keys'] = ['the old key'];
   ```
2. Run **Formidable › Utilities › Move to a new encryption key**, or `php eecli.php formidable:rotate-key`. This moves your answers, connection details, workflow log and activity to the new key. You can run it more than once.
3. When there's nothing left to move, remove the old key from `formidable_encryption_keys`.

### Answers only you can read

Your site can read encrypted answers, because it has the key. If you don't want it to, use a [sealed form](/docs/formidable/submissions/sealed-forms).

## Checking your site

**Formidable › Configuration** includes [security checks](/docs/formidable/control-panel/configuration#health-checks). It points out problems such as sensitive fields that aren't encrypted, encrypted answers sent by email, and forms with no spam protection.

## The access log

For forms with at least one encrypted field, Formidable records who reads the submissions. See **Formidable › Access Log**:

| What | When it's recorded |
| --- | --- |
| **Opened a submission** | Someone opens a submission in the control panel. |
| **Exported** | Someone exports an encrypted field. If they cancel partway, the number of submissions is 0. |
| **Opened a workflow run** | Someone opens a run in the [workflow log](/docs/formidable/automation/workflow-log). |
| **Previewed a workflow** | Someone previews a workflow with a real submission. |
| **Opened a file** | Someone opens an [encrypted upload](/docs/formidable/building-forms/fields#encrypted-uploads). |
| **Read through the API** | An API key, or a member with **View submissions**, reads submissions. |

Each entry has the member or API key, the form, the submission, how many were read, and the IP address. It never includes the answers. Opening the same submission again within ten minutes isn't recorded twice.

These aren't recorded: your own pages that use `{exp:formidable:submissions}`, and members reading their own submissions through the API.

You need the **View access log** [permission](/docs/formidable/control-panel/permissions) to see the log. A separate permission, **View encrypted answers**, controls who can read the answers themselves.

Entries are kept for 365 days. Change this with `$config['formidable_access_log_days']`, where `0` keeps them forever. To turn the log off, set `$config['formidable_access_log'] = 'n'`. If your privacy policy covers staff activity, mention the log in it.

## Things to be careful with

- The **HTML** fieldtype shows its content exactly as written, including scripts. Only let people you trust edit it.
- Visitors can change **Hidden** fields.
- Anyone with a submission's handle can see its answers on a page that uses `submission_handle=`. Restrict those pages. See [Front-end editing](/docs/formidable/submissions/front-end-editing).
- `{exp:formidable:submissions}` lists everyone's submissions. On pages for members, add `member_id="{logged_in_member_id}"`.
- **Let workflows email this address** lets visitors choose who your site emails. Only turn it on for fields that need it.
