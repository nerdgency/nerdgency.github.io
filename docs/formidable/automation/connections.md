---
title: Connections
description: Save the login details for other services, such as mailing lists, CRMs, Slack, Teams and CAPTCHAs.
keywords:
  - formidable
  - connections
  - mailchimp
  - hubspot
  - salesforce
  - constant contact
  - brevo
  - activecampaign
  - slack
  - microsoft teams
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
| Brevo | Workflows | API key. See [Brevo](#brevo). |
| ActiveCampaign | Workflows | API URL and API key. See [ActiveCampaign](#activecampaign). |
| Slack | Workflows | A webhook address. See [Slack](#slack). |
| Microsoft Teams | Workflows | A webhook address. See [Microsoft Teams](#teams). |
| Google Places, Mapbox, Loqate, Canada Post AddressComplete | The Address fieldtype | A key. See [Address search](#address-search). |
| Turnstile | The Turnstile fieldtype | Site key and secret key |
| hCaptcha | The hCaptcha fieldtype | Site key and secret key |

These come with Formidable: <ProviderList />.

You can **test** a connection from the Connections screen before you use it.

## Using a connection

- **In a workflow:** choose **Send to a connection**, then pick the connection, the list or audience, and which form fields to send. Slack and Teams have a message to write instead. See [Workflows](/docs/formidable/automation/workflows#send-to-a-connection).
- **In a CAPTCHA field:** choose the connection in the Turnstile or hCaptcha field's settings. Different forms can use different ones.

- **In an Address field:** choose the connection under **Suggest addresses**. See [Suggesting addresses](/docs/formidable/building-forms/fieldtypes#address-search).

## Address search {#address-search}

These find addresses as people type one. Each needs your own account, and charges for lookups in its own way, so check its prices first. Added in 1.3.

| Service | Good for | Getting a key |
| --- | --- | --- |
| **Google Places** | Anywhere | In the Google Cloud console, switch on **Places API (New)** and make a key. |
| **Mapbox** | Anywhere | Make an access token in your Mapbox account. |
| **Loqate** | The UK, where people type a postcode and pick their house. It covers other countries too. | Make a key for Address Capture. |
| **Canada Post AddressComplete** | Canada, in English and French | Make a key in your AddressComplete account. It looks in one country at a time. |

:::caution Limit the key to your server
If you limit the key, limit it to your server's IP address, not to your website's address. Your site asks the service, not the visitor's browser.
:::

What people type is sent to the service, so mention it in your privacy policy. Google's name is shown under its suggestions, because its terms ask for that.

Pressing **Test** looks up one address, which some services count as a search.

## HubSpot {#hubspot}

1. In HubSpot, open **Development › Keys › Service keys** and create a key with the `crm.objects.contacts.write` scope.
2. Paste it into the connection's **Access token**. A token from an older private app works too.
3. Leave **API version** on **2026-09**, and test the connection.

HubSpot stops supporting its older API, v3, in September 2027. Connections made before Formidable 1.3 stay on v3 until you change them, because the new version is stricter: if your HubSpot account makes a contact property required and the form doesn't send it, HubSpot refuses the contact.

To move an older connection:

1. Open the connection, choose **2026-09** under **API version** and save.
2. Send the form once.
3. Look at the [workflow log](/docs/formidable/automation/workflow-log). If HubSpot refused the contact, the log says which property is missing. Add it to the workflow's field mapping, then choose **Run again**.

[Health checks](/docs/formidable/control-panel/configuration#health-checks) remind you while a connection is still on v3.

## Dotdigital {#dotdigital}

Leave **API version** on **v3**. The list's ID goes in the workflow. Dotdigital used to call lists address books, and their IDs haven't changed.

Connections made before Formidable 1.3 stay on v2, which Dotdigital has deprecated. To move one, choose **v3** under **API version**, save, send the form once and look at the [workflow log](/docs/formidable/automation/workflow-log). Your workflows don't need changing.

## Campaign Monitor {#campaign-monitor}

Someone who has unsubscribed is put back on the list only if they sent the form after they unsubscribed. If they left later, or it can't tell, the workflow is skipped and the [workflow log](/docs/formidable/automation/workflow-log) says why. This matters when a workflow runs late, such as after an Approve action or when you choose **Run again**.

## Brevo {#brevo}

In Brevo, open **Settings › SMTP & API › API Keys** and create a key. If your account only accepts known IP addresses, add your server's there too, or Brevo refuses the request.

- The list is optional. Without one, the contact is saved and isn't on any list. To use several, type their IDs with commas between them.
- Anything other than a name, email or phone number goes into a contact attribute, which has to exist in Brevo already.
- Brevo only takes phone numbers with their country code. Turn on **International numbers** on the Telephone field.
- Someone who has unsubscribed in Brevo stays unsubscribed.

## ActiveCampaign {#activecampaign}

In ActiveCampaign, open **Settings › Developer** and copy the **URL** and **Key** into the connection.

- The list is optional here too.
- Custom fields are sent by ID, so pick them from the menu in the workflow's field mapping.
- Someone who has left the list is put back only if they sent the form after they left. Otherwise the contact is updated and the [workflow log](/docs/formidable/automation/workflow-log) says why they weren't added.
- Adding someone to a list takes three requests, one after another. If your form feels slow to send, turn on the [background queue](/docs/formidable/automation/workflow-log#the-workflow-queue).

## Slack {#slack}

1. Go to [api.slack.com/apps](https://api.slack.com/apps) and create an app for your workspace.
2. Open **Incoming Webhooks** and switch it on.
3. Choose **Add New Webhook to Workspace**, and pick the channel.
4. Copy the address into the connection's **Webhook address**, save, and test it. The test doesn't post anything.

Each address posts in one channel. For another channel, add another webhook and make a connection for it.

## Microsoft Teams {#teams}

1. In Teams, open the menu beside the channel and choose **Workflows**.
2. Pick the template that posts to a channel when a webhook request is received, and follow its steps.
3. Copy the address it gives you into the connection's **Webhook address**, and save.
4. Send the form once. Teams can't be tested without posting.

Teams accepts a message before it posts it, so the workflow log can say it worked when nothing appears. If that happens, look at the workflow's run history in Teams.

Addresses from the older Office 365 connectors don't work, because Microsoft has turned those off.

:::caution
Anyone who has a Slack or Teams webhook address can post with it. Formidable keeps it encrypted and leaves it out of the workflow log. If it gets out, delete the webhook and make a new one.
:::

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
3. Copy the application's **API key** and **App Secret** into the connection, and save.
4. Press **Connect to Constant Contact**, sign in and approve it. You can then go back to the connection and test it.

You only do this once. If you change the API key or secret, press **Connect** again. If you move the site to a new address, update the Redirect URI first.

## Older Salesforce and Constant Contact connections {#access-tokens}

Before Formidable 1.3, you pasted an **Access token** for these two. Those connections still work, but only until the token runs out, which is within a day for Constant Contact and often two hours for Salesforce. To fix one for good, follow the steps above on the connection you already have. Your workflows don't need to change.

[Health checks](/docs/formidable/control-panel/configuration#health-checks) name the connections that still use a pasted token.

## When a service fails {#when-a-provider-fails}

Formidable waits up to 8 seconds for a service to reply, so visitors aren't left waiting. If it fails, the submission is still saved. The [workflow log](/docs/formidable/automation/workflow-log) shows what was sent and what the service said. Once you've fixed the problem, choose **Run again**.

Developers can add other services. See [Custom connections](/docs/formidable/extending/custom-connections).
