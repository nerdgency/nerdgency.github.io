/**
 * Formidable beside the other two form add-ons for ExpressionEngine 7, for
 * the table on the product page (src/components/Marketing/Comparison.jsx).
 *
 * KEEP IT FAIR. A cell is [answer, note]:
 *   yes      it does this
 *   partly   it does some of this; the note says what
 *   no       it doesn't, and we know that
 *   unknown  we couldn't find it in the vendor's docs. Never "no" for
 *            someone else's product unless they say so themselves.
 *   text     a fact rather than an answer (a price, a number)
 *
 * Checked against the sources below on the date in `checked`. Check them
 * again, and change the date, whenever this file changes. Formidable's
 * counts come from formidable-source.json, so they follow the add-on.
 */
import source from './formidable-source.json';
import {store} from './store';

const D = '/docs/formidable';

export const counts = {
  fieldtypes: source.fieldtypes.length,
  hooks: source.hooks.length,
  commands: source.commands.length,
};

export const checked = '30 December 2026';

export const products = [
  {key: 'formidable', name: 'Formidable', by: 'Nerdgency', version: '1.3'},
  {key: 'freeform', name: 'Freeform', by: 'Solspace', version: '3.3', url: 'https://docs.solspace.com/expressionengine/freeform/v3/'},
  {key: 'forms', name: 'Forms', by: 'EEHarbor', version: '6.0', url: 'https://eeharbor.com/forms'},
];

const yes = (note) => ['yes', note];
const partly = (note) => ['partly', note];
const no = (note) => ['no', note];
const unknown = (note) => ['unknown', note];
const text = (note) => ['text', note];

