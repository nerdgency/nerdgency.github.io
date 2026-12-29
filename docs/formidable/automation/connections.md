---
title: Connections
description: Save the login details for other services, such as mailing lists, CRMs and CAPTCHAs.
keywords:
  - formidable
  - connections
  - mailchimp
  - hubspot
  - salesforce
  - constant contact
---

# Connections

A **connection** holds the login details for another service. Set it up once on **Formidable › Connections**, then use it on any form. You need the **Manage connections** permission.

## Services {#providers}

| Service | Used by | What you need |
| --- | --- | --- |
| Mailchimp | Workflows | API key; optional double opt-in |
| Campaign Monitor | Workflows | API key; consent to track. See [Campaign Monitor](#campaign-monitor). |
| Constant Contact | Workflows | API key, app secret, then **Connect**. See [Constant Contact](#constant-contact). |
| Dotdigital | Workflows | API user, API password, region, API version. See [Dotdigital](#dotdigital). |
| HubSpot | Workflows | A Service Key, API version. See [HubSpot](#hubspot). |
| Salesforce | Workflows | Instance URL, consumer key, consumer secret; optional API version. See [Salesforce](#salesforce). |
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

## Dotdigital {#dotdigital}

Leave **API Version** on **v3**. The list's ID goes in the workflow. Dotdigital used to call lists address books, and their IDs haven't changed.

Connections made before Formidable 1.3 stay on v2, which Dotdigital has deprecated. To move one, choose **v3** under **API Version**, save, send the form once and look at the [workflow log](/docs/formidable/automation/workflow-log). Your workflows don't need changing.

## Campaign Monitor {#campaign-monitor}

Someone who has unsubscribed is put back on the list only if they sent the form after they unsubscribed. If they left later, or it can't tell, the workflow is skipped and the [workflow log](/docs/formidable/automation/workflow-log) says why. This matters when a workflow runs late, such as after an Approve action or when you choose **Run again**.

## Salesforce {#salesforce}

You need to be a Salesforce administrator, or ask one.

1. In Salesforce Setup, open **External Client App Manager** and create an app with OAuth switched on. Give it the **Manage user data via APIs (api)** scope, and turn on **Client Credentials Flow**. Salesforce asks for a callback URL. This kind of app doesn't use it, so any `https` address will do.
2. In the app's policies, turn on **Client Credentials Flow** there too, and choose a **Run As** user. Formidable can only do what that user can do, so pick one that can create the records you want, and little else.
3. In Formidable, fill in **Instance URL**. Use your own Salesforce address, which ends in `.my.salesforce.com`.
4. Copy the app's **Consumer Key** and **Consumer Secret** into the connection. Save, then test it.

Salesforce can take a few minutes to recognise a new app.

## Constant Contact {#constant-contact}

1. Go to **My Applications** on [Constant Contact's developer site](https://app.constantcontact.com/pages/dma/portal/) and create an application. Choose **Authorization Code Flow** and **Long Lived Refresh Tokens**.
2. In Formidable, create the connection and copy the address shown under **Connect**. Add it to your application as its **Redirect URI**, exactly as it is.
3. Copy the application's **API Key** and **App Secret** into the connection, and save.
4. Press **Connect to Constant Contact**, sign in and approve it. You can then go back to the connection and test it.

You only do this once. If you change the API key or secret, press **Connect** again. If you move the site to a new address, update the Redirect URI first.

## Older Salesforce and Constant Contact connections {#access-tokens}

Before Formidable 1.3, you pasted an **Access Token** for these two. Those connections still work, but only until the token runs out, which is within a day for Constant Contact and often two hours for Salesforce. To fix one for good, follow the steps above on the connection you already have. Your workflows don't need to change.

[Health checks](/docs/formidable/control-panel/configuration#health-checks) name the connections that still use a pasted token.

## When a service fails {#when-a-provider-fails}

Formidable waits up to 8 seconds for a service to reply, so visitors aren't left waiting. If it fails, the submission is still saved. The [workflow log](/docs/formidable/automation/workflow-log) shows what was sent and what the service said. Once you've fixed the problem, choose **Run again**.

Developers can add other services. See [Custom connections](/docs/formidable/extending/custom-connections).
