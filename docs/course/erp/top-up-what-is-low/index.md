# Top up what is low

*Let the report find what is low and write the orders.*

**After this page:** You can let the ERP find what has run low in a warehouse, and have it write the purchase orders.

**Watch it first:** [the film](https://youtu.be/1WS7IQGtIlQ)

**Open the ERP:** [red1oon.github.io/bim-ootb/erp/idempiere.html](https://red1oon.github.io/bim-ootb/erp/idempiere.html). You are signed in as **GardenAdmin**, as in lesson 1.

**1.** Press **Alt+G**, type **Replenish Report** and press **Enter**.

You should see: The report asks what it should look at.

![Step 1: The report asks what it should look at](01.jpg)

**2.** Click **Warehouse** and choose **HQ Warehouse**.

![Step 2: Click Warehouse and choose HQ Warehouse](02.jpg)

**3.** Click **Create** and choose **Purchase Order**.

You should see: One more box appears: **Document Type**.

![Step 3: One more box appears: Document Type](03.jpg)

**4.** Click **Document Type** and choose **Purchase Order**.

![Step 4: Click Document Type and choose Purchase Order](04.jpg)

**5.** Press **OK**.

You should see: The orders it made, by their numbers: one order for each supplier, here 3 of them, from 800003; yours may have other numbers. Each brings its products back to the highest level set for them, counting what is on its way already.

![Step 5: The orders it made, by their numbers: one order for each supplier, here 3 of them, from 800003; yours may have other numbers. Each brings its products back to the highest level set for them, counting what is on its way already](05.jpg)

**6.** Open **Purchase Order**.

You should see: The new orders, one after the other. They are drafts: you may still change them. An order you made earlier, as in lesson 2, may stand among them.

![Step 6: The new orders, one after the other. They are drafts: you may still change them. An order you made earlier, as in lesson 2, may stand among them](06.jpg)

**7.** Press **Grid Toggle** to see them in a list.

![Step 7: Press Grid Toggle to see them in a list](07.jpg)

**8.** Look each order over and complete it, as in lesson 2. Do this before you run the report again: it does not count drafts, so it would order the same goods twice.

**In one line:** Replenish Report: choose the warehouse, set Create to Purchase Order, press OK. Complete the drafts before you run it again.

[The whole ERP guide](../../../ERPUserGuide.md)

<!-- lessons: written by film_factory/engine/index.py -->
← [7. Move stock between shops](../move-stock-between-shops/index.md) · [All lessons](../index.md) · [10. Your own company](../your-own-company/index.md) →
