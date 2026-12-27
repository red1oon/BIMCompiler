# ⚠ DO NOT REMOVE — film "Working with the network off" (prompts/FILM_GUIDE_SCRIPTS.md §5): the words and what each beat shows. Read the log after every run.
# F = the person on site (asks), M = the colleague. A shot = (from, to, crop, speed): a time = the take's mark ('mark+seconds') or 'mark>label'; crop = (x, y, w) in page pixels (w = 1920 shows the whole page);
# speed > 1 = that piece is played faster, said on screen. turns = when each line starts, on the same marks, so no line is spoken over a key.
PRON = {'E. R. P.': 'E. R. P.', 'ERP': 'E. R. P.'}
FULL, KEEP, DLG, STAT, TOPW = (0, 0, 1920), (640, 230, 800), (360, 250, 720), (200, 300, 1000), (0, 0, 1440)
BEATS = [
 dict(id='cover', kind='card', say=[], secs=3.0),
 dict(id='signal', shot=[('v_open', 'v_loading+1.0', FULL, 1), ('v_on-1.0', 'v_on_end', FULL, 1)], turns=['v_open+0.2', 'v_on-0.7'], say=['F: The site has no signal.', 'M: Open what you need while you have it.']),
 dict(id='keep', shot=[('set_go', 'set-4.0', FULL, 1.5), ('set-4.0', 'set', KEEP, 2.0), ('set', 'dl_go', KEEP, 1), ('dl_go', 'dl_end', DLG, 1)], turns=['set+0.1'], say=['M: Ask the viewer to keep itself.']),
 dict(id='erp', shot=[('e_open', 'e_open+1.0', FULL, 1), ('e_on-0.8', 'e_on_end', FULL, 1)], turns=['e_on-0.5'], say=['M: And open the books.']),
 dict(id='switch', kind='card', turns=[.5], say=['M: Now pull the plug.'], secs=6.0),
 dict(id='building', shot=[('v2_open', 'v2_end', FULL, 1)], turns=['v2+0.0'], say=['M: The building is still there.']),
 dict(id='signin', shot=[('e2_open', 'e2_open+1.0', FULL, 1), ('e2-0.8', 'so_go', FULL, 1.6)], turns=['e2-0.5'], say=['M: So are the books.']),
 dict(id='order', shot=[('so_go', 'so_form', FULL, 2.0), ('so_form', 'co_go', FULL, 2.0)], turns=['so_form+0.3'], say=['M: A new order: three bushes, for Joe Block.']),
 dict(id='complete', shot=[('co_go', 'co_status', FULL, 1.3), ('co_status', 'co_end', STAT, 1), ('inv_go', 'inv_open', FULL, 2.5), ('inv_open', 'journal', FULL, 1), ('journal', 'journal_end', TOPW, 1)],
      turns=['co_status+0.1', 'journal+0.3'], say=['M: The sale completes,', 'M: and posts, on this machine.']),
 dict(id='front', shot=[('front_go', 'front_end', TOPW, 1)], turns=['front_go+0.1', 'front+0.6'], say=['F: Anything that does not work?', 'M: Yes. Start from your bookmark, not the front door.']),
 dict(id='closer', kind='closer', say=[], secs=14.9),
]
