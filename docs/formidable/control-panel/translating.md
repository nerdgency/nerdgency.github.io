---
title: Translating Formidable
description: Use Formidable in another language, or change its wording, with ExpressionEngine language files.
keywords:
  - formidable
  - translate
  - language
  - wording
---

# Translating Formidable

You can translate everything Formidable says, or just change the wording you don't like. That covers the control panel, buttons and error messages on forms, emails, lists such as countries, and blueprints. Added in 1.3.

Formidable comes in English.

## Add a language

1. Set up the language in ExpressionEngine first. See [ExpressionEngine's docs](https://docs.expressionengine.com/latest/localization/languages.html).
2. Copy the files from `system/user/addons/formidable/language/english/` to `system/user/language/french/`, using your language's name.
3. Translate the text on the right of each `=>`. Leave the part on the left alone.

| File | What's in it |
| --- | --- |
| `formidable_lang.php` | The control panel, forms, errors, emails and commands |
| `formidable_lists_lang.php` | The [built-in lists](/docs/formidable/building-forms/fieldtypes#where-choices-come-from) |
| `formidable_blueprints_lang.php` | The questions and messages in [blueprints](/docs/formidable/building-forms/blueprints) |

You don't have to translate every line. Any you leave out are shown in English, so your files keep working after an update that adds more.

Keep these as they are:

- `%s`, `%d` and `%1$s`, which are filled in with a name or a number;
- words in braces, such as `{form_name}`;
- HTML tags.

Updating Formidable doesn't touch files in `system/user/language`.

## Change some wording

Make a file with only the lines you want to change. This works in English too:

```php title="system/user/language/english/formidable_lang.php"
<?php

$lang = [
    'form.success_message' => 'Thanks! We’ll be in touch.',
    'file.too_large' => 'Please choose a file under %d KB.',
];
```

## Which language is used

ExpressionEngine decides, the same way it does for everything else: the member's own language if they're logged in, then the visitor's `language` cookie, then your site's default.

## In your own templates

A theme part or an email can use any line from `formidable_lang.php`:

```html
<p>{lang:signature.missing}</p>
```

## What isn't translated

- **Your own words.** Questions, choices, instructions and messages you've typed show as you typed them, whatever the visitor's language is. If your site has more than one language, make a form for each.
- **Answers.** A choice's value, and the answers kept by [Consent](/docs/formidable/building-forms/fieldtypes#consent) and Matrix fields, stay as they were when the field was made. New fields start with the words of the language you're using.
- **What's already saved,** such as old messages in the workflow log.
- **Messages for developers,** such as those in the Developer Log.
