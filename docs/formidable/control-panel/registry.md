---
title: Registry
description: Manage the fieldtypes, validation rules, lists, attributes and themes that all your forms share.
keywords:
  - formidable
  - registry
  - fieldtypes
  - validation rules
  - lists
---

# Registry

**Formidable › Registry** holds the things all your forms share. Most sites never need to change them. You need the **Manage registry** permission.

:::caution Changes affect every form
Test your forms after changing anything here.
:::

## Fieldtypes

These are the kinds of field in the builder, with how many fields use each. Click one to edit it.

- **Manage** lists them all. You can rename a fieldtype, or change its defaults, settings and HTML.
- **New** adds one. If it needs its own behaviour, you'll also need a PHP class. See [Custom fieldtypes](/docs/formidable/extending/custom-fieldtypes).
- **Groups** changes how they're grouped and ordered in the builder.

## Validation rules

These are the checks you can add to a field, such as a minimum length. You can add any of ExpressionEngine's rules. See [Validation](/docs/formidable/building-forms/validation).

## Lists

A list is a set of choices that several forms can use. Change it here and every form is updated. You can see the built-in lists, such as countries and months, but not change them. See [Where choices come from](/docs/formidable/building-forms/fieldtypes#where-choices-come-from).

## Attributes

These are the HTML attributes suggested under **Classes and attributes**. See [Regions and attributes](/docs/formidable/displaying-forms/regions-and-attributes).

## Themes

**Manage** opens [Themes](/docs/formidable/displaying-forms/themes). **Site settings** opens [Configuration](./configuration.md), where you choose the site's theme.
