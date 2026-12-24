---
title: Sealed forms
sidebar_label: Sealed forms
description: Seal a form's encrypted answers to a public key, so that only the holder of the private key can read them and the site itself can't.
---

# Sealed forms

## Introduction

An encrypted field's answers are unreadable in the database, but the site has the key and decrypts them for anyone allowed to see them. A **sealed** form goes further. The site has a public key, which can only seal. You keep the private key, which is the only thing that opens. Someone who copies the database, a backup or the site's configuration can't read the answers.

:::danger Keep the private key safe
If you lose it, nobody can recover the answers sealed to it: not you, not your host, not Nerdgency. Keep a copy somewhere other than the site, such as a password manager.
:::

## Setting it up

1. Turn on [Encrypt Stored Value](/docs/formidable/building-forms/fields#encryption) for each field you want sealed. Only encrypted fields are.
2. On the form's **General** tab, under **Sealing Key**, choose **Create a key pair**, then **Download private key**.
3. Save the form.

New submissions are sealed from then on. The key is made in your browser and the private half is never sent to the site.

Choose **Use a key I have** to paste a public key, for example to use one key for several forms. It has to be a P-256 key.

To seal answers the form already has, run **Utilities › Seal existing answers**, or `formidable:answers:seal`. It counts them first, and seals them when you confirm. Copies made before then stay readable: workflow log entries, submission activity, submission names, exports, emails and backups.

## Reading the answers

- **One submission:** open it, choose your key file under **Open sealed answers**, and choose **Open**. The answers appear in place, in your browser only, until you leave the page.
- **Many:** [export](/docs/formidable/submissions/managing-submissions#export) the submissions as CSV or JSON. Then use **Open a sealed export** at the bottom of **Formidable › Utilities**, which gives you a readable copy. That copy isn't protected, so delete it when you're done.

Both need the **View encrypted answers** [permission](/docs/formidable/control-panel/permissions), and a secure (https) control panel. Templates and emails show "sealed" in place of the answer, and the API returns the sealed text.

## What changes on a sealed form

The site can't read the sealed answers, so:

- Emails, webhooks and connections get the word "sealed" in their place. An address in a sealed field can't be emailed, so leave the field a confirmation goes to unsealed.
- Workflow conditions can only tell whether they were answered.
- Submissions with sealed answers can't be edited on the front end. In the control panel, the other answers still can be. A repeating section with a sealed field is read-only.
- They can't be found by address with the [one person's data](/docs/formidable/submissions/managing-submissions#one-persons-data) commands.
- A computed field that uses one keeps the value it had when the form was sent, and that value isn't sealed.

[Drafts](/docs/formidable/submissions/save-and-resume) are encrypted but not sealed until they're sent, because the visitor has to be able to come back to them.

## Changing or removing the key

Create a new key pair and save, and new answers are sealed to it. Older ones still need the old private key, so keep both. Each key has an ID, shown in the form's setting and in the key file's name.

**Stop sealing** goes back to ordinary encryption for new answers. Those already sealed stay sealed.

## What it doesn't protect

- The site sees an answer while it's being submitted. Sealing protects what's stored afterwards.
- The page that opens answers comes from the site. If someone has taken control of the site itself, don't use your private key there.
- Uploaded files, signatures, choices and fields without **Encrypt Stored Value** aren't sealed. Uploads can be [encrypted](/docs/formidable/building-forms/fields#encrypted-uploads), which the site can undo.
- It hides answers, but doesn't prove who wrote them.
