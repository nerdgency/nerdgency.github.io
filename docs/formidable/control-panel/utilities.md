---
title: Utilities
description: Manage API keys and run Formidable's commands from the control panel.
keywords:
  - formidable
  - utilities
  - api keys
  - commands
---

# Utilities

On **Formidable › Utilities** you can manage keys for the [JSON API](/docs/formidable/headless/json-api) and run Formidable's commands without using the command line. You need the **Manage API keys** permission for the keys, and **Run commands** for the commands.

<Screenshot
  img={require('@site/static/img/screenshots/formidable/utilities.png')}
  alt="The Utilities page: API keys, then the commands in groups"
  caption="Formidable › Utilities"
  captured="ExpressionEngine 7.5.26, demo data"
/>

## API keys

The **API Keys** card lists your newest keys, with what each can do, which forms it can use and when it was last used.

- **New key** creates a key. You only see it **once**, when you save. If you lose it, create a new one.
- **Manage** lists every key. You can edit them, switch them off or delete them.
- **API settings** opens the API settings in **Configuration**. You need **Manage registry** for this.

Your site's own pages don't need a key. See [Who may call it](/docs/formidable/headless/json-api#who-may-call-it).

## Commands

These do the same as the [command-line commands](/docs/formidable/reference/command-line):

| Section | Command | Command line |
| --- | --- | --- |
| **Forms** | List every form | `formidable:forms` |
| | Check forms that come from templates | `formidable:capture-status` |
| | Check accessibility | `formidable:accessibility` |
| | Recalculate computed fields | `formidable:recalculate` |
| | Export a form | `formidable:form:export` |
| | Import a form | `formidable:form:import` |
| **Submissions and drafts** | List the latest submissions | `formidable:submissions` |
| | Delete old drafts | `formidable:drafts:prune` |
| | Send draft reminders | `formidable:drafts:remind` |
| | Number older submissions | `formidable:references:give` |
| | Update how answers are encrypted | `formidable:seal-encrypted` |
| **Privacy** | Find one person's submissions | `formidable:person:find` |
| | Export one person's submissions | `formidable:person:export` |
| | Erase one person's submissions | `formidable:person:erase` |
| | Delete old submissions | `formidable:submissions:prune` |
| | Encrypt existing files | `formidable:files:encrypt` |
| | Seal the answers you already have | `formidable:answers:seal` |
| **Workflows** | Run waiting workflows | `formidable:workflows:work` |
| | Test connections | `formidable:connections:test` |
| **Themes** | See where theme parts come from | `formidable:theme:status` |
| | Copy a theme into a template group | `formidable:theme:copy` |
| | Write classes for a CSS build | `formidable:theme:classes` |
| **Registry** | Add missing fieldtypes | `formidable:sync-fieldtypes` |
| | Move to a new encryption key | `formidable:rotate-key` |

Click a command to open it, fill in its options and choose **Run**. The output shows at the top of the page. Each one also shows the command-line version, in case you want to run it from cron, and the permissions it needs.

- Commands that change something ask you to confirm first.
- On a large site, a long command may run out of time in the browser. Run it in the background or from the command line. For computed fields, you can also use the form's **Recalculate** page.

### Running in the background

If the [workflow queue](/docs/formidable/automation/workflow-log#the-workflow-queue) is on, you'll also see **Run in the background** on these commands:

- Recalculate computed fields
- Delete old drafts
- Send draft reminders
- Update how answers are encrypted
- Delete old submissions
- Encrypt existing files
- Move to a new encryption key

You get a link to the run in the [workflow log](/docs/formidable/automation/workflow-log), where you can see its options, who started it and its output. If it fails, it isn't retried. Fix the problem and run it again.

### Who can run what {#who-may-run-what}

You need **Run commands**, and the permission for what the command does:

| Commands | You also need |
| --- | --- |
| List every form, Check forms that come from templates, Check accessibility, Export a form, Import a form, Run waiting workflows | Manage forms |
| List the latest submissions | View submissions |
| Recalculate, Delete old drafts, Send draft reminders, Number older submissions, Update how answers are encrypted, Delete old submissions, Encrypt existing files | Manage submissions |
| Find, Export or Erase one person's submissions, Seal the answers you already have | Manage submissions and View encrypted answers |
| Test connections | Manage connections |
| See where theme parts come from, Add missing fieldtypes, Move to a new encryption key | Manage registry |
| Copy a theme, Write classes for a CSS build | Manage registry, and ExpressionEngine's template permissions |

You only see the commands you can run.
