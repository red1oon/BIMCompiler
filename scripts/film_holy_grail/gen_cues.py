#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_HOLY_GRAIL.md §SCRIPT v1 ("Finding the Holy Grail of ERP"). Writes cues_v1.json for voice.py/train.py.
# Every voiced line traces to a row of the spec (§S1 / §CUT / R); guest captions = each cut's own words (§CUT_ASR word times; "Britons" from §RAW_ASR).
# Years and acronyms are respelled for the voice only (pron); subtitles keep the written form. Read the §CUES line, then the voice and train logs.
import json, os
P = os.path.expanduser('~/Videos/film_assets/holy_grail/'); C = os.path.expanduser('~/Videos/film_assets/holy_grail_clips/')
OFFW, CORAL, GREY, TEAL = '#F3EEE8', '#FF6B78', '#8a94a6', '#5eead4'
PRON = {'1973': 'nineteen seventy-three', '1979': 'nineteen seventy-nine', '1982': 'nineteen eighty-two', '2019': 'twenty nineteen',
        'SQLite': 'S. Q. Lite', 'ERP': 'E. R. P.', 'IFC': 'I. F. C.'}
def video(p, ss=0, t=None): return {'type': 'video', 'path': p, 'ss': ss, 't': t}
def text(lines): return {'type': 'text', 'lines': lines}
Q = lambda s: '“' + s + '”'
cards = [
 dict(kicker='1975  ·  MONTY PYTHON AND THE HOLY GRAIL', headline='the Bridge of Death', source='Film: Monty Python and the Holy Grail (1975) · clip as found on YouTube',
      media=video(C + 'A_MontyPython_BridgeOfDeath.mp4'),
      captions=[[0.0, 2.1, Q('What is your name?')], [2.6, 4.3, Q('It is Arthur, King of the Britons.')], [5.1, 6.9, Q('What is your quest?')],
                [7.1, 8.6, Q('To seek the Holy Grail.')], [9.4, 12.6, Q('What is the airspeed velocity of an unladen swallow?')]]),
 dict(kicker='BIM-OOTB  ·  A SHORT FILM', headline='', source='', hold=3.0,
      media=text([['Finding the', 60, OFFW], ['Holy Grail of ERP', 84, CORAL], ['a quest by anyone, and everyone, on anything', 30, GREY]]),
      say=['M: Finding the Holy Grail can be a quest by anyone, and everyone, on anything.', 'M: Mine is ERP.']),
 dict(kicker='THE PROBLEM', headline='why ERP is heavy', source='red1’s own account, after twenty years of ERP projects', hold=3.0,
      media=text([['complex  ·  bloated  ·  expensive', 56, OFFW], ['it needs a mix of experts,', 40, GREY], ['from code to accounting', 40, CORAL]]),
      say=['F: Why does ERP need a grail?', 'M: Because it is complex, bloated, and expensive.',
           'M: It needs a mix of experts, from code to accounting, to watch over it.']),
 dict(kicker='17 APRIL 1973  ·  FEDERAL EXPRESS', headline='one goal: overnight', source='FedEx newsroom, “FedEx Marks 40th Anniversary…”, 17 April 2013',
      media=text([['Memphis, 17 April 1973', 44, OFFW], ['186 packages to 25 U.S. cities', 44, OFFW], [Q('hub and spoke'), 44, CORAL],
                  ['1979: COSMOS, a centralized computer system', 30, GREY], ['for people, packages, vehicles and weather, in real time', 30, GREY]]),
      say=['F: So how does anyone find one?', 'M: Set one goal, and rebuild everything around it.',
           'M: On the seventeenth of April 1973, Federal Express began in Memphis: one hundred and eighty-six packages, to twenty-five cities. The company that launched the overnight delivery industry.',
           'M: Hub and spoke. And in 1979, its own computer, COSMOS, tracking people, packages, vehicles and weather, in real time.',
           'M: The pack added to what they had. FedEx redesigned the whole. That jump beats the pack.']),
 dict(kicker='9 JANUARY 2007  ·  APPLE', headline='three products, combined', source='Apple press release, “Apple Reinvents the Phone with iPhone”, 9 January 2007',
      media=text([['a revolutionary mobile phone', 44, OFFW], ['a widescreen iPod with touch controls', 44, OFFW], ['a breakthrough Internet communications device', 40, OFFW],
                  ['→ one', 64, CORAL]]),
      say=['F: Thirty-four years later?', 'M: Apple combined three products: a phone, an iPod, and an internet device. Listen.']),
 dict(kicker='MACWORLD 2007  ·  STEVE JOBS', headline='“this is one device”', source='Macworld San Francisco keynote, 9 January 2007 · clip as found on YouTube',
      media=video(C + 'J1_Jobs2007_OneDevice.mp4'),
      captions=[[0.0, 1.9, 'Steve Jobs: ' + Q('Are you getting it?')], [5.4, 8.7, 'Steve Jobs: ' + Q('These are not three separate devices.')],
                [9.5, 10.9, 'Steve Jobs: ' + Q('This is one device.')]]),
 dict(kicker='MACWORLD 2007  ·  STEVE JOBS', headline='“iPhone runs OS X”', source='Macworld San Francisco keynote, 9 January 2007 · clip as found on YouTube (one pause cut)',
      media=video(C + 'J2_Jobs2007_RunsOSX.mp4'),
      captions=[[0.0, 0.9, 'Steve Jobs: ' + Q('Now, how do we do this?')], [0.96, 4.0, 'Steve Jobs: ' + Q('Well, we start with a strong foundation.')],
                [5.1, 6.8, 'Steve Jobs: ' + Q('iPhone runs OS X.')],
                [6.9, 12.9, 'Steve Jobs: ' + Q('Why would we want to run such a sophisticated operating system on a mobile device?')],
                [13.0, 15.0, 'Steve Jobs: ' + Q('Well, because it’s got everything we need.')]]),
 dict(kicker='2017  ·  BEN THOMPSON, STRATECHERY', headline='a ride without a fleet', source='Stratechery, “Defining Aggregators”, 26 September 2017',
      media=text([[Q('Uber does not own cars;'), 48, OFFW], [Q('those are supplied by drivers…'), 48, OFFW],
                  [Q('…Amazon owns the end user and passes all marginal costs to merchants'), 28, GREY]]),
      say=['F: And Uber?', 'M: A ride, without a fleet of taxis. As Ben Thompson wrote: Uber does not own cars; those are supplied by drivers.',
           'M: Amazon has the same instinct. It owns the customer, and passes the costs to the merchants.']),
 dict(kicker='OURS  ·  NO SERVER', headline='SQLite took one server away. We take the other.', source='sqlite.org/serverless.html · BIM-OOTB: the ERP kernel runs in the browser tab',
      media=video(P + 'p_stack.mp4'),   # §C2 D1
      say=['F: And yours?', 'M: SQLite took away the database server. No separate server process to install, set up, or manage.',
           'M: We go all the way. Everything stays local, so there is no app server either. The whole ERP runs inside your browser tab.']),
 dict(kicker='WHY NOW', headline='the pieces arrived', source='W3C · Mozilla Hacks · A. Russell · Ink & Switch · sqlite.org · NIST — dates on the chart',
      media=video(P + 'p_pwa_timeline.mp4'),
      say=['F: Why now, and not twenty years ago?',
           'M: Because the pieces only arrived in the last ten years. Storage in the tab. Apps that install and work offline. Keys that never leave the device. WebAssembly. Then SQLite itself, in the browser.',
           'M: In 2019, the local-first essay named the goal: the network is optional. Credit to them.', 'M: Put together: one app, one tab, offline.']),
 dict(kicker='THE TEN PERCENT', headline='relayed, like email', source='90 / 10 = red1’s own rule of thumb · RFC 821, Simple Mail Transfer Protocol, J. Postel, August 1982',
      media=video(P + 'p_relay.mp4'),   # §C2 D2
      say=['M: My rule of thumb: ninety percent of the work stays local. Only ten percent must reach someone else, one way, and it can wait.',
           'F: Like email?', 'M: Like email. Since 1982, mail has been relayed from one host to the next. Our ten percent travels the same way, through a data relay.']),
 dict(kicker='LOCAL-FIRST  ·  A MINI-DOC', headline='the server only passes the envelopes', source='CultRepo, “Local-First Software: Taking Back Control of Our Data” (mini-doc) · clip as found on YouTube',
      media=video(C + 'K2_LocalFirst_EncryptedBlobs.mp4'),
      captions=[[0.0, 5.2, Q('…enabled by having less of the app run on the server')], [5.2, 7.6, Q('and more of the app run on your local device.')],
                [8.2, 13.4, Q('It means we can actually make the data encrypted in such a way that the server can’t even see the content of your files.')],
                [13.9, 19.3, Q('The server then is only involved in synchronizing some encrypted blobs from one device to another.')]]),
 dict(kicker='OURS  ·  4 DECEMBER 2026', headline='the books are sealed', source='bim-ootb erp/tests/witness_pq_seal.js · log of 4 Dec 2026 · ERPSecurity §34',
      media=video(P + 'p_chain.mp4'),   # §C2 D3
      say=['M: And the books cannot be quietly changed. Each entry carries the hash of the one before.',
           'M: When a period closes, the chain is sealed with two signatures, one of them built for the quantum age.',
           'M: Change one entry, and the chain breaks. Our check says: refused.']),
 dict(kicker='OURS  ·  THE BIM HALF', headline='one kind of store, for both halves', source='bim-compiler scripts/extractIFC2DB.js → deploy/buildings/*_extracted.db',
      media=text([['IFC model', 56, OFFW], ['↓', 56, GREY], ['SQLite', 56, CORAL], ['the same kind of store as the books', 32, GREY]]),
      say=['M: The building comes in the same way. We extract its IFC model into SQLite too. One kind of store, for both halves.']),
 dict(kicker='THE BRIDGE, AGAIN', headline='', source='red1’s own words', hold=3.0,
      media=text([[Q('What is the airspeed velocity'), 44, GREY], [Q('of an unladen swallow?'), 44, GREY], ['ask precisely · test the answer', 40, OFFW],
                  ['the Holy Grail of All Database Systems', 50, CORAL]]),
      say=['F: So. What is the airspeed velocity of an unladen swallow?', 'M: Ask precisely what is meant, then test the answer. That is how we cross every bridge.',
           'M: I call it the Holy Grail of all database systems.']),
 dict(kicker='NEXT', headline='The Twin', source='', hold=3.0,
      media=text([['The Twin', 90, CORAL], ['the same books, the same screens', 40, OFFW], ['no server behind them', 40, OFFW]]),
      say=['M: Next: the twin. The same books, and the same screens as the old system, with no server behind them.']),
 dict(kicker='CREDITS', headline='Sources and clips', source='Voices: Kokoro (synthetic) · Words: Redhuan D. Oon · Built on the CPU from public sources',
      media=text([['Clips: Monty Python and the Holy Grail (1975) · Apple Macworld keynote, 9 Jan 2007', 24, OFFW],
                  ['CultRepo, Local-First Software: Taking Back Control of Our Data (mini-doc)', 24, OFFW],
                  ['Texts: FedEx newsroom 2013 · Apple press release 2007 · Stratechery 2017 · sqlite.org', 24, OFFW],
                  ['W3C (IndexedDB, Web Crypto, WebAssembly) · Mozilla Hacks 2017 · A. Russell 2015', 24, GREY],
                  ['Ink & Switch, Local-first software, 2019 · NIST FIPS 203 · RFC 821 (1982)', 24, GREY],
                  ['Witness log: bim-ootb seal witness, 4 Dec 2026 · the two voices in this film are synthetic', 24, GREY]]), hold=7.0),
]
for c in cards:
    if c.get('say'): c['pron'] = dict(PRON, **({'unladen': 'un-laden'} if any('unladen' in l for l in c['say']) else {}))   # §UNLADEN_TRY: plain is heard "unlaid and"
json.dump({'_note': 'generated by gen_cues.py — edit that, not this', 'cards': cards}, open(os.path.join(os.path.dirname(__file__) or '.', 'cues_v1.json'), 'w'), indent=1)
words = sum(len(l.split(':', 1)[1].split()) for c in cards for l in c.get('say', []))
print(f'§CUES cards={len(cards)} voiced={sum(1 for c in cards if c.get("say"))} words={words} guest_captions={sum(len(c.get("captions", [])) for c in cards)}')
