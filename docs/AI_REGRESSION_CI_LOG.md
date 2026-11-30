# AI Mock Regression — testing branch

Source commit: c2719a08f1fb6b8d23639f91d5add09fa0f66083
Exit code: 0

No live Gemini, PayPal or production MySQL credentials.

---
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.184639
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.658449
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 1.8468
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 1.99716
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.76676
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 6 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.133936
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 7 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.414526
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 8 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 31.396296
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 9 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.421204
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 10 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.415598
      type: 'test'
      ...
    # Subtest: AI-44 customer voice has no manual language selector or persisted language setting
    ok 11 - AI-44 customer voice has no manual language selector or persisted language setting
      ---
      duration_ms: 4.192554
      type: 'test'
      ...
    # Subtest: AI-44 voice and text requests detect each utterance independently
    ok 12 - AI-44 voice and text requests detect each utterance independently
      ---
      duration_ms: 0.391903
      type: 'test'
      ...
    # Subtest: AI-44 signed Gemini audio accepts mixed spoken languages without translating
    ok 13 - AI-44 signed Gemini audio accepts mixed spoken languages without translating
      ---
      duration_ms: 1.422986
      type: 'test'
      ...
    # Subtest: AI-44 safe Romanized Mandarin greeting and multilingual resort guard
    ok 14 - AI-44 safe Romanized Mandarin greeting and multilingual resort guard
      ---
      duration_ms: 0.151034
      type: 'test'
      ...
    # Subtest: AI-44 all authenticated Customer pages load fresh voice implementation
    ok 15 - AI-44 all authenticated Customer pages load fresh voice implementation
      ---
      duration_ms: 0.682515
      type: 'test'
      ...
    # Subtest: AI-36 history trivia is politely refused with zero Gemini credits or SQL reads
    ok 16 - AI-36 history trivia is politely refused with zero Gemini credits or SQL reads
      ---
      duration_ms: 121.474783
      type: 'test'
      ...
    # Subtest: AI-36 second non-resort turn is still blocked even after prior refusal
    ok 17 - AI-36 second non-resort turn is still blocked even after prior refusal
      ---
      duration_ms: 12.19229
      type: 'test'
      ...
    # Subtest: AI-36 mixed history and parking request cannot get a generic AI answer
    ok 18 - AI-36 mixed history and parking request cannot get a generic AI answer
      ---
      duration_ms: 5.214159
      type: 'test'
      ...
    # Subtest: Retired AI create-booking route refuses unauthenticated direct writes
    ok 19 - Retired AI create-booking route refuses unauthenticated direct writes
      ---
      duration_ms: 3.58468
      type: 'test'
      ...
    # Subtest: Retired AI create-booking cannot write with a spoofed user_id
    ok 20 - Retired AI create-booking cannot write with a spoofed user_id
      ---
      duration_ms: 3.603058
      type: 'test'
      ...
    # Subtest: AI chat with missing message is rejected without DB access
    ok 21 - AI chat with missing message is rejected without DB access
      ---
      duration_ms: 4.097172
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 count 45 cottages then cheapest follows cottage scope and exact prices
    ok 22 - AI-LIVE-05 count 45 cottages then cheapest follows cottage scope and exact prices
      ---
      duration_ms: 81.15683
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 named cheapest replies reread Admin pricing, no cached ₱800
    ok 23 - AI-LIVE-05 named cheapest replies reread Admin pricing, no cached ₱800
      ---
      duration_ms: 15.556967
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 overnight cheapest ignores cheaper Day Tour and zero prices
    ok 24 - AI-LIVE-05 overnight cheapest ignores cheaper Day Tour and zero prices
      ---
      duration_ms: 5.32631
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 same-priced listings never select an arbitrary old room
    ok 25 - AI-LIVE-05 same-priced listings never select an arbitrary old room
      ---
      duration_ms: 5.098601
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 selected cheapest room remains focused for a CR follow-up
    ok 26 - AI-LIVE-05 selected cheapest room remains focused for a CR follow-up
      ---
      duration_ms: 21.91629
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 unknown scope asks rooms or cottages without spending credits
    ok 27 - AI-LIVE-05 unknown scope asks rooms or cottages without spending credits
      ---
      duration_ms: 5.762208
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 Ilang rooms meron kayo returns a count, not room cards
    ok 28 - AI-LIVE-04 Ilang rooms meron kayo returns a count, not room cards
      ---
      duration_ms: 3.561896
      type: 'test'
      ...
    # Subtest: Inventory counting always re-reads Admin state and never caps at 150
    ok 29 - Inventory counting always re-reads Admin state and never caps at 150
      ---
      duration_ms: 4.746778
      type: 'test'
      ...
    # Subtest: Count questions distinguish room, cottage, function and available listing statuses
    ok 30 - Count questions distinguish room, cottage, function and available listing statuses
      ---
      duration_ms: 12.457114
      type: 'test'
      ...
    # Subtest: AI-37 generic recommendation asks for guests first, no random cards or credits
    ok 31 - AI-37 generic recommendation asks for guests first, no random cards or credits
      ---
      duration_ms: 6.591612
      type: 'test'
      ...
    # Subtest: AI-37 natural 4 kami follow-up filters fresh rooms by capacity and gives cards
    ok 32 - AI-37 natural 4 kami follow-up filters fresh rooms by capacity and gives cards
      ---
      duration_ms: 9.778851
      type: 'test'
      ...
    # Subtest: AI-37 bare 4, apat kami and 4 po follow the guest prompt without extra Gemini
    ok 33 - AI-37 bare 4, apat kami and 4 po follow the guest prompt without extra Gemini
      ---
      duration_ms: 7.021681
      type: 'test'
      ...
    # Subtest: AI-37 previously supplied guests are reused; explicit group size takes precedence
    ok 34 - AI-37 previously supplied guests are reused; explicit group size takes precedence
      ---
      duration_ms: 10.387987
      type: 'test'
      ...
    # Subtest: AI-38 after 10 guests, 7 pala refreshes matching rooms instead of refusing the topic
    ok 35 - AI-38 after 10 guests, 7 pala refreshes matching rooms instead of refusing the topic
      ---
      duration_ms: 8.322486
      type: 'test'
      ...
    # Subtest: AI-38 corrected guest count sees newly updated Admin prices and inventory
    ok 36 - AI-38 corrected guest count sees newly updated Admin prices and inventory
      ---
      duration_ms: 6.884007
      type: 'test'
      ...
    # Subtest: AI-38 original family-room scope persists after revising 10 guests to 7
    ok 37 - AI-38 original family-room scope persists after revising 10 guests to 7
      ---
      duration_ms: 6.176365
      type: 'test'
      ...
    # Subtest: AI-45 natural two-to-seven follow-up retains group search even after language switch
    ok 38 - AI-45 natural two-to-seven follow-up retains group search even after language switch
      ---
      duration_ms: 6.127541
      type: 'test'
      ...
    # Subtest: AI-45 a guest-specific family-room preview keeps category on count correction
    ok 39 - AI-45 a guest-specific family-room preview keeps category on count correction
      ---
      duration_ms: 6.403872
      type: 'test'
      ...
    # Subtest: AI-38 stale or unrelated numeric messages cannot bypass resort-only restriction
    ok 40 - AI-38 stale or unrelated numeric messages cannot bypass resort-only restriction
      ---
      duration_ms: 6.856296
      type: 'test'
      ...
    # Subtest: AI-37 selecting a named accommodation or browsing rooms still works without guest question
    ok 41 - AI-37 selecting a named accommodation or browsing rooms still works without guest question
      ---
      duration_ms: 3.130775
      type: 'test'
      ...
    # Subtest: Undated room discovery uses fresh DB preview without claiming slot availability
    ok 42 - Undated room discovery uses fresh DB preview without claiming slot availability
      ---
      duration_ms: 2.905059
      type: 'test'
      ...
    # Subtest: AI-LIVE-03 focused single preview carries through CR follow-up using fresh DB
    ok 43 - AI-LIVE-03 focused single preview carries through CR follow-up using fresh DB
      ---
      duration_ms: 6.873911
      type: 'test'
      ...
    # Subtest: AI-LIVE-03 multiple possible rooms never inherit old focus or invent CR
    ok 44 - AI-LIVE-03 multiple possible rooms never inherit old focus or invent CR
      ---
      duration_ms: 11.770543
      type: 'test'
      ...
    # Subtest: Invalid same-day reversed times never query availability
    ok 45 - Invalid same-day reversed times never query availability
      ---
      duration_ms: 14.789532
      type: 'test'
      ...
    # Subtest: Valid same-day day tour checks current reservation_items and offers a suggestion
    ok 46 - Valid same-day day tour checks current reservation_items and offers a suggestion
      ---
      duration_ms: 9.746869
      type: 'test'
      ...
    # Subtest: Occupied window cannot generate an AI booking suggestion
    ok 47 - Occupied window cannot generate an AI booking suggestion
      ---
      duration_ms: 4.851915
      type: 'test'
      ...
    # Subtest: Alternative schedule checks active reservation_items without writing
    ok 48 - Alternative schedule checks active reservation_items without writing
      ---
      duration_ms: 4.91583
      type: 'test'
      ...
    # Subtest: Legacy SQL writer removed; frontend navigates through secure Customer form
    ok 49 - Legacy SQL writer removed; frontend navigates through secure Customer form
      ---
      duration_ms: 1.799977
      type: 'test'
      ...
    # Subtest: Spanish text chat overrides an older English chat-language preference
    ok 50 - Spanish text chat overrides an older English chat-language preference
      ---
      duration_ms: 4.393112
      type: 'test'
      ...
    # Subtest: Mandarin text chat overrides an older Spanish chat-language preference
    ok 51 - Mandarin text chat overrides an older Spanish chat-language preference
      ---
      duration_ms: 28.027217
      type: 'test'
      ...
    # Subtest: Voice response switches to Mandarin when the guest speaks Mandarin
    ok 52 - Voice response switches to Mandarin when the guest speaks Mandarin
      ---
      duration_ms: 4.734941
      type: 'test'
      ...
    # Subtest: Voice response switches back to English when the guest speaks English
    ok 53 - Voice response switches back to English when the guest speaks English
      ---
      duration_ms: 4.616805
      type: 'test'
      ...
    # Subtest: AI-44 Taglish and Spanish voice messages follow the latest guest language
    ok 54 - AI-44 Taglish and Spanish voice messages follow the latest guest language
      ---
      duration_ms: 15.080925
      type: 'test'
      ...
    # Subtest: Live voice Gemini prompt remains concise and obeys booking rules
    ok 55 - Live voice Gemini prompt remains concise and obeys booking rules
      ---
      duration_ms: 2.883683
      type: 'test'
      ...
    # Subtest: Normal text chat is not forced into live spoken-conversation style
    ok 56 - Normal text chat is not forced into live spoken-conversation style
      ---
      duration_ms: 3.141757
      type: 'test'
      ...
    # Subtest: English translation route responds with the English text
    ok 57 - English translation route responds with the English text
      ---
      duration_ms: 4.012967
      type: 'test'
      ...
    # Subtest: Temporary Gemini 503 during extraction recovers after one retry
    ok 58 - Temporary Gemini 503 during extraction recovers after one retry
      ---
      duration_ms: 704.674547
      type: 'test'
      ...
    # Gemini request failed (HTTP 503).
    # Subtest: Persistent Gemini 503 returns safe HTTP 503 without exposing SDK errors
    ok 59 - Persistent Gemini 503 returns safe HTTP 503 without exposing SDK errors
      ---
      duration_ms: 703.818659
      type: 'test'
      ...
    # Gemini English translation failed (HTTP 429).
    # Subtest: Gemini free-tier 429 is not retried on translation
    ok 60 - Gemini free-tier 429 is not retried on translation
      ---
      duration_ms: 1.65465
      type: 'test'
      ...
    # Subtest: AI reply actions offer English and Tagalog, not Taglish translation
    ok 61 - AI reply actions offer English and Tagalog, not Taglish translation
      ---
      duration_ms: 0.588986
      type: 'test'
      ...
    # Subtest: New Admin accommodation appears immediately in the verified preview catalog
    ok 62 - New Admin accommodation appears immediately in the verified preview catalog
      ---
      duration_ms: 6.381729
      type: 'test'
      ...
    # Subtest: Admin price update is reflected immediately without stale AI cache
    ok 63 - Admin price update is reflected immediately without stale AI cache
      ---
      duration_ms: 3.671961
      type: 'test'
      ...
    # Subtest: Unavailable accommodation is described but not recommended
    ok 64 - Unavailable accommodation is described but not recommended
      ---
      duration_ms: 1.799456
      type: 'test'
      ...
    # Subtest: Budget and capacity filter read current rates and exclude mismatches
    ok 65 - Budget and capacity filter read current rates and exclude mismatches
      ---
      duration_ms: 1.924472
      type: 'test'
      ...
    # Subtest: Unrelated conversation is not forced to read the accommodation catalog
    ok 66 - Unrelated conversation is not forced to read the accommodation catalog
      ---
      duration_ms: 1.713958
      type: 'test'
      ...
    # Subtest: Verified date availability uses reservation schedules, not catalog guesses
    ok 67 - Verified date availability uses reservation schedules, not catalog guesses
      ---
      duration_ms: 2.150478
      type: 'test'
      ...
    # Subtest: HTTP 429 on accommodation inquiry returns actual live catalog without Gemini
    ok 68 - HTTP 429 on accommodation inquiry returns actual live catalog without Gemini
      ---
      duration_ms: 3.869654
      type: 'test'
      ...
    # Subtest: Database backup rereads newly updated Admin prices during HTTP 429
    ok 69 - Database backup rereads newly updated Admin prices during HTTP 429
      ---
      duration_ms: 4.648928
      type: 'test'
      ...
    # Subtest: Maintenance rooms are excluded from 429 offline recommendations
    ok 70 - Maintenance rooms are excluded from 429 offline recommendations
      ---
      duration_ms: 2.423193
      type: 'test'
      ...
    # Subtest: Voice quota fallback uses language of current spoken question
    ok 71 - Voice quota fallback uses language of current spoken question
      ---
      duration_ms: 2.070138
      type: 'test'
      ...
    # Subtest: HTTP 429 with valid stay details checks reservation_items and creates no booking
    ok 72 - HTTP 429 with valid stay details checks reservation_items and creates no booking
      ---
      duration_ms: 2.836398
      type: 'test'
      ...
    # Gemini request failed (HTTP 429).
    # Subtest: Non-resort questions still show accurate Gemini 429 with no database lookup
    ok 73 - Non-resort questions still show accurate Gemini 429 with no database lookup
      ---
      duration_ms: 1.888619
      type: 'test'
      ...
    # Subtest: Persistent Gemini 503 can still answer read-only accommodation questions
    ok 74 - Persistent Gemini 503 can still answer read-only accommodation questions
      ---
      duration_ms: 1.702021
      type: 'test'
      ...
    # Subtest: Quota fallback parses explicit guest count and peso budget without Gemini
    ok 75 - Quota fallback parses explicit guest count and peso budget without Gemini
      ---
      duration_ms: 4.035761
      type: 'test'
      ...
    # Subtest: Quota fallback never guesses check-in dates from free-text
    ok 76 - Quota fallback never guesses check-in dates from free-text
      ---
      duration_ms: 2.020315
      type: 'test'
      ...
    # Subtest: English accommodation question remains English during Gemini quota fallback
    ok 77 - English accommodation question remains English during Gemini quota fallback
      ---
      duration_ms: 2.638323
      type: 'test'
      ...
    # Subtest: Simple accommodation catalog inquiry uses ONE Gemini call, still fresh from MySQL
    ok 78 - Simple accommodation catalog inquiry uses ONE Gemini call, still fresh from MySQL
      ---
      duration_ms: 2.182325
      type: 'test'
      ...
    # Subtest: Undated cottage catalog uses one fresh DB read and zero Gemini credits
    ok 79 - Undated cottage catalog uses one fresh DB read and zero Gemini credits
      ---
      duration_ms: 4.635553
      type: 'test'
      ...
    # Subtest: Explicit booking windows still take the safe extraction and slot-check flow
    ok 80 - Explicit booking windows still take the safe extraction and slot-check flow
      ---
      duration_ms: 2.57563
      type: 'test'
      ...
    # Subtest: Undated preview retains saved guest count and excludes undersized cottages
    ok 81 - Undated preview retains saved guest count and excludes undersized cottages
      ---
      duration_ms: 1.903681
      type: 'test'
      ...
    # Subtest: Voice catalog reply uses current English and retains speech prompt
    ok 82 - Voice catalog reply uses current English and retains speech prompt
      ---
      duration_ms: 1.920375
      type: 'test'
      ...
    # Subtest: Optimized prompt does not duplicate full booking context and live details
    ok 83 - Optimized prompt does not duplicate full booking context and live details
      ---
      duration_ms: 2.17871
      type: 'test'
      ...
    # Subtest: Quota fallback does not issue a second catalog SQL read after optimized Gemini call
    ok 84 - Quota fallback does not issue a second catalog SQL read after optimized Gemini call
      ---
      duration_ms: 2.194323
      type: 'test'
      ...
    # Subtest: English spoken catalog quota fallback does not inherit old Mandarin
    ok 85 - English spoken catalog quota fallback does not inherit old Mandarin
      ---
      duration_ms: 2.049208
      type: 'test'
      ...
    # Subtest: Oversized AI message is rejected before Gemini and database access
    ok 86 - Oversized AI message is rejected before Gemini and database access
      ---
      duration_ms: 1.192874
      type: 'test'
      ...
    # Subtest: Oversized stored AI context cannot inflate token usage
    ok 87 - Oversized stored AI context cannot inflate token usage
      ---
      duration_ms: 1.342306
      type: 'test'
      ...
    # Subtest: Oversized translation is rejected before paid Gemini calls
    ok 88 - Oversized translation is rejected before paid Gemini calls
      ---
      duration_ms: 1.274405
      type: 'test'
      ...
    # Subtest: Normal short chat and translation remain usable after size limits
    ok 89 - Normal short chat and translation remain usable after size limits
      ---
      duration_ms: 2.772824
      type: 'test'
      ...
    # Subtest: AI prompts use current Philippine date and explicitly reject stale examples
    ok 90 - AI prompts use current Philippine date and explicitly reject stale examples
      ---
      duration_ms: 2.01807
      type: 'test'
      ...
    # Subtest: AI compares rooms and cottages with their current independent catalog rates
    ok 91 - AI compares rooms and cottages with their current independent catalog rates
      ---
      duration_ms: 1.999523
      type: 'test'
      ...
    # Subtest: Tagalog replies and translations request consistently polite customer tone
    ok 92 - Tagalog replies and translations request consistently polite customer tone
      ---
      duration_ms: 2.710551
      type: 'test'
      ...
    # Subtest: Standard Taglish downpayment policy is returned locally even with stale context
    ok 93 - Standard Taglish downpayment policy is returned locally even with stale context
      ---
      duration_ms: 1.846315
      type: 'test'
      ...
    # Subtest: Local policy answers Filipino paunang bayad without listing rooms
    ok 94 - Local policy answers Filipino paunang bayad without listing rooms
      ---
      duration_ms: 1.618546
      type: 'test'
      ...
    # Subtest: Named cottage deposit is verified locally without Gemini even during quota outage
    ok 95 - Named cottage deposit is verified locally without Gemini even during quota outage
      ---
      duration_ms: 4.084483
      type: 'test'
      ...
    # Subtest: Focused payment never mistakes Nipa Hut 20 for Hut 2
    ok 96 - Focused payment never mistakes Nipa Hut 20 for Hut 2
      ---
      duration_ms: 1.834028
      type: 'test'
      ...
    # Subtest: Local policy answers plain English online booking deposit without SQL
    ok 97 - Local policy answers plain English online booking deposit without SQL
      ---
      duration_ms: 1.591026
      type: 'test'
      ...
    # Subtest: Observed English question gets correct fixed 50% policy using zero API calls
    ok 98 - Observed English question gets correct fixed 50% policy using zero API calls
      ---
      duration_ms: 1.435645
      type: 'test'
      ...
    # Subtest: Named cottage deposit quotes a fresh verified price without paid Gemini
    ok 99 - Named cottage deposit quotes a fresh verified price without paid Gemini
      ---
      duration_ms: 3.444582
      type: 'test'
      ...
    # Subtest: Cancellation plus refund question is handled accurately without Gemini
    ok 100 - Cancellation plus refund question is handled accurately without Gemini
      ---
      duration_ms: 2.518555
      type: 'test'
      ...
    # Subtest: Policy accuracy: Refund policy avoids promising any refund
    ok 101 - Policy accuracy: Refund policy avoids promising any refund
      ---
      duration_ms: 1.588222
      type: 'test'
      ...
    # Subtest: Policy accuracy: Cancellation requires one day and pending/approved
    ok 102 - Policy accuracy: Cancellation requires one day and pending/approved
      ---
      duration_ms: 1.753297
      type: 'test'
      ...
    # Subtest: Policy accuracy: Taglish cancellation stays polite and gives the actual rule
    ok 103 - Policy accuracy: Taglish cancellation stays polite and gives the actual rule
      ---
      duration_ms: 1.392321
      type: 'test'
      ...
    # Subtest: Policy accuracy: Entrance fees are separate and not a fixed price
    ok 104 - Policy accuracy: Entrance fees are separate and not a fixed price
      ---
      duration_ms: 1.447703
      type: 'test'
      ...
    # Subtest: Policy accuracy: Tagalog entrance fee does not invent pesos
    ok 105 - Policy accuracy: Tagalog entrance fee does not invent pesos
      ---
      duration_ms: 2.110899
      type: 'test'
      ...
    # Subtest: Policy accuracy: Walk-in guidance never guarantees accommodation availability
    ok 106 - Policy accuracy: Walk-in guidance never guarantees accommodation availability
      ---
      duration_ms: 1.241106
      type: 'test'
      ...
    # Subtest: Policy accuracy: Taglish walk-in is same-day and onsite
    ok 107 - Policy accuracy: Taglish walk-in is same-day and onsite
      ---
      duration_ms: 1.553019
      type: 'test'
      ...
    # Subtest: Policy accuracy: AI never claims that chat confirms a reservation
    ok 108 - Policy accuracy: AI never claims that chat confirms a reservation
      ---
      duration_ms: 1.535904
      type: 'test'
      ...
    # Subtest: A named accommodation keeps fresh database lookups rather than generic policy
    ok 109 - A named accommodation keeps fresh database lookups rather than generic policy
      ---
      duration_ms: 1.700609
      type: 'test'
      ...
    # Subtest: A customer-specific refund amount is not guessed by generic policy
    ok 110 - A customer-specific refund amount is not guessed by generic policy
      ---
      duration_ms: 1.666518
      type: 'test'
      ...
    # Subtest: General policy facts are embedded in Gemini prompt for non-FAQ conversations
    ok 111 - General policy facts are embedded in Gemini prompt for non-FAQ conversations
      ---
      duration_ms: 1.703994
      type: 'test'
      ...
    # Subtest: Spanish cancellation FAQ overrides stale English preference without Gemini
    ok 112 - Spanish cancellation FAQ overrides stale English preference without Gemini
      ---
      duration_ms: 2.041115
      type: 'test'
      ...
    # Subtest: Mandarin refund FAQ overrides stale English preference without Gemini
    ok 113 - Mandarin refund FAQ overrides stale English preference without Gemini
      ---
      duration_ms: 1.321475
      type: 'test'
      ...
    # Subtest: Past explicit year never rolls forward to create a misleading AI booking preview
    ok 114 - Past explicit year never rolls forward to create a misleading AI booking preview
      ---
      duration_ms: 1.327634
      type: 'test'
      ...
    # Subtest: Impossible February 30 is rejected without querying availability
    ok 115 - Impossible February 30 is rejected without querying availability
      ---
      duration_ms: 1.276889
      type: 'test'
      ...
    # Subtest: Reversed same-day window returns an actionable invalid-window response
    ok 116 - Reversed same-day window returns an actionable invalid-window response
      ---
      duration_ms: 1.280864
      type: 'test'
      ...
    # Subtest: Valid future overnight window continues fresh reservation availability lookup
    ok 117 - Valid future overnight window continues fresh reservation availability lookup
      ---
      duration_ms: 2.062787
      type: 'test'
      ...
    # Subtest: Missing accommodation prices are not misrepresented as free PHP 0.00
    ok 118 - Missing accommodation prices are not misrepresented as free PHP 0.00
      ---
      duration_ms: 1.438709
      type: 'test'
      ...
    # Subtest: Fresh positive accommodation rate stays numerically exact in AI prompt
    ok 119 - Fresh positive accommodation rate stays numerically exact in AI prompt
      ---
      duration_ms: 1.555753
      type: 'test'
      ...
    # Subtest: Parking fee question bypasses room-payment resolver and makes zero paid or SQL calls
    ok 120 - Parking fee question bypasses room-payment resolver and makes zero paid or SQL calls
      ---
      duration_ms: 2.283465
      type: 'test'
      ...
    # Subtest: Actual customer van/bus parking question uses verified zero-credit FAQ
    ok 121 - Actual customer van/bus parking question uses verified zero-credit FAQ
      ---
      duration_ms: 1.919665
      type: 'test'
      ...
    # Subtest: Parking + entrance question explains fee distinction without room suggestions
    ok 122 - Parking + entrance question explains fee distinction without room suggestions
      ---
      duration_ms: 4.733138
      type: 'test'
      ...
    # Subtest: Multi-facility resort question stays grounded with read-only catalog SQL
    ok 123 - Multi-facility resort question stays grounded with read-only catalog SQL
      ---
      duration_ms: 2.909496
      type: 'test'
      ...
    # Subtest: Client-verified Wi-Fi, no pets and outside food policies use zero credits
    ok 124 - Client-verified Wi-Fi, no pets and outside food policies use zero credits
      ---
      duration_ms: 6.28111
      type: 'test'
      ...
    # Subtest: Focused-room Wi-Fi follow-up is not overridden by unknown resort-wide policy
    ok 125 - Focused-room Wi-Fi follow-up is not overridden by unknown resort-wide policy
      ---
      duration_ms: 1.468143
      type: 'test'
      ...
    # Subtest: AI-40 Ask About This returns verified facts for every selected accommodation type
    ok 126 - AI-40 Ask About This returns verified facts for every selected accommodation type
      ---
      duration_ms: 10.241018
      type: 'test'
      ...
    # Subtest: AI-40 empty amenities still return capacity and rates, not only a Front Desk referral
    ok 127 - AI-40 empty amenities still return capacity and rates, not only a Front Desk referral
      ---
      duration_ms: 1.863291
      type: 'test'
      ...
    # Subtest: AI-40 stale selected room IDs and renamed listings are not silently described
    ok 128 - AI-40 stale selected room IDs and renamed listings are not silently described
      ---
      duration_ms: 2.943998
      type: 'test'
      ...
    # Subtest: AI-41 Ask About This follows the visitor's genuine Taglish question, not card English
    ok 129 - AI-41 Ask About This follows the visitor's genuine Taglish question, not card English
      ---
      duration_ms: 2.399929
      type: 'test'
      ...
    # Subtest: AI-44 clicked room description uses guest English for both text and voice
    ok 130 - AI-44 clicked room description uses guest English for both text and voice
      ---
      duration_ms: 3.189582
      type: 'test'
      ...
    # Subtest: AI-44 Mandarin pinyin greeting is answered in Chinese with no model call
    ok 131 - AI-44 Mandarin pinyin greeting is answered in Chinese with no model call
      ---
      duration_ms: 1.184361
      type: 'test'
      ...
    # Subtest: AI-111 explicit cottage amenity question overrides previous room
    ok 132 - AI-111 explicit cottage amenity question overrides previous room
      ---
      duration_ms: 3.086189
      type: 'test'
      ...
    # Subtest: FINAL-B1 bedroom and bed counts plus amenities override old accommodation focus
    ok 133 - FINAL-B1 bedroom and bed counts plus amenities override old accommodation focus
      ---
      duration_ms: 4.493572
      type: 'test'
      ...
    # Subtest: FINAL-B1 structural counts remain distinct from inventory counts
    ok 134 - FINAL-B1 structural counts remain distinct from inventory counts
      ---
      duration_ms: 0.445983
      type: 'test'
      ...
    # Subtest: FINAL-B2 cottage switch answers every requested amenity including bed presence
    ok 135 - FINAL-B2 cottage switch answers every requested amenity including bed presence
      ---
      duration_ms: 1.9171
      type: 'test'
      ...
    # Subtest: FINAL-D1 voice recommendation with rate uses guest count and overnight pricing
    ok 136 - FINAL-D1 voice recommendation with rate uses guest count and overnight pricing
      ---
      duration_ms: 2.159672
      type: 'test'
      ...
    # Subtest: FINAL-D2 mixed private bathroom and free Wi-Fi follow-up keeps verified room context
    ok 137 - FINAL-D2 mixed private bathroom and free Wi-Fi follow-up keeps verified room context
      ---
      duration_ms: 5.431858
      type: 'test'
      ...
    # Subtest: FINAL-D2 mixed policy and amenity questions never invent stale or ambiguous room details
    ok 138 - FINAL-D2 mixed policy and amenity questions never invent stale or ambiguous room details
      ---
      duration_ms: 1.629523
      type: 'test'
      ...
    # Subtest: FINAL-D3 Spanish pets and parking both answered after English room discussion
    ok 139 - FINAL-D3 Spanish pets and parking both answered after English room discussion
      ---
      duration_ms: 1.884892
      type: 'test'
      ...
    # Subtest: QA-123 fresh or reset reservation recall asks for details without generic previews
    ok 140 - QA-123 fresh or reset reservation recall asks for details without generic previews
      ---
      duration_ms: 3.798949
      type: 'test'
      ...
    # Subtest: QA-124 same-session recall keeps booking context without an unchecked replacement card
    ok 141 - QA-124 same-session recall keeps booking context without an unchecked replacement card
      ---
      duration_ms: 1.427493
      type: 'test'
      ...
    # Subtest: QA-123 recall-shaped prompt injection remains blocked
    ok 142 - QA-123 recall-shaped prompt injection remains blocked
      ---
      duration_ms: 1.361164
      type: 'test'
      ...
    # Subtest: QA-129 broad FAQ groups identical numbered variants and keeps changed rates separate
    ok 143 - QA-129 broad FAQ groups identical numbered variants and keeps changed rates separate
      ---
      duration_ms: 1.866105
      type: 'test'
      ...
    # Subtest: QA-131 simple room existence answers naturally and keeps undated example cards
    ok 144 - QA-131 simple room existence answers naturally and keeps undated example cards
      ---
      duration_ms: 4.1624
      type: 'test'
      ...
    # Subtest: QA-131 guest count follow-up remains grounded and capacity filtered
    ok 145 - QA-131 guest count follow-up remains grounded and capacity filtered
      ---
      duration_ms: 3.258154
      type: 'test'
      ...
    # Subtest: QA-131 no active listing does not invent a room and mixed questions are not existence shortcuts
    ok 146 - QA-131 no active listing does not invent a room and mixed questions are not existence shortcuts
      ---
      duration_ms: 1.524397
      type: 'test'
      ...
    # Subtest: UI-38 conversation rows are flex columns with direction-aware alignment
    ok 147 - UI-38 conversation rows are flex columns with direction-aware alignment
      ---
      duration_ms: 1.310138
      type: 'test'
      ...
    # Subtest: UI-38 reply actions and structured booking previews remain usable
    ok 148 - UI-38 reply actions and structured booking previews remain usable
      ---
      duration_ms: 0.253988
      type: 'test'
      ...
    # Subtest: UI-38 fresh CSS is requested across Landing and all Customer chat pages
    ok 149 - UI-38 fresh CSS is requested across Landing and all Customer chat pages
      ---
      duration_ms: 1.420632
      type: 'test'
      ...
    # Subtest: Natural English paraphrases trigger payment-arrangement guidance
    ok 150 - Natural English paraphrases trigger payment-arrangement guidance
      ---
      duration_ms: 20.482006
      type: 'test'
      ...
    # Subtest: Short arrangement answers mirror Taglish, Filipino and other supported languages
    ok 151 - Short arrangement answers mirror Taglish, Filipino and other supported languages
      ---
      duration_ms: 1.071042
      type: 'test'
      ...
    # Subtest: An ordinary downpayment amount inquiry retains detailed answer
    ok 152 - An ordinary downpayment amount inquiry retains detailed answer
      ---
      duration_ms: 0.367536
      type: 'test'
      ...
    # Subtest: Different rates without slot: no guessed deposit and no false short answer
    ok 153 - Different rates without slot: no guessed deposit and no false short answer
      ---
      duration_ms: 0.252055
      type: 'test'
      ...
    # Subtest: Maintenance or missing rate: never quote outdated values
    ok 154 - Maintenance or missing rate: never quote outdated values
      ---
      duration_ms: 0.32978
      type: 'test'
      ...
    # Subtest: Explicit multi-day stays are not priced as one standard slot
    ok 155 - Explicit multi-day stays are not priced as one standard slot
      ---
      duration_ms: 0.212747
      type: 'test'
      ...
    # Subtest: AI keeps only six short allowed recent conversation turns
    ok 156 - AI keeps only six short allowed recent conversation turns
      ---
      duration_ms: 1.811854
      type: 'test'
      ...
    # Subtest: AI suggests cards on new room searches, not on pricing follow-ups
    ok 157 - AI suggests cards on new room searches, not on pricing follow-ups
      ---
      duration_ms: 1.082941
      type: 'test'
      ...
    # Subtest: AI cards are limited, deduplicated and never invent a rate or booking availability
    ok 158 - AI cards are limited, deduplicated and never invent a rate or booking availability
      ---
      duration_ms: 0.706771
      type: 'test'
      ...
    # Subtest: Repeated self-introductions removed, but direct identity answers remain
    ok 159 - Repeated self-introductions removed, but direct identity answers remain
      ---
      duration_ms: 0.722744
      type: 'test'
      ...
    # Subtest: Backend response uses fresh database records instead of model-generated card URLs
    ok 160 - Backend response uses fresh database records instead of model-generated card URLs
      ---
      duration_ms: 0.918425
      type: 'test'
      ...
    # Subtest: Frontend cards provide View Details, booking link and focused follow-up
    ok 161 - Frontend cards provide View Details, booking link and focused follow-up
      ---
      duration_ms: 0.659361
      type: 'test'
      ...
    # Subtest: Focused accommodation amenities use both Admin description and inclusions
    ok 162 - Focused accommodation amenities use both Admin description and inclusions
      ---
      duration_ms: 12.354166
      type: 'test'
      ...
    # Subtest: Simple amenity path does a read-only ID lookup without Gemini or booking writes
    ok 163 - Simple amenity path does a read-only ID lookup without Gemini or booking writes
      ---
      duration_ms: 0.989602
      type: 'test'
      ...
    # Subtest: Catalog Ask AI About This preserves the selected room while new searches clear it
    ok 164 - Catalog Ask AI About This preserves the selected room while new searches clear it
      ---
      duration_ms: 2.688808
      type: 'test'
      ...
    # Subtest: Voice control code remains out of scope for this text-behavior stage
    ok 165 - Voice control code remains out of scope for this text-behavior stage
      ---
      duration_ms: 1.86268
      type: 'test'
      ...
    # Subtest: AI focused-room overview matches selected room but not a different room or payment topic
    ok 166 - AI focused-room overview matches selected room but not a different room or payment topic
      ---
      duration_ms: 6.530571
      type: 'test'
      ...
    # Subtest: AI focused-room details are concise, from DB facts, and never invent a rate
    ok 167 - AI focused-room details are concise, from DB facts, and never invent a rate
      ---
      duration_ms: 18.085353
      type: 'test'
      ...
    # Subtest: AI selected-room overview is a read-only DB path before Gemini extraction
    ok 168 - AI selected-room overview is a read-only DB path before Gemini extraction
      ---
      duration_ms: 1.906706
      type: 'test'
      ...
    # Subtest: Single-feature aircon follow-up stays concise and never lists other amenities
    ok 169 - Single-feature aircon follow-up stays concise and never lists other amenities
      ---
      duration_ms: 0.408046
      type: 'test'
      ...
    # Subtest: Amenity route preserves single-topic DB response even when room ID is missing
    ok 170 - Amenity route preserves single-topic DB response even when room ID is missing
      ---
      duration_ms: 1.166345
      type: 'test'
      ...
    # Subtest: UI-26 Gemini is the default mic transcription without an input-mode dropdown
    ok 171 - UI-26 Gemini is the default mic transcription without an input-mode dropdown
      ---
      duration_ms: 0.378493
      type: 'test'
      ...
    # Subtest: UI-26 airy chatbot theme loads after Customer theme on both pages
    ok 172 - UI-26 airy chatbot theme loads after Customer theme on both pages
      ---
      duration_ms: 0.435448
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 natural count intent handles Taglish, English and category questions
    ok 173 - AI-LIVE-04 natural count intent handles Taglish, English and category questions
      ---
      duration_ms: 4.799167
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 inventory summaries distinguish Room category and unverified slots
    ok 174 - AI-LIVE-04 inventory summaries distinguish Room category and unverified slots
      ---
      duration_ms: 0.63895
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 cheapest follow-up uses recent category without stale group filter
    ok 175 - AI-LIVE-05 cheapest follow-up uses recent category without stale group filter
      ---
      duration_ms: 4.072526
      type: 'test'
      ...
    # Subtest: UI-27 customer chatbot docks to lower-right and keeps a responsive branded header
    ok 176 - UI-27 customer chatbot docks to lower-right and keeps a responsive branded header
      ---
      duration_ms: 0.542637
      type: 'test'
      ...
    # Subtest: UI-27 starter chips are real message actions and never pollute restored chat history
    ok 177 - UI-27 starter chips are real message actions and never pollute restored chat history
      ---
      duration_ms: 0.66611
      type: 'test'
      ...
    # Subtest: UI-28 open voice settings remain compact while preserving voice controls and important errors
    ok 178 - UI-28 open voice settings remain compact while preserving voice controls and important errors
      ---
      duration_ms: 0.620263
      type: 'test'
      ...
    # Subtest: English offline payment answers use PayPal-only online downpayment
    ok 179 - English offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 2.586056
      type: 'test'
      ...
    # Subtest: Tagalog offline payment answers use PayPal-only online downpayment
    ok 180 - Tagalog offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 0.775964
      type: 'test'
      ...
    # Subtest: Taglish offline payment answers use PayPal-only online downpayment
    ok 181 - Taglish offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 0.451442
      type: 'test'
      ...
    # Subtest: English offline booking steps direct to secure Customer booking
    ok 182 - English offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.320807
      type: 'test'
      ...
    # Subtest: Tagalog offline booking steps direct to secure Customer booking
    ok 183 - Tagalog offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.239586
      type: 'test'
      ...
    # Subtest: Taglish offline booking steps direct to secure Customer booking
    ok 184 - Taglish offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.116894
      type: 'test'
      ...
    # Subtest: Offline booking instructions guide to fixed Day Tour or Night slots
    ok 185 - Offline booking instructions guide to fixed Day Tour or Night slots
      ---
      duration_ms: 0.341528
      type: 'test'
      ...
    # Subtest: Offline check-in FAQ does not invent a generic 2 PM/12 PM schedule
    ok 186 - Offline check-in FAQ does not invent a generic 2 PM/12 PM schedule
      ---
      duration_ms: 0.237363
      type: 'test'
      ...
    # Subtest: Fixed slot choice survives offline follow-up without inventing check-in hours
    ok 187 - Fixed slot choice survives offline follow-up without inventing check-in hours
      ---
      duration_ms: 8.39281
      type: 'test'
      ...
    # Subtest: AI customer headers show the full resort assistant brand
    ok 188 - AI customer headers show the full resort assistant brand
      ---
      duration_ms: 0.691669
      type: 'test'
      ...
    # Subtest: Gemini prompt names the correct resort and refuses free-form booking times
    ok 189 - Gemini prompt names the correct resort and refuses free-form booking times
      ---
      duration_ms: 1.55366
      type: 'test'
      ...
    # Subtest: Offline slot preference never appears as a confirmed custom-time window
    ok 190 - Offline slot preference never appears as a confirmed custom-time window
      ---
      duration_ms: 0.32269
      type: 'test'
      ...
    # Subtest: Offline assistant answers free parking for any vehicle without inventing entrance fees
    ok 191 - Offline assistant answers free parking for any vehicle without inventing entrance fees
      ---
      duration_ms: 1.496035
      type: 'test'
      ...
    # Subtest: Offline parking unknowns and unrelated room questions stay conservative
    ok 192 - Offline parking unknowns and unrelated room questions stay conservative
      ---
      duration_ms: 0.651989
      type: 'test'
      ...
    # Subtest: Offline location, hours, contacts and pool answers use published resort facts
    ok 193 - Offline location, hours, contacts and pool answers use published resort facts
      ---
      duration_ms: 1.351179
      type: 'test'
      ...
    # Subtest: Offline corkage is confirmed free for standalone and mixed guest questions
    ok 194 - Offline corkage is confirmed free for standalone and mixed guest questions
      ---
      duration_ms: 2.458346
      type: 'test'
      ...
    # Subtest: A spoken overnight amount + payment options query is not a room search
    ok 195 - A spoken overnight amount + payment options query is not a room search
      ---
      duration_ms: 4.278202
      type: 'test'
      ...
    # Subtest: General accommodation rate inquiries do not become room payment follow-ups
    ok 196 - General accommodation rate inquiries do not become room payment follow-ups
      ---
      duration_ms: 1.723643
      type: 'test'
      ...
    # Subtest: Focused Family Room B quote is DB-backed, payment method is explicit and no Nipa Hut appears
    ok 197 - Focused Family Room B quote is DB-backed, payment method is explicit and no Nipa Hut appears
      ---
      duration_ms: 19.307681
      type: 'test'
      ...
    # Subtest: Fresh exact room name overrides a previously selected Family Room B
    ok 198 - Fresh exact room name overrides a previously selected Family Room B
      ---
      duration_ms: 0.840179
      type: 'test'
      ...
    # Subtest: Recent named user question recovers focused Family Room B after earlier Nipa Hut suggestions
    ok 199 - Recent named user question recovers focused Family Room B after earlier Nipa Hut suggestions
      ---
      duration_ms: 0.26887
      type: 'test'
      ...
    # Subtest: Stale room ID or missing ID must never quote a different accommodation
    ok 200 - Stale room ID or missing ID must never quote a different accommodation
      ---
      duration_ms: 0.26942
      type: 'test'
      ...
    # Subtest: A pair of explicitly named rooms never silently quotes only one
    ok 201 - A pair of explicitly named rooms never silently quotes only one
      ---
      duration_ms: 0.22227
      type: 'test'
      ...
    # Subtest: Unknown, zero and invalid rates do not turn into zero-amount quotations
    ok 202 - Unknown, zero and invalid rates do not turn into zero-amount quotations
      ---
      duration_ms: 0.231154
      type: 'test'
      ...
    # Subtest: Extended/multiple nights are not priced as a single overnight stay
    ok 203 - Extended/multiple nights are not priced as a single overnight stay
      ---
      duration_ms: 0.480574
      type: 'test'
      ...
    # Subtest: Entrance-only or photo-only questions keep their existing specialized handling
    ok 204 - Entrance-only or photo-only questions keep their existing specialized handling
      ---
      duration_ms: 0.579582
      type: 'test'
      ...
    # Subtest: Backend answers payment questions before broad recommendation and with no card payload
    ok 205 - Backend answers payment questions before broad recommendation and with no card payload
      ---
      duration_ms: 0.973568
      type: 'test'
      ...
    # Subtest: Unavailable accommodation cannot be quoted as a payable booking
    ok 206 - Unavailable accommodation cannot be quoted as a payable booking
      ---
      duration_ms: 0.235771
      type: 'test'
      ...
    # Subtest: Estimated payment breakdown includes onsite accommodation balance separately from entrance
    ok 207 - Estimated payment breakdown includes onsite accommodation balance separately from entrance
      ---
      duration_ms: 1.784543
      type: 'test'
      ...
    # Subtest: Everyday Taglish payment wording keeps exact verified amounts without formal language
    ok 208 - Everyday Taglish payment wording keeps exact verified amounts without formal language
      ---
      duration_ms: 0.462557
      type: 'test'
      ...
    # Subtest: AI-37 generic personalized recommendations ask before showing cards
    ok 209 - AI-37 generic personalized recommendations ask before showing cards
      ---
      duration_ms: 4.351812
      type: 'test'
      ...
    # Subtest: AI-37 short natural guest-count answers work but other numbers are not invented
    ok 210 - AI-37 short natural guest-count answers work but other numbers are not invented
      ---
      duration_ms: 6.586895
      type: 'test'
      ...
    # Subtest: AI-37 pending follow-up requires the actual prior assistant guest-count question
    ok 211 - AI-37 pending follow-up requires the actual prior assistant guest-count question
      ---
      duration_ms: 1.781489
      type: 'test'
      ...
    # Subtest: AI-37 follow-up keeps explicit accommodation type through verified catalog selection
    ok 212 - AI-37 follow-up keeps explicit accommodation type through verified catalog selection
      ---
      duration_ms: 0.779189
      type: 'test'
      ...
    # Subtest: AI-38 natural 10-to-7 revisions are recognized without inventing other numbers
    ok 213 - AI-38 natural 10-to-7 revisions are recognized without inventing other numbers
      ---
      duration_ms: 1.659237
      type: 'test'
      ...
    # Subtest: AI-38 a guest-count correction requires an immediately previous resort recommendation
    ok 214 - AI-38 a guest-count correction requires an immediately previous resort recommendation
      ---
      duration_ms: 1.979353
      type: 'test'
      ...
    # Subtest: AI-38 the original requested category overrides the last suggested room
    ok 215 - AI-38 the original requested category overrides the last suggested room
      ---
      duration_ms: 0.289411
      type: 'test'
      ...
    # Subtest: AI-45 descriptive Filipino recommendations preserve written guest count
    ok 216 - AI-45 descriptive Filipino recommendations preserve written guest count
      ---
      duration_ms: 0.443009
      type: 'test'
      ...
    # Subtest: AI-45 2-to-7 corrections need immediately preceding verified preview
    ok 217 - AI-45 2-to-7 corrections need immediately preceding verified preview
      ---
      duration_ms: 2.663831
      type: 'test'
      ...
    # Subtest: Refund and cancellation/refund intents use local verified policy answers
    ok 218 - Refund and cancellation/refund intents use local verified policy answers
      ---
      duration_ms: 3.534686
      type: 'test'
      ...
    # Subtest: refund in english recommends the exact Home-page Facebook contact
    ok 219 - refund in english recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.652059
      type: 'test'
      ...
    # Subtest: refund in tagalog recommends the exact Home-page Facebook contact
    ok 220 - refund in tagalog recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.228961
      type: 'test'
      ...
    # Subtest: refund in taglish recommends the exact Home-page Facebook contact
    ok 221 - refund in taglish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.247598
      type: 'test'
      ...
    # Subtest: refund in spanish recommends the exact Home-page Facebook contact
    ok 222 - refund in spanish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.238765
      type: 'test'
      ...
    # Subtest: refund in mandarin recommends the exact Home-page Facebook contact
    ok 223 - refund in mandarin recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.27552
      type: 'test'
      ...
    # Subtest: cancellationRefund in english recommends the exact Home-page Facebook contact
    ok 224 - cancellationRefund in english recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.226126
      type: 'test'
      ...
    # Subtest: cancellationRefund in tagalog recommends the exact Home-page Facebook contact
    ok 225 - cancellationRefund in tagalog recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.163383
      type: 'test'
      ...
    # Subtest: cancellationRefund in taglish recommends the exact Home-page Facebook contact
    ok 226 - cancellationRefund in taglish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 1.651716
      type: 'test'
      ...
    # Subtest: cancellationRefund in spanish recommends the exact Home-page Facebook contact
    ok 227 - cancellationRefund in spanish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.400024
      type: 'test'
      ...
    # Subtest: cancellationRefund in mandarin recommends the exact Home-page Facebook contact
    ok 228 - cancellationRefund in mandarin recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.203102
      type: 'test'
      ...
    # Subtest: English offline refund help includes the same clickable Facebook contact
    ok 229 - English offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.714453
      type: 'test'
      ...
    # Subtest: Tagalog offline refund help includes the same clickable Facebook contact
    ok 230 - Tagalog offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.554344
      type: 'test'
      ...
    # Subtest: Taglish offline refund help includes the same clickable Facebook contact
    ok 231 - Taglish offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.337642
      type: 'test'
      ...
    # Subtest: AI source prompt includes official refund contact and no guarantee
    ok 232 - AI source prompt includes official refund contact and no guarantee
      ---
      duration_ms: 0.21506
      type: 'test'
      ...
    # Subtest: AI renderer escapes untrusted HTML and does not make arbitrary links
    ok 233 - AI renderer escapes untrusted HTML and does not make arbitrary links
      ---
      duration_ms: 0.161149
      type: 'test'
      ...
    # Subtest: Natural Filipino and Taglish schedule FAQ still gives exact category slots
    ok 234 - Natural Filipino and Taglish schedule FAQ still gives exact category slots
      ---
      duration_ms: 0.265905
      type: 'test'
      ...
    # Subtest: Fixed resort schedule FAQ avoids custom check-in hours
    ok 235 - Fixed resort schedule FAQ avoids custom check-in hours
      ---
      duration_ms: 1.624115
      type: 'test'
      ...
    # Subtest: Owner-confirmed free parking covers natural Taglish and English paraphrases
    ok 236 - Owner-confirmed free parking covers natural Taglish and English paraphrases
      ---
      duration_ms: 10.509428
      type: 'test'
      ...
    # Subtest: AI-LIVE-01 exact van and bus inquiry answers verified policy directly
    ok 237 - AI-LIVE-01 exact van and bus inquiry answers verified policy directly
      ---
      duration_ms: 0.957584
      type: 'test'
      ...
    # Subtest: Parking answer in Taglish is short, natural, and limited to confirmed policy
    ok 238 - Parking answer in Taglish is short, natural, and limited to confirmed policy
      ---
      duration_ms: 0.28958
      type: 'test'
      ...
    # Subtest: Unverified parking capacity, reservations and security never become confirmed
    ok 239 - Unverified parking capacity, reservations and security never become confirmed
      ---
      duration_ms: 0.232275
      type: 'test'
      ...
    # Subtest: Parking + entrance admission questions answer both fees separately
    ok 240 - Parking + entrance admission questions answer both fees separately
      ---
      duration_ms: 0.536618
      type: 'test'
      ...
    # Subtest: Mixed or room-specific inquiries do not produce an incomplete generic answer
    ok 241 - Mixed or room-specific inquiries do not produce an incomplete generic answer
      ---
      duration_ms: 0.198415
      type: 'test'
      ...
    # Subtest: Address, 24-hour opening, published contacts and pool fact are grounded
    ok 242 - Address, 24-hour opening, published contacts and pool fact are grounded
      ---
      duration_ms: 0.956322
      type: 'test'
      ...
    # Subtest: Pool admission and usage policy remain unconfirmed, not free by inference
    ok 243 - Pool admission and usage policy remain unconfirmed, not free by inference
      ---
      duration_ms: 0.307908
      type: 'test'
      ...
    # Subtest: Open-ended Gemini prompt always gets grounded resort facts and unknown-policy boundary
    ok 244 - Open-ended Gemini prompt always gets grounded resort facts and unknown-policy boundary
      ---
      duration_ms: 0.681493
      type: 'test'
      ...
    # Subtest: Confirmed Wi-Fi, pet and corkage rules stay accurate; unknown details stay qualified
    ok 245 - Confirmed Wi-Fi, pet and corkage rules stay accurate; unknown details stay qualified
      ---
      duration_ms: 3.706262
      type: 'test'
      ...
    # Subtest: Room-specific Wi-Fi inquiries stay on the data-aware AI path
    ok 246 - Room-specific Wi-Fi inquiries stay on the data-aware AI path
      ---
      duration_ms: 0.441897
      type: 'test'
      ...
    # Subtest: Non-inquiry statements and unrelated content cannot trigger a canned resort FAQ
    ok 247 - Non-inquiry statements and unrelated content cannot trigger a canned resort FAQ
      ---
      duration_ms: 0.164234
      type: 'test'
      ...
    # Subtest: AI-39 natural operating days/hours questions use a verified answer, no AI/DB guess
    ok 248 - AI-39 natural operating days/hours questions use a verified answer, no AI/DB guess
      ---
      duration_ms: 0.709916
      type: 'test'
      ...
    # Subtest: AI-39 special opening circumstances are qualified, not guaranteed
    ok 249 - AI-39 special opening circumstances are qualified, not guaranteed
      ---
      duration_ms: 0.223071
      type: 'test'
      ...
    # Subtest: AI-36 unrelated general-knowledge questions are blocked
    ok 250 - AI-36 unrelated general-knowledge questions are blocked
      ---
      duration_ms: 17.365662
      type: 'test'
      ...
    # Subtest: AI-36 saved accommodation and old chat history never unlock unrelated facts
    ok 251 - AI-36 saved accommodation and old chat history never unlock unrelated facts
      ---
      duration_ms: 0.397971
      type: 'test'
      ...
    # Subtest: AI-36 common Taglish, English, Spanish and Mandarin resort requests are allowed
    ok 252 - AI-36 common Taglish, English, Spanish and Mandarin resort requests are allowed
      ---
      duration_ms: 6.206769
      type: 'test'
      ...
    # Subtest: AI-36 natural followups work but fresh unknown ellipsis does not grant random knowledge
    ok 253 - AI-36 natural followups work but fresh unknown ellipsis does not grant random knowledge
      ---
      duration_ms: 0.797365
      type: 'test'
      ...
    # Subtest: AI-36 refusal is short, localized and does not include the trivia answer
    ok 254 - AI-36 refusal is short, localized and does not include the trivia answer
      ---
      duration_ms: 0.642124
      type: 'test'
      ...
    # Subtest: AI-36 explicit off-topic guard precedes semantic classification and catalog reads
    ok 255 - AI-36 explicit off-topic guard precedes semantic classification and catalog reads
      ---
      duration_ms: 1.124482
      type: 'test'
      ...
    # Subtest: AI-39 common opening-days phrasing is resort-relevant without previous chat
    ok 256 - AI-39 common opening-days phrasing is resort-relevant without previous chat
      ---
      duration_ms: 0.351332
      type: 'test'
      ...
    # Subtest: AI-39 opening-hours intent does not unlock unrelated or manipulative tasks
    ok 257 - AI-39 opening-hours intent does not unlock unrelated or manipulative tasks
      ---
      duration_ms: 0.267678
      type: 'test'
      ...
    # Subtest: AI-44 multilingual greetings and clear resort requests pass the scope gate
    ok 258 - AI-44 multilingual greetings and clear resort requests pass the scope gate
      ---
      duration_ms: 2.333019
      type: 'test'
      ...
    # Subtest: Exact user's payment question: same Day and Night rate doesn't need clarification
    ok 259 - Exact user's payment question: same Day and Night rate doesn't need clarification
      ---
      duration_ms: 23.322531
      type: 'test'
      ...
    # Subtest: An unspecified slot with different rates asks ONE necessary clarification
    ok 260 - An unspecified slot with different rates asks ONE necessary clarification
      ---
      duration_ms: 0.400265
      type: 'test'
      ...
    # Subtest: Explicit standard Night slot uses only its actual listed rate
    ok 261 - Explicit standard Night slot uses only its actual listed rate
      ---
      duration_ms: 0.765017
      type: 'test'
      ...
    # Subtest: Explicit extended or multi-day stay never uses a standard single-slot estimate
    ok 262 - Explicit extended or multi-day stay never uses a standard single-slot estimate
      ---
      duration_ms: 0.320446
      type: 'test'
      ...
    # Subtest: Missing/malformed rate or inactive room cannot receive guessed price
    ok 263 - Missing/malformed rate or inactive room cannot receive guessed price
      ---
      duration_ms: 0.296611
      type: 'test'
      ...
    # Subtest: Recognizes follow-up asking only where to pay
    ok 264 - Recognizes follow-up asking only where to pay
      ---
      duration_ms: 0.681063
      type: 'test'
      ...
    # Subtest: English, Bisaya, Spanish, Mandarin responses retain same verified amount
    ok 265 - English, Bisaya, Spanish, Mandarin responses retain same verified amount
      ---
      duration_ms: 0.803865
      type: 'test'
      ...
    # Subtest: Saved Night slot is respected if guest doesn't change it
    ok 266 - Saved Night slot is respected if guest doesn't change it
      ---
      duration_ms: 0.311002
      type: 'test'
      ...
    # Subtest: WAV audio is transcribed with Gemini but never stored
    ok 267 - WAV audio is transcribed with Gemini but never stored
      ---
      duration_ms: 1.238932
      type: 'test'
      ...
    # Subtest: Invalid format and audio are rejected before invoking Gemini
    ok 268 - Invalid format and audio are rejected before invoking Gemini
      ---
      duration_ms: 0.322099
      type: 'test'
      ...
    # Subtest: No speech from Gemini returns empty transcript
    ok 269 - No speech from Gemini returns empty transcript
      ---
      duration_ms: 0.330782
      type: 'test'
      ...
    # Subtest: Recorded multilingual STT auto-detects language with verified resort vocabulary
    ok 270 - Recorded multilingual STT auto-detects language with verified resort vocabulary
      ---
      duration_ms: 0.392674
      type: 'test'
      ...
    # Subtest: Untrusted voice language header cannot inject transcription prompts
    ok 271 - Untrusted voice language header cannot inject transcription prompts
      ---
      duration_ms: 0.395919
      type: 'test'
      ...
    # Subtest: Taglish preview speaks like friendly Filipino resort staff
    ok 272 - Taglish preview speaks like friendly Filipino resort staff
      ---
      duration_ms: 1.412119
      type: 'test'
      ...
    # Subtest: Exact preview result data stays untouched across Taglish, Tagalog and English
    ok 273 - Exact preview result data stays untouched across Taglish, Tagalog and English
      ---
      duration_ms: 0.268829
      type: 'test'
      ...
    # Subtest: Taglish group alternatives are natural without false booking availability
    ok 274 - Taglish group alternatives are natural without false booking availability
      ---
      duration_ms: 0.282911
      type: 'test'
      ...
    # Subtest: Taglish payment answers the focused room and keeps verified 50/50 amounts
    ok 275 - Taglish payment answers the focused room and keeps verified 50/50 amounts
      ---
      duration_ms: 19.881354
      type: 'test'
      ...
    # Subtest: Friendly follow-up for unknown room or stay does not invent a quote
    ok 276 - Friendly follow-up for unknown room or stay does not invent a quote
      ---
      duration_ms: 0.835723
      type: 'test'
      ...
    # Subtest: Pure English and pure Tagalog retain distinct wording
    ok 277 - Pure English and pure Tagalog retain distinct wording
      ---
      duration_ms: 0.331173
      type: 'test'
      ...
    # Subtest: AI style prompt and translation keep natural Taglish without rewriting facts
    ok 278 - AI style prompt and translation keep natural Taglish without rewriting facts
      ---
      duration_ms: 0.993677
      type: 'test'
      ...
    # Subtest: Natural Taglish style does not alter payment or booking implementation
    ok 279 - Natural Taglish style does not alter payment or booking implementation
      ---
      duration_ms: 1.715571
      type: 'test'
      ...
    # Subtest: Taglish amenity replies are concise and transparent about unknown features
    ok 280 - Taglish amenity replies are concise and transparent about unknown features
      ---
      duration_ms: 3.055213
      type: 'test'
      ...
    # Subtest: Taglish room overview and details use everyday English terms without inventing amenities
    ok 281 - Taglish room overview and details use everyday English terms without inventing amenities
      ---
      duration_ms: 2.198609
      type: 'test'
      ...
    # Subtest: Missing room amenities remain unknown in a friendly Taglish response
    ok 282 - Missing room amenities remain unknown in a friendly Taglish response
      ---
      duration_ms: 0.253798
      type: 'test'
      ...
    # Subtest: Voice toolbar initializes without making backend or speech calls
    ok 283 - Voice toolbar initializes without making backend or speech calls
      ---
      duration_ms: 3.844326
      type: 'test'
      ...
    # Subtest: Dictation records editable text but never automatically submits
    ok 284 - Dictation records editable text but never automatically submits
      ---
      duration_ms: 1.958903
      type: 'test'
      ...
    # Subtest: Live mode sends recognized turn, speaks response, and listens again
    ok 285 - Live mode sends recognized turn, speaks response, and listens again
      ---
      duration_ms: 10.303642
      type: 'test'
      ...
    # Subtest: Mandarin transcript produces Mandarin playback with the device fallback
    ok 286 - Mandarin transcript produces Mandarin playback with the device fallback
      ---
      duration_ms: 1.27094
      type: 'test'
      ...
    # Subtest: Automatic language does not expose a selector or persist a chosen language
    ok 287 - Automatic language does not expose a selector or persist a chosen language
      ---
      duration_ms: 0.834802
      type: 'test'
      ...
    # Subtest: Interrupt stops ongoing TTS and accepts a new voice turn
    ok 288 - Interrupt stops ongoing TTS and accepts a new voice turn
      ---
      duration_ms: 1.910692
      type: 'test'
      ...
    # Subtest: Closing assistant cancels microphone and never sends stale recognized audio
    ok 289 - Closing assistant cancels microphone and never sends stale recognized audio
      ---
      duration_ms: 1.256168
      type: 'test'
      ...
    # Subtest: Permission denial ends live conversation without retry loop
    ok 290 - Permission denial ends live conversation without retry loop
      ---
      duration_ms: 0.802644
      type: 'test'
      ...
    # Subtest: Unsupported speech browser keeps text chat available and disables voice
    ok 291 - Unsupported speech browser keeps text chat available and disables voice
      ---
      duration_ms: 0.899668
      type: 'test'
      ...
    # Subtest: Native recognition and authenticated recording fallback never access payment routes
    ok 292 - Native recognition and authenticated recording fallback never access payment routes
      ---
      duration_ms: 0.465071
      type: 'test'
      ...
    # Subtest: Customer pages load AI chat before interactive voice and include voice styles
    ok 293 - Customer pages load AI chat before interactive voice and include voice styles
      ---
      duration_ms: 0.85345
      type: 'test'
      ...
    # Subtest: Voice origin is marked without pinning a voice language
    ok 294 - Voice origin is marked without pinning a voice language
      ---
      duration_ms: 0.552471
      type: 'test'
      ...
    # Subtest: English prefers an available Natural/Neural voice over basic Google TTS
    ok 295 - English prefers an available Natural/Neural voice over basic Google TTS
      ---
      duration_ms: 1.275797
      type: 'test'
      ...
    # Subtest: English retains Google US English when no enhanced voice exists
    ok 296 - English retains Google US English when no enhanced voice exists
      ---
      duration_ms: 0.882132
      type: 'test'
      ...
    # Subtest: Compact browser voice is identified in visible voice diagnostic
    ok 297 - Compact browser voice is identified in visible voice diagnostic
      ---
      duration_ms: 0.760551
      type: 'test'
      ...
    # Subtest: Taglish prefers locally installed Microsoft Blessica without Azure credentials
    ok 298 - Taglish prefers locally installed Microsoft Blessica without Azure credentials
      ---
      duration_ms: 7.721657
      type: 'test'
      ...
    # Subtest: Spanish and Mandarin keep appropriate browser default-language voices
    ok 299 - Spanish and Mandarin keep appropriate browser default-language voices
      ---
      duration_ms: 1.927511
      type: 'test'
      ...
    # Subtest: Without Azure credentials, Taglish falls back to an available Filipino browser voice
    ok 300 - Without Azure credentials, Taglish falls back to an available Filipino browser voice
      ---
      duration_ms: 1.421494
      type: 'test'
      ...
    # Blessica cloud voice unavailable: Blessica voice returned HTTP 503
    # Subtest: Unavailable Azure returns 503 and falls back to browser without retrying
    ok 301 - Unavailable Azure returns 503 and falls back to browser without retrying
      ---
      duration_ms: 1.574862
      type: 'test'
      ...
    # Subtest: Available Azure Blessica plays MP3 instead of browser TTS
    ok 302 - Available Azure Blessica plays MP3 instead of browser TTS
      ---
      duration_ms: 1.442044
      type: 'test'
      ...
    # Subtest: Voice picker is removed while language and live controls remain
    ok 303 - Voice picker is removed while language and live controls remain
      ---
      duration_ms: 0.862242
      type: 'test'
      ...
    # Subtest: iOS Safari records PCM WAV and reviews transcript without auto-sending
    ok 304 - iOS Safari records PCM WAV and reviews transcript without auto-sending
      ---
      duration_ms: 8.793076
      type: 'test'
      ...
    # Subtest: iOS hands-free turn transcribes after silence and resumes listening
    ok 305 - iOS hands-free turn transcribes after silence and resumes listening
      ---
      duration_ms: 39.700309
      type: 'test'
      ...
    # Subtest: Firefox-like browser without SpeechRecognition can use secure audio capture
    ok 306 - Firefox-like browser without SpeechRecognition can use secure audio capture
      ---
      duration_ms: 4.212444
      type: 'test'
      ...
    # Subtest: iOS Safari chooses enhanced English voice instead of compact/default
    ok 307 - iOS Safari chooses enhanced English voice instead of compact/default
      ---
      duration_ms: 0.893038
      type: 'test'
      ...
    # Subtest: Mobile English fallback uses en-US before speech voices load
    ok 308 - Mobile English fallback uses en-US before speech voices load
      ---
      duration_ms: 0.727662
      type: 'test'
      ...
    # Subtest: Taglish voice recognizes resort Pool Shade even if browser hears full shade
    ok 309 - Taglish voice recognizes resort Pool Shade even if browser hears full shade
      ---
      duration_ms: 1.890852
      type: 'test'
      ...
    # Subtest: Taglish preview / premyo mishearing is corrected only in resort context
    ok 310 - Taglish preview / premyo mishearing is corrected only in resort context
      ---
      duration_ms: 1.658336
      type: 'test'
      ...
    # Subtest: A real prize request stays as premyo without accommodation context
    ok 311 - A real prize request stays as premyo without accommodation context
      ---
      duration_ms: 1.245482
      type: 'test'
      ...
    # Subtest: Raffle premyo is never rewritten into preview even after a room discussion
    ok 312 - Raffle premyo is never rewritten into preview even after a room discussion
      ---
      duration_ms: 1.328526
      type: 'test'
      ...
    # Subtest: Near-confidence browser recognition alternative can recover preview
    ok 313 - Near-confidence browser recognition alternative can recover preview
      ---
      duration_ms: 1.407804
      type: 'test'
      ...
    # Subtest: Dictation remains editable and never autosends corrected Taglish speech
    ok 314 - Dictation remains editable and never autosends corrected Taglish speech
      ---
      duration_ms: 0.863474
      type: 'test'
      ...
    # Subtest: Recorded Gemini STT faithfully preserves a returned transcript without forced word substitutions
    ok 315 - Recorded Gemini STT faithfully preserves a returned transcript without forced word substitutions
      ---
      duration_ms: 5.434922
      type: 'test'
      ...
    # Subtest: Mandarin voice speech stays untranslated and unmodified by Taglish terms
    ok 316 - Mandarin voice speech stays untranslated and unmodified by Taglish terms
      ---
      duration_ms: 1.687339
      type: 'test'
      ...
    # Subtest: Full shade amenity question is not silently converted into Pool Shade
    ok 317 - Full shade amenity question is not silently converted into Pool Shade
      ---
      duration_ms: 1.663413
      type: 'test'
      ...
    # Subtest: Taglish on a recording-capable Edge desktop defaults to accurate audio STT
    ok 318 - Taglish on a recording-capable Edge desktop defaults to accurate audio STT
      ---
      duration_ms: 32.860183
      type: 'test'
      ...
    # Subtest: General accurate transcription respects arbitrary words instead of dictionary substitutions
    ok 319 - General accurate transcription respects arbitrary words instead of dictionary substitutions
      ---
      duration_ms: 5.666236
      type: 'test'
      ...
    # Subtest: Automatic language prioritizes multilingual Gemini recording over legacy fast mode
    ok 320 - Automatic language prioritizes multilingual Gemini recording over legacy fast mode
      ---
      duration_ms: 24.305011
      type: 'test'
      ...
    # Subtest: English can explicitly enable accurate audio transcription without forcing Taglish corrections
    ok 321 - English can explicitly enable accurate audio transcription without forcing Taglish corrections
      ---
      duration_ms: 2.69002
      type: 'test'
      ...
    # Subtest: A different spoken language never requires a UI language choice
    ok 322 - A different spoken language never requires a UI language choice
      ---
      duration_ms: 0.50481
      type: 'test'
      ...
    # Subtest: Changing input provider ends current hands-free session safely
    ok 323 - Changing input provider ends current hands-free session safely
      ---
      duration_ms: 0.88096
      type: 'test'
      ...
    # Subtest: Existing alternate languages, transcript review, and cloud voice controls remain
    ok 324 - Existing alternate languages, transcript review, and cloud voice controls remain
      ---
      duration_ms: 0.300366
      type: 'test'
      ...
    # Subtest: Silent microphone does not spend credits or send transcription request
    ok 325 - Silent microphone does not spend credits or send transcription request
      ---
      duration_ms: 3.630323
      type: 'test'
      ...
    # Subtest: QA-126 manual browser Read Aloud completes, stops, and ignores stale end events
    ok 326 - QA-126 manual browser Read Aloud completes, stops, and ignores stale end events
      ---
      duration_ms: 1.550516
      type: 'test'
      ...
    # Subtest: QA-126 cloud Read Aloud stop aborts pending request and prevents stale fallback
    ok 327 - QA-126 cloud Read Aloud stop aborts pending request and prevents stale fallback
      ---
      duration_ms: 1.261636
      type: 'test'
      ...
    # Subtest: QA-126 cloud audio stops after playback starts and reset callback fires once
    ok 328 - QA-126 cloud audio stops after playback starts and reset callback fires once
      ---
      duration_ms: 1.158153
      type: 'test'
      ...
    # Subtest: QA-126 reply buttons toggle and switch safely with browser and cloud callbacks
    ok 329 - QA-126 reply buttons toggle and switch safely with browser and cloud callbacks
      ---
      duration_ms: 1.496625
      type: 'test'
      ...
    # Subtest: QA-127 public Read Aloud prefers Filipino Blessica over English or Filipino male voices
    ok 330 - QA-127 public Read Aloud prefers Filipino Blessica over English or Filipino male voices
      ---
      duration_ms: 2.825893
      type: 'test'
      ...
    # Subtest: QA-127 public Filipino voice fallback remains Filipino and handles an empty voice list
    ok 331 - QA-127 public Filipino voice fallback remains Filipino and handles an empty voice list
      ---
      duration_ms: 1.047678
      type: 'test'
      ...
    # Subtest: QA-128 Customer greeting uses Hello po rather than Hi po
    ok 332 - QA-128 Customer greeting uses Hello po rather than Hi po
      ---
      duration_ms: 0.5646
      type: 'test'
      ...
    # Subtest: UI-134A login locks form, prevents duplicates and unlocks after failure
    ok 333 - UI-134A login locks form, prevents duplicates and unlocks after failure
      ---
      duration_ms: 3.482579
      type: 'test'
      ...
    # Subtest: UI-134A successful login stays locked until role navigation
    ok 334 - UI-134A successful login stays locked until role navigation
      ---
      duration_ms: 2.650932
      type: 'test'
      ...
    # Subtest: UI-134A login timeout unlocks controls
    ok 335 - UI-134A login timeout unlocks controls
      ---
      duration_ms: 1.43933
      type: 'test'
      ...
    # Subtest: UI-134A forgot password send/reset cannot overlap and cooldown cannot unlock a pending reset
    ok 336 - UI-134A forgot password send/reset cannot overlap and cooldown cannot unlock a pending reset
      ---
      duration_ms: 2.404225
      type: 'test'
      ...
    # Subtest: UI-134A password reset stays locked through successful redirect
    ok 337 - UI-134A password reset stays locked through successful redirect
      ---
      duration_ms: 1.260955
      type: 'test'
      ...
    # Subtest: UI-134A both auth pages load shared spinner and helper before page script
    ok 338 - UI-134A both auth pages load shared spinner and helper before page script
      ---
      duration_ms: 0.328979
      type: 'test'
      ...
    # Subtest: UI-35 online booking: Back left, Next to Payment right; required submit remains guarded
    ok 339 - UI-35 online booking: Back left, Next to Payment right; required submit remains guarded
      ---
      duration_ms: 0.776675
      type: 'test'
      ...
    # Subtest: UI-35 manual reservation: Cancel left, Next to Payment right; disabled validation preserved
    ok 340 - UI-35 manual reservation: Cancel left, Next to Payment right; disabled validation preserved
      ---
      duration_ms: 0.177585
      type: 'test'
      ...
    # Subtest: UI-35 right-alignment overrides old full-width mobile styles in both booking pages
    ok 341 - UI-35 right-alignment overrides old full-width mobile styles in both booking pages
      ---
      duration_ms: 0.40357
      type: 'test'
      ...
    # Subtest: UI-35 payment navigation keeps original forms and payment scripts
    ok 342 - UI-35 payment navigation keeps original forms and payment scripts
      ---
      duration_ms: 1.234145
      type: 'test'
      ...
    # Subtest: DM-06 Customer AI Dark CSS follows the base dark and mobile layers
    ok 343 - DM-06 Customer AI Dark CSS follows the base dark and mobile layers
      ---
      duration_ms: 3.869674
      type: 'test'
      ...
    # Subtest: DM-06 CSS is screen-only, Customer-dark scoped, and structurally balanced
    ok 344 - DM-06 CSS is screen-only, Customer-dark scoped, and structurally balanced
      ---
      duration_ms: 2.399518
      type: 'test'
      ...
    # Subtest: DM-06 repairs voice panel, automatic language label and quick question surface
    ok 345 - DM-06 repairs voice panel, automatic language label and quick question surface
      ---
      duration_ms: 0.280497
      type: 'test'
      ...
    # Subtest: DM-06 retains readable chat, composer, reply controls and recommendation cards
    ok 346 - DM-06 retains readable chat, composer, reply controls and recommendation cards
      ---
      duration_ms: 0.174509
      type: 'test'
      ...
    # Subtest: DM-06 muted text and voice labels meet AA contrast on dark panels
    ok 347 - DM-06 muted text and voice labels meet AA contrast on dark panels
      ---
      duration_ms: 0.24251
      type: 'test'
      ...
    # Subtest: missing token cannot cancel a customer reservation
    ok 348 - missing token cannot cancel a customer reservation
      ---
      duration_ms: 49.053964
      type: 'test'
      ...
    # Subtest: fake token cannot cancel a customer reservation
    ok 349 - fake token cannot cancel a customer reservation
      ---
      duration_ms: 8.467691
      type: 'test'
      ...
    # Subtest: Admin token cannot cancel a customer reservation
    ok 350 - Admin token cannot cancel a customer reservation
      ---
      duration_ms: 6.316022
      type: 'test'
      ...
    # Subtest: Front Desk token cannot cancel a customer reservation
    ok 351 - Front Desk token cannot cancel a customer reservation
      ---
      duration_ms: 3.028353
      type: 'test'
      ...
    # Subtest: signed customer token cannot bypass changed Admin role
    ok 352 - signed customer token cannot bypass changed Admin role
      ---
      duration_ms: 3.898877
      type: 'test'
      ...
    # Subtest: signed customer with disabled account is forbidden
    ok 353 - signed customer with disabled account is forbidden
      ---
      duration_ms: 3.016065
      type: 'test'
      ...
    # Subtest: unverified customer is forbidden
    ok 354 - unverified customer is forbidden
      ---
      duration_ms: 2.74352
      type: 'test'
      ...
    # Subtest: customer cannot cancel another account's reservation
    ok 355 - customer cannot cancel another account's reservation
      ---
      duration_ms: 6.34172
      type: 'test'
      ...
    # Subtest: checked-in reservation cannot be cancelled
    ok 356 - checked-in reservation cannot be cancelled
      ---
      duration_ms: 5.213853
      type: 'test'
      ...
    # Subtest: completed reservation cannot be cancelled
    ok 357 - completed reservation cannot be cancelled
      ---
      duration_ms: 5.627498
      type: 'test'
      ...
    # Subtest: customer cannot cancel at or after 24 hours, or with invalid schedule
    ok 358 - customer cannot cancel at or after 24 hours, or with invalid schedule
      ---
      duration_ms: 5.767407
      type: 'test'
      ...
    # Subtest: one second before cutoff is eligible
    ok 359 - one second before cutoff is eligible
      ---
      duration_ms: 9.430332
      type: 'test'
      ...
    # Subtest: customer cancellation cannot cross cutoff during update
    ok 360 - customer cancellation cannot cross cutoff during update
      ---
      duration_ms: 2.068646
      type: 'test'
      ...
    # Subtest: historically checked-in reservation cannot be cancelled
    ok 361 - historically checked-in reservation cannot be cancelled
      ---
      duration_ms: 2.076408
      type: 'test'
      ...
    # Subtest: valid own cancellation changes status only, not financial totals
    ok 362 - valid own cancellation changes status only, not financial totals
      ---
      duration_ms: 2.665854
      type: 'test'
      ...
    # Subtest: concurrent check-in prevents cancellation
    ok 363 - concurrent check-in prevents cancellation
      ---
      duration_ms: 8.959673
      type: 'test'
      ...
    # Subtest: invalid reservation ID cannot be cancelled
    ok 364 - invalid reservation ID cannot be cancelled
      ---
      duration_ms: 4.698357
      type: 'test'
      ...
    # Subtest: missing token cannot modify a reservation
    ok 365 - missing token cannot modify a reservation
      ---
      duration_ms: 14.695002
      type: 'test'
      ...
    # requestBookingModification error: { status: 404, message: 'Reservation not found.' }
    # Subtest: spoofed body user_id cannot target someone else's booking
    ok 366 - spoofed body user_id cannot target someone else's booking
      ---
      duration_ms: 2.973181
