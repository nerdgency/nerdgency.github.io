---
title: Connections
description: Save the login details for other services, such as mailing lists, CRMs and CAPTCHAs.
keywords:
  - formidable
  - connections
  - mailchimp
  - hubspot
  - salesforce
---

# Connections

A **connection** holds the login details for another service. Set it up once on **Formidable › Connections**, then use it on any form. You need the **Manage connections** permission.

## Services {#providers}

| Service | Used by | What you need |
| --- | --- | --- |
| Mailchimp | Workflows | API key; optional double opt-in |
| Campaign Monitor | Workflows | API key; consent to track. See [Campaign Monitor](#campaign-monitor). |
| Constant Contact | Workflows | Access token |
| Dotdigital | Workflows | API user, API password, region |
| HubSpot | Workflows | Access token |
| Salesforce | Workflows | Instance URL, access token, API version |
| Mailjet | Workflows | API key, secret key; optional force subscribe |
| Turnstile | The Turnstile fieldtype | Site key and secret key |
| hCaptcha | The hCaptcha fieldtype | Site key and secret key |

These come with Formidable: <ProviderList />.

You can **test** a connection from the Connections screen before you use it.

## Using a connection

- **In a workflow:** choose **Send to a connection**, then pick the connection, the list or audience, and which form fields to send. See [Workflows](/docs/formidable/automation/workflows#send-to-a-connection).
- **In a CAPTCHA field:** choose the connection in the Turnstile or hCaptcha field's settings. Different forms can use different ones.

## Campaign Monitor {#campaign-monitor}

Someone who has unsubscribed is put back on the list only if they sent the form after they unsubscribed. If they left later, or it can't tell, the workflow is skipped and the [workflow log](/docs/formidable/automation/workflow-log) says why. This matters when a workflow runs late, such as after an Approve action or when you choose **Run again**.

## When a service fails {#when-a-provider-fails}

Formidable waits up to 8 seconds for a service to reply, so visitors aren't left waiting. If it fails, the submission is still saved. The [workflow log](/docs/formidable/automation/workflow-log) shows what was sent and what the service said. Once you've fixed the problem, choose **Run again**.

Developers can add other services. See [Custom connections](/docs/formidable/extending/custom-connections).
