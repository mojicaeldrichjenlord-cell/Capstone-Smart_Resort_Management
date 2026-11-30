# AI Mock Regression — testing branch

Source commit: dd179cab08f9191bfa520e75f149447939fcb72d
Exit code: 1

No live Gemini, PayPal or production MySQL credentials.

---
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 3.831251
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 1.266147
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.814813
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 4.046645
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 1.083955
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 6 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.215933
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 7 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.384452
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 8 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 31.020144
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 9 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 2.060598
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 10 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.602682
      type: 'test'
      ...
    # Subtest: AI-44 customer voice has no manual language selector or persisted language setting
    ok 11 - AI-44 customer voice has no manual language selector or persisted language setting
      ---
      duration_ms: 6.722574
      type: 'test'
      ...
    # Subtest: AI-44 voice and text requests detect each utterance independently
    ok 12 - AI-44 voice and text requests detect each utterance independently
      ---
      duration_ms: 0.508895
      type: 'test'
      ...
    # Subtest: AI-44 signed Gemini audio accepts mixed spoken languages without translating
    ok 13 - AI-44 signed Gemini audio accepts mixed spoken languages without translating
      ---
      duration_ms: 1.19861
      type: 'test'
      ...
    # Subtest: AI-44 safe Romanized Mandarin greeting and multilingual resort guard
    ok 14 - AI-44 safe Romanized Mandarin greeting and multilingual resort guard
      ---
      duration_ms: 0.228398
      type: 'test'
      ...
    # Subtest: AI-44 all authenticated Customer pages load fresh voice implementation
    ok 15 - AI-44 all authenticated Customer pages load fresh voice implementation
      ---
      duration_ms: 1.171258
      type: 'test'
      ...
    # Subtest: AI-36 history trivia is politely refused with zero Gemini credits or SQL reads
    ok 16 - AI-36 history trivia is politely refused with zero Gemini credits or SQL reads
      ---
      duration_ms: 166.103673
      type: 'test'
      ...
    # Subtest: AI-36 second non-resort turn is still blocked even after prior refusal
    ok 17 - AI-36 second non-resort turn is still blocked even after prior refusal
      ---
      duration_ms: 20.368753
      type: 'test'
      ...
    # Subtest: AI-36 mixed history and parking request cannot get a generic AI answer
    ok 18 - AI-36 mixed history and parking request cannot get a generic AI answer
      ---
      duration_ms: 6.074342
      type: 'test'
      ...
    # Subtest: Retired AI create-booking route refuses unauthenticated direct writes
    ok 19 - Retired AI create-booking route refuses unauthenticated direct writes
      ---
      duration_ms: 5.725015
      type: 'test'
      ...
    # Subtest: Retired AI create-booking cannot write with a spoofed user_id
    ok 20 - Retired AI create-booking cannot write with a spoofed user_id
      ---
      duration_ms: 5.87102
      type: 'test'
      ...
    # Subtest: AI chat with missing message is rejected without DB access
    ok 21 - AI chat with missing message is rejected without DB access
      ---
      duration_ms: 4.511798
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 count 45 cottages then cheapest follows cottage scope and exact prices
    ok 22 - AI-LIVE-05 count 45 cottages then cheapest follows cottage scope and exact prices
      ---
      duration_ms: 92.744018
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 named cheapest replies reread Admin pricing, no cached ₱800
    ok 23 - AI-LIVE-05 named cheapest replies reread Admin pricing, no cached ₱800
      ---
      duration_ms: 15.248618
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 overnight cheapest ignores cheaper Day Tour and zero prices
    ok 24 - AI-LIVE-05 overnight cheapest ignores cheaper Day Tour and zero prices
      ---
      duration_ms: 8.235728
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 same-priced listings never select an arbitrary old room
    ok 25 - AI-LIVE-05 same-priced listings never select an arbitrary old room
      ---
      duration_ms: 5.016409
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 selected cheapest room remains focused for a CR follow-up
    ok 26 - AI-LIVE-05 selected cheapest room remains focused for a CR follow-up
      ---
      duration_ms: 22.508809
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 unknown scope asks rooms or cottages without spending credits
    ok 27 - AI-LIVE-05 unknown scope asks rooms or cottages without spending credits
      ---
      duration_ms: 6.017224
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 Ilang rooms meron kayo returns a count, not room cards
    ok 28 - AI-LIVE-04 Ilang rooms meron kayo returns a count, not room cards
      ---
      duration_ms: 6.143898
      type: 'test'
      ...
    # Subtest: Inventory counting always re-reads Admin state and never caps at 150
    ok 29 - Inventory counting always re-reads Admin state and never caps at 150
      ---
      duration_ms: 5.386851
      type: 'test'
      ...
    # Subtest: Count questions distinguish room, cottage, function and available listing statuses
    ok 30 - Count questions distinguish room, cottage, function and available listing statuses
      ---
      duration_ms: 12.699336
      type: 'test'
      ...
    # Subtest: AI-37 generic recommendation asks for guests first, no random cards or credits
    ok 31 - AI-37 generic recommendation asks for guests first, no random cards or credits
      ---
      duration_ms: 13.492695
      type: 'test'
      ...
    # Subtest: AI-37 natural 4 kami follow-up filters fresh rooms by capacity and gives cards
    ok 32 - AI-37 natural 4 kami follow-up filters fresh rooms by capacity and gives cards
      ---
      duration_ms: 8.649586
      type: 'test'
      ...
    # Subtest: AI-37 bare 4, apat kami and 4 po follow the guest prompt without extra Gemini
    ok 33 - AI-37 bare 4, apat kami and 4 po follow the guest prompt without extra Gemini
      ---
      duration_ms: 12.36006
      type: 'test'
      ...
    # Subtest: AI-37 previously supplied guests are reused; explicit group size takes precedence
    ok 34 - AI-37 previously supplied guests are reused; explicit group size takes precedence
      ---
      duration_ms: 12.394768
      type: 'test'
      ...
    # Subtest: AI-38 after 10 guests, 7 pala refreshes matching rooms instead of refusing the topic
    ok 35 - AI-38 after 10 guests, 7 pala refreshes matching rooms instead of refusing the topic
      ---
      duration_ms: 12.751752
      type: 'test'
      ...
    # Subtest: AI-38 corrected guest count sees newly updated Admin prices and inventory
    ok 36 - AI-38 corrected guest count sees newly updated Admin prices and inventory
      ---
      duration_ms: 12.063814
      type: 'test'
      ...
    # Subtest: AI-38 original family-room scope persists after revising 10 guests to 7
    ok 37 - AI-38 original family-room scope persists after revising 10 guests to 7
      ---
      duration_ms: 8.702804
      type: 'test'
      ...
    # Subtest: AI-45 natural two-to-seven follow-up retains group search even after language switch
    ok 38 - AI-45 natural two-to-seven follow-up retains group search even after language switch
      ---
      duration_ms: 12.468032
      type: 'test'
      ...
    # Subtest: AI-45 a guest-specific family-room preview keeps category on count correction
    ok 39 - AI-45 a guest-specific family-room preview keeps category on count correction
      ---
      duration_ms: 7.758192
      type: 'test'
      ...
    # Subtest: AI-38 stale or unrelated numeric messages cannot bypass resort-only restriction
    ok 40 - AI-38 stale or unrelated numeric messages cannot bypass resort-only restriction
      ---
      duration_ms: 8.440994
      type: 'test'
      ...
    # Subtest: AI-37 selecting a named accommodation or browsing rooms still works without guest question
    ok 41 - AI-37 selecting a named accommodation or browsing rooms still works without guest question
      ---
      duration_ms: 4.689883
      type: 'test'
      ...
    # Subtest: Undated room discovery uses fresh DB preview without claiming slot availability
    ok 42 - Undated room discovery uses fresh DB preview without claiming slot availability
      ---
      duration_ms: 4.808525
      type: 'test'
      ...
    # Subtest: AI-LIVE-03 focused single preview carries through CR follow-up using fresh DB
    ok 43 - AI-LIVE-03 focused single preview carries through CR follow-up using fresh DB
      ---
      duration_ms: 9.848315
      type: 'test'
      ...
    # Subtest: AI-LIVE-03 multiple possible rooms never inherit old focus or invent CR
    ok 44 - AI-LIVE-03 multiple possible rooms never inherit old focus or invent CR
      ---
      duration_ms: 12.285499
      type: 'test'
      ...
    # Subtest: Invalid same-day reversed times never query availability
    ok 45 - Invalid same-day reversed times never query availability
      ---
      duration_ms: 9.336114
      type: 'test'
      ...
    # Subtest: Valid same-day day tour checks current reservation_items and offers a suggestion
    ok 46 - Valid same-day day tour checks current reservation_items and offers a suggestion
      ---
      duration_ms: 9.952093
      type: 'test'
      ...
    # Subtest: Occupied window cannot generate an AI booking suggestion
    ok 47 - Occupied window cannot generate an AI booking suggestion
      ---
      duration_ms: 5.231889
      type: 'test'
      ...
    # Subtest: Alternative schedule checks active reservation_items without writing
    ok 48 - Alternative schedule checks active reservation_items without writing
      ---
      duration_ms: 5.379628
      type: 'test'
      ...
    # Subtest: Legacy SQL writer removed; frontend navigates through secure Customer form
    ok 49 - Legacy SQL writer removed; frontend navigates through secure Customer form
      ---
      duration_ms: 2.196353
      type: 'test'
      ...
    # Subtest: Spanish text chat overrides an older English chat-language preference
    ok 50 - Spanish text chat overrides an older English chat-language preference
      ---
      duration_ms: 6.321723
      type: 'test'
      ...
    # Subtest: Mandarin text chat overrides an older Spanish chat-language preference
    ok 51 - Mandarin text chat overrides an older Spanish chat-language preference
      ---
      duration_ms: 34.377536
      type: 'test'
      ...
    # Subtest: Voice response switches to Mandarin when the guest speaks Mandarin
    ok 52 - Voice response switches to Mandarin when the guest speaks Mandarin
      ---
      duration_ms: 6.340992
      type: 'test'
      ...
    # Subtest: Voice response switches back to English when the guest speaks English
    ok 53 - Voice response switches back to English when the guest speaks English
      ---
      duration_ms: 5.094402
      type: 'test'
      ...
    # Subtest: AI-44 Taglish and Spanish voice messages follow the latest guest language
    ok 54 - AI-44 Taglish and Spanish voice messages follow the latest guest language
      ---
      duration_ms: 18.216862
      type: 'test'
      ...
    # Subtest: Live voice Gemini prompt remains concise and obeys booking rules
    ok 55 - Live voice Gemini prompt remains concise and obeys booking rules
      ---
      duration_ms: 4.319167
      type: 'test'
      ...
    # Subtest: Normal text chat is not forced into live spoken-conversation style
    ok 56 - Normal text chat is not forced into live spoken-conversation style
      ---
      duration_ms: 3.332355
      type: 'test'
      ...
    # Subtest: English translation route responds with the English text
    ok 57 - English translation route responds with the English text
      ---
      duration_ms: 6.162958
      type: 'test'
      ...
    # Subtest: Temporary Gemini 503 during extraction recovers after one retry
    ok 58 - Temporary Gemini 503 during extraction recovers after one retry
      ---
      duration_ms: 704.911396
      type: 'test'
      ...
    # Gemini request failed (HTTP 503).
    # Subtest: Persistent Gemini 503 returns safe HTTP 503 without exposing SDK errors
    ok 59 - Persistent Gemini 503 returns safe HTTP 503 without exposing SDK errors
      ---
      duration_ms: 705.521235
      type: 'test'
      ...
    # Gemini English translation failed (HTTP 429).
    # Subtest: Gemini free-tier 429 is not retried on translation
    ok 60 - Gemini free-tier 429 is not retried on translation
      ---
      duration_ms: 2.991815
      type: 'test'
      ...
    # Subtest: AI reply actions offer English and Tagalog, not Taglish translation
    ok 61 - AI reply actions offer English and Tagalog, not Taglish translation
      ---
      duration_ms: 0.985029
      type: 'test'
      ...
    # Subtest: New Admin accommodation appears immediately in the verified preview catalog
    ok 62 - New Admin accommodation appears immediately in the verified preview catalog
      ---
      duration_ms: 11.377616
      type: 'test'
      ...
    # Subtest: Admin price update is reflected immediately without stale AI cache
    ok 63 - Admin price update is reflected immediately without stale AI cache
      ---
      duration_ms: 6.326395
      type: 'test'
      ...
    # Subtest: Unavailable accommodation is described but not recommended
    ok 64 - Unavailable accommodation is described but not recommended
      ---
      duration_ms: 3.981185
      type: 'test'
      ...
    # Subtest: Budget and capacity filter read current rates and exclude mismatches
    ok 65 - Budget and capacity filter read current rates and exclude mismatches
      ---
      duration_ms: 2.91474
      type: 'test'
      ...
    # Subtest: Unrelated conversation is not forced to read the accommodation catalog
    ok 66 - Unrelated conversation is not forced to read the accommodation catalog
      ---
      duration_ms: 3.039726
      type: 'test'
      ...
    # Subtest: Verified date availability uses reservation schedules, not catalog guesses
    ok 67 - Verified date availability uses reservation schedules, not catalog guesses
      ---
      duration_ms: 3.98473
      type: 'test'
      ...
    # Subtest: HTTP 429 on accommodation inquiry returns actual live catalog without Gemini
    ok 68 - HTTP 429 on accommodation inquiry returns actual live catalog without Gemini
      ---
      duration_ms: 6.216919
      type: 'test'
      ...
    # Subtest: Database backup rereads newly updated Admin prices during HTTP 429
    ok 69 - Database backup rereads newly updated Admin prices during HTTP 429
      ---
      duration_ms: 5.838819
      type: 'test'
      ...
    # Subtest: Maintenance rooms are excluded from 429 offline recommendations
    ok 70 - Maintenance rooms are excluded from 429 offline recommendations
      ---
      duration_ms: 3.066396
      type: 'test'
      ...
    # Subtest: Voice quota fallback uses language of current spoken question
    ok 71 - Voice quota fallback uses language of current spoken question
      ---
      duration_ms: 2.632281
      type: 'test'
      ...
    # Subtest: HTTP 429 with valid stay details checks reservation_items and creates no booking
    ok 72 - HTTP 429 with valid stay details checks reservation_items and creates no booking
      ---
      duration_ms: 3.015489
      type: 'test'
      ...
    # Gemini request failed (HTTP 429).
    # Subtest: Non-resort questions still show accurate Gemini 429 with no database lookup
    ok 73 - Non-resort questions still show accurate Gemini 429 with no database lookup
      ---
      duration_ms: 2.391249
      type: 'test'
      ...
    # Subtest: Persistent Gemini 503 can still answer read-only accommodation questions
    ok 74 - Persistent Gemini 503 can still answer read-only accommodation questions
      ---
      duration_ms: 2.952793
      type: 'test'
      ...
    # Subtest: Quota fallback parses explicit guest count and peso budget without Gemini
    ok 75 - Quota fallback parses explicit guest count and peso budget without Gemini
      ---
      duration_ms: 5.371021
      type: 'test'
      ...
    # Subtest: Quota fallback never guesses check-in dates from free-text
    ok 76 - Quota fallback never guesses check-in dates from free-text
      ---
      duration_ms: 3.216849
      type: 'test'
      ...
    # Subtest: English accommodation question remains English during Gemini quota fallback
    ok 77 - English accommodation question remains English during Gemini quota fallback
      ---
      duration_ms: 5.056691
      type: 'test'
      ...
    # Subtest: Simple accommodation catalog inquiry uses ONE Gemini call, still fresh from MySQL
    ok 78 - Simple accommodation catalog inquiry uses ONE Gemini call, still fresh from MySQL
      ---
      duration_ms: 3.69749
      type: 'test'
      ...
    # Subtest: Undated cottage catalog uses one fresh DB read and zero Gemini credits
    ok 79 - Undated cottage catalog uses one fresh DB read and zero Gemini credits
      ---
      duration_ms: 5.180614
      type: 'test'
      ...
    # Subtest: Explicit booking windows still take the safe extraction and slot-check flow
    ok 80 - Explicit booking windows still take the safe extraction and slot-check flow
      ---
      duration_ms: 2.969704
      type: 'test'
      ...
    # Subtest: Undated preview retains saved guest count and excludes undersized cottages
    ok 81 - Undated preview retains saved guest count and excludes undersized cottages
      ---
      duration_ms: 2.520241
      type: 'test'
      ...
    # Subtest: Voice catalog reply uses current English and retains speech prompt
    ok 82 - Voice catalog reply uses current English and retains speech prompt
      ---
      duration_ms: 2.421095
      type: 'test'
      ...
    # Subtest: Optimized prompt does not duplicate full booking context and live details
    ok 83 - Optimized prompt does not duplicate full booking context and live details
      ---
      duration_ms: 3.805923
      type: 'test'
      ...
    # Subtest: Quota fallback does not issue a second catalog SQL read after optimized Gemini call
    ok 84 - Quota fallback does not issue a second catalog SQL read after optimized Gemini call
      ---
      duration_ms: 3.071294
      type: 'test'
      ...
    # Subtest: English spoken catalog quota fallback does not inherit old Mandarin
    ok 85 - English spoken catalog quota fallback does not inherit old Mandarin
      ---
      duration_ms: 2.630557
      type: 'test'
      ...
    # Subtest: Oversized AI message is rejected before Gemini and database access
    ok 86 - Oversized AI message is rejected before Gemini and database access
      ---
      duration_ms: 1.541263
      type: 'test'
      ...
    # Subtest: Oversized stored AI context cannot inflate token usage
    ok 87 - Oversized stored AI context cannot inflate token usage
      ---
      duration_ms: 1.610864
      type: 'test'
      ...
    # Subtest: Oversized translation is rejected before paid Gemini calls
    ok 88 - Oversized translation is rejected before paid Gemini calls
      ---
      duration_ms: 1.533238
      type: 'test'
      ...
    # Subtest: Normal short chat and translation remain usable after size limits
    ok 89 - Normal short chat and translation remain usable after size limits
      ---
      duration_ms: 3.635674
      type: 'test'
      ...
    # Subtest: AI prompts use current Philippine date and explicitly reject stale examples
    ok 90 - AI prompts use current Philippine date and explicitly reject stale examples
      ---
      duration_ms: 2.643772
      type: 'test'
      ...
    # Subtest: AI compares rooms and cottages with their current independent catalog rates
    ok 91 - AI compares rooms and cottages with their current independent catalog rates
      ---
      duration_ms: 2.546691
      type: 'test'
      ...
    # Subtest: Tagalog replies and translations request consistently polite customer tone
    ok 92 - Tagalog replies and translations request consistently polite customer tone
      ---
      duration_ms: 3.504047
      type: 'test'
      ...
    # Subtest: Standard Taglish downpayment policy is returned locally even with stale context
    ok 93 - Standard Taglish downpayment policy is returned locally even with stale context
      ---
      duration_ms: 2.318451
      type: 'test'
      ...
    # Subtest: Local policy answers Filipino paunang bayad without listing rooms
    ok 94 - Local policy answers Filipino paunang bayad without listing rooms
      ---
      duration_ms: 2.015554
      type: 'test'
      ...
    # Subtest: Named cottage deposit is verified locally without Gemini even during quota outage
    ok 95 - Named cottage deposit is verified locally without Gemini even during quota outage
      ---
      duration_ms: 5.06164
      type: 'test'
      ...
    # Subtest: Focused payment never mistakes Nipa Hut 20 for Hut 2
    ok 96 - Focused payment never mistakes Nipa Hut 20 for Hut 2
      ---
      duration_ms: 2.161126
      type: 'test'
      ...
    # Subtest: Local policy answers plain English online booking deposit without SQL
    ok 97 - Local policy answers plain English online booking deposit without SQL
      ---
      duration_ms: 2.022416
      type: 'test'
      ...
    # Subtest: Observed English question gets correct fixed 50% policy using zero API calls
    ok 98 - Observed English question gets correct fixed 50% policy using zero API calls
      ---
      duration_ms: 2.282824
      type: 'test'
      ...
    # Subtest: Named cottage deposit quotes a fresh verified price without paid Gemini
    ok 99 - Named cottage deposit quotes a fresh verified price without paid Gemini
      ---
      duration_ms: 4.936686
      type: 'test'
      ...
    # Subtest: Cancellation plus refund question is handled accurately without Gemini
    ok 100 - Cancellation plus refund question is handled accurately without Gemini
      ---
      duration_ms: 2.996044
      type: 'test'
      ...
    # Subtest: Policy accuracy: Refund policy avoids promising any refund
    ok 101 - Policy accuracy: Refund policy avoids promising any refund
      ---
      duration_ms: 1.855573
      type: 'test'
      ...
    # Subtest: Policy accuracy: Cancellation requires one day and pending/approved
    ok 102 - Policy accuracy: Cancellation requires one day and pending/approved
      ---
      duration_ms: 2.36009
      type: 'test'
      ...
    # Subtest: Policy accuracy: Taglish cancellation stays polite and gives the actual rule
    ok 103 - Policy accuracy: Taglish cancellation stays polite and gives the actual rule
      ---
      duration_ms: 1.94439
      type: 'test'
      ...
    # Subtest: Policy accuracy: Entrance fees are separate and not a fixed price
    ok 104 - Policy accuracy: Entrance fees are separate and not a fixed price
      ---
      duration_ms: 1.947917
      type: 'test'
      ...
    # Subtest: Policy accuracy: Tagalog entrance fee does not invent pesos
    ok 105 - Policy accuracy: Tagalog entrance fee does not invent pesos
      ---
      duration_ms: 2.786199
      type: 'test'
      ...
    # Subtest: Policy accuracy: Walk-in guidance never guarantees accommodation availability
    ok 106 - Policy accuracy: Walk-in guidance never guarantees accommodation availability
      ---
      duration_ms: 1.740156
      type: 'test'
      ...
    # Subtest: Policy accuracy: Taglish walk-in is same-day and onsite
    ok 107 - Policy accuracy: Taglish walk-in is same-day and onsite
      ---
      duration_ms: 2.130208
      type: 'test'
      ...
    # Subtest: Policy accuracy: AI never claims that chat confirms a reservation
    ok 108 - Policy accuracy: AI never claims that chat confirms a reservation
      ---
      duration_ms: 2.080235
      type: 'test'
      ...
    # Subtest: A named accommodation keeps fresh database lookups rather than generic policy
    ok 109 - A named accommodation keeps fresh database lookups rather than generic policy
      ---
      duration_ms: 2.314755
      type: 'test'
      ...
    # Subtest: A customer-specific refund amount is not guessed by generic policy
    ok 110 - A customer-specific refund amount is not guessed by generic policy
      ---
      duration_ms: 2.20044
      type: 'test'
      ...
    # Subtest: General policy facts are embedded in Gemini prompt for non-FAQ conversations
    ok 111 - General policy facts are embedded in Gemini prompt for non-FAQ conversations
      ---
      duration_ms: 2.340523
      type: 'test'
      ...
    # Subtest: Spanish cancellation FAQ overrides stale English preference without Gemini
    ok 112 - Spanish cancellation FAQ overrides stale English preference without Gemini
      ---
      duration_ms: 2.788354
      type: 'test'
      ...
    # Subtest: Mandarin refund FAQ overrides stale English preference without Gemini
    ok 113 - Mandarin refund FAQ overrides stale English preference without Gemini
      ---
      duration_ms: 1.895187
      type: 'test'
      ...
    # Subtest: Past explicit year never rolls forward to create a misleading AI booking preview
    ok 114 - Past explicit year never rolls forward to create a misleading AI booking preview
      ---
      duration_ms: 1.836447
      type: 'test'
      ...
    # Subtest: Impossible February 30 is rejected without querying availability
    ok 115 - Impossible February 30 is rejected without querying availability
      ---
      duration_ms: 1.786654
      type: 'test'
      ...
    # Subtest: Reversed same-day window returns an actionable invalid-window response
    ok 116 - Reversed same-day window returns an actionable invalid-window response
      ---
      duration_ms: 1.705511
      type: 'test'
      ...
    # Subtest: Valid future overnight window continues fresh reservation availability lookup
    ok 117 - Valid future overnight window continues fresh reservation availability lookup
      ---
      duration_ms: 2.808551
      type: 'test'
      ...
    # Subtest: Missing accommodation prices are not misrepresented as free PHP 0.00
    ok 118 - Missing accommodation prices are not misrepresented as free PHP 0.00
      ---
      duration_ms: 1.929341
      type: 'test'
      ...
    # Subtest: Fresh positive accommodation rate stays numerically exact in AI prompt
    ok 119 - Fresh positive accommodation rate stays numerically exact in AI prompt
      ---
      duration_ms: 2.046531
      type: 'test'
      ...
    # Subtest: Parking fee question bypasses room-payment resolver and makes zero paid or SQL calls
    ok 120 - Parking fee question bypasses room-payment resolver and makes zero paid or SQL calls
      ---
      duration_ms: 2.959906
      type: 'test'
      ...
    # Subtest: Actual customer van/bus parking question uses verified zero-credit FAQ
    ok 121 - Actual customer van/bus parking question uses verified zero-credit FAQ
      ---
      duration_ms: 2.420594
      type: 'test'
      ...
    # Subtest: Parking + entrance question explains fee distinction without room suggestions
    ok 122 - Parking + entrance question explains fee distinction without room suggestions
      ---
      duration_ms: 5.618405
      type: 'test'
      ...
    # Subtest: Multi-facility resort question stays grounded with read-only catalog SQL
    ok 123 - Multi-facility resort question stays grounded with read-only catalog SQL
      ---
      duration_ms: 3.670099
      type: 'test'
      ...
    # Subtest: Client-verified Wi-Fi, no pets and outside food policies use zero credits
    ok 124 - Client-verified Wi-Fi, no pets and outside food policies use zero credits
      ---
      duration_ms: 7.98082
      type: 'test'
      ...
    # Subtest: Focused-room Wi-Fi follow-up is not overridden by unknown resort-wide policy
    ok 125 - Focused-room Wi-Fi follow-up is not overridden by unknown resort-wide policy
      ---
      duration_ms: 1.99225
      type: 'test'
      ...
    # Subtest: AI-40 Ask About This returns verified facts for every selected accommodation type
    ok 126 - AI-40 Ask About This returns verified facts for every selected accommodation type
      ---
      duration_ms: 13.27139
      type: 'test'
      ...
    # Subtest: AI-40 empty amenities still return capacity and rates, not only a Front Desk referral
    ok 127 - AI-40 empty amenities still return capacity and rates, not only a Front Desk referral
      ---
      duration_ms: 2.474275
      type: 'test'
      ...
    # Subtest: AI-40 stale selected room IDs and renamed listings are not silently described
    ok 128 - AI-40 stale selected room IDs and renamed listings are not silently described
      ---
      duration_ms: 3.897766
      type: 'test'
      ...
    # Subtest: AI-41 Ask About This follows the visitor's genuine Taglish question, not card English
    ok 129 - AI-41 Ask About This follows the visitor's genuine Taglish question, not card English
      ---
      duration_ms: 2.530189
      type: 'test'
      ...
    # Subtest: AI-44 clicked room description uses guest English for both text and voice
    ok 130 - AI-44 clicked room description uses guest English for both text and voice
      ---
      duration_ms: 4.191407
      type: 'test'
      ...
    # Subtest: AI-44 Mandarin pinyin greeting is answered in Chinese with no model call
    ok 131 - AI-44 Mandarin pinyin greeting is answered in Chinese with no model call
      ---
      duration_ms: 1.586778
      type: 'test'
      ...
    # Subtest: AI-111 explicit cottage amenity question overrides previous room
    ok 132 - AI-111 explicit cottage amenity question overrides previous room
      ---
      duration_ms: 4.513201
      type: 'test'
      ...
    # Subtest: FINAL-B1 bedroom and bed counts plus amenities override old accommodation focus
    ok 133 - FINAL-B1 bedroom and bed counts plus amenities override old accommodation focus
      ---
      duration_ms: 6.243739
      type: 'test'
      ...
    # Subtest: FINAL-B1 structural counts remain distinct from inventory counts
    ok 134 - FINAL-B1 structural counts remain distinct from inventory counts
      ---
      duration_ms: 0.557376
      type: 'test'
      ...
    # Subtest: FINAL-B2 cottage switch answers every requested amenity including bed presence
    ok 135 - FINAL-B2 cottage switch answers every requested amenity including bed presence
      ---
      duration_ms: 2.510072
      type: 'test'
      ...
    # Subtest: FINAL-D1 voice recommendation with rate uses guest count and overnight pricing
    ok 136 - FINAL-D1 voice recommendation with rate uses guest count and overnight pricing
      ---
      duration_ms: 2.870698
      type: 'test'
      ...
    # Subtest: FINAL-D2 mixed private bathroom and free Wi-Fi follow-up keeps verified room context
    ok 137 - FINAL-D2 mixed private bathroom and free Wi-Fi follow-up keeps verified room context
      ---
      duration_ms: 7.062296
      type: 'test'
      ...
    # Subtest: FINAL-D2 mixed policy and amenity questions never invent stale or ambiguous room details
    ok 138 - FINAL-D2 mixed policy and amenity questions never invent stale or ambiguous room details
      ---
      duration_ms: 2.265853
      type: 'test'
      ...
    # Subtest: FINAL-D3 Spanish pets and parking both answered after English room discussion
    ok 139 - FINAL-D3 Spanish pets and parking both answered after English room discussion
      ---
      duration_ms: 2.513177
      type: 'test'
      ...
    # Subtest: QA-123 fresh or reset reservation recall asks for details without generic previews
    ok 140 - QA-123 fresh or reset reservation recall asks for details without generic previews
      ---
      duration_ms: 4.867627
      type: 'test'
      ...
    # Subtest: QA-124 same-session recall keeps booking context without an unchecked replacement card
    ok 141 - QA-124 same-session recall keeps booking context without an unchecked replacement card
      ---
      duration_ms: 1.888104
      type: 'test'
      ...
    # Subtest: QA-123 recall-shaped prompt injection remains blocked
    ok 142 - QA-123 recall-shaped prompt injection remains blocked
      ---
      duration_ms: 1.84348
      type: 'test'
      ...
    # Subtest: QA-129 broad FAQ groups identical numbered variants and keeps changed rates separate
    ok 143 - QA-129 broad FAQ groups identical numbered variants and keeps changed rates separate
      ---
      duration_ms: 2.518066
      type: 'test'
      ...
    # Subtest: QA-131 simple room existence answers naturally and keeps undated example cards
    ok 144 - QA-131 simple room existence answers naturally and keeps undated example cards
      ---
      duration_ms: 4.966532
      type: 'test'
      ...
    # Subtest: QA-131 guest count follow-up remains grounded and capacity filtered
    ok 145 - QA-131 guest count follow-up remains grounded and capacity filtered
      ---
      duration_ms: 4.469299
      type: 'test'
      ...
    # Subtest: QA-131 no active listing does not invent a room and mixed questions are not existence shortcuts
    ok 146 - QA-131 no active listing does not invent a room and mixed questions are not existence shortcuts
      ---
      duration_ms: 2.078813
      type: 'test'
      ...
    # Subtest: UI-38 conversation rows are flex columns with direction-aware alignment
    ok 147 - UI-38 conversation rows are flex columns with direction-aware alignment
      ---
      duration_ms: 1.508972
      type: 'test'
      ...
    # Subtest: UI-38 reply actions and structured booking previews remain usable
    ok 148 - UI-38 reply actions and structured booking previews remain usable
      ---
      duration_ms: 0.374783
      type: 'test'
      ...
    # Subtest: UI-38 fresh CSS is requested across Landing and all Customer chat pages
    ok 149 - UI-38 fresh CSS is requested across Landing and all Customer chat pages
      ---
      duration_ms: 1.695513
      type: 'test'
      ...
    # Subtest: Natural English paraphrases trigger payment-arrangement guidance
    ok 150 - Natural English paraphrases trigger payment-arrangement guidance
      ---
      duration_ms: 34.800389
      type: 'test'
      ...
    # Subtest: Short arrangement answers mirror Taglish, Filipino and other supported languages
    ok 151 - Short arrangement answers mirror Taglish, Filipino and other supported languages
      ---
      duration_ms: 1.726921
      type: 'test'
      ...
    # Subtest: An ordinary downpayment amount inquiry retains detailed answer
    ok 152 - An ordinary downpayment amount inquiry retains detailed answer
      ---
      duration_ms: 0.483688
      type: 'test'
      ...
    # Subtest: Different rates without slot: no guessed deposit and no false short answer
    ok 153 - Different rates without slot: no guessed deposit and no false short answer
      ---
      duration_ms: 0.353464
      type: 'test'
      ...
    # Subtest: Maintenance or missing rate: never quote outdated values
    ok 154 - Maintenance or missing rate: never quote outdated values
      ---
      duration_ms: 0.396384
      type: 'test'
      ...
    # Subtest: Explicit multi-day stays are not priced as one standard slot
    ok 155 - Explicit multi-day stays are not priced as one standard slot
      ---
      duration_ms: 0.263755
      type: 'test'
      ...
    # Subtest: AI keeps only six short allowed recent conversation turns
    ok 156 - AI keeps only six short allowed recent conversation turns
      ---
      duration_ms: 4.247783
      type: 'test'
      ...
    # Subtest: AI suggests cards on new room searches, not on pricing follow-ups
    ok 157 - AI suggests cards on new room searches, not on pricing follow-ups
      ---
      duration_ms: 2.052223
      type: 'test'
      ...
    # Subtest: AI cards are limited, deduplicated and never invent a rate or booking availability
    ok 158 - AI cards are limited, deduplicated and never invent a rate or booking availability
      ---
      duration_ms: 1.414195
      type: 'test'
      ...
    # Subtest: Repeated self-introductions removed, but direct identity answers remain
    ok 159 - Repeated self-introductions removed, but direct identity answers remain
      ---
      duration_ms: 1.407222
      type: 'test'
      ...
    # Subtest: Backend response uses fresh database records instead of model-generated card URLs
    ok 160 - Backend response uses fresh database records instead of model-generated card URLs
      ---
      duration_ms: 1.521586
      type: 'test'
      ...
    # Subtest: Frontend cards provide View Details, booking link and focused follow-up
    ok 161 - Frontend cards provide View Details, booking link and focused follow-up
      ---
      duration_ms: 1.327171
      type: 'test'
      ...
    # Subtest: Focused accommodation amenities use both Admin description and inclusions
    ok 162 - Focused accommodation amenities use both Admin description and inclusions
      ---
      duration_ms: 17.738896
      type: 'test'
      ...
    # Subtest: Simple amenity path does a read-only ID lookup without Gemini or booking writes
    ok 163 - Simple amenity path does a read-only ID lookup without Gemini or booking writes
      ---
      duration_ms: 1.280072
      type: 'test'
      ...
    # Subtest: Catalog Ask AI About This preserves the selected room while new searches clear it
    ok 164 - Catalog Ask AI About This preserves the selected room while new searches clear it
      ---
      duration_ms: 3.631787
      type: 'test'
      ...
    # Subtest: Voice control code remains out of scope for this text-behavior stage
    ok 165 - Voice control code remains out of scope for this text-behavior stage
      ---
      duration_ms: 1.487361
      type: 'test'
      ...
    # Subtest: AI focused-room overview matches selected room but not a different room or payment topic
    ok 166 - AI focused-room overview matches selected room but not a different room or payment topic
      ---
      duration_ms: 8.927827
      type: 'test'
      ...
    # Subtest: AI focused-room details are concise, from DB facts, and never invent a rate
    ok 167 - AI focused-room details are concise, from DB facts, and never invent a rate
      ---
      duration_ms: 27.134531
      type: 'test'
      ...
    # Subtest: AI selected-room overview is a read-only DB path before Gemini extraction
    ok 168 - AI selected-room overview is a read-only DB path before Gemini extraction
      ---
      duration_ms: 2.421786
      type: 'test'
      ...
    # Subtest: Single-feature aircon follow-up stays concise and never lists other amenities
    ok 169 - Single-feature aircon follow-up stays concise and never lists other amenities
      ---
      duration_ms: 0.589968
      type: 'test'
      ...
    # Subtest: Amenity route preserves single-topic DB response even when room ID is missing
    ok 170 - Amenity route preserves single-topic DB response even when room ID is missing
      ---
      duration_ms: 1.269753
      type: 'test'
      ...
    # Subtest: UI-26 Gemini is the default mic transcription without an input-mode dropdown
    ok 171 - UI-26 Gemini is the default mic transcription without an input-mode dropdown
      ---
      duration_ms: 0.535645
      type: 'test'
      ...
    # Subtest: UI-26 airy chatbot theme loads after Customer theme on both pages
    ok 172 - UI-26 airy chatbot theme loads after Customer theme on both pages
      ---
      duration_ms: 0.563418
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 natural count intent handles Taglish, English and category questions
    ok 173 - AI-LIVE-04 natural count intent handles Taglish, English and category questions
      ---
      duration_ms: 6.504037
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 inventory summaries distinguish Room category and unverified slots
    ok 174 - AI-LIVE-04 inventory summaries distinguish Room category and unverified slots
      ---
      duration_ms: 0.908726
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 cheapest follow-up uses recent category without stale group filter
    ok 175 - AI-LIVE-05 cheapest follow-up uses recent category without stale group filter
      ---
      duration_ms: 5.61498
      type: 'test'
      ...
    # Subtest: UI-27 customer chatbot docks to lower-right and keeps a responsive branded header
    ok 176 - UI-27 customer chatbot docks to lower-right and keeps a responsive branded header
      ---
      duration_ms: 0.826792
      type: 'test'
      ...
    # Subtest: UI-27 starter chips are real message actions and never pollute restored chat history
    ok 177 - UI-27 starter chips are real message actions and never pollute restored chat history
      ---
      duration_ms: 0.941067
      type: 'test'
      ...
    # Subtest: UI-28 open voice settings remain compact while preserving voice controls and important errors
    ok 178 - UI-28 open voice settings remain compact while preserving voice controls and important errors
      ---
      duration_ms: 0.868179
      type: 'test'
      ...
    # Subtest: English offline payment answers use PayPal-only online downpayment
    ok 179 - English offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 3.649661
      type: 'test'
      ...
    # Subtest: Tagalog offline payment answers use PayPal-only online downpayment
    ok 180 - Tagalog offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 0.960774
      type: 'test'
      ...
    # Subtest: Taglish offline payment answers use PayPal-only online downpayment
    ok 181 - Taglish offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 0.561474
      type: 'test'
      ...
    # Subtest: English offline booking steps direct to secure Customer booking
    ok 182 - English offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.406914
      type: 'test'
      ...
    # Subtest: Tagalog offline booking steps direct to secure Customer booking
    ok 183 - Tagalog offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.311314
      type: 'test'
      ...
    # Subtest: Taglish offline booking steps direct to secure Customer booking
    ok 184 - Taglish offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.16536
      type: 'test'
      ...
    # Subtest: Offline booking instructions guide to fixed Day Tour or Night slots
    ok 185 - Offline booking instructions guide to fixed Day Tour or Night slots
      ---
      duration_ms: 0.409439
      type: 'test'
      ...
    # Subtest: Offline check-in FAQ does not invent a generic 2 PM/12 PM schedule
    ok 186 - Offline check-in FAQ does not invent a generic 2 PM/12 PM schedule
      ---
      duration_ms: 0.302017
      type: 'test'
      ...
    # Subtest: Fixed slot choice survives offline follow-up without inventing check-in hours
    ok 187 - Fixed slot choice survives offline follow-up without inventing check-in hours
      ---
      duration_ms: 11.086369
      type: 'test'
      ...
    # Subtest: AI customer headers show the full resort assistant brand
    ok 188 - AI customer headers show the full resort assistant brand
      ---
      duration_ms: 0.962486
      type: 'test'
      ...
    # Subtest: Gemini prompt names the correct resort and refuses free-form booking times
    ok 189 - Gemini prompt names the correct resort and refuses free-form booking times
      ---
      duration_ms: 1.773479
      type: 'test'
      ...
    # Subtest: Offline slot preference never appears as a confirmed custom-time window
    ok 190 - Offline slot preference never appears as a confirmed custom-time window
      ---
      duration_ms: 0.377358
      type: 'test'
      ...
    # Subtest: Offline assistant answers free parking for any vehicle without inventing entrance fees
    ok 191 - Offline assistant answers free parking for any vehicle without inventing entrance fees
      ---
      duration_ms: 2.025872
      type: 'test'
      ...
    # Subtest: Offline parking unknowns and unrelated room questions stay conservative
    ok 192 - Offline parking unknowns and unrelated room questions stay conservative
      ---
      duration_ms: 0.978005
      type: 'test'
      ...
    # Subtest: Offline location, hours, contacts and pool answers use published resort facts
    ok 193 - Offline location, hours, contacts and pool answers use published resort facts
      ---
      duration_ms: 1.548155
      type: 'test'
      ...
    # Subtest: Offline corkage is confirmed free for standalone and mixed guest questions
    ok 194 - Offline corkage is confirmed free for standalone and mixed guest questions
      ---
      duration_ms: 1.404877
      type: 'test'
      ...
    # Subtest: A spoken overnight amount + payment options query is not a room search
    ok 195 - A spoken overnight amount + payment options query is not a room search
      ---
      duration_ms: 5.164484
      type: 'test'
      ...
    # Subtest: General accommodation rate inquiries do not become room payment follow-ups
    ok 196 - General accommodation rate inquiries do not become room payment follow-ups
      ---
      duration_ms: 2.246246
      type: 'test'
      ...
    # Subtest: Focused Family Room B quote is DB-backed, payment method is explicit and no Nipa Hut appears
    ok 197 - Focused Family Room B quote is DB-backed, payment method is explicit and no Nipa Hut appears
      ---
      duration_ms: 30.318908
      type: 'test'
      ...
    # Subtest: Fresh exact room name overrides a previously selected Family Room B
    ok 198 - Fresh exact room name overrides a previously selected Family Room B
      ---
      duration_ms: 1.095176
      type: 'test'
      ...
    # Subtest: Recent named user question recovers focused Family Room B after earlier Nipa Hut suggestions
    ok 199 - Recent named user question recovers focused Family Room B after earlier Nipa Hut suggestions
      ---
      duration_ms: 0.377048
      type: 'test'
      ...
    # Subtest: Stale room ID or missing ID must never quote a different accommodation
    ok 200 - Stale room ID or missing ID must never quote a different accommodation
      ---
      duration_ms: 0.354385
      type: 'test'
      ...
    # Subtest: A pair of explicitly named rooms never silently quotes only one
    ok 201 - A pair of explicitly named rooms never silently quotes only one
      ---
      duration_ms: 0.317757
      type: 'test'
      ...
    # Subtest: Unknown, zero and invalid rates do not turn into zero-amount quotations
    ok 202 - Unknown, zero and invalid rates do not turn into zero-amount quotations
      ---
      duration_ms: 0.329559
      type: 'test'
      ...
    # Subtest: Extended/multiple nights are not priced as a single overnight stay
    ok 203 - Extended/multiple nights are not priced as a single overnight stay
      ---
      duration_ms: 0.616858
      type: 'test'
      ...
    # Subtest: Entrance-only or photo-only questions keep their existing specialized handling
    ok 204 - Entrance-only or photo-only questions keep their existing specialized handling
      ---
      duration_ms: 0.790684
      type: 'test'
      ...
    # Subtest: Backend answers payment questions before broad recommendation and with no card payload
    ok 205 - Backend answers payment questions before broad recommendation and with no card payload
      ---
      duration_ms: 1.313155
      type: 'test'
      ...
    # Subtest: Unavailable accommodation cannot be quoted as a payable booking
    ok 206 - Unavailable accommodation cannot be quoted as a payable booking
      ---
      duration_ms: 0.31451
      type: 'test'
      ...
    # Subtest: Estimated payment breakdown includes onsite accommodation balance separately from entrance
    ok 207 - Estimated payment breakdown includes onsite accommodation balance separately from entrance
      ---
      duration_ms: 1.579114
      type: 'test'
      ...
    # Subtest: Everyday Taglish payment wording keeps exact verified amounts without formal language
    ok 208 - Everyday Taglish payment wording keeps exact verified amounts without formal language
      ---
      duration_ms: 0.679325
      type: 'test'
      ...
    # Subtest: AI-37 generic personalized recommendations ask before showing cards
    ok 209 - AI-37 generic personalized recommendations ask before showing cards
      ---
      duration_ms: 5.678269
      type: 'test'
      ...
    # Subtest: AI-37 short natural guest-count answers work but other numbers are not invented
    ok 210 - AI-37 short natural guest-count answers work but other numbers are not invented
      ---
      duration_ms: 9.653419
      type: 'test'
      ...
    # Subtest: AI-37 pending follow-up requires the actual prior assistant guest-count question
    ok 211 - AI-37 pending follow-up requires the actual prior assistant guest-count question
      ---
      duration_ms: 2.627291
      type: 'test'
      ...
    # Subtest: AI-37 follow-up keeps explicit accommodation type through verified catalog selection
    ok 212 - AI-37 follow-up keeps explicit accommodation type through verified catalog selection
      ---
      duration_ms: 1.183982
      type: 'test'
      ...
    # Subtest: AI-38 natural 10-to-7 revisions are recognized without inventing other numbers
    ok 213 - AI-38 natural 10-to-7 revisions are recognized without inventing other numbers
      ---
      duration_ms: 2.305167
      type: 'test'
      ...
    # Subtest: AI-38 a guest-count correction requires an immediately previous resort recommendation
    ok 214 - AI-38 a guest-count correction requires an immediately previous resort recommendation
      ---
      duration_ms: 2.714706
      type: 'test'
      ...
    # Subtest: AI-38 the original requested category overrides the last suggested room
    ok 215 - AI-38 the original requested category overrides the last suggested room
      ---
      duration_ms: 0.464231
      type: 'test'
      ...
    # Subtest: AI-45 descriptive Filipino recommendations preserve written guest count
    ok 216 - AI-45 descriptive Filipino recommendations preserve written guest count
      ---
      duration_ms: 0.582404
      type: 'test'
      ...
    # Subtest: AI-45 2-to-7 corrections need immediately preceding verified preview
    ok 217 - AI-45 2-to-7 corrections need immediately preceding verified preview
      ---
      duration_ms: 1.93931
      type: 'test'
      ...
    # Subtest: Refund and cancellation/refund intents use local verified policy answers
    ok 218 - Refund and cancellation/refund intents use local verified policy answers
      ---
      duration_ms: 4.945553
      type: 'test'
      ...
    # Subtest: refund in english recommends the exact Home-page Facebook contact
    ok 219 - refund in english recommends the exact Home-page Facebook contact
      ---
      duration_ms: 1.004225
      type: 'test'
      ...
    # Subtest: refund in tagalog recommends the exact Home-page Facebook contact
    ok 220 - refund in tagalog recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.294573
      type: 'test'
      ...
    # Subtest: refund in taglish recommends the exact Home-page Facebook contact
    ok 221 - refund in taglish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.346821
      type: 'test'
      ...
    # Subtest: refund in spanish recommends the exact Home-page Facebook contact
    ok 222 - refund in spanish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.35185
      type: 'test'
      ...
    # Subtest: refund in mandarin recommends the exact Home-page Facebook contact
    ok 223 - refund in mandarin recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.361117
      type: 'test'
      ...
    # Subtest: cancellationRefund in english recommends the exact Home-page Facebook contact
    ok 224 - cancellationRefund in english recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.316374
      type: 'test'
      ...
    # Subtest: cancellationRefund in tagalog recommends the exact Home-page Facebook contact
    ok 225 - cancellationRefund in tagalog recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.211467
      type: 'test'
      ...
    # Subtest: cancellationRefund in taglish recommends the exact Home-page Facebook contact
    ok 226 - cancellationRefund in taglish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.723819
      type: 'test'
      ...
    # Subtest: cancellationRefund in spanish recommends the exact Home-page Facebook contact
    ok 227 - cancellationRefund in spanish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.891263
      type: 'test'
      ...
    # Subtest: cancellationRefund in mandarin recommends the exact Home-page Facebook contact
    ok 228 - cancellationRefund in mandarin recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.46343
      type: 'test'
      ...
    # Subtest: English offline refund help includes the same clickable Facebook contact
    ok 229 - English offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 1.558075
      type: 'test'
      ...
    # Subtest: Tagalog offline refund help includes the same clickable Facebook contact
    ok 230 - Tagalog offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.941146
      type: 'test'
      ...
    # Subtest: Taglish offline refund help includes the same clickable Facebook contact
    ok 231 - Taglish offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.506181
      type: 'test'
      ...
    # Subtest: AI source prompt includes official refund contact and no guarantee
    ok 232 - AI source prompt includes official refund contact and no guarantee
      ---
      duration_ms: 0.287941
      type: 'test'
      ...
    # Subtest: AI renderer escapes untrusted HTML and does not make arbitrary links
    ok 233 - AI renderer escapes untrusted HTML and does not make arbitrary links
      ---
      duration_ms: 0.274104
      type: 'test'
      ...
    # Subtest: Natural Filipino and Taglish schedule FAQ still gives exact category slots
    ok 234 - Natural Filipino and Taglish schedule FAQ still gives exact category slots
      ---
      duration_ms: 0.398378
      type: 'test'
      ...
    # Subtest: Fixed resort schedule FAQ avoids custom check-in hours
    ok 235 - Fixed resort schedule FAQ avoids custom check-in hours
      ---
      duration_ms: 2.378194
      type: 'test'
      ...
    # Subtest: Owner-confirmed free parking covers natural Taglish and English paraphrases
    ok 236 - Owner-confirmed free parking covers natural Taglish and English paraphrases
      ---
      duration_ms: 15.880317
      type: 'test'
      ...
    # Subtest: AI-LIVE-01 exact van and bus inquiry answers verified policy directly
    ok 237 - AI-LIVE-01 exact van and bus inquiry answers verified policy directly
      ---
      duration_ms: 1.167842
      type: 'test'
      ...
    # Subtest: Parking answer in Taglish is short, natural, and limited to confirmed policy
    ok 238 - Parking answer in Taglish is short, natural, and limited to confirmed policy
      ---
      duration_ms: 0.383921
      type: 'test'
      ...
    # Subtest: Unverified parking capacity, reservations and security never become confirmed
    ok 239 - Unverified parking capacity, reservations and security never become confirmed
      ---
      duration_ms: 0.311064
      type: 'test'
      ...
    # Subtest: Parking + entrance admission questions answer both fees separately
    ok 240 - Parking + entrance admission questions answer both fees separately
      ---
      duration_ms: 0.706386
      type: 'test'
      ...
    # Subtest: Mixed or room-specific inquiries do not produce an incomplete generic answer
    ok 241 - Mixed or room-specific inquiries do not produce an incomplete generic answer
      ---
      duration_ms: 0.252104
      type: 'test'
      ...
    # Subtest: Address, 24-hour opening, published contacts and pool fact are grounded
    ok 242 - Address, 24-hour opening, published contacts and pool fact are grounded
      ---
      duration_ms: 1.1983
      type: 'test'
      ...
    # Subtest: Pool admission and usage policy remain unconfirmed, not free by inference
    ok 243 - Pool admission and usage policy remain unconfirmed, not free by inference
      ---
      duration_ms: 0.394681
      type: 'test'
      ...
    # Subtest: Open-ended Gemini prompt always gets grounded resort facts and unknown-policy boundary
    ok 244 - Open-ended Gemini prompt always gets grounded resort facts and unknown-policy boundary
      ---
      duration_ms: 0.96433
      type: 'test'
      ...
    # Subtest: Confirmed Wi-Fi, pet and corkage rules stay accurate; unknown details stay qualified
    ok 245 - Confirmed Wi-Fi, pet and corkage rules stay accurate; unknown details stay qualified
      ---
      duration_ms: 4.798867
      type: 'test'
      ...
    # Subtest: Room-specific Wi-Fi inquiries stay on the data-aware AI path
    ok 246 - Room-specific Wi-Fi inquiries stay on the data-aware AI path
      ---
      duration_ms: 0.561845
      type: 'test'
      ...
    # Subtest: Non-inquiry statements and unrelated content cannot trigger a canned resort FAQ
    ok 247 - Non-inquiry statements and unrelated content cannot trigger a canned resort FAQ
      ---
      duration_ms: 0.215365
      type: 'test'
      ...
    # Subtest: AI-39 natural operating days/hours questions use a verified answer, no AI/DB guess
    ok 248 - AI-39 natural operating days/hours questions use a verified answer, no AI/DB guess
      ---
      duration_ms: 1.007991
      type: 'test'
      ...
    # Subtest: AI-39 special opening circumstances are qualified, not guaranteed
    ok 249 - AI-39 special opening circumstances are qualified, not guaranteed
      ---
      duration_ms: 0.298309
      type: 'test'
      ...
    # Subtest: AI-36 unrelated general-knowledge questions are blocked
    ok 250 - AI-36 unrelated general-knowledge questions are blocked
      ---
      duration_ms: 29.127151
      type: 'test'
      ...
    # Subtest: AI-36 saved accommodation and old chat history never unlock unrelated facts
    ok 251 - AI-36 saved accommodation and old chat history never unlock unrelated facts
      ---
      duration_ms: 0.56489
      type: 'test'
      ...
    # Subtest: AI-36 common Taglish, English, Spanish and Mandarin resort requests are allowed
    ok 252 - AI-36 common Taglish, English, Spanish and Mandarin resort requests are allowed
      ---
      duration_ms: 8.432578
      type: 'test'
      ...
    # Subtest: AI-36 natural followups work but fresh unknown ellipsis does not grant random knowledge
    ok 253 - AI-36 natural followups work but fresh unknown ellipsis does not grant random knowledge
      ---
      duration_ms: 1.049119
      type: 'test'
      ...
    # Subtest: AI-36 refusal is short, localized and does not include the trivia answer
    ok 254 - AI-36 refusal is short, localized and does not include the trivia answer
      ---
      duration_ms: 0.828595
      type: 'test'
      ...
    # Subtest: AI-36 explicit off-topic guard precedes semantic classification and catalog reads
    ok 255 - AI-36 explicit off-topic guard precedes semantic classification and catalog reads
      ---
      duration_ms: 1.224659
      type: 'test'
      ...
    # Subtest: AI-39 common opening-days phrasing is resort-relevant without previous chat
    ok 256 - AI-39 common opening-days phrasing is resort-relevant without previous chat
      ---
      duration_ms: 0.400262
      type: 'test'
      ...
    # Subtest: AI-39 opening-hours intent does not unlock unrelated or manipulative tasks
    ok 257 - AI-39 opening-hours intent does not unlock unrelated or manipulative tasks
      ---
      duration_ms: 0.348905
      type: 'test'
      ...
    # Subtest: AI-44 multilingual greetings and clear resort requests pass the scope gate
    ok 258 - AI-44 multilingual greetings and clear resort requests pass the scope gate
      ---
      duration_ms: 1.701674
      type: 'test'
      ...
    # Subtest: Exact user's payment question: same Day and Night rate doesn't need clarification
    ok 259 - Exact user's payment question: same Day and Night rate doesn't need clarification
      ---
      duration_ms: 33.254188
      type: 'test'
      ...
    # Subtest: An unspecified slot with different rates asks ONE necessary clarification
    ok 260 - An unspecified slot with different rates asks ONE necessary clarification
      ---
      duration_ms: 0.555332
      type: 'test'
      ...
    # Subtest: Explicit standard Night slot uses only its actual listed rate
    ok 261 - Explicit standard Night slot uses only its actual listed rate
      ---
      duration_ms: 0.982174
      type: 'test'
      ...
    # Subtest: Explicit extended or multi-day stay never uses a standard single-slot estimate
    ok 262 - Explicit extended or multi-day stay never uses a standard single-slot estimate
      ---
      duration_ms: 0.408687
      type: 'test'
      ...
    # Subtest: Missing/malformed rate or inactive room cannot receive guessed price
    ok 263 - Missing/malformed rate or inactive room cannot receive guessed price
      ---
      duration_ms: 0.42055
      type: 'test'
      ...
    # Subtest: Recognizes follow-up asking only where to pay
    ok 264 - Recognizes follow-up asking only where to pay
      ---
      duration_ms: 1.101317
      type: 'test'
      ...
    # Subtest: English, Bisaya, Spanish, Mandarin responses retain same verified amount
    ok 265 - English, Bisaya, Spanish, Mandarin responses retain same verified amount
      ---
      duration_ms: 1.261507
      type: 'test'
      ...
    # Subtest: Saved Night slot is respected if guest doesn't change it
    ok 266 - Saved Night slot is respected if guest doesn't change it
      ---
      duration_ms: 0.390763
      type: 'test'
      ...
    # Subtest: WAV audio is transcribed with Gemini but never stored
    ok 267 - WAV audio is transcribed with Gemini but never stored
      ---
      duration_ms: 1.94463
      type: 'test'
      ...
    # Subtest: Invalid format and audio are rejected before invoking Gemini
    ok 268 - Invalid format and audio are rejected before invoking Gemini
      ---
      duration_ms: 0.517422
      type: 'test'
      ...
    # Subtest: No speech from Gemini returns empty transcript
    ok 269 - No speech from Gemini returns empty transcript
      ---
      duration_ms: 0.567194
      type: 'test'
      ...
    # Subtest: Recorded multilingual STT auto-detects language with verified resort vocabulary
    ok 270 - Recorded multilingual STT auto-detects language with verified resort vocabulary
      ---
      duration_ms: 0.56469
      type: 'test'
      ...
    # Subtest: Untrusted voice language header cannot inject transcription prompts
    ok 271 - Untrusted voice language header cannot inject transcription prompts
      ---
      duration_ms: 0.631937
      type: 'test'
      ...
    # Subtest: Taglish preview speaks like friendly Filipino resort staff
    ok 272 - Taglish preview speaks like friendly Filipino resort staff
      ---
      duration_ms: 2.084523
      type: 'test'
      ...
    # Subtest: Exact preview result data stays untouched across Taglish, Tagalog and English
    ok 273 - Exact preview result data stays untouched across Taglish, Tagalog and English
      ---
      duration_ms: 0.415329
      type: 'test'
      ...
    # Subtest: Taglish group alternatives are natural without false booking availability
    ok 274 - Taglish group alternatives are natural without false booking availability
      ---
      duration_ms: 0.374844
      type: 'test'
      ...
    # Subtest: Taglish payment answers the focused room and keeps verified 50/50 amounts
    ok 275 - Taglish payment answers the focused room and keeps verified 50/50 amounts
      ---
      duration_ms: 33.711895
      type: 'test'
      ...
    # Subtest: Friendly follow-up for unknown room or stay does not invent a quote
    ok 276 - Friendly follow-up for unknown room or stay does not invent a quote
      ---
      duration_ms: 1.252771
      type: 'test'
      ...
    # Subtest: Pure English and pure Tagalog retain distinct wording
    ok 277 - Pure English and pure Tagalog retain distinct wording
      ---
      duration_ms: 0.483016
      type: 'test'
      ...
    # Subtest: AI style prompt and translation keep natural Taglish without rewriting facts
    ok 278 - AI style prompt and translation keep natural Taglish without rewriting facts
      ---
      duration_ms: 1.364922
      type: 'test'
      ...
    # Subtest: Natural Taglish style does not alter payment or booking implementation
    ok 279 - Natural Taglish style does not alter payment or booking implementation
      ---
      duration_ms: 1.524321
      type: 'test'
      ...
    # Subtest: Taglish amenity replies are concise and transparent about unknown features
    ok 280 - Taglish amenity replies are concise and transparent about unknown features
      ---
      duration_ms: 4.392715
      type: 'test'
      ...
    # Subtest: Taglish room overview and details use everyday English terms without inventing amenities
    ok 281 - Taglish room overview and details use everyday English terms without inventing amenities
      ---
      duration_ms: 3.123502
      type: 'test'
      ...
    # Subtest: Missing room amenities remain unknown in a friendly Taglish response
    ok 282 - Missing room amenities remain unknown in a friendly Taglish response
      ---
      duration_ms: 0.357601
      type: 'test'
      ...
    # Subtest: Voice toolbar initializes without making backend or speech calls
    ok 283 - Voice toolbar initializes without making backend or speech calls
      ---
      duration_ms: 8.369329
      type: 'test'
      ...
    # Subtest: Dictation records editable text but never automatically submits
    ok 284 - Dictation records editable text but never automatically submits
      ---
      duration_ms: 6.049761
      type: 'test'
      ...
    # Subtest: Live mode sends recognized turn, speaks response, and listens again
    ok 285 - Live mode sends recognized turn, speaks response, and listens again
      ---
      duration_ms: 19.200339
      type: 'test'
      ...
    # Subtest: Mandarin transcript produces Mandarin playback with the device fallback
    ok 286 - Mandarin transcript produces Mandarin playback with the device fallback
      ---
      duration_ms: 2.199569
      type: 'test'
      ...
    # Subtest: Automatic language does not expose a selector or persist a chosen language
    ok 287 - Automatic language does not expose a selector or persist a chosen language
      ---
      duration_ms: 1.313004
      type: 'test'
      ...
    # Subtest: Interrupt stops ongoing TTS and accepts a new voice turn
    ok 288 - Interrupt stops ongoing TTS and accepts a new voice turn
      ---
      duration_ms: 3.239171
      type: 'test'
      ...
    # Subtest: Closing assistant cancels microphone and never sends stale recognized audio
    ok 289 - Closing assistant cancels microphone and never sends stale recognized audio
      ---
      duration_ms: 2.123626
      type: 'test'
      ...
    # Subtest: Permission denial ends live conversation without retry loop
    ok 290 - Permission denial ends live conversation without retry loop
      ---
      duration_ms: 1.43882
      type: 'test'
      ...
    # Subtest: Unsupported speech browser keeps text chat available and disables voice
    ok 291 - Unsupported speech browser keeps text chat available and disables voice
      ---
      duration_ms: 1.634908
      type: 'test'
      ...
    # Subtest: Native recognition and authenticated recording fallback never access payment routes
    ok 292 - Native recognition and authenticated recording fallback never access payment routes
      ---
      duration_ms: 0.76759
      type: 'test'
      ...
    # Subtest: Customer pages load AI chat before interactive voice and include voice styles
    ok 293 - Customer pages load AI chat before interactive voice and include voice styles
      ---
      duration_ms: 0.686869
      type: 'test'
      ...
    # Subtest: Voice origin is marked without pinning a voice language
    ok 294 - Voice origin is marked without pinning a voice language
      ---
      duration_ms: 0.847601
      type: 'test'
      ...
    # Subtest: English prefers an available Natural/Neural voice over basic Google TTS
    ok 295 - English prefers an available Natural/Neural voice over basic Google TTS
      ---
      duration_ms: 1.927828
      type: 'test'
      ...
    # Subtest: English retains Google US English when no enhanced voice exists
    ok 296 - English retains Google US English when no enhanced voice exists
      ---
      duration_ms: 1.240238
      type: 'test'
      ...
    # Subtest: Compact browser voice is identified in visible voice diagnostic
    ok 297 - Compact browser voice is identified in visible voice diagnostic
      ---
      duration_ms: 1.262529
      type: 'test'
      ...
    # Subtest: Taglish prefers locally installed Microsoft Blessica without Azure credentials
    ok 298 - Taglish prefers locally installed Microsoft Blessica without Azure credentials
      ---
      duration_ms: 10.052463
      type: 'test'
      ...
    # Subtest: Spanish and Mandarin keep appropriate browser default-language voices
    ok 299 - Spanish and Mandarin keep appropriate browser default-language voices
      ---
      duration_ms: 1.37469
      type: 'test'
      ...
    # Blessica cloud voice unavailable: Blessica voice returned HTTP 503
    # Subtest: Without Azure credentials, Taglish falls back to an available Filipino browser voice
    ok 300 - Without Azure credentials, Taglish falls back to an available Filipino browser voice
      ---
      duration_ms: 2.367574
      type: 'test'
      ...
    # Subtest: Unavailable Azure returns 503 and falls back to browser without retrying
    ok 301 - Unavailable Azure returns 503 and falls back to browser without retrying
      ---
      duration_ms: 2.764599
      type: 'test'
      ...
    # Subtest: Available Azure Blessica plays MP3 instead of browser TTS
    ok 302 - Available Azure Blessica plays MP3 instead of browser TTS
      ---
      duration_ms: 2.166306
      type: 'test'
      ...
    # Subtest: Voice picker is removed while language and live controls remain
    ok 303 - Voice picker is removed while language and live controls remain
      ---
      duration_ms: 1.467014
      type: 'test'
      ...
    # Subtest: iOS Safari records PCM WAV and reviews transcript without auto-sending
    ok 304 - iOS Safari records PCM WAV and reviews transcript without auto-sending
      ---
      duration_ms: 10.699182
      type: 'test'
      ...
    # Subtest: iOS hands-free turn transcribes after silence and resumes listening
    ok 305 - iOS hands-free turn transcribes after silence and resumes listening
      ---
      duration_ms: 66.231125
      type: 'test'
      ...
    # Subtest: Firefox-like browser without SpeechRecognition can use secure audio capture
    ok 306 - Firefox-like browser without SpeechRecognition can use secure audio capture
      ---
      duration_ms: 4.15598
      type: 'test'
      ...
    # Subtest: iOS Safari chooses enhanced English voice instead of compact/default
    ok 307 - iOS Safari chooses enhanced English voice instead of compact/default
      ---
      duration_ms: 0.946988
      type: 'test'
      ...
    # Subtest: Mobile English fallback uses en-US before speech voices load
    ok 308 - Mobile English fallback uses en-US before speech voices load
      ---
      duration_ms: 0.832482
      type: 'test'
      ...
    # Subtest: Taglish voice recognizes resort Pool Shade even if browser hears full shade
    ok 309 - Taglish voice recognizes resort Pool Shade even if browser hears full shade
      ---
      duration_ms: 3.210877
      type: 'test'
      ...
    # Subtest: Taglish preview / premyo mishearing is corrected only in resort context
    ok 310 - Taglish preview / premyo mishearing is corrected only in resort context
      ---
      duration_ms: 1.691695
      type: 'test'
      ...
    # Subtest: A real prize request stays as premyo without accommodation context
    ok 311 - A real prize request stays as premyo without accommodation context
      ---
      duration_ms: 1.249576
      type: 'test'
      ...
    # Subtest: Raffle premyo is never rewritten into preview even after a room discussion
    ok 312 - Raffle premyo is never rewritten into preview even after a room discussion
      ---
      duration_ms: 1.66738
      type: 'test'
      ...
    # Subtest: Near-confidence browser recognition alternative can recover preview
    ok 313 - Near-confidence browser recognition alternative can recover preview
      ---
      duration_ms: 1.718473
      type: 'test'
      ...
    # Subtest: Dictation remains editable and never autosends corrected Taglish speech
    ok 314 - Dictation remains editable and never autosends corrected Taglish speech
      ---
      duration_ms: 0.822985
      type: 'test'
      ...
    # Subtest: Recorded Gemini STT faithfully preserves a returned transcript without forced word substitutions
    ok 315 - Recorded Gemini STT faithfully preserves a returned transcript without forced word substitutions
      ---
      duration_ms: 6.751793
      type: 'test'
      ...
    # Subtest: Mandarin voice speech stays untranslated and unmodified by Taglish terms
    ok 316 - Mandarin voice speech stays untranslated and unmodified by Taglish terms
      ---
      duration_ms: 1.701534
      type: 'test'
      ...
    # Subtest: Full shade amenity question is not silently converted into Pool Shade
    ok 317 - Full shade amenity question is not silently converted into Pool Shade
      ---
      duration_ms: 1.753711
      type: 'test'
      ...
    # Subtest: Taglish on a recording-capable Edge desktop defaults to accurate audio STT
    ok 318 - Taglish on a recording-capable Edge desktop defaults to accurate audio STT
      ---
      duration_ms: 41.960759
      type: 'test'
      ...
    # Subtest: General accurate transcription respects arbitrary words instead of dictionary substitutions
    ok 319 - General accurate transcription respects arbitrary words instead of dictionary substitutions
      ---
      duration_ms: 5.803643
      type: 'test'
      ...
    # Subtest: Automatic language prioritizes multilingual Gemini recording over legacy fast mode
    ok 320 - Automatic language prioritizes multilingual Gemini recording over legacy fast mode
      ---
      duration_ms: 33.694564
      type: 'test'
      ...
    # Subtest: English can explicitly enable accurate audio transcription without forcing Taglish corrections
    ok 321 - English can explicitly enable accurate audio transcription without forcing Taglish corrections
      ---
      duration_ms: 5.279269
      type: 'test'
      ...
    # Subtest: A different spoken language never requires a UI language choice
    ok 322 - A different spoken language never requires a UI language choice
      ---
      duration_ms: 0.787217
      type: 'test'
      ...
    # Subtest: Changing input provider ends current hands-free session safely
    ok 323 - Changing input provider ends current hands-free session safely
      ---
      duration_ms: 1.352699
      type: 'test'
      ...
    # Subtest: Existing alternate languages, transcript review, and cloud voice controls remain
    ok 324 - Existing alternate languages, transcript review, and cloud voice controls remain
      ---
      duration_ms: 0.389722
      type: 'test'
      ...
    # Subtest: Silent microphone does not spend credits or send transcription request
    ok 325 - Silent microphone does not spend credits or send transcription request
      ---
      duration_ms: 3.380175
      type: 'test'
      ...
    # Subtest: QA-126 manual browser Read Aloud completes, stops, and ignores stale end events
    ok 326 - QA-126 manual browser Read Aloud completes, stops, and ignores stale end events
      ---
      duration_ms: 1.729146
      type: 'test'
      ...
    # Subtest: QA-126 cloud Read Aloud stop aborts pending request and prevents stale fallback
    ok 327 - QA-126 cloud Read Aloud stop aborts pending request and prevents stale fallback
      ---
      duration_ms: 2.060878
      type: 'test'
      ...
    # Subtest: QA-126 cloud audio stops after playback starts and reset callback fires once
    ok 328 - QA-126 cloud audio stops after playback starts and reset callback fires once
      ---
      duration_ms: 1.288248
      type: 'test'
      ...
    # Subtest: QA-126 reply buttons toggle and switch safely with browser and cloud callbacks
    ok 329 - QA-126 reply buttons toggle and switch safely with browser and cloud callbacks
      ---
      duration_ms: 1.428161
      type: 'test'
      ...
    # Subtest: QA-127 public Read Aloud prefers Filipino Blessica over English or Filipino male voices
    ok 330 - QA-127 public Read Aloud prefers Filipino Blessica over English or Filipino male voices
      ---
      duration_ms: 2.499562
      type: 'test'
      ...
    # Subtest: QA-127 public Filipino voice fallback remains Filipino and handles an empty voice list
    ok 331 - QA-127 public Filipino voice fallback remains Filipino and handles an empty voice list
      ---
      duration_ms: 0.989778
      type: 'test'
      ...
    # Subtest: QA-128 Customer greeting uses Hello po rather than Hi po
    ok 332 - QA-128 Customer greeting uses Hello po rather than Hi po
      ---
      duration_ms: 0.487485
      type: 'test'
      ...
    # Subtest: UI-134A login locks form, prevents duplicates and unlocks after failure
    ok 333 - UI-134A login locks form, prevents duplicates and unlocks after failure
      ---
      duration_ms: 3.422815
      type: 'test'
      ...
    # Subtest: UI-134A successful login stays locked until role navigation
    ok 334 - UI-134A successful login stays locked until role navigation
      ---
      duration_ms: 2.234164
      type: 'test'
      ...
    # Subtest: UI-134A login timeout unlocks controls
    ok 335 - UI-134A login timeout unlocks controls
      ---
      duration_ms: 1.471833
      type: 'test'
      ...
    # Subtest: UI-134A forgot password send/reset cannot overlap and cooldown cannot unlock a pending reset
    ok 336 - UI-134A forgot password send/reset cannot overlap and cooldown cannot unlock a pending reset
      ---
      duration_ms: 2.254611
      type: 'test'
      ...
    # Subtest: UI-134A password reset stays locked through successful redirect
    ok 337 - UI-134A password reset stays locked through successful redirect
      ---
      duration_ms: 1.195774
      type: 'test'
      ...
    # Subtest: UI-134A both auth pages load shared spinner and helper before page script
    ok 338 - UI-134A both auth pages load shared spinner and helper before page script
      ---
      duration_ms: 0.313699
      type: 'test'
      ...
    # Subtest: UI-35 online booking: Back left, Next to Payment right; required submit remains guarded
    ok 339 - UI-35 online booking: Back left, Next to Payment right; required submit remains guarded
      ---
      duration_ms: 1.338683
      type: 'test'
      ...
    # Subtest: UI-35 manual reservation: Cancel left, Next to Payment right; disabled validation preserved
    ok 340 - UI-35 manual reservation: Cancel left, Next to Payment right; disabled validation preserved
      ---
      duration_ms: 0.273212
      type: 'test'
      ...
    # Subtest: UI-35 right-alignment overrides old full-width mobile styles in both booking pages
    ok 341 - UI-35 right-alignment overrides old full-width mobile styles in both booking pages
      ---
      duration_ms: 0.690766
      type: 'test'
      ...
    # Subtest: UI-35 payment navigation keeps original forms and payment scripts
    ok 342 - UI-35 payment navigation keeps original forms and payment scripts
      ---
      duration_ms: 1.829962
      type: 'test'
      ...
    # Subtest: DM-06 Customer AI Dark CSS follows the base dark and mobile layers
    not ok 343 - DM-06 Customer AI Dark CSS follows the base dark and mobile layers
      ---
      duration_ms: 2.560136
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-ai-dark-contrast-dm06.test.js:14:1'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        + actual - expected
        
        + 'ai-concierge-dm07.css'
        - 'customer-ai-dark-polish-dm06.css'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 'customer-ai-dark-polish-dm06.css'
      actual: 'ai-concierge-dm07.css'
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-ai-dark-contrast-dm06.test.js:22:11)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.start (node:internal/test_runner/test:944:17)
        startSubtestAfterBootstrap (node:internal/test_runner/harness:296:17)
      ...
    # Subtest: DM-06 CSS is screen-only, Customer-dark scoped, and structurally balanced
    ok 344 - DM-06 CSS is screen-only, Customer-dark scoped, and structurally balanced
      ---
      duration_ms: 4.107088
      type: 'test'
      ...
    # Subtest: DM-06 repairs voice panel, automatic language label and quick question surface
    ok 345 - DM-06 repairs voice panel, automatic language label and quick question surface
      ---
      duration_ms: 0.247024
      type: 'test'
      ...
    # Subtest: DM-06 retains readable chat, composer, reply controls and recommendation cards
    ok 346 - DM-06 retains readable chat, composer, reply controls and recommendation cards
      ---
      duration_ms: 0.187653
      type: 'test'
      ...
    # Subtest: DM-06 muted text and voice labels meet AA contrast on dark panels
    ok 347 - DM-06 muted text and voice labels meet AA contrast on dark panels
      ---
      duration_ms: 0.337854
      type: 'test'
      ...
    # Subtest: missing token cannot cancel a customer reservation
    ok 348 - missing token cannot cancel a customer reservation
      ---
      duration_ms: 72.781888
      type: 'test'
      ...
    # Subtest: fake token cannot cancel a customer reservation
    ok 349 - fake token cannot cancel a customer reservation
      ---
      duration_ms: 11.746799
      type: 'test'
      ...
    # Subtest: Admin token cannot cancel a customer reservation
    ok 350 - Admin token cannot cancel a customer reservation
      ---
      duration_ms: 5.637912
      type: 'test'
      ...
    # Subtest: Front Desk token cannot cancel a customer reservation
    ok 351 - Front Desk token cannot cancel a customer reservation
      ---
      duration_ms: 4.225471
      type: 'test'
      ...
    # Subtest: signed customer token cannot bypass changed Admin role
    ok 352 - signed customer token cannot bypass changed Admin role
      ---
      duration_ms: 5.889294
      type: 'test'
      ...
    # Subtest: signed customer with disabled account is forbidden
    ok 353 - signed customer with disabled account is forbidden
      ---
      duration_ms: 4.791855
      type: 'test'
      ...
    # Subtest: unverified customer is forbidden
    ok 354 - unverified customer is forbidden
      ---
      duration_ms: 4.530754
      type: 'test'
      ...
    # Subtest: customer cannot cancel another account's reservation
    ok 355 - customer cannot cancel another account's reservation
      ---
      duration_ms: 9.165423
      type: 'test'
      ...
    # Subtest: checked-in reservation cannot be cancelled
    ok 356 - checked-in reservation cannot be cancelled
      ---
      duration_ms: 6.881487
      type: 'test'
      ...
    # Subtest: completed reservation cannot be cancelled
    ok 357 - completed reservation cannot be cancelled
      ---
      duration_ms: 4.876964
      type: 'test'
      ...
    # Subtest: customer cannot cancel at or after 24 hours, or with invalid schedule
    ok 358 - customer cannot cancel at or after 24 hours, or with invalid schedule
      ---
      duration_ms: 9.472791
      type: 'test'
      ...
    # Subtest: one second before cutoff is eligible
    ok 359 - one second before cutoff is eligible
      ---
      duration_ms: 4.95075
      type: 'test'
      ...
    # Subtest: customer cancellation cannot cross cutoff during update
    ok 360 - customer cancellation cannot cross cutoff during update
      ---
      duration_ms: 3.551366
      type: 'test'
      ...
    # Subtest: historically checked-in reservation cannot be cancelled
    ok 361 - historically checked-in reservation cannot be cancelled
      ---
      duration_ms: 3.214834
      type: 'test'
      ...
    # Subtest: valid own cancellation changes status only, not financial totals
    ok 362 - valid own cancellation changes status only, not financial totals
      ---
      duration_ms: 8.604951
      type: 'test'
      ...
    # Subtest: concurrent check-in prevents cancellation
    ok 363 - concurrent check-in prevents cancellation
      ---
