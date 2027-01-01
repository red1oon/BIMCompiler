# Move stock between shops

*Ten bags leave head office, nine arrive at the store, and the books know it.*

**After this page:** You can send goods from one warehouse to another, confirm what arrived, and see the difference taken care of.

**Watch it first:** [the film](https://youtu.be/PjFfev9cAWo)

**Open the ERP:** [red1oon.github.io/bim-ootb/erp/idempiere.html](https://red1oon.github.io/bim-ootb/erp/idempiere.html). You are signed in as **GardenAdmin**, as in lesson 1.

**1.** This first part you do only once. Press **Alt+G**, type **Document Type** and press **Enter**.

![Step 1: This first part you do only once. Press Alt+G, type Document Type and press Enter](01.jpg)

**2.** Press **Find**, the magnifying glass in the toolbar.

![Step 2: Press Find, the magnifying glass in the toolbar](02.jpg)

**3.** In **Name**, type **Material Movement** and press **Tab**.

![Step 3: In Name, type Material Movement and press Tab](03.jpg)

**4.** Press the green tick.

You should see: **Material Movement**, the type for moves that came with GardenWorld.

![Step 4: Material Movement, the type for moves that came with GardenWorld](04.jpg)

**5.** Press **Copy Record** in the toolbar.

You should see: A copy, for you to change. It is kept when you press **Save**.

![Step 5: A copy, for you to change. It is kept when you press Save](05.jpg)

**6.** In **Name**, type **Move in transit** and press **Tab**.

![Step 6: In Name, type Move in transit and press Tab](06.jpg)

**7.** Tick **In Transit**, further down. A move of this type waits until somebody says what arrived.

![Step 7: Tick In Transit, further down. A move of this type waits until somebody says what arrived](07.jpg)

**8.** Press **Save**.

![Step 8: Press Save](08.jpg)

**9.** Open **Inventory Move**.

You should see: The window opens on a new, empty move. If it shows another one, press **New**.

![Step 9: The window opens on a new, empty move. If it shows another one, press New](09.jpg)

**10.** Click **Organization** and choose **HQ**.

![Step 10: Click Organization and choose HQ](10.jpg)

**11.** Click **Document Type** and choose **Move in transit**.

![Step 11: Click Document Type and choose Move in transit](11.jpg)

**12.** Click **Warehouse** and choose **HQ Warehouse**.

![Step 12: Click Warehouse and choose HQ Warehouse](12.jpg)

**13.** Click **Warehouse To** and choose **Store Central**.

![Step 13: Click Warehouse To and choose Store Central](13.jpg)

**14.** Press **Save**.

![Step 14: Press Save](14.jpg)

**15.** Press **Alt+Down** to go to the lines.

![Step 15: Press Alt+Down to go to the lines](15.jpg)

**16.** In **Product**, type **Mulch** and press **Tab**.

![Step 16: In Product, type Mulch and press Tab](16.jpg)

**17.** Press the small button at the end of **Locator**. A locator is a place in a warehouse.

You should see: A small window with the places of head office.

![Step 17: A small window with the places of head office](17.jpg)

**18.** Choose **Default HQ Locator** and press the tick.

![Step 18: Choose Default HQ Locator and press the tick](18.jpg)

**19.** Do the same for **Locator To**, and choose **Default Store Locator**.

![Step 19: Do the same for Locator To, and choose Default Store Locator](19.jpg)

**20.** In **Quantity**, type **10** and press **Tab**.

![Step 20: In Quantity, type 10 and press Tab](20.jpg)

**21.** Press **Save**.

![Step 21: Press Save](21.jpg)

**22.** Press **Alt+Up** to go back to the move.

![Step 22: Press Alt+Up to go back to the move](22.jpg)

**23.** Press **Document Action**.

![Step 23: Press Document Action](23.jpg)

**24.** Press the tick.

You should see: **Document Status** says **In Progress**: the bags are on the road, and the stock waits for the store's word.

![Step 24: Document Status says In Progress: the bags are on the road, and the stock waits for the store's word](24.jpg)

**25.** Open **Move Confirmation**.

You should see: The ERP made one for your move.

![Step 25: The ERP made one for your move](25.jpg)

**26.** Press **Alt+Down** to go to its line.

![Step 26: Press Alt+Down to go to its line](26.jpg)

**27.** In **Confirmed Quantity**, type what you counted: **9**.

![Step 27: In Confirmed Quantity, type what you counted: 9](27.jpg)

**28.** Press **Save**.

You should see: **Difference** says **1**.

![Step 28: Difference says 1](28.jpg)

**29.** Press **Alt+Up**.

![Step 29: Press Alt+Up](29.jpg)

**30.** Press **Document Action**.

![Step 30: Press Document Action](30.jpg)

**31.** Press the tick.

You should see: **Document Status** says **Completed**.

![Step 31: Document Status says Completed](31.jpg)

**32.** The move is completed with it: head office has 10 fewer, here 40, and the store has 9 more, here 9. The bag that did not arrive is written off, in an inventory document of its own. The ERP made and completed it for you.

**In one line:** Use a move with In Transit: completing it makes a Move Confirmation, and the stock moves when the store says what arrived.

[The whole ERP guide](../../../ERPUserGuide.md)

<!-- lessons: written by film_factory/engine/index.py -->
← [6. Get paid](../get-paid/index.md) · [All lessons](../index.md) · [8. Top up what is low](../top-up-what-is-low/index.md) →
