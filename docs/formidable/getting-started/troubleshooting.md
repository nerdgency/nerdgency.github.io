---
title: Troubleshooting
description: What to do when a form is blank, a field is missing, a class doesn't appear, or a submission doesn't arrive.
keywords:
  - formidable
  - troubleshooting
  - debug
---

# Troubleshooting

When a form isn't set up correctly, Formidable usually shows less rather than breaking the page. That can make problems hard to spot. Start with these two checks.

## Start here

### 1. Add `debug="on"` to the tag

```ee title="templates/default_site/contact.group/index.html"
{exp:formidable:form form_handle="contact_us" debug="on"}
```

`debug=` accepts `on`, `yes`, `y`, `true` or `1`. If there's a problem, the page stops with a message:

| Message | What it means |
| --- | --- |
| The "form_id" or "form_handle" parameter is required. | The tag doesn't say which form to show. |
| No form was found with either the id or handle. | The handle is misspelled, or the form belongs to another site. |
| This form does not have any fields. | The form is empty. |

Without `debug=`, you'd see the tag's `{if no_results}` content, or nothing. Turn debugging off before the page goes live.

### 2. Read the page source

If fields don't produce any HTML, Formidable leaves a comment in the page. You don't need `debug=` for this.

```html title="In the page source"
<!-- formidable: {form_fields} is empty -- 0 field(s) reached the loop (the filter removed them all; add debug="on" for the reasons). -->
```

| The comment says | Check |
| --- | --- |
| `0 field(s) reached the loop` | `only=`, `exclude=` or `page=`. They removed every field. |
| `N field(s) reached the loop, all rendering no markup: …` | The theme parts for those fields, which are empty. The comment names the fields and the parts it looked for. |

If only some fields are missing, look for this comment:

```html title="In the page source"
<!-- formidable: no markup for phone -- check the fieldtype template chain. -->
```

## Common causes

### A field renders nothing

Each field is made from two theme parts: a **shell** (`_field`) and a **control** (`_control`). Formidable looks for one made for that fieldtype, then its fieldtype group, then the general one. It looks in your template group first, then the theme you copied, then Default.

An empty template in your group still counts as a match. Delete it to go back to the original. See [Themes](/docs/formidable/displaying-forms/themes#fields-a-shell-around-a-control).

### The whole form renders nothing

Look for a `<form>` element in the page source.

- **There's no `<form>`.** Add `debug="on"` to find out why. If that shows nothing, the page may be cached.
- **The `<form>` is empty.** Read the comment inside it.
- **The form is closed.** Forms that haven't opened, have closed, are full, or are for members only show a message instead of their fields. See [Limits and access](/docs/formidable/building-forms/forms#limits-and-access).

### A class or attribute never appears

Attributes can be set in several places. In order, from weakest to strongest, they are fieldtype group, fieldtype, site, form, field and tag. The strongest one wins, except for `class`, where they're all added together. See [Regions and attributes](/docs/formidable/displaying-forms/regions-and-attributes).

Themes can also add classes with `{field_wrapper_attributes:bag class="…"}`. These are added last, so a tag parameter can't remove them. Copy the theme part and edit it.

### A tag parameter seems to do nothing

Formidable ignores parameters it doesn't recognise. Check the spelling in the [form tag reference](/docs/formidable/reference/tags/form).

### A command in Utilities stops part-way

[Utilities](/docs/formidable/control-panel/utilities) runs commands in your browser, so a long one can hit your server's time limit. Run it from the command line instead. To recalculate a lot of submissions, you can also use the form's **Recalculate** page.

### Turnstile sometimes refuses a submission

Look in ExpressionEngine's developer log, under **Developer › Logs**. Formidable records why:

| The log says | What it means |
| --- | --- |
| `timeout-or-duplicate` | The check had expired, or had been used already. |
| `invalid-input-secret` | The secret key on the connection is wrong. |
| `invalid-input-response` | The browser sent something that isn't a valid check. This is often a bot. |

If the visitor sees "This field is required" instead, Turnstile hadn't finished, or was blocked by a browser extension.

Turnstile also writes messages to the browser's console, such as a 401 error. You can ignore those if the widget shows **Success**.

### Visitors see "Too many submissions" after sending one form

Formidable limits how many forms one IP address can send. If your site is behind Cloudflare or another proxy, ExpressionEngine may see the proxy's address instead of each visitor's, so everyone shares one limit. Open the control panel log under **Developer › Logs** and check that it lists your own IP address. If it isn't, set up your proxy in ExpressionEngine, or ask your host to pass on the visitor's address.

### Uploads arrive empty

A form with a File field needs `enctype="multipart/form-data"`. Without it, files are lost with no error. If you write your own `<form>` element, include `{form_attributes}`, which adds this for you.

### Next does nothing on a multi-page form

**Next** checks the current page first. If a required field is empty, the browser points to it and stays on the page. If the page has no buttons at all, make sure your markup includes `{page_nav}`. See [Multi-page forms](/docs/formidable/building-forms/multi-page-forms).

### The step indicator never changes

Add `data-formidable-page-step="{page_number}"` to each step.

### Add another does nothing

[Repeating sections](/docs/formidable/building-forms/repeating-sections) need `formidable.js`. Check that your page has a `<head>` for ExpressionEngine to add the script to, and that `include_js="no"` isn't set. If you wrote your own `repeat` theme part, keep `{repeat_add_attributes}` on the button, because it adds the `data-formidable-repeat-add` attribute the script looks for.

### Conditions do not work on the page

Conditions also need `formidable.js`. Check the same two things: the page has a `<head>`, and `include_js="no"` isn't set. Conditions are still checked on the server when the form is submitted.

### A submission was accepted but nothing was sent

Open **Formidable › Workflow Log**. It shows whether each workflow succeeded, failed or had nothing to do, such as when there was no recipient. Once you've fixed the problem, choose **Run again** to repeat it with the original answers. See [The workflow log](/docs/formidable/automation/workflow-log).

### An email workflow succeeded but the email never arrived

**Succeeded** means ExpressionEngine passed the email to your mail system. The log says which one: sendmail, PHP `mail()` or SMTP, as set in **Settings › Outgoing Email**. Sendmail and PHP `mail()` can accept an email and still fail to deliver it. This is common on a local computer with no mail system.

Use an SMTP server or a local mail catcher, or check your mail system's log.

### Visitors are sent to the site index after submitting

Formidable won't redirect to another site unless you allow it. Add the site to `config.php`:

```php title="system/user/config/config.php"
$config['formidable_return_hosts'] = ['checkout.example.com'];
```

## Reporting a problem

Report bugs on the [issue tracker](https://github.com/nerdgency/ee-addon-issues). Email security problems to security@nerdgency.ca instead. See [Getting help](./support.md). Include:

1. The tag, with every parameter.
2. Any `<!-- formidable: … -->` comment from the page source.
3. What `debug="on"` said, even if it said nothing.
4. Your Formidable, ExpressionEngine and PHP versions.
