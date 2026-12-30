---
title: Permissions
description: What each permission allows, and how to give it to a role.
keywords:
  - formidable
  - permissions
  - roles
---

# Permissions

## Introduction

Super Admins can do everything in Formidable. Other roles can't do anything until you give them permission.

## The permissions

| Permission | What it allows |
| --- | --- |
| **Manage forms** | Create and edit forms, fields, statuses and workflows. To delete a form that has submissions, you also need **Manage submissions**. |
| **View submissions** | Read submissions. |
| **Manage submissions** | Add, edit, delete and export submissions. |
| **Manage registry** | Edit fieldtypes, rules, lists, attributes, themes and the site's configuration. |
| **Manage connections** | Create and edit connections to other services. |
| **View workflow log** | Read the workflow log, including the answers in it. To run a workflow again, you also need **Manage forms**. |
| **Manage API keys** | Create, change and delete [JSON API](/docs/formidable/headless/json-api) keys in **Utilities**. |
| **Manage submission actions** | Create and change [submission actions](/docs/formidable/submissions/submission-actions). To use one, you need **Manage submissions**. |
| **Set up entry workflows** | Create and change workflows that [make channel entries](/docs/formidable/automation/channel-entries). You also need **Manage forms**. These workflows can post to any channel, including ones the member can't. Added in 1.3. |
| **Set up member workflows** | Create and change workflows that [make or change members](/docs/formidable/automation/members). You also need **Manage forms**. Only a Super Admin can choose a role that can use the control panel. Added in 1.3. |
| **View encrypted answers** | Read encrypted answers in the control panel, exports and the [JSON API](/docs/formidable/headless/json-api). Without it, those answers are hidden, workflow runs for those forms don't show their details, and previews use sample answers. |
| **View access log** | See who has opened or exported [encrypted answers](/docs/formidable/submissions/spam-and-security#the-access-log). |
| **Run commands** | Run commands from [Utilities](/docs/formidable/control-panel/utilities). Each command also needs the permission for what it changes. |

## Giving permissions {#granting-permissions}

Open **Formidable › Permissions** and tick the roles for each permission. Only Super Admins can do this. If you run several sites, set them for each one.

The role also needs ExpressionEngine's own permission to use add-ons.

When you update to 1.2, every role with **View submissions** or **Manage submissions** is given **View encrypted answers**. Roles you create later don't have it.

<Screenshot
  img={require('@site/static/img/screenshots/formidable/permissions.png')}
  alt="The Permissions screen, with each of Formidable's permissions and the roles that hold it"
  caption="Formidable › Permissions"
  captured="ExpressionEngine 7.5.27, demo data"
/>

## What members see

Members only see the screens they can use:

| Sidebar | Items | Needs |
| --- | --- | --- |
| (top) | Dashboard | any Formidable permission |
| | Forms, Field Library | Manage forms |
| **Automation** | Connections | Manage connections |
| | Workflow Log | View workflow log |
| **Design** | Themes, Registry | Manage registry |
| **Settings** | Configuration | Manage registry |
| | Permissions | Super Admin |
| | Access Log | View access log |
| | Utilities | Manage API keys or Run commands |

The [dashboard](/docs/formidable/control-panel/dashboard) and the Jump Menu work the same way.

## Outside the control panel

- **`{exp:formidable:submissions}`** doesn't check these permissions. Restrict who can see the page, and use `member_id=` to show a member only their own submissions. See [the submissions tag](/docs/formidable/reference/tags/submissions#the-tag-trusts-your-template).
- **The JSON API** lets a logged-in member read submissions if they have **View submissions**. If you turn on **Configuration › API › Members can read their own submissions**, any member can read their own.
- **`{exp:formidable:capture}`** only creates or changes forms for a logged-in Super Admin, unless `$config['formidable_capture_public']` is on. Everyone else just sees the form.
