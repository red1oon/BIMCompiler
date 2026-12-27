# ⚠ DO NOT REMOVE — film "Till and kitchen" (prompts/FILM_GUIDE_SCRIPTS.md §4): the words and what each beat shows. Read the log after every run.
# F = the cashier (asks), M = the colleague. A shot = (from, to, crop, speed): a time = the take's mark ('mark+seconds') or 'mark>label' (the first hand entry after the mark with that label);
# crop = (x, y, w) in page pixels; speed > 1 = that piece is played faster, said on screen. turns = when each line starts, on the same marks, so no line is spoken over a key.
PRON = {'104.25': 'a hundred and four twenty five', 'per cent': 'percent'}
MENU, ROWS, DISC, SALE, KIT, TOP_L, PAY = (0, 0, 900), (178, 90, 1262), (178, 40, 1262), (0, 140, 1440), (0, 0, 800), (0, 0, 1100), (300, 70, 840)
RC_TOP, RC_END = (270, 165, 900), (270, 400, 900)
BEATS = [
 dict(id='cover', kind='card', say=[], secs=3.0),
 dict(id='signin', shot=[('login+0.2', 'menu', MENU, 1.4), ('menu', 'sales+0.2', MENU, 1.4)], turns=['login+0.3', 'login>GardenAdmin+0.1'], say=['F: Can a cashier use this today?', 'M: Tap your name.']),
 dict(id='sale', shot=[('sales', 'rung-0.5', SALE, 1.5), ('rung-0.5', 'rung_end', ROWS, 1)], turns=['sales+0.3', 'rung+0.1'], say=['M: Tap what they buy.', 'M: 104.25.']),
 dict(id='disc', shot=[('disc_go', 'disc', DISC, 1.2), ('disc', 'disc_end', ROWS, 1)], turns=['disc+0.1'], say=['M: Ten per cent off that line.']),
 dict(id='send', shot=[('send_go', 'sent+1.1', DISC, 1.0)], turns=['send_go+0.1', 'sent+0.2'], say=['F: And the kitchen?', 'M: Send the order.']),
 dict(id='kitchen', shot=[('kit_go', 'kit_go+0.8', KIT, 1), ('kit-0.4', 'kit_end', KIT, 1)], turns=['kit+0.1'], say=['M: Open the kitchen screen. The order is there.']),
 dict(id='bump', shot=[('bump_go', 'till_go', KIT, 1.2)], turns=['bumped+0.1'], say=['M: Mark it done.']),
 dict(id='ready', shot=[('till_go', 'till_go+0.8', TOP_L, 1), ('till_login-0.3', 'ready', TOP_L, 1.6), ('ready', 'ready_end', TOP_L, 1)], turns=['ready+0.2'], say=['M: Reopen the till, and it says: ready.']),
 dict(id='pay', shot=[('pay_go', 'pay', SALE, 1.2), ('pay', 'card_typed', PAY, 1.6), ('card_typed', 'change', PAY, 1.6), ('change', 'change_end', PAY, 1)], turns=['change+0.2'], say=['M: Pay two ways. The change is worked out.']),
 dict(id='receipt', shot=[('ok_go', 'receipt', PAY, 1.3), ('receipt', 'receipt+1.6', RC_TOP, 1), ('receipt+1.6', 'receipt_end', RC_END, 1)], turns=['receipt+0.3'], say=['M: The receipt you know.']),
 dict(id='trial', kind='card', turns=[.4], say=['M: In one browser this is a trial on demo data. A shop needs the set-up in the guide.'], secs=5.5),
 dict(id='closer', kind='closer', say=[], secs=14.9),
]
