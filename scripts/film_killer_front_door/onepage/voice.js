// ⚠ DO NOT REMOVE — the pronunciation rule of the film voice (owner 2026-11-29: "pronounce ERP clearly"). ONE table. The on-screen text (subtitles, strip, cards) keeps "ERP" exactly as written; only the text handed to the local Kokoro voice is changed.
// Chosen by measurement (voice_erp_probe.py, scratchpad probe in logs_*/voice_erp_probe.log): the bare "ERP" is read as a word of two voiced bursts in 0.58 s (what the owner heard: slurred); "E. R. P." gives three separate bursts, the longest separation
// (+0.41 s on the closing line) of every candidate tried ("E R P", "E-R-P", "ee ar pee", "E, R, P"). Same rule as film_unicenta_till/voice.js in spirit (letters spelled), the spelling differs because it was re-measured here.
'use strict';
const SPELLED = 'E. R. P.', RULES = [[/(?<![A-Za-z])ERP(?![A-Za-z])/g, SPELLED]];
const voiceOf = (txt) => RULES.reduce((t, [re, to]) => t.replace(re, to), txt).replace(/E\. R\. P\.\./g, 'E. R. P.');   // a sentence-final ERP. keeps ONE full stop
const count = (txt) => (txt.match(/(?<![A-Za-z])ERP(?![A-Za-z])/g) || []).length;
module.exports = { voiceOf, count, SPELLED };