/** Each row: what it is, Formidable, Freeform, Forms, and Formidable's docs for it. */
export const groups = [
  {
    title: 'The basics',
    rows: [
      ['Price for one site', text(store.formidable.price), text('$149.95'), text('$55')],
      ['A year of updates after that', text('$25'), text('$79.95'), unknown()],
      ['First released', text('October 2026'), text('2017'), text('2012 or earlier')],
      ['ExpressionEngine', text('7.5 or later'), text('7'), text('3 to 7')],
      ['PHP', text('8.2 or later'), text('8.0 to 8.3'), unknown('Its changelog mentions 8.4')],
    ],
  },
  {
    title: 'Building forms',
    rows: [
      ['Drag-and-drop builder', yes(), yes(), yes(), `${D}/building-forms/forms`],
      ['Kinds of field', text(String(counts.fieldtypes)), text('20'), text('28'), `${D}/building-forms/fieldtypes`],
      ['Multi-page forms', yes(), yes(), yes(), `${D}/building-forms/multi-page-forms`],
      ['Pages without JavaScript', no('Shows every page at once'), yes('If you turn off its JavaScript honeypot'), unknown(), `${D}/building-forms/multi-page-forms`],
      ['Show or hide by an answer', yes('Fields, sections and pages'), unknown(), yes('Fields'), `${D}/building-forms/conditions`],
      ['Rows people can add', yes('Nearly any field, files too'), partly('A table of text, menus and checkboxes'), unknown(), `${D}/building-forms/repeating-sections`],
      ['Calculations', yes(), unknown(), partly('Order totals'), `${D}/building-forms/computed-fields`],
      ['Signatures', yes(), unknown(), unknown(), `${D}/building-forms/fieldtypes#signature`],
      ['Choices from entries, members and categories', yes(), yes(), yes(), `${D}/building-forms/fieldtypes`],
      ['Make a form while editing an entry', no('Choose one you\'ve made'), no('Choose one you\'ve made'), yes(), `${D}/displaying-forms/forms-in-entries`],
    ],
  },
  {
    title: 'On your site',
    rows: [
      ['Your own markup', yes(), yes(), partly('Your CSS, and a loop of its fields'), `${D}/displaying-forms/rendering`],
      ['Use a form you\'ve already written in HTML', yes(), unknown(), unknown(), `${D}/displaying-forms/capturing-forms`],
      ['Send without reloading the page', yes('With your own script'), partly('With your own script, on one-page forms'), unknown(), `${D}/headless/headless-forms`],
      ['Save it and finish later', yes(), unknown('Unfinished forms are kept for three hours'), unknown(), `${D}/submissions/save-and-resume`],
      ['Change it after sending', yes(), yes(), yes(), `${D}/submissions/front-end-editing`],
      ['Take payments', no(), unknown(), yes('Stripe, Authorize.net and others')],
    ],
  },
  {
    title: 'Submissions',
    rows: [
      ['Statuses', yes(), yes(), partly('Read or unread'), `${D}/submissions/managing-submissions`],
      ['Export', yes('CSV, JSON, XML and text'), yes('CSV, JSON, XML and text'), yes('Excel and CSV'), `${D}/submissions/managing-submissions`],
      ['PDF of a submission', partly('Print it, then save as PDF'), unknown(), yes(), `${D}/submissions/managing-submissions`],
      ['Reports', yes(), unknown(), unknown(), `${D}/submissions/managing-submissions#reports`],
      ['Encrypted answers', yes('Most fields, and uploads'), unknown(), yes('Text fields'), `${D}/building-forms/fields#encryption`],
      ['Delete old ones automatically', yes(), unknown('Its GDPR guide has you delete them yourself'), unknown(), `${D}/submissions/managing-submissions#deleting-old-submissions`],
    ],
  },
  {
    title: 'After it\'s sent',
    rows: [
      ['Visitors choose who gets the email', yes(), yes(), yes(), `${D}/automation/email-notifications`],
      ['Emails only sent when an answer matches', yes(), unknown(), unknown(), `${D}/automation/workflows`],
      ['Text messages', no(), unknown(), yes('Twilio or Nexmo, in beta')],
      ['Mailing lists', yes('Mailchimp, Campaign Monitor, Constant Contact, Dotdigital, Mailjet, Brevo and ActiveCampaign'), yes('Mailchimp, Campaign Monitor, Constant Contact and dotmailer'), yes('Mailchimp, Campaign Monitor and Constant Contact'), `${D}/automation/connections`],
      ['CRMs', partly('HubSpot and Salesforce'), yes('HubSpot, Salesforce, Pipedrive, Insightly and SharpSpring'), unknown(), `${D}/automation/connections`],
      ['Webhooks', yes('Signed'), unknown(), partly('Can post to another address'), `${D}/automation/workflows`],
      ['Make channel entries and members', yes(), unknown(), unknown(), `${D}/automation/channel-entries`],
      ['A log of what was sent, to run again', yes(), unknown(), unknown(), `${D}/automation/workflow-log`],
    ],
  },
  {
    title: 'Spam',
    rows: [
      ['Honeypot', yes(), yes(), unknown(), `${D}/submissions/spam-and-security`],
      ['reCAPTCHA', yes('ExpressionEngine\'s own, version 3'), yes('Versions 2 and 3'), yes('Versions 2 and 3'), `${D}/building-forms/fieldtypes#captcha`],
      ['Turnstile and hCaptcha', yes(), unknown(), unknown(), `${D}/building-forms/fieldtypes#hcaptcha`],
      ['Spam folder, to check for mistakes', no('Only counts what it stopped'), yes(), unknown(), `${D}/submissions/spam-and-security`],
    ],
  },
  {
    title: 'For developers',
    rows: [
      ['Extension hooks', text(String(counts.hooks)), text('36'), text('4'), `${D}/extending/hooks`],
      ['JSON API', yes(), unknown(), unknown(), `${D}/headless/json-api`],
      ['Your own fields and services', yes(), unknown(), unknown(), `${D}/extending/custom-fieldtypes`],
      ['Move forms between sites', yes('As files, or in Git'), unknown(), unknown(), `${D}/building-forms/blueprints`],
    ],
  },
];

/** What someone would miss, and what to do about it where there is something. */
export const limits = [
  ['Take payments.', 'It\'s not planned. Forms can.'],
  ['Send text messages.', 'A webhook to a service like Zapier can do it for you.'],
  ['Connect to Pipedrive, Insightly or SharpSpring.', 'Freeform can. With Formidable you\'d use a webhook, or write a connection.'],
  ['Attach a PDF of the submission to an email.', 'You can print one and save it as a PDF.'],
  ['Export an Excel file.', 'Excel opens the CSV.'],
  ['Show you what it stopped as spam.', 'It counts it, but doesn\'t keep it.'],
  ['Bring your forms over from Freeform or Forms.', 'You\'d build them again, or capture the HTML you have.'],
  ['Run on anything older than ExpressionEngine 7.5 or PHP 8.2.', ''],
];

export const picks = [
  {key: 'formidable', name: 'Formidable', reasons: 'You want conditions, long forms people can come back to, workflows, encryption or an API. It\'s also the newest, so it has the shortest track record.'},
  {key: 'freeform', name: 'Freeform', reasons: 'You use Pipedrive, Insightly or SharpSpring, want a spam folder, or would rather have an add-on with years behind it. It costs the most.'},
  {key: 'forms', name: 'Forms', reasons: 'You need to take payments or send text messages, want to make a form inside an entry, or run an older ExpressionEngine.'},
];
