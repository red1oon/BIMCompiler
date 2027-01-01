# Sell, ship, invoice

*One order, and the shipment and the invoice come with it.*

**After this page:** You can take a customer's order, and have its shipment and its invoice made with it.

**Watch it first:** [the film](https://youtu.be/gIX80gkEwxc)

**Open the ERP:** [red1oon.github.io/bim-ootb/erp/idempiere.html](https://red1oon.github.io/bim-ootb/erp/idempiere.html). You are signed in as **GardenAdmin**, as in lesson 1.

**1.** Press **Alt+G**, type **Sales Order** and press **Enter**.

You should see: The window opens on an order that is there already.

![Step 1: The window opens on an order that is there already](01.jpg)

**2.** Press **New**, the white sheet in the toolbar.

You should see: The line above the form says **Inserted**: a new order, with no customer yet.

![Step 2: The line above the form says Inserted: a new order, with no customer yet](02.jpg)

**3.** Click **Organization** and choose **HQ**.

![Step 3: Click Organization and choose HQ](03.jpg)

**4.** Click **Target Document Type** and choose **On Credit Order**. With this type, completing the order also makes its shipment and its invoice.

![Step 4: Click Target Document Type and choose On Credit Order. With this type, completing the order also makes its shipment and its invoice](04.jpg)

**5.** In **Business Partner**, type **Joe** and press **Tab**.

You should see: The name completes itself: **Joe Block**.

![Step 5: The name completes itself: Joe Block](05.jpg)

**6.** Press **Save**.

![Step 6: Press Save](06.jpg)

**7.** Press **Alt+Down** to go to the lines.

![Step 7: Press Alt+Down to go to the lines](07.jpg)

**8.** In **Product**, type **Mulch** and press **Tab**.

![Step 8: In Product, type Mulch and press Tab](08.jpg)

**9.** In **Quantity**, type **2** and press **Tab**.

![Step 9: In Quantity, type 2 and press Tab](09.jpg)

**10.** Press **Save**.

You should see: The selling price came by itself: **3.00** a bag, **6.00** for the line.

![Step 10: The selling price came by itself: 3.00 a bag, 6.00 for the line](10.jpg)

**11.** Press **Alt+Up** to go back to the order.

![Step 11: Press Alt+Up to go back to the order](11.jpg)

**12.** Press **Document Action**.

![Step 12: Press Document Action](12.jpg)

**13.** Press the tick.

You should see: **Document Status** says **Completed**. The shipment and the invoice are made too: you open them next.

![Step 13: Document Status says Completed. The shipment and the invoice are made too: you open them next](13.jpg)

**14.** Open **Shipment (Customer)**.

You should see: The shipment for Joe Block, here **600004** (yours may have another number). Your stock of mulch goes down by 2, here from 50 to 48.

![Step 14: The shipment for Joe Block, here 600004 (yours may have another number). Your stock of mulch goes down by 2, here from 50 to 48](14.jpg)

**15.** Open **Sales Invoice and Credit/Debit Note**. Typing **Sales Invoice** is enough.

You should see: The invoice for the same customer, here **100001**.

![Step 15: The invoice for the same customer, here 100001](15.jpg)

**16.** Look at **Grand Total**, further down.

You should see: **6.00**: what Joe Block owes you.

![Step 16: 6.00: what Joe Block owes you](16.jpg)

**In one line:** On a sales order choose the document type On Credit Order: completing it makes the shipment and the invoice too.

[The whole ERP guide](../../../ERPUserGuide.md)

<!-- lessons: written by film_factory/engine/index.py -->
← [4. The supplier's bill](../the-suppliers-bill/index.md) · [All lessons](../index.md) · [6. Get paid](../get-paid/index.md) →
