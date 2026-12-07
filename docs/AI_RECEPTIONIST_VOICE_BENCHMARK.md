# AI receptionist voice accuracy benchmark (manual, localhost only)

The automated fixtures assert preservation of returned text, context, and safe state transitions. They do NOT measure speech-recognition accuracy. Do not label the model more accurate until this benchmark is performed.

Use the same eight short recordings for baseline commit 4c849e083529c9769d5943d650c00e092506c551 and the enhanced testing branch, on the same microphone, browser, connection, and development database. Capture one quiet and one ordinary-background-noise recording for each phrase. Use separate chat sessions with the same preceding context. Do not use production or make bookings/payments.

| ID | Reference phrase | Baseline raw transcript | Enhanced raw transcript | Baseline interpretation | Enhanced interpretation |
| --- | --- | --- | --- | --- | --- |
| STT-01 | Magkano po ang entrance fee? | Pending | Pending | Pending | Pending |
| STT-02 | May available ba kayong room for tomorrow? | Pending | Pending | Pending | Pending |
| STT-03 | Good for ten persons po sana. | Pending | Pending | Pending | Pending |
| STT-04 | Paano mag-book ng overnight accommodation? | Pending | Pending | Pending | Pending |
| STT-05 | Pwede bang magbayad through PayPal? | Pending | Pending | Pending | Pending |
| STT-06 | Apat na adults at dalawang bata. | Pending | Pending | Pending | Pending |
| STT-07 | How much yung cottage kapag day tour? | Pending | Pending | Pending | Pending |
| STT-08 | May available ba sa December eighteen? | Pending | Pending | Pending | Pending |

Score raw transcripts before any guest corrections. Ignore punctuation and capitalization for word error rate (WER); count insertions, deletions and substitutions against the reference. Report WER = (S+D+I)/N, exact-match rate, and critical semantic errors (guest count, amount, name, date, slot, negation, payment method) separately. Count whether the review gate caught a critical error, and whether the corrected turn resumed naturally. Transcripts and recordings should stay local or be handled under the existing authenticated transcription flow; no audio or customer information in Git.

Also test a 1.8-second pause mid-sentence, noisy silence, repeated recognition events, long clipped speech, ending the call, interruption, switching language, and microphone release during playback/close. Verify correct interpretation and fresh read-only availability; no claims of a confirmed booking. For tomorrow, respect the actual deployed advance-booking rules rather than assuming an available slot.

Compare model/providers only with this controlled benchmark. The same Gemini transcription and Azure/browser TTS path remains in place; no new provider credentials, costs, or schema changes.
