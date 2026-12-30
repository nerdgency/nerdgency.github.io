---
title: Sealed forms
sidebar_label: Sealed forms
description: Encrypt a form's answers so that only someone with the private key can read them. The site can't.
---

# Sealed forms

When you encrypt a field, your site can still read the answers, because it has the key. With a **sealed form**, it can't. The site has a public key that can only lock answers. You keep the private key, which is the only way to open them. A stolen copy of your database, backups or configuration is no use without it.

:::danger Keep the private key safe
If you lose it, the answers can't be recovered by you, your host or Nerdgency. Keep a copy away from the site, such as in a password manager.
:::

## Setting it up

1. Turn on [Encrypt Stored Value](/docs/formidable/building-forms/fields#encryption) for each field you want to seal.
2. On the form's **Settings** tab, open **What's kept**. Under **Sealing key**, choose **Make a pair of keys**, then **Download private key**.
3. Save the form.

New submissions are now sealed. The private key is made in your browser and never sent to the site.

To use the same key for several forms, choose **Use a key I have** and paste the public key. It has to be a P-256 key.

To seal the answers you already have, run **Utilities › Seal the answers you already have** or `formidable:answers:seal`. You'll see how many there are before you confirm. This doesn't seal copies of them in the workflow log, submission activity, submission names, exports, emails or backups.

## Reading the answers

- **One submission:** open it, choose your key file under **Open sealed answers**, and choose **Open**. The answers show in your browser until you leave the page.
- **Several:** [export](/docs/formidable/submissions/managing-submissions#export) them as CSV or JSON. Then use **Open a sealed export** at the bottom of **Formidable › Utilities** to get a readable copy. Delete it when you're done, because it isn't protected.

You need the **View encrypted answers** [permission](/docs/formidable/control-panel/permissions), and your control panel has to use https.

## What changes on a sealed form

- Emails, webhooks, connections and templates show "sealed" instead of the answer. The API returns the sealed text.
- Workflows can't send email to a sealed address. Don't seal the field that a confirmation goes to.
- Conditions on workflows can only check whether there's an answer.
- Visitors can't edit submissions with sealed answers. You can still edit the other answers in the control panel, but not a repeating section that has a sealed field.
- The [one person's data](/docs/formidable/submissions/managing-submissions#one-persons-data) commands can't find a sealed email address.
- A Computed field that uses a sealed answer keeps the result from when the form was sent. The result isn't sealed.
- [Drafts](/docs/formidable/submissions/save-and-resume) are encrypted, but not sealed until they're submitted.

## Changing or removing the key

Create a new key pair and save the form. New answers use the new key. Keep the old private key as well, because older answers still need it. Each key has an ID, shown in the form's settings and in the name of the key file.

**Stop sealing** goes back to normal encryption for new answers. Older ones stay sealed.

## What it doesn't protect

- Your site can see an answer while it's being submitted.
- The page that opens answers comes from your site. If you think the site has been hacked, don't use your private key there.
- Files, signatures, choices and fields without **Encrypt answers** aren't sealed. You can [encrypt uploads](/docs/formidable/building-forms/fields#encrypted-uploads), but the site can read those.
- It doesn't prove who wrote an answer.
