---
description: e-Invoice Malaysia (MyInvois) in the Kernel-ERP — who must issue, receiving a supplier's e-invoice, filing your own sales, the portal's batch file, LHDN's answer back and the QR on your invoice.
---
# e-Invoice Malaysia (MyInvois)
*[← Back to the **Kernel-ERP User Guide**](ERPUserGuide.md) · [Home](index.md)*

Malaysia's tax office, LHDN, asks businesses to issue e-invoices through its MyInvois system. This page covers what works today: **who must issue**, **receiving** a supplier's validated e-invoice, and the **e-Invoice Malaysia plugin** that files your own sales, makes the portal's file, takes LHDN's answer back and prints the QR. Nothing here calls LHDN; you use your own MyInvois Portal login for anything that goes to LHDN.

## Who must issue (LHDN's own guidelines)

| Your yearly turnover | What LHDN asks | Source |
|---|---|---|
| Below RM 3,000,000 | Not required to issue (you still receive e-invoices from bigger suppliers) | e-Invoice Guideline v4.8 §1.6.1(e) |
| Up to RM 5 million | Must issue since 1 January 2026 | Guideline v4.8 §1.5 Table 1.1 |
| Up to RM 5 million, until 31 December 2027 | One consolidated e-invoice a month is enough | Specific Guideline v4.7 §16 |
| The monthly consolidated e-invoice | Within 7 days after the month ends | Specific Guideline v4.7 §3.6 |

LHDN revises these documents. Read the newest version on hasil.gov.my before relying on a number. This guide is not tax advice.

## Receiving a validated e-invoice

1. Download the validated e-invoice from the MyInvois Portal: the XML, LHDN's JSON, or the "Get Document" answer.
2. Log in to the ERP under your organisation (for example HQ), then drag the file onto the ERP window.
3. If the supplier is not in your books yet, the page **asks first**. Cancel writes nothing.
4. A **draft purchase invoice** appears: In Progress, nothing posted. Its note keeps LHDN's **UUID**, the status and the **validation link**. You press Complete yourself when you are ready.

The page matches your organisation as the buyer by its name or by its tax number (Organization Info). It refuses, in words and without writing anything: an e-invoice whose LHDN status is not Valid (for example Cancelled), credit, debit and refund notes (not drafted yet), and a file whose own sums do not add up.

## The e-Invoice Malaysia plugin

The plugin ships switched off.

1. Log in as **System Administrator**, open **Plugins & Releases**, and press **Start** on *e-Invoice Malaysia*. It shows **Starting**. Nothing is loaded yet.
2. Log in as your company's administrator. The menu **Quote-to-Invoice (Sales)** now has **e-Invoice (Malaysia)**. Opening it makes the plugin's two tables. The window has two tabs: **e-Invoice** and **Sources** (the sales inside each e-invoice). It is read-only, because the plugin's own steps fill it.
3. A sale can be in **one e-invoice at most**. The database refuses a second.
4. **Stop** removes the window and the menu entry. The e-invoice records stay.

## Do I have to? (a page for any business, no ERP needed)

Open **red1oon.github.io/bim-ootb/einvois/** (Bahasa Malaysia first; EN at the top right). Answer four questions: do you run a business, when it started, your yearly turnover, and whether a related company or shareholder of RM 3 million or more stands behind it. The page answers with LHDN's own rule and the section it comes from: exempt below RM 3,000,000; the date you must start; the relaxation until 31 December 2027 for firms up to RM 5 million. Where LHDN's text does not settle a point, the page says **"To be confirmed"** instead of guessing. Your answers stay on your device. It is not tax advice.

## Your own sales: one file a month (when you must issue)

Before the first month, type LHDN's facts once, in the plugin's fields: **Organization > Organization Info** (LHDN ID type and number, MSIC code, business activity, state, a default classification), **Tax Rate** (the LHDN tax type of each tax), and for a buyer that wants its own e-invoice **Business Partner** (tax number, ID type and number) and its **Location** (phone). A missing fact is named later, with the window and field to type it in.

1. **Sell as usual.** When you **Complete** a sales invoice, it is filed for LHDN in the same save: a buyer with a tax number gets its **own** e-invoice (so does a sale above RM 10,000, unless your organisation has switched on LHDN's relaxation, *LHDN_EINVOICE_RELAXATION* in System Configurator); the rest go into the **month's consolidated** e-invoice. The invoice's **e-Invoice** tab shows which one.
2. **Make the file.** After the month ends, run **Make e-Invoice batch file** (menu *Quote-to-Invoice*) for the month. It hands you the Excel file the MyInvois Portal's **Batch Upload** takes (at most 100 e-invoices per file). An e-invoice with a missing fact is left out and named. A month that is not over yet is held back.
3. **Upload it yourself** on the MyInvois Portal, with your own login (Drafts > Batch Upload). LHDN validates it there. Nothing is sent by the ERP.
4. **Bring LHDN's answer back.** From the portal, export your documents (Documents > Export) or keep its *Upload Result*, and **drag the file onto the ERP**. Each e-invoice gets LHDN's status (Valid, Cancelled, Invalid, rejection requested), its UUID and its validation link. An Invalid one can be fixed and filed again.
5. **Print.** **Print** on an invoice whose own e-invoice is Valid shows LHDN's QR code and UUID. A cancelled one says so, with no QR.

## Received e-invoices

When a supplier's validated e-invoice is dropped on the ERP (see *Receiving a validated e-invoice* above), it is also recorded in the **e-Invoice (Malaysia)** register as a received one, and the purchase invoice's **e-Invoice** tab shows it. A later portal export that says the supplier **cancelled** it marks it Cancelled.

## Not covered yet

LHDN's acceptance of the generated batch file has not yet been confirmed by a real upload. The QR is not yet stamped onto your own PDF on the PDF page. Self-billed e-invoices and credit or debit notes are not handled.
