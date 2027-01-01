# Receive what came

*Three of five bags arrive, and the order remembers the rest.*

**After this page:** You can book what a supplier really delivered, and see what is still due.

**Watch it first:** [the film](https://youtu.be/uY0mVGf0oNE)

**Open the ERP:** [red1oon.github.io/bim-ootb/erp/idempiere.html](https://red1oon.github.io/bim-ootb/erp/idempiere.html). You need the completed order of 5 bags from lesson 2.

**1.** Press **Alt+G**, type **Material Receipt** and press **Enter**.

You should see: The window opens on a new, empty receipt. If it shows another one, press **New**.

![Step 1: The window opens on a new, empty receipt. If it shows another one, press New](01.jpg)

**2.** Click **Organization** and choose **HQ**.

![Step 2: Click Organization and choose HQ](02.jpg)

**3.** In **Business Partner**, type **Seed** and press **Tab**.

You should see: The name completes itself: **Seed Farm Inc.**.

![Step 3: The name completes itself: Seed Farm Inc](03.jpg)

**4.** Press **Save**.

![Step 4: Press Save](04.jpg)

**5.** Press **Create lines from**, further down the form.

You should see: A window opens over the receipt. It lists nothing before you choose an order.

![Step 5: A window opens over the receipt. It lists nothing before you choose an order](05.jpg)

**6.** Click **Order** and choose the order you made. Here it is **800003**; yours may have another number.

You should see: The line you ordered: **Mulch 10#**, with the 5 that are still to come.

![Step 6: The line you ordered: Mulch 10#, with the 5 that are still to come](06.jpg)

**7.** Tick the line.

![Step 7: Tick the line](07.jpg)

**8.** In **Quantity**, type over the 5: **3**.

![Step 8: In Quantity, type over the 5: 3](08.jpg)

**9.** Press **Create lines from Shipment/Receipt**, bottom right.

You should see: A small box gives the result.

![Step 9: A small box gives the result](09.jpg)

**10.** Press **OK**.

![Step 10: Press OK](10.jpg)

**11.** Press **Document Action**.

![Step 11: Press Document Action](11.jpg)

**12.** Press the tick.

You should see: **Document Status** says **Completed**. Your stock of mulch goes up by 3, here from 50 to 53.

![Step 12: Document Status says Completed. Your stock of mulch goes up by 3, here from 50 to 53](12.jpg)

**13.** Open **Purchase Order** again, and go to your order.

![Step 13: Open Purchase Order again, and go to your order](13.jpg)

**14.** Press **Alt+Down** to see its line.

![Step 14: Press Alt+Down to see its line](14.jpg)

**15.** Look at **Delivered Quantity**.

You should see: It says **3**. Beside it, **On Order Quantity** says **2**: those are still due, and you receive them the same way when they come.

![Step 15: It says 3. Beside it, On Order Quantity says 2: those are still due, and you receive them the same way when they come](15.jpg)

**In one line:** Open Material Receipt, name the supplier, save, press Create lines from, tick what arrived and type how many, then complete it.

[The whole ERP guide](../../../ERPUserGuide.md)

<!-- lessons: written by film_factory/engine/index.py -->
← [2. Order goods](../order-goods/index.md) · [All lessons](../index.md) · [4. The supplier's bill](../the-suppliers-bill/index.md) →
