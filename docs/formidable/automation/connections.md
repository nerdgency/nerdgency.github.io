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
| Campaign Monitor | Workflows | API key; consent to track |
| Constant Contact | Workflows | Access token |
| Dotdigital | Workflows | API user, API password, region |
| HubSpot | Workflows | A Service Key, API version. See [HubSpot](#hubspot). |
| Salesforce | Workflows | Instance URL, access token, API version |
| Mailjet | Workflows | API key, secret key; optional force subscribe |
| Turnstile | The Turnstile fieldtype | Site key and secret key |
| hCaptcha | The hCaptcha fieldtype | Site key and secret key |

These come with Formidable: <ProviderList />.

You can **test** a connection from the Connections screen before you use it.

## Using a connection

- **In a workflow:** choose **Send to a connection**, then pick the connection, the list or audience, and which form fields to send. See [Workflows](/docs/formidable/automation/workflows#send-to-a-connection).
- **In a CAPTCHA field:** choose the connection in the Turnstile or hCaptcha field's settings. Different forms can use different ones.

## HubSpot {#hubspot}

1. In HubSpot, open **Development › Keys › Service keys** and create a key with the `crm.objects.contacts.write` scope.
2. Paste it into the connection's **Access Token**. A token from an older private app works too.
3. Leave **API Version** on **2026-09**, and test the connection.

HubSpot stops supporting its older API, v3, in September 2027. Connections made before Formidable 1.3 stay on v3 until you change them, because the new version is stricter: if your HubSpot account makes a contact property required and the form doesn't send it, HubSpot refuses the contact.

To move an older connection:

1. Open the connection, choose **2026-09** under **API Version** and save.
2. Send the form once.
3. Look at the [workflow log](/docs/formidable/automation/workflow-log). If HubSpot refused the contact, the log says which property is missing. Add it to the workflow's field mapping, then choose **Run again**.

[Health checks](/docs/formidable/control-panel/configuration#health-checks) remind you while a connection is still on v3.

## When a service fails {#when-a-provider-fails}

Formidable waits up to 8 seconds for a service to reply, so visitors aren't left waiting. If it fails, the submission is still saved. The [workflow log](/docs/formidable/automation/workflow-log) shows what was sent and what the service said. Once you've fixed the problem, choose **Run again**.

Developers can add other services. See [Custom connections](/docs/formidable/extending/custom-connections).
