# ⚠ DO NOT REMOVE — film "A new company in the ERP" (prompts/FILM_GUIDE_SCRIPTS.md §3): the words and what each beat shows. Read the log after every run.
# F = the user (asks), M = the colleague. A shot = (from, to, crop, speed): a time = the take's mark ('mark+seconds') or 'mark>label' (the first click after the mark with that label);
# crop = (x, y, w) in page pixels; speed > 1 = that piece is played faster (typing and saving), said on screen. turns = when each line starts, on the same marks, so no line is spoken over a key.
PRON = {}
WIDE, SEARCH, MAIN = (0, 0, 1600), (0, 0, 1000), (208, 40, 1190)
def find(go, label, to, crop, s=1.6):    # open a window from the search box, then the window itself
    return [(go, go + '>' + label + '+0.5', SEARCH, s), (go + '>' + label + '+0.5', to, crop, s)]
BEATS = [
 dict(id='cover', kind='card', say=[], secs=3.0),
 dict(id='signin', shot=[('signin+0.2', 'in-0.3', WIDE, 1.5)], turns=[.3, 4.2], say=['F: I need books for a new company. Do I install something?', 'M: No. Open the page.']),
 dict(id='born', shot=[('setup_go', 'form', SEARCH, 1.7), ('form', 'born-1.0', (300, 40, 1100), 1.7), ('born-0.6', 'born_end', (360, 70, 880), 1), ('born_end', 'owner-0.4', WIDE, 1.8)], turns=['born+0.1'], say=['M: Name it, pick a currency. The company is born.']),
 dict(id='cust', shot=find('cust_go', '+ New', 'cust_saved+0.9', MAIN, 1.8), turns=['cust_saved+0.1'], say=['M: A customer.']),
 dict(id='addr', shot=[('addr_go', 'addr_saved+0.9', MAIN, 2.0)], turns=['addr_saved+0.1'], say=['M: With an address.']),
 dict(id='vend', shot=[('vend_go', 'vend_saved+0.9', MAIN, 2.0)], turns=['vend_saved+0.1'], say=['M: A vendor.']),
 dict(id='sell', shot=find('prod_go', '+ New', 'prod_saved+0.6', MAIN, 2.0) + [('price_go', 'price_saved+0.4', MAIN, 2.0)] + find('list_go', 'Price List', 'list_saved+0.9', MAIN, 2.0), turns=['list_saved+0.1', 'list_saved+0.4'], say=['M: And something to sell, with its price.', 'F: A real order?']),
 dict(id='order', shot=find('so_go', '+ New', 'so_saved+0.4', MAIN, 1.8) + [('so_saved+0.4', 'line_saved+0.4', MAIN, 1.8), ('co_go', 'co_done+0.4', MAIN, 1.4), ('co_status-0.3', 'co_end', MAIN, 1)], turns=['co_status+0.2'], say=['M: Completed.']),
 dict(id='journal', shot=[('inv_go', 'inv_open+0.8', MAIN, 1.8), ('inv_open+0.8', 'journal', MAIN, 1.2), ('journal', 'journal_end', WIDE, 1)], turns=['journal+0.3'], say=['M: The invoice, and its journal.']),
 dict(id='tb', shot=find('tb_go', 'Trial Balance', 'tb_form', MAIN, 1.8) + [('tb_form', 'tb-0.5', MAIN, 1.5), ('tb-0.4', 'tb_end', (440, 100, 960), 1)], turns=['tb+0.3'], say=['M: And the books balance.']),
 dict(id='closer', kind='closer', say=[], secs=14.9),
]
