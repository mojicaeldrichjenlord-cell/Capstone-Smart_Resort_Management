# AI Mock Regression — testing branch

Source commit: 31c55f48270730053ccfce6d86a1c31349a24c06
Exit code: 0

No live Gemini, PayPal or production MySQL credentials.

---
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.707756
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.956983
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 1.982089
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 2.348258
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.801761
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 6 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 3.866031
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 7 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 289.993399
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 8 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.542599
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 9 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 0.876763
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 10 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.289013
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 11 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 301.805122
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 12 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.500538
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 13 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.47417
      type: 'test'
      ...
    # Subtest: AI-44 customer voice has no manual language selector or persisted language setting
    ok 14 - AI-44 customer voice has no manual language selector or persisted language setting
      ---
      duration_ms: 3.075477
      type: 'test'
      ...
    # Subtest: AI-44 voice and text requests detect each utterance independently
    ok 15 - AI-44 voice and text requests detect each utterance independently
      ---
      duration_ms: 0.301201
      type: 'test'
      ...
    # Subtest: AI-44 signed Gemini audio accepts mixed spoken languages without translating
    ok 16 - AI-44 signed Gemini audio accepts mixed spoken languages without translating
      ---
      duration_ms: 0.715773
      type: 'test'
      ...
    # Subtest: AI-44 safe Romanized Mandarin greeting and multilingual resort guard
    ok 17 - AI-44 safe Romanized Mandarin greeting and multilingual resort guard
      ---
      duration_ms: 0.148963
      type: 'test'
      ...
    # Subtest: AI-44 all authenticated Customer pages load fresh voice implementation
    ok 18 - AI-44 all authenticated Customer pages load fresh voice implementation
      ---
      duration_ms: 0.646409
      type: 'test'
      ...
    # Subtest: AI-36 history trivia is politely refused with zero Gemini credits or SQL reads
    ok 19 - AI-36 history trivia is politely refused with zero Gemini credits or SQL reads
      ---
      duration_ms: 132.580752
      type: 'test'
      ...
    # Subtest: AI-36 second non-resort turn is still blocked even after prior refusal
    ok 20 - AI-36 second non-resort turn is still blocked even after prior refusal
      ---
      duration_ms: 20.161831
      type: 'test'
      ...
    # Subtest: AI-36 mixed history and parking request cannot get a generic AI answer
    ok 21 - AI-36 mixed history and parking request cannot get a generic AI answer
      ---
      duration_ms: 4.979138
      type: 'test'
      ...
    # Subtest: Retired AI create-booking route refuses unauthenticated direct writes
    ok 22 - Retired AI create-booking route refuses unauthenticated direct writes
      ---
      duration_ms: 9.7169
      type: 'test'
      ...
    # Subtest: Retired AI create-booking cannot write with a spoofed user_id
    ok 23 - Retired AI create-booking cannot write with a spoofed user_id
      ---
      duration_ms: 7.229499
      type: 'test'
      ...
    # Subtest: AI chat with missing message is rejected without DB access
    ok 24 - AI chat with missing message is rejected without DB access
      ---
      duration_ms: 13.226997
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 count 45 cottages then cheapest follows cottage scope and exact prices
    ok 25 - AI-LIVE-05 count 45 cottages then cheapest follows cottage scope and exact prices
      ---
      duration_ms: 69.253649
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 named cheapest replies reread Admin pricing, no cached ₱800
    ok 26 - AI-LIVE-05 named cheapest replies reread Admin pricing, no cached ₱800
      ---
      duration_ms: 15.446848
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 overnight cheapest ignores cheaper Day Tour and zero prices
    ok 27 - AI-LIVE-05 overnight cheapest ignores cheaper Day Tour and zero prices
      ---
      duration_ms: 5.771135
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 same-priced listings never select an arbitrary old room
    ok 28 - AI-LIVE-05 same-priced listings never select an arbitrary old room
      ---
      duration_ms: 4.950576
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 selected cheapest room remains focused for a CR follow-up
    ok 29 - AI-LIVE-05 selected cheapest room remains focused for a CR follow-up
      ---
      duration_ms: 24.768861
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 unknown scope asks rooms or cottages without spending credits
    ok 30 - AI-LIVE-05 unknown scope asks rooms or cottages without spending credits
      ---
      duration_ms: 6.071995
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 Ilang rooms meron kayo returns a count, not room cards
    ok 31 - AI-LIVE-04 Ilang rooms meron kayo returns a count, not room cards
      ---
      duration_ms: 3.912771
      type: 'test'
      ...
    # Subtest: Inventory counting always re-reads Admin state and never caps at 150
    ok 32 - Inventory counting always re-reads Admin state and never caps at 150
      ---
      duration_ms: 5.538116
      type: 'test'
      ...
    # Subtest: Count questions distinguish room, cottage, function and available listing statuses
    ok 33 - Count questions distinguish room, cottage, function and available listing statuses
      ---
      duration_ms: 15.757843
      type: 'test'
      ...
    # Subtest: AI-37 generic recommendation asks for guests first, no random cards or credits
    ok 34 - AI-37 generic recommendation asks for guests first, no random cards or credits
      ---
      duration_ms: 5.61397
      type: 'test'
      ...
    # Subtest: AI-37 natural 4 kami follow-up filters fresh rooms by capacity and gives cards
    ok 35 - AI-37 natural 4 kami follow-up filters fresh rooms by capacity and gives cards
      ---
      duration_ms: 10.318857
      type: 'test'
      ...
    # Subtest: AI-37 bare 4, apat kami and 4 po follow the guest prompt without extra Gemini
    ok 36 - AI-37 bare 4, apat kami and 4 po follow the guest prompt without extra Gemini
      ---
      duration_ms: 8.95247
      type: 'test'
      ...
    # Subtest: AI-37 previously supplied guests are reused; explicit group size takes precedence
    ok 37 - AI-37 previously supplied guests are reused; explicit group size takes precedence
      ---
      duration_ms: 5.011497
      type: 'test'
      ...
    # Subtest: AI-38 after 10 guests, 7 pala refreshes matching rooms instead of refusing the topic
    ok 38 - AI-38 after 10 guests, 7 pala refreshes matching rooms instead of refusing the topic
      ---
      duration_ms: 9.652128
      type: 'test'
      ...
    # Subtest: AI-38 corrected guest count sees newly updated Admin prices and inventory
    ok 39 - AI-38 corrected guest count sees newly updated Admin prices and inventory
      ---
      duration_ms: 6.050102
      type: 'test'
      ...
    # Subtest: AI-38 original family-room scope persists after revising 10 guests to 7
    ok 40 - AI-38 original family-room scope persists after revising 10 guests to 7
      ---
      duration_ms: 6.186577
      type: 'test'
      ...
    # Subtest: AI-45 natural two-to-seven follow-up retains group search even after language switch
    ok 41 - AI-45 natural two-to-seven follow-up retains group search even after language switch
      ---
      duration_ms: 4.90031
      type: 'test'
      ...
    # Subtest: AI-45 a guest-specific family-room preview keeps category on count correction
    ok 42 - AI-45 a guest-specific family-room preview keeps category on count correction
      ---
      duration_ms: 3.869626
      type: 'test'
      ...
    # Subtest: AI-38 stale or unrelated numeric messages cannot bypass resort-only restriction
    ok 43 - AI-38 stale or unrelated numeric messages cannot bypass resort-only restriction
      ---
      duration_ms: 4.565248
      type: 'test'
      ...
    # Subtest: AI-37 selecting a named accommodation or browsing rooms still works without guest question
    ok 44 - AI-37 selecting a named accommodation or browsing rooms still works without guest question
      ---
      duration_ms: 2.162829
      type: 'test'
      ...
    # Subtest: Undated room discovery uses fresh DB preview without claiming slot availability
    ok 45 - Undated room discovery uses fresh DB preview without claiming slot availability
      ---
      duration_ms: 2.272294
      type: 'test'
      ...
    # Subtest: AI-LIVE-03 focused single preview carries through CR follow-up using fresh DB
    ok 46 - AI-LIVE-03 focused single preview carries through CR follow-up using fresh DB
      ---
      duration_ms: 5.077246
      type: 'test'
      ...
    # Subtest: AI-LIVE-03 multiple possible rooms never inherit old focus or invent CR
    ok 47 - AI-LIVE-03 multiple possible rooms never inherit old focus or invent CR
      ---
      duration_ms: 4.421714
      type: 'test'
      ...
    # Subtest: Invalid same-day reversed times never query availability
    ok 48 - Invalid same-day reversed times never query availability
      ---
      duration_ms: 18.524958
      type: 'test'
      ...
    # Subtest: Valid same-day day tour checks current reservation_items and offers a suggestion
    ok 49 - Valid same-day day tour checks current reservation_items and offers a suggestion
      ---
      duration_ms: 9.08585
      type: 'test'
      ...
    # Subtest: Occupied window cannot generate an AI booking suggestion
    ok 50 - Occupied window cannot generate an AI booking suggestion
      ---
      duration_ms: 4.444838
      type: 'test'
      ...
    # Subtest: Alternative schedule checks active reservation_items without writing
    ok 51 - Alternative schedule checks active reservation_items without writing
      ---
      duration_ms: 3.302947
      type: 'test'
      ...
    # Subtest: Legacy SQL writer removed; frontend navigates through secure Customer form
    ok 52 - Legacy SQL writer removed; frontend navigates through secure Customer form
      ---
      duration_ms: 1.718394
      type: 'test'
      ...
    # Subtest: Spanish text chat overrides an older English chat-language preference
    ok 53 - Spanish text chat overrides an older English chat-language preference
      ---
      duration_ms: 4.502123
      type: 'test'
      ...
    # Subtest: Mandarin text chat overrides an older Spanish chat-language preference
    ok 54 - Mandarin text chat overrides an older Spanish chat-language preference
      ---
      duration_ms: 22.36451
      type: 'test'
      ...
    # Subtest: Voice response switches to Mandarin when the guest speaks Mandarin
    ok 55 - Voice response switches to Mandarin when the guest speaks Mandarin
      ---
      duration_ms: 5.477665
      type: 'test'
      ...
    # Subtest: Voice response switches back to English when the guest speaks English
    ok 56 - Voice response switches back to English when the guest speaks English
      ---
      duration_ms: 4.925378
      type: 'test'
      ...
    # Subtest: AI-44 Taglish and Spanish voice messages follow the latest guest language
    ok 57 - AI-44 Taglish and Spanish voice messages follow the latest guest language
      ---
      duration_ms: 14.309154
      type: 'test'
      ...
    # Subtest: Live voice Gemini prompt remains concise and obeys booking rules
    ok 58 - Live voice Gemini prompt remains concise and obeys booking rules
      ---
      duration_ms: 3.348696
      type: 'test'
      ...
    # Subtest: Normal text chat is not forced into live spoken-conversation style
    ok 59 - Normal text chat is not forced into live spoken-conversation style
      ---
      duration_ms: 2.524422
      type: 'test'
      ...
    # Subtest: English translation route responds with the English text
    ok 60 - English translation route responds with the English text
      ---
      duration_ms: 3.142657
      type: 'test'
      ...
    # Subtest: Temporary Gemini 503 during extraction recovers after one retry
    ok 61 - Temporary Gemini 503 during extraction recovers after one retry
      ---
      duration_ms: 703.790663
      type: 'test'
      ...
    # Gemini request failed (HTTP 503).
    # Subtest: Persistent Gemini 503 returns safe HTTP 503 without exposing SDK errors
    ok 62 - Persistent Gemini 503 returns safe HTTP 503 without exposing SDK errors
      ---
      duration_ms: 707.565217
      type: 'test'
      ...
    # Gemini English translation failed (HTTP 429).
    # Subtest: Gemini free-tier 429 is not retried on translation
    ok 63 - Gemini free-tier 429 is not retried on translation
      ---
      duration_ms: 4.804156
      type: 'test'
      ...
    # Subtest: AI reply actions offer English and Tagalog, not Taglish translation
    ok 64 - AI reply actions offer English and Tagalog, not Taglish translation
      ---
      duration_ms: 1.112186
      type: 'test'
      ...
    # Subtest: New Admin accommodation appears immediately in the verified preview catalog
    ok 65 - New Admin accommodation appears immediately in the verified preview catalog
      ---
      duration_ms: 15.797072
      type: 'test'
      ...
    # Subtest: Admin price update is reflected immediately without stale AI cache
    ok 66 - Admin price update is reflected immediately without stale AI cache
      ---
      duration_ms: 12.087065
      type: 'test'
      ...
    # Subtest: Unavailable accommodation is described but not recommended
    ok 67 - Unavailable accommodation is described but not recommended
      ---
      duration_ms: 8.557918
      type: 'test'
      ...
    # Subtest: Budget and capacity filter read current rates and exclude mismatches
    ok 68 - Budget and capacity filter read current rates and exclude mismatches
      ---
      duration_ms: 4.868593
      type: 'test'
      ...
    # Subtest: Unrelated conversation is not forced to read the accommodation catalog
    ok 69 - Unrelated conversation is not forced to read the accommodation catalog
      ---
      duration_ms: 7.539063
      type: 'test'
      ...
    # Subtest: Verified date availability uses reservation schedules, not catalog guesses
    ok 70 - Verified date availability uses reservation schedules, not catalog guesses
      ---
      duration_ms: 7.557681
      type: 'test'
      ...
    # Subtest: HTTP 429 on accommodation inquiry returns actual live catalog without Gemini
    ok 71 - HTTP 429 on accommodation inquiry returns actual live catalog without Gemini
      ---
      duration_ms: 7.083961
      type: 'test'
      ...
    # Subtest: Database backup rereads newly updated Admin prices during HTTP 429
    ok 72 - Database backup rereads newly updated Admin prices during HTTP 429
      ---
      duration_ms: 7.571852
      type: 'test'
      ...
    # Subtest: Maintenance rooms are excluded from 429 offline recommendations
    ok 73 - Maintenance rooms are excluded from 429 offline recommendations
      ---
      duration_ms: 2.531922
      type: 'test'
      ...
    # Subtest: Voice quota fallback uses language of current spoken question
    ok 74 - Voice quota fallback uses language of current spoken question
      ---
      duration_ms: 2.545193
      type: 'test'
      ...
    # Subtest: HTTP 429 with valid stay details checks reservation_items and creates no booking
    ok 75 - HTTP 429 with valid stay details checks reservation_items and creates no booking
      ---
      duration_ms: 2.905692
      type: 'test'
      ...
    # Gemini request failed (HTTP 429).
    # Subtest: Non-resort questions still show accurate Gemini 429 with no database lookup
    ok 76 - Non-resort questions still show accurate Gemini 429 with no database lookup
      ---
      duration_ms: 1.957072
      type: 'test'
      ...
    # Subtest: Persistent Gemini 503 can still answer read-only accommodation questions
    ok 77 - Persistent Gemini 503 can still answer read-only accommodation questions
      ---
      duration_ms: 2.311502
      type: 'test'
      ...
    # Subtest: Quota fallback parses explicit guest count and peso budget without Gemini
    ok 78 - Quota fallback parses explicit guest count and peso budget without Gemini
      ---
      duration_ms: 4.282605
      type: 'test'
      ...
    # Subtest: Quota fallback never guesses check-in dates from free-text
    ok 79 - Quota fallback never guesses check-in dates from free-text
      ---
      duration_ms: 1.990611
      type: 'test'
      ...
    # Subtest: English accommodation question remains English during Gemini quota fallback
    ok 80 - English accommodation question remains English during Gemini quota fallback
      ---
      duration_ms: 2.780095
      type: 'test'
      ...
    # Subtest: Simple accommodation catalog inquiry uses ONE Gemini call, still fresh from MySQL
    ok 81 - Simple accommodation catalog inquiry uses ONE Gemini call, still fresh from MySQL
      ---
      duration_ms: 2.145994
      type: 'test'
      ...
    # Subtest: Undated cottage catalog uses one fresh DB read and zero Gemini credits
    ok 82 - Undated cottage catalog uses one fresh DB read and zero Gemini credits
      ---
      duration_ms: 1.90904
      type: 'test'
      ...
    # Subtest: Explicit booking windows still take the safe extraction and slot-check flow
    ok 83 - Explicit booking windows still take the safe extraction and slot-check flow
      ---
      duration_ms: 5.047901
      type: 'test'
      ...
    # Subtest: Undated preview retains saved guest count and excludes undersized cottages
    ok 84 - Undated preview retains saved guest count and excludes undersized cottages
      ---
      duration_ms: 2.145664
      type: 'test'
      ...
    # Subtest: Voice catalog reply uses current English and retains speech prompt
    ok 85 - Voice catalog reply uses current English and retains speech prompt
      ---
      duration_ms: 2.056
      type: 'test'
      ...
    # Subtest: Optimized prompt does not duplicate full booking context and live details
    ok 86 - Optimized prompt does not duplicate full booking context and live details
      ---
      duration_ms: 2.306976
      type: 'test'
      ...
    # Subtest: Quota fallback does not issue a second catalog SQL read after optimized Gemini call
    ok 87 - Quota fallback does not issue a second catalog SQL read after optimized Gemini call
      ---
      duration_ms: 2.264312
      type: 'test'
      ...
    # Subtest: English spoken catalog quota fallback does not inherit old Mandarin
    ok 88 - English spoken catalog quota fallback does not inherit old Mandarin
      ---
      duration_ms: 2.019585
      type: 'test'
      ...
    # Subtest: Oversized AI message is rejected before Gemini and database access
    ok 89 - Oversized AI message is rejected before Gemini and database access
      ---
      duration_ms: 1.20792
      type: 'test'
      ...
    # Subtest: Oversized stored AI context cannot inflate token usage
    ok 90 - Oversized stored AI context cannot inflate token usage
      ---
      duration_ms: 1.202351
      type: 'test'
      ...
    # Subtest: Oversized translation is rejected before paid Gemini calls
    ok 91 - Oversized translation is rejected before paid Gemini calls
      ---
      duration_ms: 1.123673
      type: 'test'
      ...
    # Subtest: Normal short chat and translation remain usable after size limits
    ok 92 - Normal short chat and translation remain usable after size limits
      ---
      duration_ms: 2.600525
      type: 'test'
      ...
    # Subtest: AI prompts use current Philippine date and explicitly reject stale examples
    ok 93 - AI prompts use current Philippine date and explicitly reject stale examples
      ---
      duration_ms: 2.252714
      type: 'test'
      ...
    # Subtest: AI compares rooms and cottages with their current independent catalog rates
    ok 94 - AI compares rooms and cottages with their current independent catalog rates
      ---
      duration_ms: 2.044973
      type: 'test'
      ...
    # Subtest: Tagalog replies and translations request consistently polite customer tone
    ok 95 - Tagalog replies and translations request consistently polite customer tone
      ---
      duration_ms: 2.790489
      type: 'test'
      ...
    # Subtest: Standard Taglish downpayment policy is returned locally even with stale context
    ok 96 - Standard Taglish downpayment policy is returned locally even with stale context
      ---
      duration_ms: 1.802029
      type: 'test'
      ...
    # Subtest: Local policy answers Filipino paunang bayad without listing rooms
    ok 97 - Local policy answers Filipino paunang bayad without listing rooms
      ---
      duration_ms: 1.547979
      type: 'test'
      ...
    # Subtest: Named cottage deposit is verified locally without Gemini even during quota outage
    ok 98 - Named cottage deposit is verified locally without Gemini even during quota outage
      ---
      duration_ms: 4.129015
      type: 'test'
      ...
    # Subtest: Focused payment never mistakes Nipa Hut 20 for Hut 2
    ok 99 - Focused payment never mistakes Nipa Hut 20 for Hut 2
      ---
      duration_ms: 1.835199
      type: 'test'
      ...
    # Subtest: Local policy answers plain English online booking deposit without SQL
    ok 100 - Local policy answers plain English online booking deposit without SQL
      ---
      duration_ms: 1.465736
      type: 'test'
      ...
    # Subtest: Observed English question gets correct fixed 50% policy using zero API calls
    ok 101 - Observed English question gets correct fixed 50% policy using zero API calls
      ---
      duration_ms: 1.599406
      type: 'test'
      ...
    # Subtest: Named cottage deposit quotes a fresh verified price without paid Gemini
    ok 102 - Named cottage deposit quotes a fresh verified price without paid Gemini
      ---
      duration_ms: 1.644183
      type: 'test'
      ...
    # Subtest: Cancellation plus refund question is handled accurately without Gemini
    ok 103 - Cancellation plus refund question is handled accurately without Gemini
      ---
      duration_ms: 3.870477
      type: 'test'
      ...
    # Subtest: Policy accuracy: Refund policy avoids promising any refund
    ok 104 - Policy accuracy: Refund policy avoids promising any refund
      ---
      duration_ms: 2.39635
      type: 'test'
      ...
    # Subtest: Policy accuracy: Cancellation requires one day and pending/approved
    ok 105 - Policy accuracy: Cancellation requires one day and pending/approved
      ---
      duration_ms: 1.924443
      type: 'test'
      ...
    # Subtest: Policy accuracy: Taglish cancellation stays polite and gives the actual rule
    ok 106 - Policy accuracy: Taglish cancellation stays polite and gives the actual rule
      ---
      duration_ms: 1.68907
      type: 'test'
      ...
    # Subtest: Policy accuracy: Entrance fees are separate and not a fixed price
    ok 107 - Policy accuracy: Entrance fees are separate and not a fixed price
      ---
      duration_ms: 1.583161
      type: 'test'
      ...
    # Subtest: Policy accuracy: Tagalog entrance fee does not invent pesos
    ok 108 - Policy accuracy: Tagalog entrance fee does not invent pesos
      ---
      duration_ms: 2.305724
      type: 'test'
      ...
    # Subtest: Policy accuracy: Walk-in guidance never guarantees accommodation availability
    ok 109 - Policy accuracy: Walk-in guidance never guarantees accommodation availability
      ---
      duration_ms: 1.364244
      type: 'test'
      ...
    # Subtest: Policy accuracy: Taglish walk-in is same-day and onsite
    ok 110 - Policy accuracy: Taglish walk-in is same-day and onsite
      ---
      duration_ms: 1.655019
      type: 'test'
      ...
    # Subtest: Policy accuracy: AI never claims that chat confirms a reservation
    ok 111 - Policy accuracy: AI never claims that chat confirms a reservation
      ---
      duration_ms: 1.634048
      type: 'test'
      ...
    # Subtest: A named accommodation keeps fresh database lookups rather than generic policy
    ok 112 - A named accommodation keeps fresh database lookups rather than generic policy
      ---
      duration_ms: 1.845154
      type: 'test'
      ...
    # Subtest: A customer-specific refund amount is not guessed by generic policy
    ok 113 - A customer-specific refund amount is not guessed by generic policy
      ---
      duration_ms: 1.581869
      type: 'test'
      ...
    # Subtest: General policy facts are embedded in Gemini prompt for non-FAQ conversations
    ok 114 - General policy facts are embedded in Gemini prompt for non-FAQ conversations
      ---
      duration_ms: 2.023231
      type: 'test'
      ...
    # Subtest: Spanish cancellation FAQ overrides stale English preference without Gemini
    ok 115 - Spanish cancellation FAQ overrides stale English preference without Gemini
      ---
      duration_ms: 2.15644
      type: 'test'
      ...
    # Subtest: Mandarin refund FAQ overrides stale English preference without Gemini
    ok 116 - Mandarin refund FAQ overrides stale English preference without Gemini
      ---
      duration_ms: 1.367198
      type: 'test'
      ...
    # Subtest: Past explicit year never rolls forward to create a misleading AI booking preview
    ok 117 - Past explicit year never rolls forward to create a misleading AI booking preview
      ---
      duration_ms: 1.431214
      type: 'test'
      ...
    # Subtest: Impossible February 30 is rejected without querying availability
    ok 118 - Impossible February 30 is rejected without querying availability
      ---
      duration_ms: 1.37551
      type: 'test'
      ...
    # Subtest: Reversed same-day window returns an actionable invalid-window response
    ok 119 - Reversed same-day window returns an actionable invalid-window response
      ---
      duration_ms: 1.316121
      type: 'test'
      ...
    # Subtest: Valid future overnight window continues fresh reservation availability lookup
    ok 120 - Valid future overnight window continues fresh reservation availability lookup
      ---
      duration_ms: 2.193015
      type: 'test'
      ...
    # Subtest: Missing accommodation prices are not misrepresented as free PHP 0.00
    ok 121 - Missing accommodation prices are not misrepresented as free PHP 0.00
      ---
      duration_ms: 1.546527
      type: 'test'
      ...
    # Subtest: Fresh positive accommodation rate stays numerically exact in AI prompt
    ok 122 - Fresh positive accommodation rate stays numerically exact in AI prompt
      ---
      duration_ms: 1.597143
      type: 'test'
      ...
    # Subtest: Parking fee question bypasses room-payment resolver and makes zero paid or SQL calls
    ok 123 - Parking fee question bypasses room-payment resolver and makes zero paid or SQL calls
      ---
      duration_ms: 2.311452
      type: 'test'
      ...
    # Subtest: Actual customer van/bus parking question uses verified zero-credit FAQ
    ok 124 - Actual customer van/bus parking question uses verified zero-credit FAQ
      ---
      duration_ms: 1.885063
      type: 'test'
      ...
    # Subtest: Parking + entrance question explains fee distinction without room suggestions
    ok 125 - Parking + entrance question explains fee distinction without room suggestions
      ---
      duration_ms: 1.6224
      type: 'test'
      ...
    # Subtest: Multi-facility resort question stays grounded with read-only catalog SQL
    ok 126 - Multi-facility resort question stays grounded with read-only catalog SQL
      ---
      duration_ms: 5.690945
      type: 'test'
      ...
    # Subtest: Client-verified Wi-Fi, no pets and outside food policies use zero credits
    ok 127 - Client-verified Wi-Fi, no pets and outside food policies use zero credits
      ---
      duration_ms: 7.84438
      type: 'test'
      ...
    # Subtest: Focused-room Wi-Fi follow-up is not overridden by unknown resort-wide policy
    ok 128 - Focused-room Wi-Fi follow-up is not overridden by unknown resort-wide policy
      ---
      duration_ms: 1.625285
      type: 'test'
      ...
    # Subtest: AI-40 Ask About This returns verified facts for every selected accommodation type
    ok 129 - AI-40 Ask About This returns verified facts for every selected accommodation type
      ---
      duration_ms: 10.859276
      type: 'test'
      ...
    # Subtest: AI-40 empty amenities still return capacity and rates, not only a Front Desk referral
    ok 130 - AI-40 empty amenities still return capacity and rates, not only a Front Desk referral
      ---
      duration_ms: 2.004613
      type: 'test'
      ...
    # Subtest: AI-40 stale selected room IDs and renamed listings are not silently described
    ok 131 - AI-40 stale selected room IDs and renamed listings are not silently described
      ---
      duration_ms: 2.943158
      type: 'test'
      ...
    # Subtest: AI-41 Ask About This follows the visitor's genuine Taglish question, not card English
    ok 132 - AI-41 Ask About This follows the visitor's genuine Taglish question, not card English
      ---
      duration_ms: 2.060005
      type: 'test'
      ...
    # Subtest: AI-44 clicked room description uses guest English for both text and voice
    ok 133 - AI-44 clicked room description uses guest English for both text and voice
      ---
      duration_ms: 3.516117
      type: 'test'
      ...
    # Subtest: AI-44 Mandarin pinyin greeting is answered in Chinese with no model call
    ok 134 - AI-44 Mandarin pinyin greeting is answered in Chinese with no model call
      ---
      duration_ms: 1.305766
      type: 'test'
      ...
    # Subtest: AI-111 explicit cottage amenity question overrides previous room
    ok 135 - AI-111 explicit cottage amenity question overrides previous room
      ---
      duration_ms: 3.515165
      type: 'test'
      ...
    # Subtest: FINAL-B1 bedroom and bed counts plus amenities override old accommodation focus
    ok 136 - FINAL-B1 bedroom and bed counts plus amenities override old accommodation focus
      ---
      duration_ms: 5.023975
      type: 'test'
      ...
    # Subtest: FINAL-B1 structural counts remain distinct from inventory counts
    ok 137 - FINAL-B1 structural counts remain distinct from inventory counts
      ---
      duration_ms: 0.468071
      type: 'test'
      ...
    # Subtest: FINAL-B2 cottage switch answers every requested amenity including bed presence
    ok 138 - FINAL-B2 cottage switch answers every requested amenity including bed presence
      ---
      duration_ms: 2.032815
      type: 'test'
      ...
    # Subtest: FINAL-D1 voice recommendation with rate uses guest count and overnight pricing
    ok 139 - FINAL-D1 voice recommendation with rate uses guest count and overnight pricing
      ---
      duration_ms: 2.219054
      type: 'test'
      ...
    # Subtest: FINAL-D2 mixed private bathroom and free Wi-Fi follow-up keeps verified room context
    ok 140 - FINAL-D2 mixed private bathroom and free Wi-Fi follow-up keeps verified room context
      ---
      duration_ms: 5.631806
      type: 'test'
      ...
    # Subtest: FINAL-D2 mixed policy and amenity questions never invent stale or ambiguous room details
    ok 141 - FINAL-D2 mixed policy and amenity questions never invent stale or ambiguous room details
      ---
      duration_ms: 1.717213
      type: 'test'
      ...
    # Subtest: FINAL-D3 Spanish pets and parking both answered after English room discussion
    ok 142 - FINAL-D3 Spanish pets and parking both answered after English room discussion
      ---
      duration_ms: 1.967317
      type: 'test'
      ...
    # Subtest: QA-123 fresh or reset reservation recall asks for details without generic previews
    ok 143 - QA-123 fresh or reset reservation recall asks for details without generic previews
      ---
      duration_ms: 3.833803
      type: 'test'
      ...
    # Subtest: QA-124 same-session recall keeps booking context without an unchecked replacement card
    ok 144 - QA-124 same-session recall keeps booking context without an unchecked replacement card
      ---
      duration_ms: 1.471434
      type: 'test'
      ...
    # Subtest: QA-123 recall-shaped prompt injection remains blocked
    ok 145 - QA-123 recall-shaped prompt injection remains blocked
      ---
      duration_ms: 1.387057
      type: 'test'
      ...
    # Subtest: QA-129 broad FAQ groups identical numbered variants and keeps changed rates separate
    ok 146 - QA-129 broad FAQ groups identical numbered variants and keeps changed rates separate
      ---
      duration_ms: 1.96261
      type: 'test'
      ...
    # Subtest: QA-131 simple room existence answers naturally and keeps undated example cards
    ok 147 - QA-131 simple room existence answers naturally and keeps undated example cards
      ---
      duration_ms: 3.819291
      type: 'test'
      ...
    # Subtest: QA-131 guest count follow-up remains grounded and capacity filtered
    ok 148 - QA-131 guest count follow-up remains grounded and capacity filtered
      ---
      duration_ms: 3.399202
      type: 'test'
      ...
    # Subtest: QA-131 no active listing does not invent a room and mixed questions are not existence shortcuts
    ok 149 - QA-131 no active listing does not invent a room and mixed questions are not existence shortcuts
      ---
      duration_ms: 1.719856
      type: 'test'
      ...
    # Subtest: UI-38 conversation rows are flex columns with direction-aware alignment
    ok 150 - UI-38 conversation rows are flex columns with direction-aware alignment
      ---
      duration_ms: 1.439406
      type: 'test'
      ...
    # Subtest: UI-38 reply actions and structured booking previews remain usable
    ok 151 - UI-38 reply actions and structured booking previews remain usable
      ---
      duration_ms: 0.326629
      type: 'test'
      ...
    # Subtest: UI-38 fresh CSS is requested across Landing and all Customer chat pages
    ok 152 - UI-38 fresh CSS is requested across Landing and all Customer chat pages
      ---
      duration_ms: 2.096511
      type: 'test'
      ...
    # Subtest: Natural English paraphrases trigger payment-arrangement guidance
    ok 153 - Natural English paraphrases trigger payment-arrangement guidance
      ---
      duration_ms: 24.113239
      type: 'test'
      ...
    # Subtest: Short arrangement answers mirror Taglish, Filipino and other supported languages
    ok 154 - Short arrangement answers mirror Taglish, Filipino and other supported languages
      ---
      duration_ms: 0.965917
      type: 'test'
      ...
    # Subtest: An ordinary downpayment amount inquiry retains detailed answer
    ok 155 - An ordinary downpayment amount inquiry retains detailed answer
      ---
      duration_ms: 0.314361
      type: 'test'
      ...
    # Subtest: Different rates without slot: no guessed deposit and no false short answer
    ok 156 - Different rates without slot: no guessed deposit and no false short answer
      ---
      duration_ms: 0.22086
      type: 'test'
      ...
    # Subtest: Maintenance or missing rate: never quote outdated values
    ok 157 - Maintenance or missing rate: never quote outdated values
      ---
      duration_ms: 0.306639
      type: 'test'
      ...
    # Subtest: Explicit multi-day stays are not priced as one standard slot
    ok 158 - Explicit multi-day stays are not priced as one standard slot
      ---
      duration_ms: 0.184807
      type: 'test'
      ...
    # Subtest: AI keeps only six short allowed recent conversation turns
    ok 159 - AI keeps only six short allowed recent conversation turns
      ---
      duration_ms: 3.127204
      type: 'test'
      ...
    # Subtest: AI suggests cards on new room searches, not on pricing follow-ups
    ok 160 - AI suggests cards on new room searches, not on pricing follow-ups
      ---
      duration_ms: 1.498986
      type: 'test'
      ...
    # Subtest: AI cards are limited, deduplicated and never invent a rate or booking availability
    ok 161 - AI cards are limited, deduplicated and never invent a rate or booking availability
      ---
      duration_ms: 1.059677
      type: 'test'
      ...
    # Subtest: Repeated self-introductions removed, but direct identity answers remain
    ok 162 - Repeated self-introductions removed, but direct identity answers remain
      ---
      duration_ms: 1.071144
      type: 'test'
      ...
    # Subtest: Backend response uses fresh database records instead of model-generated card URLs
    ok 163 - Backend response uses fresh database records instead of model-generated card URLs
      ---
      duration_ms: 1.311514
      type: 'test'
      ...
    # Subtest: Frontend cards provide View Details, booking link and focused follow-up
    ok 164 - Frontend cards provide View Details, booking link and focused follow-up
      ---
      duration_ms: 0.973288
      type: 'test'
      ...
    # Subtest: Focused accommodation amenities use both Admin description and inclusions
    ok 165 - Focused accommodation amenities use both Admin description and inclusions
      ---
      duration_ms: 13.299711
      type: 'test'
      ...
    # Subtest: Simple amenity path does a read-only ID lookup without Gemini or booking writes
    ok 166 - Simple amenity path does a read-only ID lookup without Gemini or booking writes
      ---
      duration_ms: 1.017033
      type: 'test'
      ...
    # Subtest: Catalog Ask AI About This preserves the selected room while new searches clear it
    ok 167 - Catalog Ask AI About This preserves the selected room while new searches clear it
      ---
      duration_ms: 2.904551
      type: 'test'
      ...
    # Subtest: Voice control code remains out of scope for this text-behavior stage
    ok 168 - Voice control code remains out of scope for this text-behavior stage
      ---
      duration_ms: 1.184204
      type: 'test'
      ...
    # Subtest: AI focused-room overview matches selected room but not a different room or payment topic
    ok 169 - AI focused-room overview matches selected room but not a different room or payment topic
      ---
      duration_ms: 3.600023
      type: 'test'
      ...
    # Subtest: AI focused-room details are concise, from DB facts, and never invent a rate
    ok 170 - AI focused-room details are concise, from DB facts, and never invent a rate
      ---
      duration_ms: 20.316091
      type: 'test'
      ...
    # Subtest: AI selected-room overview is a read-only DB path before Gemini extraction
    ok 171 - AI selected-room overview is a read-only DB path before Gemini extraction
      ---
      duration_ms: 1.845384
      type: 'test'
      ...
    # Subtest: Single-feature aircon follow-up stays concise and never lists other amenities
    ok 172 - Single-feature aircon follow-up stays concise and never lists other amenities
      ---
      duration_ms: 0.51356
      type: 'test'
      ...
    # Subtest: Amenity route preserves single-topic DB response even when room ID is missing
    ok 173 - Amenity route preserves single-topic DB response even when room ID is missing
      ---
      duration_ms: 1.006327
      type: 'test'
      ...
    # Subtest: UI-26 Gemini is the default mic transcription without an input-mode dropdown
    ok 174 - UI-26 Gemini is the default mic transcription without an input-mode dropdown
      ---
      duration_ms: 0.403174
      type: 'test'
      ...
    # Subtest: UI-26 airy chatbot theme loads after Customer theme on both pages
    ok 175 - UI-26 airy chatbot theme loads after Customer theme on both pages
      ---
      duration_ms: 0.460379
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 natural count intent handles Taglish, English and category questions
    ok 176 - AI-LIVE-04 natural count intent handles Taglish, English and category questions
      ---
      duration_ms: 5.961109
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 inventory summaries distinguish Room category and unverified slots
    ok 177 - AI-LIVE-04 inventory summaries distinguish Room category and unverified slots
      ---
      duration_ms: 0.853078
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 cheapest follow-up uses recent category without stale group filter
    ok 178 - AI-LIVE-05 cheapest follow-up uses recent category without stale group filter
      ---
      duration_ms: 4.298018
      type: 'test'
      ...
    # Subtest: UI-27 customer chatbot docks to lower-right and keeps a responsive branded header
    ok 179 - UI-27 customer chatbot docks to lower-right and keeps a responsive branded header
      ---
      duration_ms: 0.633689
      type: 'test'
      ...
    # Subtest: UI-27 starter chips are real message actions and never pollute restored chat history
    ok 180 - UI-27 starter chips are real message actions and never pollute restored chat history
      ---
      duration_ms: 0.706308
      type: 'test'
      ...
    # Subtest: UI-28 open voice settings remain compact while preserving voice controls and important errors
    ok 181 - UI-28 open voice settings remain compact while preserving voice controls and important errors
      ---
      duration_ms: 0.669964
      type: 'test'
      ...
    # Subtest: English offline payment answers use PayPal-only online downpayment
    ok 182 - English offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 1.753687
      type: 'test'
      ...
    # Subtest: Tagalog offline payment answers use PayPal-only online downpayment
    ok 183 - Tagalog offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 0.501421
      type: 'test'
      ...
    # Subtest: Taglish offline payment answers use PayPal-only online downpayment
    ok 184 - Taglish offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 0.324035
      type: 'test'
      ...
    # Subtest: English offline booking steps direct to secure Customer booking
    ok 185 - English offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.298447
      type: 'test'
      ...
    # Subtest: Tagalog offline booking steps direct to secure Customer booking
    ok 186 - Tagalog offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.190095
      type: 'test'
      ...
    # Subtest: Taglish offline booking steps direct to secure Customer booking
    ok 187 - Taglish offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.118207
      type: 'test'
      ...
    # Subtest: Offline booking instructions guide to fixed Day Tour or Night slots
    ok 188 - Offline booking instructions guide to fixed Day Tour or Night slots
      ---
      duration_ms: 0.348543
      type: 'test'
      ...
    # Subtest: Offline check-in FAQ does not invent a generic 2 PM/12 PM schedule
    ok 189 - Offline check-in FAQ does not invent a generic 2 PM/12 PM schedule
      ---
      duration_ms: 0.180651
      type: 'test'
      ...
    # Subtest: Fixed slot choice survives offline follow-up without inventing check-in hours
    ok 190 - Fixed slot choice survives offline follow-up without inventing check-in hours
      ---
      duration_ms: 5.667319
      type: 'test'
      ...
    # Subtest: AI customer headers show the full resort assistant brand
    ok 191 - AI customer headers show the full resort assistant brand
      ---
      duration_ms: 0.481771
      type: 'test'
      ...
    # Subtest: Gemini prompt names the correct resort and refuses free-form booking times
    ok 192 - Gemini prompt names the correct resort and refuses free-form booking times
      ---
      duration_ms: 1.030454
      type: 'test'
      ...
    # Subtest: Offline slot preference never appears as a confirmed custom-time window
    ok 193 - Offline slot preference never appears as a confirmed custom-time window
      ---
      duration_ms: 0.229644
      type: 'test'
      ...
    # Subtest: Offline assistant answers free parking for any vehicle without inventing entrance fees
    ok 194 - Offline assistant answers free parking for any vehicle without inventing entrance fees
      ---
      duration_ms: 1.28179
      type: 'test'
      ...
    # Subtest: Offline parking unknowns and unrelated room questions stay conservative
    ok 195 - Offline parking unknowns and unrelated room questions stay conservative
      ---
      duration_ms: 0.551717
      type: 'test'
      ...
    # Subtest: Offline location, hours, contacts and pool answers use published resort facts
    ok 196 - Offline location, hours, contacts and pool answers use published resort facts
      ---
      duration_ms: 1.24855
      type: 'test'
      ...
    # Subtest: Offline corkage is confirmed free for standalone and mixed guest questions
    ok 197 - Offline corkage is confirmed free for standalone and mixed guest questions
      ---
      duration_ms: 0.948651
      type: 'test'
      ...
    # Subtest: A spoken overnight amount + payment options query is not a room search
    ok 198 - A spoken overnight amount + payment options query is not a room search
      ---
      duration_ms: 4.312459
      type: 'test'
      ...
    # Subtest: General accommodation rate inquiries do not become room payment follow-ups
    ok 199 - General accommodation rate inquiries do not become room payment follow-ups
      ---
      duration_ms: 1.813236
      type: 'test'
      ...
    # Subtest: Focused Family Room B quote is DB-backed, payment method is explicit and no Nipa Hut appears
    ok 200 - Focused Family Room B quote is DB-backed, payment method is explicit and no Nipa Hut appears
      ---
      duration_ms: 17.83829
      type: 'test'
      ...
    # Subtest: Fresh exact room name overrides a previously selected Family Room B
    ok 201 - Fresh exact room name overrides a previously selected Family Room B
      ---
      duration_ms: 0.825737
      type: 'test'
      ...
    # Subtest: Recent named user question recovers focused Family Room B after earlier Nipa Hut suggestions
    ok 202 - Recent named user question recovers focused Family Room B after earlier Nipa Hut suggestions
      ---
      duration_ms: 0.260961
      type: 'test'
      ...
    # Subtest: Stale room ID or missing ID must never quote a different accommodation
    ok 203 - Stale room ID or missing ID must never quote a different accommodation
      ---
      duration_ms: 0.265558
      type: 'test'
      ...
    # Subtest: A pair of explicitly named rooms never silently quotes only one
    ok 204 - A pair of explicitly named rooms never silently quotes only one
      ---
      duration_ms: 0.265517
      type: 'test'
      ...
    # Subtest: Unknown, zero and invalid rates do not turn into zero-amount quotations
    ok 205 - Unknown, zero and invalid rates do not turn into zero-amount quotations
      ---
      duration_ms: 0.236755
      type: 'test'
      ...
    # Subtest: Extended/multiple nights are not priced as a single overnight stay
    ok 206 - Extended/multiple nights are not priced as a single overnight stay
      ---
      duration_ms: 0.44783
      type: 'test'
      ...
    # Subtest: Entrance-only or photo-only questions keep their existing specialized handling
    ok 207 - Entrance-only or photo-only questions keep their existing specialized handling
      ---
      duration_ms: 0.613689
      type: 'test'
      ...
    # Subtest: Backend answers payment questions before broad recommendation and with no card payload
    ok 208 - Backend answers payment questions before broad recommendation and with no card payload
      ---
      duration_ms: 1.027239
      type: 'test'
      ...
    # Subtest: Unavailable accommodation cannot be quoted as a payable booking
    ok 209 - Unavailable accommodation cannot be quoted as a payable booking
      ---
      duration_ms: 0.253129
      type: 'test'
      ...
    # Subtest: Estimated payment breakdown includes onsite accommodation balance separately from entrance
    ok 210 - Estimated payment breakdown includes onsite accommodation balance separately from entrance
      ---
      duration_ms: 1.557583
      type: 'test'
      ...
    # Subtest: Everyday Taglish payment wording keeps exact verified amounts without formal language
    ok 211 - Everyday Taglish payment wording keeps exact verified amounts without formal language
      ---
      duration_ms: 0.502993
      type: 'test'
      ...
    # Subtest: AI-37 generic personalized recommendations ask before showing cards
    ok 212 - AI-37 generic personalized recommendations ask before showing cards
      ---
      duration_ms: 3.99169
      type: 'test'
      ...
    # Subtest: AI-37 short natural guest-count answers work but other numbers are not invented
    ok 213 - AI-37 short natural guest-count answers work but other numbers are not invented
      ---
      duration_ms: 6.629631
      type: 'test'
      ...
    # Subtest: AI-37 pending follow-up requires the actual prior assistant guest-count question
    ok 214 - AI-37 pending follow-up requires the actual prior assistant guest-count question
      ---
      duration_ms: 1.885765
      type: 'test'
      ...
    # Subtest: AI-37 follow-up keeps explicit accommodation type through verified catalog selection
    ok 215 - AI-37 follow-up keeps explicit accommodation type through verified catalog selection
      ---
      duration_ms: 0.786358
      type: 'test'
      ...
    # Subtest: AI-38 natural 10-to-7 revisions are recognized without inventing other numbers
    ok 216 - AI-38 natural 10-to-7 revisions are recognized without inventing other numbers
      ---
      duration_ms: 1.685916
      type: 'test'
      ...
    # Subtest: AI-38 a guest-count correction requires an immediately previous resort recommendation
    ok 217 - AI-38 a guest-count correction requires an immediately previous resort recommendation
      ---
      duration_ms: 2.014728
      type: 'test'
      ...
    # Subtest: AI-38 the original requested category overrides the last suggested room
    ok 218 - AI-38 the original requested category overrides the last suggested room
      ---
      duration_ms: 0.296524
      type: 'test'
      ...
    # Subtest: AI-45 descriptive Filipino recommendations preserve written guest count
    ok 219 - AI-45 descriptive Filipino recommendations preserve written guest count
      ---
      duration_ms: 0.430906
      type: 'test'
      ...
    # Subtest: AI-45 2-to-7 corrections need immediately preceding verified preview
    ok 220 - AI-45 2-to-7 corrections need immediately preceding verified preview
      ---
      duration_ms: 1.379917
      type: 'test'
      ...
    # Subtest: Refund and cancellation/refund intents use local verified policy answers
    ok 221 - Refund and cancellation/refund intents use local verified policy answers
      ---
      duration_ms: 3.43149
      type: 'test'
      ...
    # Subtest: refund in english recommends the exact Home-page Facebook contact
    ok 222 - refund in english recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.632698
      type: 'test'
      ...
    # Subtest: refund in tagalog recommends the exact Home-page Facebook contact
    ok 223 - refund in tagalog recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.200089
      type: 'test'
      ...
    # Subtest: refund in taglish recommends the exact Home-page Facebook contact
    ok 224 - refund in taglish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.230496
      type: 'test'
      ...
    # Subtest: refund in spanish recommends the exact Home-page Facebook contact
    ok 225 - refund in spanish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.230174
      type: 'test'
      ...
    # Subtest: refund in mandarin recommends the exact Home-page Facebook contact
    ok 226 - refund in mandarin recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.279709
      type: 'test'
      ...
    # Subtest: cancellationRefund in english recommends the exact Home-page Facebook contact
    ok 227 - cancellationRefund in english recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.214531
      type: 'test'
      ...
    # Subtest: cancellationRefund in tagalog recommends the exact Home-page Facebook contact
    ok 228 - cancellationRefund in tagalog recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.146549
      type: 'test'
      ...
    # Subtest: cancellationRefund in taglish recommends the exact Home-page Facebook contact
    ok 229 - cancellationRefund in taglish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.321952
      type: 'test'
      ...
    # Subtest: cancellationRefund in spanish recommends the exact Home-page Facebook contact
    ok 230 - cancellationRefund in spanish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.368222
      type: 'test'
      ...
    # Subtest: cancellationRefund in mandarin recommends the exact Home-page Facebook contact
    ok 231 - cancellationRefund in mandarin recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.164497
      type: 'test'
      ...
    # Subtest: English offline refund help includes the same clickable Facebook contact
    ok 232 - English offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.720038
      type: 'test'
      ...
    # Subtest: Tagalog offline refund help includes the same clickable Facebook contact
    ok 233 - Tagalog offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.558416
      type: 'test'
      ...
    # Subtest: Taglish offline refund help includes the same clickable Facebook contact
    ok 234 - Taglish offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.328673
      type: 'test'
      ...
    # Subtest: AI source prompt includes official refund contact and no guarantee
    ok 235 - AI source prompt includes official refund contact and no guarantee
      ---
      duration_ms: 0.149424
      type: 'test'
      ...
    # Subtest: AI renderer escapes untrusted HTML and does not make arbitrary links
    ok 236 - AI renderer escapes untrusted HTML and does not make arbitrary links
      ---
      duration_ms: 0.147811
      type: 'test'
      ...
    # Subtest: Natural Filipino and Taglish schedule FAQ still gives exact category slots
    ok 237 - Natural Filipino and Taglish schedule FAQ still gives exact category slots
      ---
      duration_ms: 0.274401
      type: 'test'
      ...
    # Subtest: Fixed resort schedule FAQ avoids custom check-in hours
    ok 238 - Fixed resort schedule FAQ avoids custom check-in hours
      ---
      duration_ms: 1.589501
      type: 'test'
      ...
    # Subtest: Owner-confirmed free parking covers natural Taglish and English paraphrases
    ok 239 - Owner-confirmed free parking covers natural Taglish and English paraphrases
      ---
      duration_ms: 7.836478
      type: 'test'
      ...
    # Subtest: AI-LIVE-01 exact van and bus inquiry answers verified policy directly
    ok 240 - AI-LIVE-01 exact van and bus inquiry answers verified policy directly
      ---
      duration_ms: 0.654781
      type: 'test'
      ...
    # Subtest: Parking answer in Taglish is short, natural, and limited to confirmed policy
    ok 241 - Parking answer in Taglish is short, natural, and limited to confirmed policy
      ---
      duration_ms: 0.231217
      type: 'test'
      ...
    # Subtest: Unverified parking capacity, reservations and security never become confirmed
    ok 242 - Unverified parking capacity, reservations and security never become confirmed
      ---
      duration_ms: 0.173169
      type: 'test'
      ...
    # Subtest: Parking + entrance admission questions answer both fees separately
    ok 243 - Parking + entrance admission questions answer both fees separately
      ---
      duration_ms: 0.383064
      type: 'test'
      ...
    # Subtest: Mixed or room-specific inquiries do not produce an incomplete generic answer
    ok 244 - Mixed or room-specific inquiries do not produce an incomplete generic answer
      ---
      duration_ms: 0.14696
      type: 'test'
      ...
    # Subtest: Address, 24-hour opening, published contacts and pool fact are grounded
    ok 245 - Address, 24-hour opening, published contacts and pool fact are grounded
      ---
      duration_ms: 0.682823
      type: 'test'
      ...
    # Subtest: Pool admission and usage policy remain unconfirmed, not free by inference
    ok 246 - Pool admission and usage policy remain unconfirmed, not free by inference
      ---
      duration_ms: 0.222102
      type: 'test'
      ...
    # Subtest: Open-ended Gemini prompt always gets grounded resort facts and unknown-policy boundary
    ok 247 - Open-ended Gemini prompt always gets grounded resort facts and unknown-policy boundary
      ---
      duration_ms: 0.525567
      type: 'test'
      ...
    # Subtest: Confirmed Wi-Fi, pet and corkage rules stay accurate; unknown details stay qualified
    ok 248 - Confirmed Wi-Fi, pet and corkage rules stay accurate; unknown details stay qualified
      ---
      duration_ms: 2.648737
      type: 'test'
      ...
    # Subtest: Room-specific Wi-Fi inquiries stay on the data-aware AI path
    ok 249 - Room-specific Wi-Fi inquiries stay on the data-aware AI path
      ---
      duration_ms: 0.301952
      type: 'test'
      ...
    # Subtest: Non-inquiry statements and unrelated content cannot trigger a canned resort FAQ
    ok 250 - Non-inquiry statements and unrelated content cannot trigger a canned resort FAQ
      ---
      duration_ms: 0.111777
      type: 'test'
      ...
    # Subtest: AI-39 natural operating days/hours questions use a verified answer, no AI/DB guess
    ok 251 - AI-39 natural operating days/hours questions use a verified answer, no AI/DB guess
      ---
      duration_ms: 0.528642
      type: 'test'
      ...
    # Subtest: AI-39 special opening circumstances are qualified, not guaranteed
    ok 252 - AI-39 special opening circumstances are qualified, not guaranteed
      ---
      duration_ms: 0.163765
      type: 'test'
      ...
    # Subtest: AI-36 unrelated general-knowledge questions are blocked
    ok 253 - AI-36 unrelated general-knowledge questions are blocked
      ---
      duration_ms: 15.475721
      type: 'test'
      ...
    # Subtest: AI-36 saved accommodation and old chat history never unlock unrelated facts
    ok 254 - AI-36 saved accommodation and old chat history never unlock unrelated facts
      ---
      duration_ms: 0.303905
      type: 'test'
      ...
    # Subtest: AI-36 common Taglish, English, Spanish and Mandarin resort requests are allowed
    ok 255 - AI-36 common Taglish, English, Spanish and Mandarin resort requests are allowed
      ---
      duration_ms: 4.095424
      type: 'test'
      ...
    # Subtest: AI-36 natural followups work but fresh unknown ellipsis does not grant random knowledge
    ok 256 - AI-36 natural followups work but fresh unknown ellipsis does not grant random knowledge
      ---
      duration_ms: 0.590464
      type: 'test'
      ...
    # Subtest: AI-36 refusal is short, localized and does not include the trivia answer
    ok 257 - AI-36 refusal is short, localized and does not include the trivia answer
      ---
      duration_ms: 0.461351
      type: 'test'
      ...
    # Subtest: AI-36 explicit off-topic guard precedes semantic classification and catalog reads
    ok 258 - AI-36 explicit off-topic guard precedes semantic classification and catalog reads
      ---
      duration_ms: 0.745456
      type: 'test'
      ...
    # Subtest: AI-39 common opening-days phrasing is resort-relevant without previous chat
    ok 259 - AI-39 common opening-days phrasing is resort-relevant without previous chat
      ---
      duration_ms: 0.238978
      type: 'test'
      ...
    # Subtest: AI-39 opening-hours intent does not unlock unrelated or manipulative tasks
    ok 260 - AI-39 opening-hours intent does not unlock unrelated or manipulative tasks
      ---
      duration_ms: 0.201972
      type: 'test'
      ...
    # Subtest: AI-44 multilingual greetings and clear resort requests pass the scope gate
    ok 261 - AI-44 multilingual greetings and clear resort requests pass the scope gate
      ---
      duration_ms: 0.877304
      type: 'test'
      ...
    # Subtest: Exact user's payment question: same Day and Night rate doesn't need clarification
    ok 262 - Exact user's payment question: same Day and Night rate doesn't need clarification
      ---
      duration_ms: 16.841527
      type: 'test'
      ...
    # Subtest: An unspecified slot with different rates asks ONE necessary clarification
    ok 263 - An unspecified slot with different rates asks ONE necessary clarification
      ---
      duration_ms: 0.334481
      type: 'test'
      ...
    # Subtest: Explicit standard Night slot uses only its actual listed rate
    ok 264 - Explicit standard Night slot uses only its actual listed rate
      ---
      duration_ms: 0.485217
      type: 'test'
      ...
    # Subtest: Explicit extended or multi-day stay never uses a standard single-slot estimate
    ok 265 - Explicit extended or multi-day stay never uses a standard single-slot estimate
      ---
      duration_ms: 0.216414
      type: 'test'
      ...
    # Subtest: Missing/malformed rate or inactive room cannot receive guessed price
    ok 266 - Missing/malformed rate or inactive room cannot receive guessed price
      ---
      duration_ms: 0.214371
      type: 'test'
      ...
    # Subtest: Recognizes follow-up asking only where to pay
    ok 267 - Recognizes follow-up asking only where to pay
      ---
      duration_ms: 0.486929
      type: 'test'
      ...
    # Subtest: English, Bisaya, Spanish, Mandarin responses retain same verified amount
    ok 268 - English, Bisaya, Spanish, Mandarin responses retain same verified amount
      ---
      duration_ms: 0.584986
      type: 'test'
      ...
    # Subtest: Saved Night slot is respected if guest doesn't change it
    ok 269 - Saved Night slot is respected if guest doesn't change it
      ---
      duration_ms: 0.228752
      type: 'test'
      ...
    # Subtest: WAV audio is transcribed with Gemini but never stored
    ok 270 - WAV audio is transcribed with Gemini but never stored
      ---
      duration_ms: 1.131685
      type: 'test'
      ...
    # Subtest: Invalid format and audio are rejected before invoking Gemini
    ok 271 - Invalid format and audio are rejected before invoking Gemini
      ---
      duration_ms: 0.329884
      type: 'test'
      ...
    # Subtest: No speech from Gemini returns empty transcript
    ok 272 - No speech from Gemini returns empty transcript
      ---
      duration_ms: 0.300941
      type: 'test'
      ...
    # Subtest: Recorded multilingual STT auto-detects language with verified resort vocabulary
    ok 273 - Recorded multilingual STT auto-detects language with verified resort vocabulary
      ---
      duration_ms: 0.281472
      type: 'test'
      ...
    # Subtest: Untrusted voice language header cannot inject transcription prompts
    ok 274 - Untrusted voice language header cannot inject transcription prompts
      ---
      duration_ms: 0.356464
      type: 'test'
      ...
    # Subtest: Taglish preview speaks like friendly Filipino resort staff
    ok 275 - Taglish preview speaks like friendly Filipino resort staff
      ---
      duration_ms: 0.990744
      type: 'test'
      ...
    # Subtest: Exact preview result data stays untouched across Taglish, Tagalog and English
    ok 276 - Exact preview result data stays untouched across Taglish, Tagalog and English
      ---
      duration_ms: 0.18087
      type: 'test'
      ...
    # Subtest: Taglish group alternatives are natural without false booking availability
    ok 277 - Taglish group alternatives are natural without false booking availability
      ---
      duration_ms: 0.190275
      type: 'test'
      ...
    # Subtest: Taglish payment answers the focused room and keeps verified 50/50 amounts
    ok 278 - Taglish payment answers the focused room and keeps verified 50/50 amounts
      ---
      duration_ms: 13.255866
      type: 'test'
      ...
    # Subtest: Friendly follow-up for unknown room or stay does not invent a quote
    ok 279 - Friendly follow-up for unknown room or stay does not invent a quote
      ---
      duration_ms: 0.647801
      type: 'test'
      ...
    # Subtest: Pure English and pure Tagalog retain distinct wording
    ok 280 - Pure English and pure Tagalog retain distinct wording
      ---
      duration_ms: 0.238206
      type: 'test'
      ...
    # Subtest: AI style prompt and translation keep natural Taglish without rewriting facts
    ok 281 - AI style prompt and translation keep natural Taglish without rewriting facts
      ---
      duration_ms: 0.778476
      type: 'test'
      ...
    # Subtest: Natural Taglish style does not alter payment or booking implementation
    ok 282 - Natural Taglish style does not alter payment or booking implementation
      ---
      duration_ms: 1.048952
      type: 'test'
      ...
    # Subtest: Taglish amenity replies are concise and transparent about unknown features
    ok 283 - Taglish amenity replies are concise and transparent about unknown features
      ---
      duration_ms: 2.130471
      type: 'test'
      ...
    # Subtest: Taglish room overview and details use everyday English terms without inventing amenities
    ok 284 - Taglish room overview and details use everyday English terms without inventing amenities
      ---
      duration_ms: 1.553987
      type: 'test'
      ...
    # Subtest: Missing room amenities remain unknown in a friendly Taglish response
    ok 285 - Missing room amenities remain unknown in a friendly Taglish response
      ---
      duration_ms: 0.199028
      type: 'test'
      ...
    # Subtest: Voice toolbar initializes without making backend or speech calls
    ok 286 - Voice toolbar initializes without making backend or speech calls
      ---
      duration_ms: 3.914814
      type: 'test'
      ...
    # Subtest: Dictation records editable text but never automatically submits
    ok 287 - Dictation records editable text but never automatically submits
      ---
      duration_ms: 1.986105
      type: 'test'
      ...
    # Subtest: Live mode sends recognized turn, speaks response, and listens again
    ok 288 - Live mode sends recognized turn, speaks response, and listens again
      ---
      duration_ms: 8.417018
      type: 'test'
      ...
    # Subtest: Mandarin transcript produces Mandarin playback with the device fallback
    ok 289 - Mandarin transcript produces Mandarin playback with the device fallback
      ---
      duration_ms: 1.127949
      type: 'test'
      ...
    # Subtest: Automatic language does not expose a selector or persist a chosen language
    ok 290 - Automatic language does not expose a selector or persist a chosen language
      ---
      duration_ms: 0.726498
      type: 'test'
      ...
    # Subtest: Interrupt stops ongoing TTS and accepts a new voice turn
    ok 291 - Interrupt stops ongoing TTS and accepts a new voice turn
      ---
      duration_ms: 1.526597
      type: 'test'
      ...
    # Subtest: Closing assistant cancels microphone and never sends stale recognized audio
    ok 292 - Closing assistant cancels microphone and never sends stale recognized audio
      ---
      duration_ms: 1.149021
      type: 'test'
      ...
    # Subtest: Permission denial ends live conversation without retry loop
    ok 293 - Permission denial ends live conversation without retry loop
      ---
      duration_ms: 0.939287
      type: 'test'
      ...
    # Subtest: Unsupported speech browser keeps text chat available and disables voice
    ok 294 - Unsupported speech browser keeps text chat available and disables voice
      ---
      duration_ms: 0.913758
      type: 'test'
      ...
    # Subtest: Native recognition and authenticated recording fallback never access payment routes
    ok 295 - Native recognition and authenticated recording fallback never access payment routes
      ---
      duration_ms: 0.410695
      type: 'test'
      ...
    # Subtest: Customer pages load AI chat before interactive voice and include voice styles
    ok 296 - Customer pages load AI chat before interactive voice and include voice styles
      ---
      duration_ms: 0.382192
      type: 'test'
      ...
    # Subtest: Voice origin is marked without pinning a voice language
    ok 297 - Voice origin is marked without pinning a voice language
      ---
      duration_ms: 0.46686
      type: 'test'
      ...
    # Subtest: English prefers an available Natural/Neural voice over basic Google TTS
    ok 298 - English prefers an available Natural/Neural voice over basic Google TTS
      ---
      duration_ms: 1.039217
      type: 'test'
      ...
    # Subtest: English retains Google US English when no enhanced voice exists
    ok 299 - English retains Google US English when no enhanced voice exists
      ---
      duration_ms: 0.662923
      type: 'test'
      ...
    # Subtest: Compact browser voice is identified in visible voice diagnostic
    ok 300 - Compact browser voice is identified in visible voice diagnostic
      ---
      duration_ms: 0.65378
      type: 'test'
      ...
    # Subtest: Taglish prefers locally installed Microsoft Blessica without Azure credentials
    ok 301 - Taglish prefers locally installed Microsoft Blessica without Azure credentials
      ---
      duration_ms: 4.903004
      type: 'test'
      ...
    # Subtest: Spanish and Mandarin keep appropriate browser default-language voices
    ok 302 - Spanish and Mandarin keep appropriate browser default-language voices
      ---
      duration_ms: 0.942121
      type: 'test'
      ...
    # Blessica cloud voice unavailable: Blessica voice returned HTTP 503
    # Subtest: Without Azure credentials, Taglish falls back to an available Filipino browser voice
    ok 303 - Without Azure credentials, Taglish falls back to an available Filipino browser voice
      ---
      duration_ms: 1.206237
      type: 'test'
      ...
    # Subtest: Unavailable Azure returns 503 and falls back to browser without retrying
    ok 304 - Unavailable Azure returns 503 and falls back to browser without retrying
      ---
      duration_ms: 1.80923
      type: 'test'
      ...
    # Subtest: Available Azure Blessica plays MP3 instead of browser TTS
    ok 305 - Available Azure Blessica plays MP3 instead of browser TTS
      ---
      duration_ms: 1.444153
      type: 'test'
      ...
    # Subtest: Voice picker is removed while language and live controls remain
    ok 306 - Voice picker is removed while language and live controls remain
      ---
      duration_ms: 1.014379
      type: 'test'
      ...
    # Subtest: iOS Safari records PCM WAV and reviews transcript without auto-sending
    ok 307 - iOS Safari records PCM WAV and reviews transcript without auto-sending
      ---
      duration_ms: 6.320187
      type: 'test'
      ...
    # Subtest: iOS hands-free turn transcribes after silence and resumes listening
    ok 308 - iOS hands-free turn transcribes after silence and resumes listening
      ---
      duration_ms: 36.347935
      type: 'test'
      ...
    # Subtest: Firefox-like browser without SpeechRecognition can use secure audio capture
    ok 309 - Firefox-like browser without SpeechRecognition can use secure audio capture
      ---
      duration_ms: 2.831822
      type: 'test'
      ...
    # Subtest: iOS Safari chooses enhanced English voice instead of compact/default
    ok 310 - iOS Safari chooses enhanced English voice instead of compact/default
      ---
      duration_ms: 0.700449
      type: 'test'
      ...
    # Subtest: Mobile English fallback uses en-US before speech voices load
    ok 311 - Mobile English fallback uses en-US before speech voices load
      ---
      duration_ms: 0.51373
      type: 'test'
      ...
    # Subtest: Taglish voice recognizes resort Pool Shade even if browser hears full shade
    ok 312 - Taglish voice recognizes resort Pool Shade even if browser hears full shade
      ---
      duration_ms: 1.363983
      type: 'test'
      ...
    # Subtest: Taglish preview / premyo mishearing is corrected only in resort context
    ok 313 - Taglish preview / premyo mishearing is corrected only in resort context
      ---
      duration_ms: 1.244073
      type: 'test'
      ...
    # Subtest: A real prize request stays as premyo without accommodation context
    ok 314 - A real prize request stays as premyo without accommodation context
      ---
      duration_ms: 1.433748
      type: 'test'
      ...
    # Subtest: Raffle premyo is never rewritten into preview even after a room discussion
    ok 315 - Raffle premyo is never rewritten into preview even after a room discussion
      ---
      duration_ms: 1.52836
      type: 'test'
      ...
    # Subtest: Near-confidence browser recognition alternative can recover preview
    ok 316 - Near-confidence browser recognition alternative can recover preview
      ---
      duration_ms: 1.459086
      type: 'test'
      ...
    # Subtest: Dictation remains editable and never autosends corrected Taglish speech
    ok 317 - Dictation remains editable and never autosends corrected Taglish speech
      ---
      duration_ms: 0.845346
      type: 'test'
      ...
    # Subtest: Recorded Gemini STT faithfully preserves a returned transcript without forced word substitutions
    ok 318 - Recorded Gemini STT faithfully preserves a returned transcript without forced word substitutions
      ---
      duration_ms: 5.55455
      type: 'test'
      ...
    # Subtest: Mandarin voice speech stays untranslated and unmodified by Taglish terms
    ok 319 - Mandarin voice speech stays untranslated and unmodified by Taglish terms
      ---
      duration_ms: 1.439025
      type: 'test'
      ...
    # Subtest: Full shade amenity question is not silently converted into Pool Shade
    ok 320 - Full shade amenity question is not silently converted into Pool Shade
      ---
      duration_ms: 1.159917
      type: 'test'
      ...
    # Subtest: Taglish on a recording-capable Edge desktop defaults to accurate audio STT
    ok 321 - Taglish on a recording-capable Edge desktop defaults to accurate audio STT
      ---
      duration_ms: 27.783657
      type: 'test'
      ...
    # Subtest: General accurate transcription respects arbitrary words instead of dictionary substitutions
    ok 322 - General accurate transcription respects arbitrary words instead of dictionary substitutions
      ---
      duration_ms: 4.608073
      type: 'test'
      ...
    # Subtest: Automatic language prioritizes multilingual Gemini recording over legacy fast mode
    ok 323 - Automatic language prioritizes multilingual Gemini recording over legacy fast mode
      ---
      duration_ms: 35.148919
      type: 'test'
      ...
    # Subtest: English can explicitly enable accurate audio transcription without forcing Taglish corrections
    ok 324 - English can explicitly enable accurate audio transcription without forcing Taglish corrections
      ---
      duration_ms: 3.965179
      type: 'test'
      ...
    # Subtest: A different spoken language never requires a UI language choice
    ok 325 - A different spoken language never requires a UI language choice
      ---
      duration_ms: 0.593689
      type: 'test'
      ...
    # Subtest: Changing input provider ends current hands-free session safely
    ok 326 - Changing input provider ends current hands-free session safely
      ---
      duration_ms: 0.942833
      type: 'test'
      ...
    # Subtest: Existing alternate languages, transcript review, and cloud voice controls remain
    ok 327 - Existing alternate languages, transcript review, and cloud voice controls remain
      ---
      duration_ms: 0.278006
      type: 'test'
      ...
    # Subtest: Silent microphone does not spend credits or send transcription request
    ok 328 - Silent microphone does not spend credits or send transcription request
      ---
      duration_ms: 2.767185
      type: 'test'
      ...
    # Subtest: QA-126 manual browser Read Aloud completes, stops, and ignores stale end events
    ok 329 - QA-126 manual browser Read Aloud completes, stops, and ignores stale end events
      ---
      duration_ms: 1.428831
      type: 'test'
      ...
    # Subtest: QA-126 cloud Read Aloud stop aborts pending request and prevents stale fallback
    ok 330 - QA-126 cloud Read Aloud stop aborts pending request and prevents stale fallback
      ---
      duration_ms: 1.144595
      type: 'test'
      ...
    # Subtest: QA-126 cloud audio stops after playback starts and reset callback fires once
    ok 331 - QA-126 cloud audio stops after playback starts and reset callback fires once
      ---
      duration_ms: 1.008741
      type: 'test'
      ...
    # Subtest: QA-126 reply buttons toggle and switch safely with browser and cloud callbacks
    ok 332 - QA-126 reply buttons toggle and switch safely with browser and cloud callbacks
      ---
      duration_ms: 1.449591
      type: 'test'
      ...
    # Subtest: QA-127 public Read Aloud prefers Filipino Blessica over English or Filipino male voices
    ok 333 - QA-127 public Read Aloud prefers Filipino Blessica over English or Filipino male voices
      ---
      duration_ms: 2.635458
      type: 'test'
      ...
    # Subtest: QA-127 public Filipino voice fallback remains Filipino and handles an empty voice list
    ok 334 - QA-127 public Filipino voice fallback remains Filipino and handles an empty voice list
      ---
      duration_ms: 1.014689
      type: 'test'
      ...
    # Subtest: QA-128 Customer greeting uses Hello po rather than Hi po
    ok 335 - QA-128 Customer greeting uses Hello po rather than Hi po
      ---
      duration_ms: 0.519008
      type: 'test'
      ...
    # Subtest: UI-134A login locks form, prevents duplicates and unlocks after failure
    ok 336 - UI-134A login locks form, prevents duplicates and unlocks after failure
      ---
      duration_ms: 2.720525
      type: 'test'
      ...
    # Subtest: UI-134A successful login stays locked until role navigation
    ok 337 - UI-134A successful login stays locked until role navigation
      ---
      duration_ms: 1.830152
      type: 'test'
      ...
    # Subtest: UI-134A login timeout unlocks controls
    ok 338 - UI-134A login timeout unlocks controls
      ---
      duration_ms: 1.095892
      type: 'test'
      ...
    # Subtest: UI-134A forgot password send/reset cannot overlap and cooldown cannot unlock a pending reset
    ok 339 - UI-134A forgot password send/reset cannot overlap and cooldown cannot unlock a pending reset
      ---
      duration_ms: 1.690172
      type: 'test'
      ...
    # Subtest: UI-134A password reset stays locked through successful redirect
    ok 340 - UI-134A password reset stays locked through successful redirect
      ---
      duration_ms: 0.899758
      type: 'test'
      ...
    # Subtest: UI-134A both auth pages load shared spinner and helper before page script
    ok 341 - UI-134A both auth pages load shared spinner and helper before page script
      ---
      duration_ms: 0.242634
      type: 'test'
      ...
    # Subtest: UI-35 online booking: Back left, Next to Payment right; required submit remains guarded
    ok 342 - UI-35 online booking: Back left, Next to Payment right; required submit remains guarded
      ---
      duration_ms: 0.931585
      type: 'test'
      ...
    # Subtest: UI-35 manual reservation: Cancel left, Next to Payment right; disabled validation preserved
    ok 343 - UI-35 manual reservation: Cancel left, Next to Payment right; disabled validation preserved
      ---
      duration_ms: 0.178878
      type: 'test'
      ...
    # Subtest: UI-35 right-alignment overrides old full-width mobile styles in both booking pages
    ok 344 - UI-35 right-alignment overrides old full-width mobile styles in both booking pages
      ---
      duration_ms: 0.414161
      type: 'test'
      ...
    # Subtest: UI-35 payment navigation keeps original forms and payment scripts
    ok 345 - UI-35 payment navigation keeps original forms and payment scripts
      ---
      duration_ms: 1.310092
      type: 'test'
      ...
    # Subtest: DM-06 Customer AI Dark CSS follows the base dark and mobile layers
    ok 346 - DM-06 Customer AI Dark CSS follows the base dark and mobile layers
      ---
      duration_ms: 3.085301
      type: 'test'
      ...
    # Subtest: DM-06 CSS is screen-only, Customer-dark scoped, and structurally balanced
    ok 347 - DM-06 CSS is screen-only, Customer-dark scoped, and structurally balanced
      ---
      duration_ms: 2.027246
      type: 'test'
      ...
    # Subtest: DM-06 repairs voice panel, automatic language label and quick question surface
    ok 348 - DM-06 repairs voice panel, automatic language label and quick question surface
      ---
      duration_ms: 0.271657
      type: 'test'
      ...
    # Subtest: DM-06 retains readable chat, composer, reply controls and recommendation cards
    ok 349 - DM-06 retains readable chat, composer, reply controls and recommendation cards
      ---
      duration_ms: 0.120761
      type: 'test'
      ...
    # Subtest: DM-06 muted text and voice labels meet AA contrast on dark panels
    ok 350 - DM-06 muted text and voice labels meet AA contrast on dark panels
      ---
      duration_ms: 0.19386
      type: 'test'
      ...
    # Subtest: missing token cannot cancel a customer reservation
    ok 351 - missing token cannot cancel a customer reservation
      ---
      duration_ms: 48.388361
      type: 'test'
      ...
    # Subtest: fake token cannot cancel a customer reservation
    ok 352 - fake token cannot cancel a customer reservation
      ---
      duration_ms: 9.795283
      type: 'test'
      ...
    # Subtest: Admin token cannot cancel a customer reservation
    ok 353 - Admin token cannot cancel a customer reservation
      ---
      duration_ms: 5.489082
      type: 'test'
      ...
    # Subtest: Front Desk token cannot cancel a customer reservation
    ok 354 - Front Desk token cannot cancel a customer reservation
      ---
      duration_ms: 3.448946
      type: 'test'
      ...
    # Subtest: signed customer token cannot bypass changed Admin role
    ok 355 - signed customer token cannot bypass changed Admin role
      ---
      duration_ms: 4.118258
      type: 'test'
      ...
    # Subtest: signed customer with disabled account is forbidden
    ok 356 - signed customer with disabled account is forbidden
      ---
      duration_ms: 3.326984
      type: 'test'
      ...
    # Subtest: unverified customer is forbidden
    ok 357 - unverified customer is forbidden
      ---
      duration_ms: 3.020064
      type: 'test'
      ...
    # Subtest: customer cannot cancel another account's reservation
    ok 358 - customer cannot cancel another account's reservation
      ---
      duration_ms: 4.090767
      type: 'test'
      ...
    # Subtest: checked-in reservation cannot be cancelled
    ok 359 - checked-in reservation cannot be cancelled
      ---
      duration_ms: 5.263684
      type: 'test'
      ...
    # Subtest: completed reservation cannot be cancelled
    ok 360 - completed reservation cannot be cancelled
      ---
      duration_ms: 3.637178
      type: 'test'
      ...
    # Subtest: customer cannot cancel at or after 24 hours, or with invalid schedule
    ok 361 - customer cannot cancel at or after 24 hours, or with invalid schedule
      ---
      duration_ms: 11.144443
      type: 'test'
      ...
    # Subtest: one second before cutoff is eligible
    ok 362 - one second before cutoff is eligible
      ---
      duration_ms: 7.245533
      type: 'test'
      ...
    # Subtest: customer cancellation cannot cross cutoff during update
    ok 363 - customer cancellation cannot cross cutoff during update
      ---
      duration_ms: 2.498933
      type: 'test'
      ...
    # Subtest: historically checked-in reservation cannot be cancelled
    ok 364 - historically checked-in reservation cannot be cancelled
      ---
      duration_ms: 2.816109
      type: 'test'
      ...
    # Subtest: valid own cancellation changes status only, not financial totals
    ok 365 - valid own cancellation changes status only, not financial totals
      ---
      duration_ms: 6.139677
      type: 'test'
      ...
    # Subtest: concurrent check-in prevents cancellation
    ok 366 - concurrent check-in prevents cancellation
      ---
      duration_ms: 2.462628
      type: 'test'
