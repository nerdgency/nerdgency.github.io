---
title: Configuration
description: Change the settings all your forms share, and check that Formidable is set up correctly.
keywords:
  - formidable
  - configuration
  - health check
  - settings
---

# Configuration

**Formidable › Configuration** holds the settings all your forms use unless a form or tag overrides them. See [Settings](/docs/formidable/building-forms/settings). You need the **Manage registry** permission.

Some settings are in `config.php` instead. See the [config.php reference](/docs/formidable/reference/configuration).

## The setup wizard

After you install Formidable, the dashboard offers to **set Formidable up**. The wizard covers:

| Step | What you choose |
| --- | --- |
| **How forms look** | The theme and grid. |
| **Spam protection** | The honeypots and protection against submitting twice. |
| **Email** | Who workflow emails come from. You can send yourself a test. |
| **What is kept** | Whether to save submissions and their answers, and whether visitors can save a form for later. |
| **Background work** | Whether workflows run in the background. You get the `config.php` line and cron jobs to copy. |
| **Ready** | Anything still to fix, and a button to build your first form. |

You can skip any step, and change everything later on this page. Choose **Not now** if you don't want it offered again. To run it again, choose **Setup wizard** at the top of this page.

## Health checks

At the top of the page, Formidable checks its setup and tells you how to fix anything that's wrong:

| Check | What it looks for | How to fix it |
| --- | --- | --- |
| **Database** | All of Formidable's tables exist. One may be missing if you updated the files without running the update. | Run the command shown. |
| **Fieldtypes** | All of Formidable's fieldtypes are installed. | **Add missing fieldtypes** in [Utilities](./utilities.md). |
| **Encryption** | ExpressionEngine has an encryption key of at least 32 characters. | If there's no key, add the `config.php` line shown. Don't change a short key, because your encrypted answers would become unreadable. |
| **Email** | The site has a valid email address to send from. | Change ExpressionEngine's email settings. |
| **Queue worker** | If Formidable's [queue](/docs/formidable/automation/workflow-log#the-workflow-queue) is on, its worker has run in the last 15 minutes. | Add the cron line shown. |
| **Waiting runs** | No workflow has been waiting more than 15 minutes. | Check the workflow log. |
| **Workflow failures** | No workflow has failed in the last day. | Check the workflow log. |
| **Spam checks** | Every Turnstile or hCaptcha field has a working connection. Without one, the form refuses every submission. | Go to **Connections**. |
| **Connections** | Each connection passed its last test, within the last week. | **Utilities › Test connections**, or run `php eecli.php formidable:connections:test` every day from cron. |
| **Older connections** | No connection uses an API its service is retiring. | Open the connection and change its **API Version**, then send the form once to check. See [HubSpot](/docs/formidable/automation/connections#hubspot). |
| **Access that runs out** | No connection uses a pasted access token that can't be renewed. | Set the connection up to renew itself. See [Older Salesforce and Constant Contact connections](/docs/formidable/automation/connections#access-tokens). |
| **Secure connection** | The site uses `https://`. Local addresses such as `.test` are ignored. | **Settings › URL and Path Settings**. |
| **Spam protection** | Every form guests can use has a honeypot or CAPTCHA, and the limit on repeat submissions is on. | The **Forms** screen, or **Configuration › Forms › Spam protection**. |
| **Sensitive answers** | No unencrypted field has a name that suggests something private, such as a passport number, date of birth or medical detail. It only looks at the name, so it can miss some or get it wrong. | Turn on **Encrypt Stored Value** on the field's **Advanced** tab. |
| **Encrypted answers in email** | No email includes an encrypted answer. | Link to the submission instead. |
| **Upload types** | Every File field's upload directory limits which file types it accepts. | Change the upload directory's settings. |
| **Public uploads** | Forms with encrypted fields don't save uploads in a folder anyone can open. Cloud storage isn't checked. | Turn on [Encrypt Uploaded Files](/docs/formidable/building-forms/fields#encrypted-uploads), or use a folder outside the web root. |
| **Keeping time** | No submission is more than two days past its [Delete Submissions After](/docs/formidable/submissions/managing-submissions#deleting-old-submissions) date. | **Utilities › Delete old submissions**, or run it every day from cron. |
| **Sealing keys** | Forms with a [Sealing Key](/docs/formidable/submissions/sealed-forms) are sealing their answers. | Turn on **Encrypt Stored Value** for the fields to seal, or add the key again. |
| **Accessibility** | No form has something in it that would stop someone from using it. | The form's [Accessibility](/docs/formidable/building-forms/accessibility-check) view in the builder. |
| **Stored credentials** | Connection details and submission activity are [protected against tampering](/docs/formidable/submissions/spam-and-security#built-in-to-every-form). | **Utilities › Upgrade encrypted answers**. |

You only see the checks that apply to your site. Problems also show on the [dashboard](./dashboard.md).

## Finding a setting

Type in **Search settings** to find settings on any tab. A form's **Settings** tab has the same search. Clear the box or press Esc to go back.

## Settings fixed in config.php

If you set the rate limit or duplicate limit in `config.php`, that value is used. It's shown here but locked. If the JSON API is turned off in `config.php`, the API settings say so.
