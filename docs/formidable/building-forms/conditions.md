---
title: Conditions
description: Show, hide or require fields, skip pages and hide sections based on other answers.
keywords:
  - formidable
  - conditional logic
  - conditions
---

# Conditions

A condition is a rule based on other answers, such as "**Country** is any of Canada, United States" or "**Age** is less than 18". You can use conditions to:

- show, hide or require a field;
- skip a page or hide a section;
- decide whether a workflow runs;
- filter submissions and other lists in the control panel.

## Fields

**When it's asked**, on a field's **Rules** tab, has two parts:

- **Show if** or **Hide if** decides when the field appears. While it's hidden, its answer isn't checked and is saved as blank.
- **Require if** makes the field required when its rules are met.

Join rules with **and** or **or**, and group them if you need to.

## Pages and sections

A page's conditions can use fields on earlier pages. A section's conditions can use fields on earlier pages, or in earlier sections of the same page. The builder only offers those fields.

**Next**, **Back** and the step indicator all pass over a skipped page. Its answers are saved as blank. If the last page is skipped, the page before it shows **Submit**.

## Operators

The options depend on the kind of field:

| The field is | Operators |
| --- | --- |
| Text | equals, not equals, contains, does not contain, starts with, ends with, is empty, is not empty |
| A number (Number, Range, or a field saved as a number) | equals, not equals, greater than, greater than or equal, less than, less than or equal, between |
| A date (Dates & Times fieldtypes) | on, not on, after, on or after, before, on or before, between |
| True or false (a field cast to true/false) | is, is not |
| Has choices (Select, Radio Buttons, Checkboxes, …) | is any of, is none of |

- Dates are compared by day. "On or after the 3rd" includes 3 pm on the 3rd.
- **Between** takes two numbers or two dates, and includes both.
- A **Computed** field is compared as a number, date or text, depending on what it calculates.
- For fields with several answers, such as Checkboxes, "is any of" looks at each answer. When you filter **Submissions**, these fields use "contains" instead.

## Repeating sections

Inside a [repeating section](/docs/formidable/building-forms/repeating-sections), a condition uses the answers from the same row. "Show *School* when *Age* is under 18" is decided separately for each row.

From outside the section, a condition looks at all the rows:

- "Is" conditions are met if **any** row matches. "*Age* is under 18" is met if anyone listed is under 18.
- "Is not" conditions are met if **no** row matches. "*Name* is not *Smith*" is met if nobody is called Smith.
- **is empty** is met if **every** row is empty.

Page, section and workflow conditions work the same way.

## Where conditions run

Conditions run in the browser, so fields appear and disappear as the visitor types. They're checked again on the server when the form is submitted, so visitors can't get around them.

If they don't respond on the page, see [Troubleshooting](/docs/formidable/getting-started/troubleshooting#conditions-do-not-work-on-the-page).
