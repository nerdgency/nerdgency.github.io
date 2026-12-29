---
title: The workflow log and queue
description: See what each workflow did, run one again, and run workflows in the background.
keywords:
  - formidable
  - workflow log
  - queue
  - retries
---

# The workflow log and queue

The workflow log shows what happened each time a [workflow](/docs/formidable/automation/workflows) ran. If something went wrong, you can fix it and run the workflow again.

## The workflow log

Every run is listed on **Formidable › Workflow Log**. You can also see a form's runs on its **Workflows** tab under **Recent runs**, and a submission's runs on its own page.

<Screenshot
  img={require('@site/static/img/screenshots/formidable/workflow-log.png')}
  alt="The workflow log listing runs with their result, workflow, form and time"
  caption="Formidable › Workflow Log"
  captured="ExpressionEngine 7.5.26, demo data"
/>

| Each run shows | |
| --- | --- |
| **Result** | **Succeeded**, **Failed**, **Nothing to do** (such as when there's no recipient) or **Queued**. |
| **Message** | Why it failed or had nothing to do. For emails that were sent, which mail system took them: sendmail, PHP `mail()` or SMTP. |
| **Conditions** | The conditions at the time, and whether each was met. |
| **Answers** | The answers the conditions were checked against. |
| **What was sent** | For an email, the recipients, subject, attachments and text. For a webhook, the URL, the data and the response. For a connection, the request and response. For a channel entry, what filled each field, what was left out, and a link to the entry. Passwords and keys are never shown. |

<Screenshot
  img={require('@site/static/img/screenshots/formidable/workflow-run.png')}
  alt="One workflow run in the log: a failed webhook with its conditions, the answers it was given and what it sent"
  caption="One run in the log"
  captured="ExpressionEngine 7.5.26, demo data"
/>

The log is encrypted, because it contains people's answers.

**Run again** repeats a run with the original answers and the workflow's **current** settings. It doesn't check the conditions. It sends real emails and calls real services. The new run shows who started it and which run it repeats.

You need the **View workflow log** permission to see the log, and **Manage forms** as well to run something again.

Runs are kept for 30 days. You can change this, or turn off the log, in `config.php`:

```php title="system/user/config/config.php"
$config['formidable_workflow_log_days'] = 90; // 0 keeps every run
$config['formidable_workflow_log'] = 'n';     // record nothing
```

If the log can't be saved, the submission still goes through. The problem is recorded in ExpressionEngine's developer log.

## The workflow queue

Normally, workflows run while the visitor waits. If your mail server or CRM is slow, so is the form. If a service is down, the workflow fails until you run it again.

A queue runs workflows in the background and retries the ones that fail. There are two ways to use one:

1. **BoldMinded's [Queue](https://github.com/litzinger/queue) add-on.** If it's installed, Formidable uses it automatically. Run its worker with `php system/ee/eecli.php queue:work`. Queue's own settings control retries, with `$config['queue']['max_tries']` and `backoff`. It only tries once unless you raise `max_tries`. Answers stay in Formidable.
2. **Formidable's own queue.** Turn it on in `config.php`:

   ```php title="system/user/config/config.php"
   $config['formidable_workflow_queue'] = 'y';
   $config['formidable_workflow_queue_attempts'] = 3; // tries in all (default 3)
   ```

   Then run its worker every minute from cron. See [Command line](/docs/formidable/reference/command-line#running-the-workflow-queue).

:::caution Set up cron first
If no worker is running, nothing is sent. Set up the cron job before you install Queue or turn on Formidable's queue.
:::

If you have Queue but don't want Formidable to use it, set `$config['formidable_workflow_queue_boldminded'] = 'n'`. To use a named queue, set `$config['formidable_workflow_queue_name']` and run a worker for it with `queue:work --name=…`.

- Conditions are checked when the form is submitted. Workflows that match show as **Queued** until they run.
- Formidable's queue retries a failed run after 1 minute, 5 minutes, 30 minutes, then every 2 hours, up to the number of attempts you set. The message says which attempt failed. You can still use **Run again** after the last one.
- If you uninstall Queue, Formidable's worker runs anything left waiting.
- If you switch off or delete a workflow while a run is waiting, it isn't sent.
- You can't use **Run again** on a run that's still queued.
- If a run can't be added to the queue, it runs straight away.
- Some commands in **Utilities** can also [run in the background](/docs/formidable/control-panel/utilities#running-in-the-background). They show in the log as **Command** runs, aren't retried, and aren't counted in the dashboard's workflow figures.

To see how many runs are waiting for Formidable's worker, use `formidable:workflows:work --status`.
