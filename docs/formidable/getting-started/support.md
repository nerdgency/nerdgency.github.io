---
title: Getting help
description: How to report a bug, ask for a feature or fieldtype, and report a security problem privately.
keywords:
  - formidable
  - support
  - issues
  - bug report
  - feature request
  - security
---

# Getting help

Report bugs and suggest features on [GitHub](https://github.com/nerdgency/ee-addon-issues). Nerdgency's other add-ons use the same tracker, and Formidable's issues are labelled `formidable`. The **Support** card on Formidable's dashboard links to it.

**Don't report security problems there.** [Email them](#reporting-a-security-vulnerability) instead.

## Before you report

1. Check [Troubleshooting](./troubleshooting.md). Adding `debug="on"` to the tag often shows what's wrong.
2. Update to the latest 1.x release. The [changelog](/docs/formidable/prologue/changelog) lists what's been fixed.
3. [Search the existing issues](https://github.com/nerdgency/ee-addon-issues/issues?q=is%3Aissue+label%3Aformidable). If yours is there, add a 👍 or a comment instead of a new issue. Votes help us decide what to do first.

## Reporting a bug

[Open a bug report](https://github.com/nerdgency/ee-addon-issues/issues/new?template=formidable-bug-report.yml) and include:

1. Your Formidable, ExpressionEngine and PHP versions. Formidable's is at the bottom of its dashboard.
2. The steps that cause the problem.
3. What you expected, and what happened.
4. The template tag with every parameter, if the problem is on your site's pages.
5. Any messages: what `debug="on"` said, `<!-- formidable: … -->` comments in the page source, and entries in the **Developer Log** (**Tools › Logs › Developer**) or **Workflow Log**.
6. Screenshots, if they help.

:::warning Leave out anything private
Issues are public. Don't include real submissions, API keys, passwords, connection details or your `config.php`. Use made-up values. If the problem only happens with real data, say so and we'll arrange a private way to look at it.
:::

## Requesting a feature

[Open a feature request](https://github.com/nerdgency/ee-addon-issues/issues/new?template=formidable-feature-request.yml). Tell us what the form is for, what you tried and where you got stuck. That helps more than a suggested solution on its own.

## Requesting a fieldtype

Tell us:

- what visitors would see and do;
- what should be saved, and how it should look in the control panel, exports, emails and the API;
- any service it needs, such as an address lookup;
- an example on another site, if you have one.

You can also build your own. See [Custom fieldtypes](/docs/formidable/extending/custom-fieldtypes).

## Reporting a security vulnerability

If you find a security problem in Formidable, email [security@nerdgency.ca](mailto:security@nerdgency.ca). Please don't share it publicly until a fix is released.

Include:

1. What the problem is and what someone could do with it.
2. The steps to reproduce it, with the form or settings involved.
3. The Formidable, ExpressionEngine and PHP versions you tested.
4. Anything that limits it, such as a setting that has to be on or a permission that's needed.

We'll confirm that we got your report and keep you updated. Once we've confirmed the problem, we'll release a fix as soon as we can and mention it in the release notes. We're happy to credit you. Tell us the name to use, or that you'd rather stay anonymous.

Only test on your own sites, or ones you have permission to test.
