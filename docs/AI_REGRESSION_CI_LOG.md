# AI Mock Regression — testing branch

Source commit: b06a35afb5a84d8e2430b6b5e9a8245dadab4a23
Exit code: 1

No live Gemini, PayPal or production MySQL credentials.

---
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.18611
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.723759
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 1.598664
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 3.078195
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.459916
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 6 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 0.739823
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 7 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.24189
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 8 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 253.534758
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 9 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.148583
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 10 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.338645
      type: 'test'
      ...
    # Subtest: AI-44 customer voice has no manual language selector or persisted language setting
    ok 11 - AI-44 customer voice has no manual language selector or persisted language setting
      ---
      duration_ms: 2.608529
      type: 'test'
      ...
    # Subtest: AI-44 voice and text requests detect each utterance independently
    ok 12 - AI-44 voice and text requests detect each utterance independently
      ---
      duration_ms: 0.275561
      type: 'test'
      ...
    # Subtest: AI-44 signed Gemini audio accepts mixed spoken languages without translating
    ok 13 - AI-44 signed Gemini audio accepts mixed spoken languages without translating
      ---
      duration_ms: 0.6971
      type: 'test'
      ...
    # Subtest: AI-44 safe Romanized Mandarin greeting and multilingual resort guard
    ok 14 - AI-44 safe Romanized Mandarin greeting and multilingual resort guard
      ---
      duration_ms: 0.120189
      type: 'test'
      ...
    # Subtest: AI-44 all authenticated Customer pages load fresh voice implementation
    ok 15 - AI-44 all authenticated Customer pages load fresh voice implementation
      ---
      duration_ms: 0.521298
      type: 'test'
      ...
    # Subtest: AI-36 history trivia is politely refused with zero Gemini credits or SQL reads
    ok 16 - AI-36 history trivia is politely refused with zero Gemini credits or SQL reads
      ---
      duration_ms: 133.079415
      type: 'test'
      ...
    # Subtest: AI-36 second non-resort turn is still blocked even after prior refusal
    ok 17 - AI-36 second non-resort turn is still blocked even after prior refusal
      ---
      duration_ms: 7.199947
      type: 'test'
      ...
    # Subtest: AI-36 mixed history and parking request cannot get a generic AI answer
    ok 18 - AI-36 mixed history and parking request cannot get a generic AI answer
      ---
      duration_ms: 2.841968
      type: 'test'
      ...
    # Subtest: Retired AI create-booking route refuses unauthenticated direct writes
    ok 19 - Retired AI create-booking route refuses unauthenticated direct writes
      ---
      duration_ms: 3.110038
      type: 'test'
      ...
    # Subtest: Retired AI create-booking cannot write with a spoofed user_id
    ok 20 - Retired AI create-booking cannot write with a spoofed user_id
      ---
      duration_ms: 8.482529
      type: 'test'
      ...
    # Subtest: AI chat with missing message is rejected without DB access
    ok 21 - AI chat with missing message is rejected without DB access
      ---
      duration_ms: 3.063679
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 count 45 cottages then cheapest follows cottage scope and exact prices
    ok 22 - AI-LIVE-05 count 45 cottages then cheapest follows cottage scope and exact prices
      ---
      duration_ms: 56.652609
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 named cheapest replies reread Admin pricing, no cached ₱800
    ok 23 - AI-LIVE-05 named cheapest replies reread Admin pricing, no cached ₱800
      ---
      duration_ms: 15.050804
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 overnight cheapest ignores cheaper Day Tour and zero prices
    ok 24 - AI-LIVE-05 overnight cheapest ignores cheaper Day Tour and zero prices
      ---
      duration_ms: 6.581294
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 same-priced listings never select an arbitrary old room
    ok 25 - AI-LIVE-05 same-priced listings never select an arbitrary old room
      ---
      duration_ms: 4.179533
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 selected cheapest room remains focused for a CR follow-up
    ok 26 - AI-LIVE-05 selected cheapest room remains focused for a CR follow-up
      ---
      duration_ms: 18.026891
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 unknown scope asks rooms or cottages without spending credits
    ok 27 - AI-LIVE-05 unknown scope asks rooms or cottages without spending credits
      ---
      duration_ms: 7.514345
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 Ilang rooms meron kayo returns a count, not room cards
    ok 28 - AI-LIVE-04 Ilang rooms meron kayo returns a count, not room cards
      ---
      duration_ms: 3.314292
      type: 'test'
      ...
    # Subtest: Inventory counting always re-reads Admin state and never caps at 150
    ok 29 - Inventory counting always re-reads Admin state and never caps at 150
      ---
      duration_ms: 5.300164
      type: 'test'
      ...
    # Subtest: Count questions distinguish room, cottage, function and available listing statuses
    ok 30 - Count questions distinguish room, cottage, function and available listing statuses
      ---
      duration_ms: 11.969278
      type: 'test'
      ...
    # Subtest: AI-37 generic recommendation asks for guests first, no random cards or credits
    ok 31 - AI-37 generic recommendation asks for guests first, no random cards or credits
      ---
      duration_ms: 4.257699
      type: 'test'
      ...
    # Subtest: AI-37 natural 4 kami follow-up filters fresh rooms by capacity and gives cards
    ok 32 - AI-37 natural 4 kami follow-up filters fresh rooms by capacity and gives cards
      ---
      duration_ms: 6.673061
      type: 'test'
      ...
    # Subtest: AI-37 bare 4, apat kami and 4 po follow the guest prompt without extra Gemini
    ok 33 - AI-37 bare 4, apat kami and 4 po follow the guest prompt without extra Gemini
      ---
      duration_ms: 8.313757
      type: 'test'
      ...
    # Subtest: AI-37 previously supplied guests are reused; explicit group size takes precedence
    ok 34 - AI-37 previously supplied guests are reused; explicit group size takes precedence
      ---
      duration_ms: 8.558892
      type: 'test'
      ...
    # Subtest: AI-38 after 10 guests, 7 pala refreshes matching rooms instead of refusing the topic
    ok 35 - AI-38 after 10 guests, 7 pala refreshes matching rooms instead of refusing the topic
      ---
      duration_ms: 6.716415
      type: 'test'
      ...
    # Subtest: AI-38 corrected guest count sees newly updated Admin prices and inventory
    ok 36 - AI-38 corrected guest count sees newly updated Admin prices and inventory
      ---
      duration_ms: 5.721081
      type: 'test'
      ...
    # Subtest: AI-38 original family-room scope persists after revising 10 guests to 7
    ok 37 - AI-38 original family-room scope persists after revising 10 guests to 7
      ---
      duration_ms: 5.674862
      type: 'test'
      ...
    # Subtest: AI-45 natural two-to-seven follow-up retains group search even after language switch
    ok 38 - AI-45 natural two-to-seven follow-up retains group search even after language switch
      ---
      duration_ms: 5.982702
      type: 'test'
      ...
    # Subtest: AI-45 a guest-specific family-room preview keeps category on count correction
    ok 39 - AI-45 a guest-specific family-room preview keeps category on count correction
      ---
      duration_ms: 5.788221
      type: 'test'
      ...
    # Subtest: AI-38 stale or unrelated numeric messages cannot bypass resort-only restriction
    ok 40 - AI-38 stale or unrelated numeric messages cannot bypass resort-only restriction
      ---
      duration_ms: 6.159836
      type: 'test'
      ...
    # Subtest: AI-37 selecting a named accommodation or browsing rooms still works without guest question
    ok 41 - AI-37 selecting a named accommodation or browsing rooms still works without guest question
      ---
      duration_ms: 3.242965
      type: 'test'
      ...
    # Subtest: Undated room discovery uses fresh DB preview without claiming slot availability
    ok 42 - Undated room discovery uses fresh DB preview without claiming slot availability
      ---
      duration_ms: 2.670603
      type: 'test'
      ...
    # Subtest: AI-LIVE-03 focused single preview carries through CR follow-up using fresh DB
    ok 43 - AI-LIVE-03 focused single preview carries through CR follow-up using fresh DB
      ---
      duration_ms: 6.115419
      type: 'test'
      ...
    # Subtest: AI-LIVE-03 multiple possible rooms never inherit old focus or invent CR
    ok 44 - AI-LIVE-03 multiple possible rooms never inherit old focus or invent CR
      ---
      duration_ms: 8.880834
      type: 'test'
      ...
    # Subtest: Invalid same-day reversed times never query availability
    ok 45 - Invalid same-day reversed times never query availability
      ---
      duration_ms: 14.286604
      type: 'test'
      ...
    # Subtest: Valid same-day day tour checks current reservation_items and offers a suggestion
    ok 46 - Valid same-day day tour checks current reservation_items and offers a suggestion
      ---
      duration_ms: 10.939252
      type: 'test'
      ...
    # Subtest: Occupied window cannot generate an AI booking suggestion
    ok 47 - Occupied window cannot generate an AI booking suggestion
      ---
      duration_ms: 4.885996
      type: 'test'
      ...
    # Subtest: Alternative schedule checks active reservation_items without writing
    ok 48 - Alternative schedule checks active reservation_items without writing
      ---
      duration_ms: 3.858534
      type: 'test'
      ...
    # Subtest: Legacy SQL writer removed; frontend navigates through secure Customer form
    ok 49 - Legacy SQL writer removed; frontend navigates through secure Customer form
      ---
      duration_ms: 1.3883
      type: 'test'
      ...
    # Subtest: Spanish text chat overrides an older English chat-language preference
    ok 50 - Spanish text chat overrides an older English chat-language preference
      ---
      duration_ms: 3.847948
      type: 'test'
      ...
    # Subtest: Mandarin text chat overrides an older Spanish chat-language preference
    ok 51 - Mandarin text chat overrides an older Spanish chat-language preference
      ---
      duration_ms: 21.204089
      type: 'test'
      ...
    # Subtest: Voice response switches to Mandarin when the guest speaks Mandarin
    ok 52 - Voice response switches to Mandarin when the guest speaks Mandarin
      ---
      duration_ms: 3.133643
      type: 'test'
      ...
    # Subtest: Voice response switches back to English when the guest speaks English
    ok 53 - Voice response switches back to English when the guest speaks English
      ---
      duration_ms: 3.235514
      type: 'test'
      ...
    # Subtest: AI-44 Taglish and Spanish voice messages follow the latest guest language
    ok 54 - AI-44 Taglish and Spanish voice messages follow the latest guest language
      ---
      duration_ms: 11.379569
      type: 'test'
      ...
    # Subtest: Live voice Gemini prompt remains concise and obeys booking rules
    ok 55 - Live voice Gemini prompt remains concise and obeys booking rules
      ---
      duration_ms: 2.840666
      type: 'test'
      ...
    # Subtest: Normal text chat is not forced into live spoken-conversation style
    ok 56 - Normal text chat is not forced into live spoken-conversation style
      ---
      duration_ms: 2.910359
      type: 'test'
      ...
    # Subtest: English translation route responds with the English text
    ok 57 - English translation route responds with the English text
      ---
      duration_ms: 2.562502
      type: 'test'
      ...
    # Subtest: Temporary Gemini 503 during extraction recovers after one retry
    ok 58 - Temporary Gemini 503 during extraction recovers after one retry
      ---
      duration_ms: 703.767397
      type: 'test'
      ...
    # Gemini request failed (HTTP 503).
    # Subtest: Persistent Gemini 503 returns safe HTTP 503 without exposing SDK errors
    ok 59 - Persistent Gemini 503 returns safe HTTP 503 without exposing SDK errors
      ---
      duration_ms: 705.702654
      type: 'test'
      ...
    # Gemini English translation failed (HTTP 429).
    # Subtest: Gemini free-tier 429 is not retried on translation
    ok 60 - Gemini free-tier 429 is not retried on translation
      ---
      duration_ms: 1.7029
      type: 'test'
      ...
    # Subtest: AI reply actions offer English and Tagalog, not Taglish translation
    ok 61 - AI reply actions offer English and Tagalog, not Taglish translation
      ---
      duration_ms: 0.499645
      type: 'test'
      ...
    # Subtest: New Admin accommodation appears immediately in the verified preview catalog
    ok 62 - New Admin accommodation appears immediately in the verified preview catalog
      ---
      duration_ms: 5.51865
      type: 'test'
      ...
    # Subtest: Admin price update is reflected immediately without stale AI cache
    ok 63 - Admin price update is reflected immediately without stale AI cache
      ---
      duration_ms: 3.341452
      type: 'test'
      ...
    # Subtest: Unavailable accommodation is described but not recommended
    ok 64 - Unavailable accommodation is described but not recommended
      ---
      duration_ms: 1.570702
      type: 'test'
      ...
    # Subtest: Budget and capacity filter read current rates and exclude mismatches
    ok 65 - Budget and capacity filter read current rates and exclude mismatches
      ---
      duration_ms: 1.696449
      type: 'test'
      ...
    # Subtest: Unrelated conversation is not forced to read the accommodation catalog
    ok 66 - Unrelated conversation is not forced to read the accommodation catalog
      ---
      duration_ms: 1.480758
      type: 'test'
      ...
    # Subtest: Verified date availability uses reservation schedules, not catalog guesses
    ok 67 - Verified date availability uses reservation schedules, not catalog guesses
      ---
      duration_ms: 1.83096
      type: 'test'
      ...
    # Subtest: HTTP 429 on accommodation inquiry returns actual live catalog without Gemini
    ok 68 - HTTP 429 on accommodation inquiry returns actual live catalog without Gemini
      ---
      duration_ms: 3.311257
      type: 'test'
      ...
    # Subtest: Database backup rereads newly updated Admin prices during HTTP 429
    ok 69 - Database backup rereads newly updated Admin prices during HTTP 429
      ---
      duration_ms: 3.595281
      type: 'test'
      ...
    # Subtest: Maintenance rooms are excluded from 429 offline recommendations
    ok 70 - Maintenance rooms are excluded from 429 offline recommendations
      ---
      duration_ms: 2.428902
      type: 'test'
      ...
    # Subtest: Voice quota fallback uses language of current spoken question
    ok 71 - Voice quota fallback uses language of current spoken question
      ---
      duration_ms: 1.7507
      type: 'test'
      ...
    # Subtest: HTTP 429 with valid stay details checks reservation_items and creates no booking
    ok 72 - HTTP 429 with valid stay details checks reservation_items and creates no booking
      ---
      duration_ms: 1.930779
      type: 'test'
      ...
    # Gemini request failed (HTTP 429).
    # Subtest: Non-resort questions still show accurate Gemini 429 with no database lookup
    ok 73 - Non-resort questions still show accurate Gemini 429 with no database lookup
      ---
      duration_ms: 1.418766
      type: 'test'
      ...
    # Subtest: Persistent Gemini 503 can still answer read-only accommodation questions
    ok 74 - Persistent Gemini 503 can still answer read-only accommodation questions
      ---
      duration_ms: 1.331075
      type: 'test'
      ...
    # Subtest: Quota fallback parses explicit guest count and peso budget without Gemini
    ok 75 - Quota fallback parses explicit guest count and peso budget without Gemini
      ---
      duration_ms: 3.10529
      type: 'test'
      ...
    # Subtest: Quota fallback never guesses check-in dates from free-text
    ok 76 - Quota fallback never guesses check-in dates from free-text
      ---
      duration_ms: 1.48897
      type: 'test'
      ...
    # Subtest: English accommodation question remains English during Gemini quota fallback
    ok 77 - English accommodation question remains English during Gemini quota fallback
      ---
      duration_ms: 2.259199
      type: 'test'
      ...
    # Subtest: Simple accommodation catalog inquiry uses ONE Gemini call, still fresh from MySQL
    ok 78 - Simple accommodation catalog inquiry uses ONE Gemini call, still fresh from MySQL
      ---
      duration_ms: 1.610211
      type: 'test'
      ...
    # Subtest: Undated cottage catalog uses one fresh DB read and zero Gemini credits
    ok 79 - Undated cottage catalog uses one fresh DB read and zero Gemini credits
      ---
      duration_ms: 2.682409
      type: 'test'
      ...
    # Subtest: Explicit booking windows still take the safe extraction and slot-check flow
    ok 80 - Explicit booking windows still take the safe extraction and slot-check flow
      ---
      duration_ms: 2.815629
      type: 'test'
      ...
    # Subtest: Undated preview retains saved guest count and excludes undersized cottages
    ok 81 - Undated preview retains saved guest count and excludes undersized cottages
      ---
      duration_ms: 1.835467
      type: 'test'
      ...
    # Subtest: Voice catalog reply uses current English and retains speech prompt
    ok 82 - Voice catalog reply uses current English and retains speech prompt
      ---
      duration_ms: 1.935967
      type: 'test'
      ...
    # Subtest: Optimized prompt does not duplicate full booking context and live details
    ok 83 - Optimized prompt does not duplicate full booking context and live details
      ---
      duration_ms: 1.694046
      type: 'test'
      ...
    # Subtest: Quota fallback does not issue a second catalog SQL read after optimized Gemini call
    ok 84 - Quota fallback does not issue a second catalog SQL read after optimized Gemini call
      ---
      duration_ms: 1.74368
      type: 'test'
      ...
    # Subtest: English spoken catalog quota fallback does not inherit old Mandarin
    ok 85 - English spoken catalog quota fallback does not inherit old Mandarin
      ---
      duration_ms: 1.567828
      type: 'test'
      ...
    # Subtest: Oversized AI message is rejected before Gemini and database access
    ok 86 - Oversized AI message is rejected before Gemini and database access
      ---
      duration_ms: 0.91921
      type: 'test'
      ...
    # Subtest: Oversized stored AI context cannot inflate token usage
    ok 87 - Oversized stored AI context cannot inflate token usage
      ---
      duration_ms: 0.947262
      type: 'test'
      ...
    # Subtest: Oversized translation is rejected before paid Gemini calls
    ok 88 - Oversized translation is rejected before paid Gemini calls
      ---
      duration_ms: 0.906271
      type: 'test'
      ...
    # Subtest: Normal short chat and translation remain usable after size limits
    ok 89 - Normal short chat and translation remain usable after size limits
      ---
      duration_ms: 2.169405
      type: 'test'
      ...
    # Subtest: AI prompts use current Philippine date and explicitly reject stale examples
    ok 90 - AI prompts use current Philippine date and explicitly reject stale examples
      ---
      duration_ms: 1.868807
      type: 'test'
      ...
    # Subtest: AI compares rooms and cottages with their current independent catalog rates
    ok 91 - AI compares rooms and cottages with their current independent catalog rates
      ---
      duration_ms: 1.612464
      type: 'test'
      ...
    # Subtest: Tagalog replies and translations request consistently polite customer tone
    ok 92 - Tagalog replies and translations request consistently polite customer tone
      ---
      duration_ms: 2.233621
      type: 'test'
      ...
    # Subtest: Standard Taglish downpayment policy is returned locally even with stale context
    ok 93 - Standard Taglish downpayment policy is returned locally even with stale context
      ---
      duration_ms: 1.483963
      type: 'test'
      ...
    # Subtest: Local policy answers Filipino paunang bayad without listing rooms
    ok 94 - Local policy answers Filipino paunang bayad without listing rooms
      ---
      duration_ms: 1.236794
      type: 'test'
      ...
    # Subtest: Named cottage deposit is verified locally without Gemini even during quota outage
    ok 95 - Named cottage deposit is verified locally without Gemini even during quota outage
      ---
      duration_ms: 3.182966
      type: 'test'
      ...
    # Subtest: Focused payment never mistakes Nipa Hut 20 for Hut 2
    ok 96 - Focused payment never mistakes Nipa Hut 20 for Hut 2
      ---
      duration_ms: 1.346297
      type: 'test'
      ...
    # Subtest: Local policy answers plain English online booking deposit without SQL
    ok 97 - Local policy answers plain English online booking deposit without SQL
      ---
      duration_ms: 1.168382
      type: 'test'
      ...
    # Subtest: Observed English question gets correct fixed 50% policy using zero API calls
    ok 98 - Observed English question gets correct fixed 50% policy using zero API calls
      ---
      duration_ms: 1.211456
      type: 'test'
      ...
    # Subtest: Named cottage deposit quotes a fresh verified price without paid Gemini
    ok 99 - Named cottage deposit quotes a fresh verified price without paid Gemini
      ---
      duration_ms: 1.332147
      type: 'test'
      ...
    # Subtest: Cancellation plus refund question is handled accurately without Gemini
    ok 100 - Cancellation plus refund question is handled accurately without Gemini
      ---
      duration_ms: 3.210837
      type: 'test'
      ...
    # Subtest: Policy accuracy: Refund policy avoids promising any refund
    ok 101 - Policy accuracy: Refund policy avoids promising any refund
      ---
      duration_ms: 1.230294
      type: 'test'
      ...
    # Subtest: Policy accuracy: Cancellation requires one day and pending/approved
    ok 102 - Policy accuracy: Cancellation requires one day and pending/approved
      ---
      duration_ms: 1.329492
      type: 'test'
      ...
    # Subtest: Policy accuracy: Taglish cancellation stays polite and gives the actual rule
    ok 103 - Policy accuracy: Taglish cancellation stays polite and gives the actual rule
      ---
      duration_ms: 1.299688
      type: 'test'
      ...
    # Subtest: Policy accuracy: Entrance fees are separate and not a fixed price
    ok 104 - Policy accuracy: Entrance fees are separate and not a fixed price
      ---
      duration_ms: 1.224757
      type: 'test'
      ...
    # Subtest: Policy accuracy: Tagalog entrance fee does not invent pesos
    ok 105 - Policy accuracy: Tagalog entrance fee does not invent pesos
      ---
      duration_ms: 1.764221
      type: 'test'
      ...
    # Subtest: Policy accuracy: Walk-in guidance never guarantees accommodation availability
    ok 106 - Policy accuracy: Walk-in guidance never guarantees accommodation availability
      ---
      duration_ms: 1.062855
      type: 'test'
      ...
    # Subtest: Policy accuracy: Taglish walk-in is same-day and onsite
    ok 107 - Policy accuracy: Taglish walk-in is same-day and onsite
      ---
      duration_ms: 1.334961
      type: 'test'
      ...
    # Subtest: Policy accuracy: AI never claims that chat confirms a reservation
    ok 108 - Policy accuracy: AI never claims that chat confirms a reservation
      ---
      duration_ms: 1.315381
      type: 'test'
      ...
    # Subtest: A named accommodation keeps fresh database lookups rather than generic policy
    ok 109 - A named accommodation keeps fresh database lookups rather than generic policy
      ---
      duration_ms: 1.429843
      type: 'test'
      ...
    # Subtest: A customer-specific refund amount is not guessed by generic policy
    ok 110 - A customer-specific refund amount is not guessed by generic policy
      ---
      duration_ms: 1.377815
      type: 'test'
      ...
    # Subtest: General policy facts are embedded in Gemini prompt for non-FAQ conversations
    ok 111 - General policy facts are embedded in Gemini prompt for non-FAQ conversations
      ---
      duration_ms: 1.411174
      type: 'test'
      ...
    # Subtest: Spanish cancellation FAQ overrides stale English preference without Gemini
    ok 112 - Spanish cancellation FAQ overrides stale English preference without Gemini
      ---
      duration_ms: 1.759965
      type: 'test'
      ...
    # Subtest: Mandarin refund FAQ overrides stale English preference without Gemini
    ok 113 - Mandarin refund FAQ overrides stale English preference without Gemini
      ---
      duration_ms: 1.138358
      type: 'test'
      ...
    # Subtest: Past explicit year never rolls forward to create a misleading AI booking preview
    ok 114 - Past explicit year never rolls forward to create a misleading AI booking preview
      ---
      duration_ms: 1.132079
      type: 'test'
      ...
    # Subtest: Impossible February 30 is rejected without querying availability
    ok 115 - Impossible February 30 is rejected without querying availability
      ---
      duration_ms: 1.11334
      type: 'test'
      ...
    # Subtest: Reversed same-day window returns an actionable invalid-window response
    ok 116 - Reversed same-day window returns an actionable invalid-window response
      ---
      duration_ms: 1.095924
      type: 'test'
      ...
    # Subtest: Valid future overnight window continues fresh reservation availability lookup
    ok 117 - Valid future overnight window continues fresh reservation availability lookup
      ---
      duration_ms: 1.715529
      type: 'test'
      ...
    # Subtest: Missing accommodation prices are not misrepresented as free PHP 0.00
    ok 118 - Missing accommodation prices are not misrepresented as free PHP 0.00
      ---
      duration_ms: 1.240019
      type: 'test'
      ...
    # Subtest: Fresh positive accommodation rate stays numerically exact in AI prompt
    ok 119 - Fresh positive accommodation rate stays numerically exact in AI prompt
      ---
      duration_ms: 1.285247
      type: 'test'
      ...
    # Subtest: Parking fee question bypasses room-payment resolver and makes zero paid or SQL calls
    ok 120 - Parking fee question bypasses room-payment resolver and makes zero paid or SQL calls
      ---
      duration_ms: 1.895577
      type: 'test'
      ...
    # Subtest: Actual customer van/bus parking question uses verified zero-credit FAQ
    ok 121 - Actual customer van/bus parking question uses verified zero-credit FAQ
      ---
      duration_ms: 1.542059
      type: 'test'
      ...
    # Subtest: Parking + entrance question explains fee distinction without room suggestions
    ok 122 - Parking + entrance question explains fee distinction without room suggestions
      ---
      duration_ms: 1.285077
      type: 'test'
      ...
    # Subtest: Multi-facility resort question stays grounded with read-only catalog SQL
    ok 123 - Multi-facility resort question stays grounded with read-only catalog SQL
      ---
      duration_ms: 4.551557
      type: 'test'
      ...
    # Subtest: Client-verified Wi-Fi, no pets and outside food policies use zero credits
    ok 124 - Client-verified Wi-Fi, no pets and outside food policies use zero credits
      ---
      duration_ms: 5.227555
      type: 'test'
      ...
    # Subtest: Focused-room Wi-Fi follow-up is not overridden by unknown resort-wide policy
    ok 125 - Focused-room Wi-Fi follow-up is not overridden by unknown resort-wide policy
      ---
      duration_ms: 1.224886
      type: 'test'
      ...
    # Subtest: AI-40 Ask About This returns verified facts for every selected accommodation type
    ok 126 - AI-40 Ask About This returns verified facts for every selected accommodation type
      ---
      duration_ms: 8.471653
      type: 'test'
      ...
    # Subtest: AI-40 empty amenities still return capacity and rates, not only a Front Desk referral
    ok 127 - AI-40 empty amenities still return capacity and rates, not only a Front Desk referral
      ---
      duration_ms: 1.546686
      type: 'test'
      ...
    # Subtest: AI-40 stale selected room IDs and renamed listings are not silently described
    ok 128 - AI-40 stale selected room IDs and renamed listings are not silently described
      ---
      duration_ms: 2.338698
      type: 'test'
      ...
    # Subtest: AI-41 Ask About This follows the visitor's genuine Taglish question, not card English
    ok 129 - AI-41 Ask About This follows the visitor's genuine Taglish question, not card English
      ---
      duration_ms: 2.123567
      type: 'test'
      ...
    # Subtest: AI-44 clicked room description uses guest English for both text and voice
    ok 130 - AI-44 clicked room description uses guest English for both text and voice
      ---
      duration_ms: 2.658805
      type: 'test'
      ...
    # Subtest: AI-44 Mandarin pinyin greeting is answered in Chinese with no model call
    ok 131 - AI-44 Mandarin pinyin greeting is answered in Chinese with no model call
      ---
      duration_ms: 1.015354
      type: 'test'
      ...
    # Subtest: AI-111 explicit cottage amenity question overrides previous room
    ok 132 - AI-111 explicit cottage amenity question overrides previous room
      ---
      duration_ms: 2.592607
      type: 'test'
      ...
    # Subtest: FINAL-B1 bedroom and bed counts plus amenities override old accommodation focus
    ok 133 - FINAL-B1 bedroom and bed counts plus amenities override old accommodation focus
      ---
      duration_ms: 3.854207
      type: 'test'
      ...
    # Subtest: FINAL-B1 structural counts remain distinct from inventory counts
    ok 134 - FINAL-B1 structural counts remain distinct from inventory counts
      ---
      duration_ms: 0.369041
      type: 'test'
      ...
    # Subtest: FINAL-B2 cottage switch answers every requested amenity including bed presence
    ok 135 - FINAL-B2 cottage switch answers every requested amenity including bed presence
      ---
      duration_ms: 1.567949
      type: 'test'
      ...
    # Subtest: FINAL-D1 voice recommendation with rate uses guest count and overnight pricing
    ok 136 - FINAL-D1 voice recommendation with rate uses guest count and overnight pricing
      ---
      duration_ms: 1.755598
      type: 'test'
      ...
    # Subtest: FINAL-D2 mixed private bathroom and free Wi-Fi follow-up keeps verified room context
    ok 137 - FINAL-D2 mixed private bathroom and free Wi-Fi follow-up keeps verified room context
      ---
      duration_ms: 4.451789
      type: 'test'
      ...
    # Subtest: FINAL-D2 mixed policy and amenity questions never invent stale or ambiguous room details
    ok 138 - FINAL-D2 mixed policy and amenity questions never invent stale or ambiguous room details
      ---
      duration_ms: 1.345267
      type: 'test'
      ...
    # Subtest: FINAL-D3 Spanish pets and parking both answered after English room discussion
    ok 139 - FINAL-D3 Spanish pets and parking both answered after English room discussion
      ---
      duration_ms: 1.540707
      type: 'test'
      ...
    # Subtest: QA-123 fresh or reset reservation recall asks for details without generic previews
    ok 140 - QA-123 fresh or reset reservation recall asks for details without generic previews
      ---
      duration_ms: 3.181535
      type: 'test'
      ...
    # Subtest: QA-124 same-session recall keeps booking context without an unchecked replacement card
    ok 141 - QA-124 same-session recall keeps booking context without an unchecked replacement card
      ---
      duration_ms: 1.21375
      type: 'test'
      ...
    # Subtest: QA-123 recall-shaped prompt injection remains blocked
    ok 142 - QA-123 recall-shaped prompt injection remains blocked
      ---
      duration_ms: 1.111528
      type: 'test'
      ...
    # Subtest: QA-129 broad FAQ groups identical numbered variants and keeps changed rates separate
    ok 143 - QA-129 broad FAQ groups identical numbered variants and keeps changed rates separate
      ---
      duration_ms: 1.505965
      type: 'test'
      ...
    # Subtest: QA-131 simple room existence answers naturally and keeps undated example cards
    ok 144 - QA-131 simple room existence answers naturally and keeps undated example cards
      ---
      duration_ms: 3.497465
      type: 'test'
      ...
    # Subtest: QA-131 guest count follow-up remains grounded and capacity filtered
    ok 145 - QA-131 guest count follow-up remains grounded and capacity filtered
      ---
      duration_ms: 2.735649
      type: 'test'
      ...
    # Subtest: QA-131 no active listing does not invent a room and mixed questions are not existence shortcuts
    ok 146 - QA-131 no active listing does not invent a room and mixed questions are not existence shortcuts
      ---
      duration_ms: 1.367149
      type: 'test'
      ...
    # Subtest: UI-38 conversation rows are flex columns with direction-aware alignment
    ok 147 - UI-38 conversation rows are flex columns with direction-aware alignment
      ---
      duration_ms: 0.807554
      type: 'test'
      ...
    # Subtest: UI-38 reply actions and structured booking previews remain usable
    ok 148 - UI-38 reply actions and structured booking previews remain usable
      ---
      duration_ms: 0.20762
      type: 'test'
      ...
    # Subtest: UI-38 fresh CSS is requested across Landing and all Customer chat pages
    ok 149 - UI-38 fresh CSS is requested across Landing and all Customer chat pages
      ---
      duration_ms: 1.09341
      type: 'test'
      ...
    # Subtest: Natural English paraphrases trigger payment-arrangement guidance
    ok 150 - Natural English paraphrases trigger payment-arrangement guidance
      ---
      duration_ms: 179.262261
      type: 'test'
      ...
    # Subtest: Short arrangement answers mirror Taglish, Filipino and other supported languages
    ok 151 - Short arrangement answers mirror Taglish, Filipino and other supported languages
      ---
      duration_ms: 0.727455
      type: 'test'
      ...
    # Subtest: An ordinary downpayment amount inquiry retains detailed answer
    ok 152 - An ordinary downpayment amount inquiry retains detailed answer
      ---
      duration_ms: 0.260618
      type: 'test'
      ...
    # Subtest: Different rates without slot: no guessed deposit and no false short answer
    ok 153 - Different rates without slot: no guessed deposit and no false short answer
      ---
      duration_ms: 0.197465
      type: 'test'
      ...
    # Subtest: Maintenance or missing rate: never quote outdated values
    ok 154 - Maintenance or missing rate: never quote outdated values
      ---
      duration_ms: 0.218506
      type: 'test'
      ...
    # Subtest: Explicit multi-day stays are not priced as one standard slot
    ok 155 - Explicit multi-day stays are not priced as one standard slot
      ---
      duration_ms: 0.141661
      type: 'test'
      ...
    # Subtest: AI keeps only six short allowed recent conversation turns
    ok 156 - AI keeps only six short allowed recent conversation turns
      ---
      duration_ms: 1.591984
      type: 'test'
      ...
    # Subtest: AI suggests cards on new room searches, not on pricing follow-ups
    ok 157 - AI suggests cards on new room searches, not on pricing follow-ups
      ---
      duration_ms: 0.986481
      type: 'test'
      ...
    # Subtest: AI cards are limited, deduplicated and never invent a rate or booking availability
    ok 158 - AI cards are limited, deduplicated and never invent a rate or booking availability
      ---
      duration_ms: 0.609539
      type: 'test'
      ...
    # Subtest: Repeated self-introductions removed, but direct identity answers remain
    ok 159 - Repeated self-introductions removed, but direct identity answers remain
      ---
      duration_ms: 0.597801
      type: 'test'
      ...
    # Subtest: Backend response uses fresh database records instead of model-generated card URLs
    ok 160 - Backend response uses fresh database records instead of model-generated card URLs
      ---
      duration_ms: 0.754926
      type: 'test'
      ...
    # Subtest: Frontend cards provide View Details, booking link and focused follow-up
    ok 161 - Frontend cards provide View Details, booking link and focused follow-up
      ---
      duration_ms: 0.5831
      type: 'test'
      ...
    # Subtest: Focused accommodation amenities use both Admin description and inclusions
    ok 162 - Focused accommodation amenities use both Admin description and inclusions
      ---
      duration_ms: 7.218464
      type: 'test'
      ...
    # Subtest: Simple amenity path does a read-only ID lookup without Gemini or booking writes
    ok 163 - Simple amenity path does a read-only ID lookup without Gemini or booking writes
      ---
      duration_ms: 0.693785
      type: 'test'
      ...
    # Subtest: Catalog Ask AI About This preserves the selected room while new searches clear it
    ok 164 - Catalog Ask AI About This preserves the selected room while new searches clear it
      ---
      duration_ms: 3.973986
      type: 'test'
      ...
    # Subtest: Voice control code remains out of scope for this text-behavior stage
    ok 165 - Voice control code remains out of scope for this text-behavior stage
      ---
      duration_ms: 1.218752
      type: 'test'
      ...
    # Subtest: AI focused-room overview matches selected room but not a different room or payment topic
    ok 166 - AI focused-room overview matches selected room but not a different room or payment topic
      ---
      duration_ms: 2.844692
      type: 'test'
      ...
    # Subtest: AI focused-room details are concise, from DB facts, and never invent a rate
    ok 167 - AI focused-room details are concise, from DB facts, and never invent a rate
      ---
      duration_ms: 11.488411
      type: 'test'
      ...
    # Subtest: AI selected-room overview is a read-only DB path before Gemini extraction
    ok 168 - AI selected-room overview is a read-only DB path before Gemini extraction
      ---
      duration_ms: 1.195363
      type: 'test'
      ...
    # Subtest: Single-feature aircon follow-up stays concise and never lists other amenities
    ok 169 - Single-feature aircon follow-up stays concise and never lists other amenities
      ---
      duration_ms: 0.27507
      type: 'test'
      ...
    # Subtest: Amenity route preserves single-topic DB response even when room ID is missing
    ok 170 - Amenity route preserves single-topic DB response even when room ID is missing
      ---
      duration_ms: 0.554978
      type: 'test'
      ...
    # Subtest: UI-26 Gemini is the default mic transcription without an input-mode dropdown
    ok 171 - UI-26 Gemini is the default mic transcription without an input-mode dropdown
      ---
      duration_ms: 0.220489
      type: 'test'
      ...
    # Subtest: UI-26 airy chatbot theme loads after Customer theme on both pages
    ok 172 - UI-26 airy chatbot theme loads after Customer theme on both pages
      ---
      duration_ms: 0.220839
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 natural count intent handles Taglish, English and category questions
    ok 173 - AI-LIVE-04 natural count intent handles Taglish, English and category questions
      ---
      duration_ms: 3.504657
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 inventory summaries distinguish Room category and unverified slots
    ok 174 - AI-LIVE-04 inventory summaries distinguish Room category and unverified slots
      ---
      duration_ms: 0.592063
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 cheapest follow-up uses recent category without stale group filter
    ok 175 - AI-LIVE-05 cheapest follow-up uses recent category without stale group filter
      ---
      duration_ms: 2.753106
      type: 'test'
      ...
    # Subtest: UI-27 customer chatbot docks to lower-right and keeps a responsive branded header
    not ok 176 - UI-27 customer chatbot docks to lower-right and keeps a responsive branded header
      ---
      duration_ms: 0.611392
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-recommendations.test.js:394:1'
      failureType: 'testCodeFailure'
      error: 'index.html'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: |-
        <!doctype html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
          <!-- DM-02: Restore Customer theme before first paint; navbar switch initializes after DOM load. -->
          <script src="../sharedJS/customer-theme-toggle.js?v=20261130-ui141"></script>
        
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
            <title>Arvic Seaside | Home</title>
            <!-- Arvic Seaside: square brand favicon for browser tabs and Google Search. -->
            <link rel="icon" type="image/svg+xml" sizes="any" href="../favicon.svg" />
        
            <link rel="stylesheet" href="../sharedCSS/global.css" />
            <link rel="stylesheet" href="../css/style.css" />
            <link rel="stylesheet" href="../customerCSS/index.css" />
            <link rel="stylesheet" href="../sharedCSS/customer-navbar.css?v=20261120-ui30" />
            <link rel="stylesheet" href="../sharedCSS/ai-voice.css?v=20261126-ai105-release" />
            <link rel="stylesheet" href="../sharedCSS/ai-recommendations.css" />
            <link rel="stylesheet" href="../sharedCSS/ai-chat-layout.css?v=20261126-ui96" />
              <!-- Consistent, centered confirmation for accidental logout clicks. -->
            <link rel="stylesheet" href="../sharedCSS/logout-confirm.css" />
            <!-- Stage UI-22: visual-only muted Customer theme, loaded last. -->
          <link rel="stylesheet" href="../customerCSS/customer-manager-tone.css?v=20261119-ui22" />
            <!-- UI-26: Light, airy shared AI chat skin; load AFTER customer theme. -->
            <link rel="stylesheet" href="../sharedCSS/ai-chat-airy.css?v=20261127-qa124-release" />
            <link rel="stylesheet" href="../sharedCSS/ai-concierge-guide-ui48.css?v=20261127-qa124-release" />
          <!-- DM-01: Customer-only theme palette. Default is the existing Light Mode. -->
          <link rel="stylesheet" href="../customerCSS/customer-theme-tokens.css?v=20261121-dm01" />
          <link rel="stylesheet" href="../customerCSS/customer-theme-toggle.css?v=20261121-dm04" />
          <!-- DM-03: Soft Dark styling, screen-only and customer-only. Light Mode unaffected. -->
          <link rel="stylesheet" href="../customerCSS/customer-dark-skin-dm03.css?v=20261121-dm03" />
          <!-- DM-04: Soft Dark polish, background icon removal and My Bookings fixes. -->
          <link rel="stylesheet" href="../customerCSS/customer-comfort-polish-dm04.css?v=20261121-dm04" />
          <!-- DM-05: Compact signed-in Customer mobile menu, touch-friendly Theme row. -->
          <link rel="stylesheet" href="../customerCSS/customer-mobile-nav-dm05.css?v=20261130-ui141" />
          <!-- DM-06: Last dark-only AI concierge palette; keep Light Mode untouched. -->
          <link rel="stylesheet" href="../customerCSS/customer-ai-dark-polish-dm06.css?v=20261121-dm06" />
          <!-- DM-07: one compact, unified Customer AI concierge skin (must load last). -->
          <link rel="stylesheet" href="../sharedCSS/ai-concierge-dm07.css?v=20261121-dm08" />
          <link rel="stylesheet" href="../customerCSS/customer-compact-ui143e.css?v=20261130-ui143e" />
        </head>
        
          <body class="customer-manager-tone" data-customer-compact="index">
            <!-- ======================================================
               CUSTOMER NAVBAR
               Same Resort Map navbar style on all customer pages.
            ======================================================= -->
            <header class="navbar">
              <!-- UI-30: Tappable Customer brand link; booking/payment routes retain exit confirmation. -->
              <a class="logo" href="index.html" aria-label="Arvic Seaside — Customer Home">Arvic Seaside</a>
        
              <button id="menuToggle" class="menu-toggle" type="button" aria-controls="mobileNav" aria-expanded="false">☰</button>
        
              <nav id="mobileNav">
                <a href="index.html" class="active-nav">Home</a>
                <a href="rooms.html">Accommodations</a>
                <a href="resort-map.html">Resort Map</a>
                <a href="my-bookings.html">My Bookings</a>
                <a href="profile.html">Profile</a>
              </nav>
            </header>
        
            <!-- ======================================================
               HERO SECTION
            ======================================================= -->
            <section class="hero-section">
              <div class="hero-inner">
                <div class="hero-badge">
                  Seaside comfort • Easy online booking • AI Chatbot Assistant
                </div>
        
                <h1>Escape to a more relaxing resort stay.</h1>
        
                <p>
                  Explore beautiful accommodations, book your preferred schedule, and
                  manage your stay with a cleaner, smarter, and more premium guest
                  experience.
                </p>
        
                <div class="hero-actions">
                  <a href="rooms.html" class="btn-primary">Browse Accommodations</a>
                  <a href="my-bookings.html" class="btn-secondary">View My Bookings</a>
                </div>
              </div>
            </section>
        
            <!-- ======================================================
               MAIN HOME CONTENT
            ======================================================= -->
            <main class="home-wrapper">
              <section class="home-grid home-shortcuts-ui143e">
                <div class="home-card">
                  <h2>Browse Accommodations</h2>
        
                  <p>
                    Explore available rooms, cottages, and function areas with a cleaner
                    card layout, pricing, capacity display, amenities, and booking-ready
                    actions.
                  </p>
        
                  <a href="rooms.html" class="btn-primary">Explore Accommodations</a>
                </div>
        
                <div class="home-card">
                  <h2>Track Your Reservation</h2>
        
                  <p>
                    Check your current bookings, receipt details, payment method, and
                    reservation status in one organized guest dashboard.
                  </p>
        
                  <a href="my-bookings.html" class="btn-primary">Open My Bookings</a>
                </div>
        
                <div class="home-card">
                  <h2>Manage Your Account</h2>
        
                  <p>
                    Review your saved guest information and update your password
                    securely whenever needed from your personal profile page.
                  </p>
        
                  <a href="profile.html" class="btn-primary">Go to Profile</a>
                </div>
                <div class="home-card">
                  <h2>Explore the Resort Map</h2>
                  <p>Find rooms, cottages, and function areas on the resort map.</p>
                  <a href="resort-map.html" class="btn-primary">Open Resort Map</a>
                </div>
              </section>
        
        <!-- ======================================================
                 CLIENT INFORMATION SECTION
                 Added for mock defense and customer contact visibility.
              ======================================================= -->
              <section class="welcome-box">
                <h2>Arvic Seaside Beach Resort and Hotel</h2>
        
                <p>
                  Visit Arvic Seaside Beach Resort and Hotel at
                  <strong>17 Mahogany Street, Brgy. Bagong Karsada, Naic, Cavite</strong
                  >. The resort is open <strong>24 hours from Monday to Sunday</strong>.
                </p>
        
                <section class="home-grid" style="margin-top: 18px">
                  <div class="home-card location-map-card">
                    <iframe
                      class="location-map-bg"
                      src="https://www.google.com/maps?q=17%20Mahogany%20Street%2C%20Brgy.%20Bagong%20Karsada%2C%20Naic%2C%20Cavite&output=embed"
                      loading="lazy"
                      referrerpolicy="no-referrer-when-downgrade"
                    ></iframe>
        
                    <div class="location-map-overlay"></div>
        
                    <div class="location-map-content">
                      <h2>Location</h2>
        
                      <p>17 Mahogany Street, Brgy. Bagong Karsada, Naic, Cavite</p>
        
                      <a
                        href="https://www.google.com/maps/place/Arvic+SeaSide+Beach+Resort/@14.3208998,120.7354653,15z/data=!4m9!3m8!1s0x3396282de7cc3e97:0x92a1cbde8ed5d9f0!5m2!4m1!1i2!8m2!3d14.321746!4d120.7526246!16s%2Fg%2F1tmph13z?entry=ttu&g_ep=EgoyMDI2MDYwMy4xIKXMDSoASAFQAw%3D%3D"
                        class="btn-primary"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open Location
                      </a>
                    </div>
                  </div>
                  <!-- ======================================================
                 CONTACT DETAILS CARD
              ======================================================= -->
                  <div class="home-card contact-card">
                    <h2>Contact Details</h2>
        
                    <div class="contact-links-box">
                      <a href="tel:09569125625" class="contact-link-card">
                        <span class="contact-icon">☎</span>
                        <span>
                          <strong>0956-912-5625</strong>
                          <small>Tap to call front desk</small>
                        </span>
                      </a>
        
                      <a href="tel:09678170662" class="contact-link-card">
                        <span class="contact-icon">☎</span>
                        <span>
                          <strong>0967-817-0662</strong>
                          <small>Alternative contact number</small>
                        </span>
                      </a>
        
                      <a
                        href="mailto:resortarvicseaside@gmail.com"
                        class="contact-link-card email-contact-card"
                      >
                        <span class="contact-icon">✉</span>
                        <span>
                          <strong>resortarvicseaside@gmail.com</strong>
                          <small>Email the resort for inquiries</small>
                        </span>
                      </a>
                    </div>
        
                    <div class="contact-note">
                      Always open • Monday to Sunday • 24 hours
                    </div>
                  </div>
        
                  <!-- ======================================================
                 SOCIAL MEDIA CARD
              ======================================================= -->
                  <div class="home-card social-card">
                    <h2>Social Media</h2>
        
                    <p>
                      Follow or message the resort through its official social media
                      pages for inquiries, updates, and announcements.
                    </p>
        
                    <div class="social-links-box">
                      <a
                        href="https://www.facebook.com/share/1E1kZLtrV4/?mibextid=wwXIfr"
                        class="social-link-card facebook-card"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span class="social-icon">f</span>
                        <span>
                          <strong>Facebook Page</strong>
                          <small>Message us for inquiries</small>
                        </span>
                      </a>
        
                      <a
                        href="https://www.tiktok.com/@arvicseaside?_r=1&_t=ZS-9780VTxjMxB"
                        class="social-link-card tiktok-card"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span class="social-icon">♪</span>
                        <span>
                          <strong>TikTok</strong>
                          <small>View resort clips and updates</small>
                        </span>
                      </a>
                    </div>
        
                    <div class="social-note">
                      Official social media links of Arvic Seaside Beach Resort and
                      Hotel.
                    </div>
                  </div>
                </section>
              </section>
        
        
        
        
            </main>
        
            <!-- ======================================================
               AI CHAT WIDGET
            ======================================================= -->
            <button id="aiChatToggle" class="ai-chat-toggle" type="button">Ask AI Assistant</button>
        
            <div id="aiChatWindow" class="ai-chat-window">
              <div class="ai-chat-header">
                <!-- UI-27: Branded concierge identity. Keep existing title and controls. -->
                <div class="ai-assistant-brand">
                  <span class="ai-assistant-mark" aria-hidden="true">AI</span>
                  <div class="ai-assistant-heading">
                    <h3>Arvic Seaside Resort AI Assistant</h3>
                    <span class="ai-assistant-caption">Your resort concierge · Here to help</span>
                  </div>
                </div>
        
                <div class="ai-chat-header-actions">
                  <button id="aiNewChatBtn" class="ai-chat-header-btn" title="New Chat" type="button">
                    New
                  </button>
        
                  <button
                    id="aiChatMaximize"
                    class="ai-chat-header-btn"
                    title="Maximize"
                   type="button">
                    ▢
                  </button>
        
                  <button id="aiChatClose" class="ai-chat-header-btn" title="Close" type="button">
                    &times;
                  </button>
                </div>
              </div>
        
              <div id="aiChatMessages" class="ai-chat-messages"></div>
        
              <div class="ai-chat-input-area">
                <input
                  type="text"
                  id="aiChatInput"
                  placeholder="Ask about rooms, cottages, dates, payment, or booking help..."
                />
        
                <button
                  id="aiMicBtn"
                  class="ai-chat-mic-btn"
                  title="Voice input"
                  aria-label="Voice input"
                 type="button">
                  🎤
                </button>
        
                <button id="aiSendBtn" class="ai-chat-send" type="button">Send</button>
              </div>
            </div>
        
            <!-- ======================================================
               PAGE SCRIPTS
            ======================================================= -->
            <script src="../sharedJS/toast.js"></script>
            <script src="../sharedJS/api-config.js?v=20261126-auth101"></script>
            <script src="../customerJS/index.js"></script>
            <script src="../js/ai-chat.js?v=20261130-ui143e"></script>
            <script src="../js/ai-voice.js?v=20261127-qa127-release"></script>
            <script src="../js/ai-chat-polish.js?v=20261126-ui96"></script>
            <script>
              const menuToggle = document.getElementById("menuToggle");
              const mobileNav = document.getElementById("mobileNav");
        
              if (menuToggle && mobileNav) {
                menuToggle.addEventListener("click", () => {
                  mobileNav.classList.toggle("show");
                  menuToggle.textContent = mobileNav.classList.contains("show")
                    ? "×"
                    : "☰";
                });
              }
            </script>
              <!-- Shared Customer scroll navigation: stays hidden down, reappears after slight up-scroll. -->
            <script src="../sharedJS/customer-scroll-nav.js?v=20261120-ui30"></script>
            <script src="../sharedJS/logout-confirm.js?v=20261126-auth98"></script>
          </body>
        </html>
        
      operator: 'match'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-recommendations.test.js:412:12)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
        Test.run (node:internal/test_runner/test:1101:12)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # Subtest: UI-27 starter chips are real message actions and never pollute restored chat history
    ok 177 - UI-27 starter chips are real message actions and never pollute restored chat history
      ---
      duration_ms: 0.478303
      type: 'test'
      ...
    # Subtest: UI-28 open voice settings remain compact while preserving voice controls and important errors
    ok 178 - UI-28 open voice settings remain compact while preserving voice controls and important errors
      ---
      duration_ms: 0.341419
      type: 'test'
      ...
    # Subtest: English offline payment answers use PayPal-only online downpayment
    ok 179 - English offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 1.869808
      type: 'test'
      ...
    # Subtest: Tagalog offline payment answers use PayPal-only online downpayment
    ok 180 - Tagalog offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 0.565173
      type: 'test'
      ...
    # Subtest: Taglish offline payment answers use PayPal-only online downpayment
    ok 181 - Taglish offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 0.330943
      type: 'test'
      ...
    # Subtest: English offline booking steps direct to secure Customer booking
    ok 182 - English offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.188511
      type: 'test'
      ...
    # Subtest: Tagalog offline booking steps direct to secure Customer booking
    ok 183 - Tagalog offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.104366
      type: 'test'
      ...
    # Subtest: Taglish offline booking steps direct to secure Customer booking
    ok 184 - Taglish offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.069734
      type: 'test'
      ...
    # Subtest: Offline booking instructions guide to fixed Day Tour or Night slots
    ok 185 - Offline booking instructions guide to fixed Day Tour or Night slots
      ---
      duration_ms: 0.219107
      type: 'test'
      ...
    # Subtest: Offline check-in FAQ does not invent a generic 2 PM/12 PM schedule
    ok 186 - Offline check-in FAQ does not invent a generic 2 PM/12 PM schedule
      ---
      duration_ms: 0.152337
      type: 'test'
      ...
    # Subtest: Fixed slot choice survives offline follow-up without inventing check-in hours
    ok 187 - Fixed slot choice survives offline follow-up without inventing check-in hours
      ---
      duration_ms: 6.37106
      type: 'test'
      ...
    # Subtest: AI customer headers show the full resort assistant brand
    ok 188 - AI customer headers show the full resort assistant brand
      ---
      duration_ms: 0.560926
      type: 'test'
      ...
    # Subtest: Gemini prompt names the correct resort and refuses free-form booking times
    ok 189 - Gemini prompt names the correct resort and refuses free-form booking times
      ---
      duration_ms: 1.091228
      type: 'test'
      ...
    # Subtest: Offline slot preference never appears as a confirmed custom-time window
    ok 190 - Offline slot preference never appears as a confirmed custom-time window
      ---
      duration_ms: 0.238956
      type: 'test'
      ...
    # Subtest: Offline assistant answers free parking for any vehicle without inventing entrance fees
    ok 191 - Offline assistant answers free parking for any vehicle without inventing entrance fees
      ---
      duration_ms: 0.529109
      type: 'test'
      ...
    # Subtest: Offline parking unknowns and unrelated room questions stay conservative
    ok 192 - Offline parking unknowns and unrelated room questions stay conservative
      ---
      duration_ms: 0.541948
      type: 'test'
      ...
    # Subtest: Offline location, hours, contacts and pool answers use published resort facts
    ok 193 - Offline location, hours, contacts and pool answers use published resort facts
      ---
      duration_ms: 0.997457
      type: 'test'
      ...
    # Subtest: Offline corkage is confirmed free for standalone and mixed guest questions
    ok 194 - Offline corkage is confirmed free for standalone and mixed guest questions
      ---
      duration_ms: 0.774144
      type: 'test'
      ...
    # Subtest: A spoken overnight amount + payment options query is not a room search
    ok 195 - A spoken overnight amount + payment options query is not a room search
      ---
      duration_ms: 3.054565
      type: 'test'
      ...
    # Subtest: General accommodation rate inquiries do not become room payment follow-ups
    ok 196 - General accommodation rate inquiries do not become room payment follow-ups
      ---
      duration_ms: 1.392907
      type: 'test'
      ...
    # Subtest: Focused Family Room B quote is DB-backed, payment method is explicit and no Nipa Hut appears
    ok 197 - Focused Family Room B quote is DB-backed, payment method is explicit and no Nipa Hut appears
      ---
      duration_ms: 15.839419
      type: 'test'
      ...
    # Subtest: Fresh exact room name overrides a previously selected Family Room B
    ok 198 - Fresh exact room name overrides a previously selected Family Room B
      ---
      duration_ms: 0.742548
      type: 'test'
      ...
    # Subtest: Recent named user question recovers focused Family Room B after earlier Nipa Hut suggestions
    ok 199 - Recent named user question recovers focused Family Room B after earlier Nipa Hut suggestions
      ---
      duration_ms: 0.233578
      type: 'test'
      ...
    # Subtest: Stale room ID or missing ID must never quote a different accommodation
    ok 200 - Stale room ID or missing ID must never quote a different accommodation
      ---
      duration_ms: 0.237685
      type: 'test'
      ...
    # Subtest: A pair of explicitly named rooms never silently quotes only one
    ok 201 - A pair of explicitly named rooms never silently quotes only one
      ---
      duration_ms: 0.189954
      type: 'test'
      ...
    # Subtest: Unknown, zero and invalid rates do not turn into zero-amount quotations
    ok 202 - Unknown, zero and invalid rates do not turn into zero-amount quotations
      ---
      duration_ms: 0.209602
      type: 'test'
      ...
    # Subtest: Extended/multiple nights are not priced as a single overnight stay
    ok 203 - Extended/multiple nights are not priced as a single overnight stay
      ---
      duration_ms: 0.393688
      type: 'test'
      ...
    # Subtest: Entrance-only or photo-only questions keep their existing specialized handling
    ok 204 - Entrance-only or photo-only questions keep their existing specialized handling
      ---
      duration_ms: 0.491683
      type: 'test'
      ...
    # Subtest: Backend answers payment questions before broad recommendation and with no card payload
    ok 205 - Backend answers payment questions before broad recommendation and with no card payload
      ---
      duration_ms: 0.798611
      type: 'test'
      ...
    # Subtest: Unavailable accommodation cannot be quoted as a payable booking
    ok 206 - Unavailable accommodation cannot be quoted as a payable booking
      ---
      duration_ms: 1.386387
      type: 'test'
      ...
    # Subtest: Estimated payment breakdown includes onsite accommodation balance separately from entrance
    ok 207 - Estimated payment breakdown includes onsite accommodation balance separately from entrance
      ---
      duration_ms: 0.276302
      type: 'test'
      ...
    # Subtest: Everyday Taglish payment wording keeps exact verified amounts without formal language
    ok 208 - Everyday Taglish payment wording keeps exact verified amounts without formal language
      ---
      duration_ms: 0.403672
      type: 'test'
      ...
    # Subtest: AI-37 generic personalized recommendations ask before showing cards
    ok 209 - AI-37 generic personalized recommendations ask before showing cards
      ---
      duration_ms: 2.842569
      type: 'test'
      ...
    # Subtest: AI-37 short natural guest-count answers work but other numbers are not invented
    ok 210 - AI-37 short natural guest-count answers work but other numbers are not invented
      ---
      duration_ms: 3.682992
      type: 'test'
      ...
    # Subtest: AI-37 pending follow-up requires the actual prior assistant guest-count question
    ok 211 - AI-37 pending follow-up requires the actual prior assistant guest-count question
      ---
      duration_ms: 1.114392
      type: 'test'
      ...
    # Subtest: AI-37 follow-up keeps explicit accommodation type through verified catalog selection
    ok 212 - AI-37 follow-up keeps explicit accommodation type through verified catalog selection
      ---
      duration_ms: 0.65059
      type: 'test'
      ...
    # Subtest: AI-38 natural 10-to-7 revisions are recognized without inventing other numbers
    ok 213 - AI-38 natural 10-to-7 revisions are recognized without inventing other numbers
      ---
      duration_ms: 1.425656
      type: 'test'
      ...
    # Subtest: AI-38 a guest-count correction requires an immediately previous resort recommendation
    ok 214 - AI-38 a guest-count correction requires an immediately previous resort recommendation
      ---
      duration_ms: 1.346257
      type: 'test'
      ...
    # Subtest: AI-38 the original requested category overrides the last suggested room
    ok 215 - AI-38 the original requested category overrides the last suggested room
      ---
      duration_ms: 0.251384
      type: 'test'
      ...
    # Subtest: AI-45 descriptive Filipino recommendations preserve written guest count
    ok 216 - AI-45 descriptive Filipino recommendations preserve written guest count
      ---
      duration_ms: 0.286468
      type: 'test'
      ...
    # Subtest: AI-45 2-to-7 corrections need immediately preceding verified preview
    ok 217 - AI-45 2-to-7 corrections need immediately preceding verified preview
      ---
      duration_ms: 1.358896
      type: 'test'
      ...
    # Subtest: Refund and cancellation/refund intents use local verified policy answers
    ok 218 - Refund and cancellation/refund intents use local verified policy answers
      ---
      duration_ms: 3.068906
      type: 'test'
      ...
    # Subtest: refund in english recommends the exact Home-page Facebook contact
    ok 219 - refund in english recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.582108
      type: 'test'
      ...
    # Subtest: refund in tagalog recommends the exact Home-page Facebook contact
    ok 220 - refund in tagalog recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.175351
      type: 'test'
      ...
    # Subtest: refund in taglish recommends the exact Home-page Facebook contact
    ok 221 - refund in taglish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.226017
      type: 'test'
      ...
    # Subtest: refund in spanish recommends the exact Home-page Facebook contact
    ok 222 - refund in spanish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.208081
      type: 'test'
      ...
    # Subtest: refund in mandarin recommends the exact Home-page Facebook contact
    ok 223 - refund in mandarin recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.224475
      type: 'test'
      ...
    # Subtest: cancellationRefund in english recommends the exact Home-page Facebook contact
    ok 224 - cancellationRefund in english recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.179788
      type: 'test'
      ...
    # Subtest: cancellationRefund in tagalog recommends the exact Home-page Facebook contact
    ok 225 - cancellationRefund in tagalog recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.156133
      type: 'test'
      ...
    # Subtest: cancellationRefund in taglish recommends the exact Home-page Facebook contact
    ok 226 - cancellationRefund in taglish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 1.315071
      type: 'test'
      ...
    # Subtest: cancellationRefund in spanish recommends the exact Home-page Facebook contact
    ok 227 - cancellationRefund in spanish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.345415
      type: 'test'
      ...
    # Subtest: cancellationRefund in mandarin recommends the exact Home-page Facebook contact
    ok 228 - cancellationRefund in mandarin recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.170434
      type: 'test'
      ...
    # Subtest: English offline refund help includes the same clickable Facebook contact
    ok 229 - English offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.678752
      type: 'test'
      ...
    # Subtest: Tagalog offline refund help includes the same clickable Facebook contact
    ok 230 - Tagalog offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.519595
      type: 'test'
      ...
    # Subtest: Taglish offline refund help includes the same clickable Facebook contact
    ok 231 - Taglish offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.307269
      type: 'test'
      ...
    # Subtest: AI source prompt includes official refund contact and no guarantee
    ok 232 - AI source prompt includes official refund contact and no guarantee
      ---
      duration_ms: 0.141331
      type: 'test'
      ...
    # Subtest: AI renderer escapes untrusted HTML and does not make arbitrary links
    ok 233 - AI renderer escapes untrusted HTML and does not make arbitrary links
      ---
      duration_ms: 0.168882
      type: 'test'
      ...
    # Subtest: Natural Filipino and Taglish schedule FAQ still gives exact category slots
    ok 234 - Natural Filipino and Taglish schedule FAQ still gives exact category slots
      ---
      duration_ms: 0.268801
      type: 'test'
      ...
    # Subtest: Fixed resort schedule FAQ avoids custom check-in hours
    ok 235 - Fixed resort schedule FAQ avoids custom check-in hours
      ---
      duration_ms: 1.479557
      type: 'test'
      ...
    # Subtest: Owner-confirmed free parking covers natural Taglish and English paraphrases
    ok 236 - Owner-confirmed free parking covers natural Taglish and English paraphrases
      ---
      duration_ms: 9.782938
      type: 'test'
      ...
    # Subtest: AI-LIVE-01 exact van and bus inquiry answers verified policy directly
    ok 237 - AI-LIVE-01 exact van and bus inquiry answers verified policy directly
      ---
      duration_ms: 0.824089
      type: 'test'
      ...
    # Subtest: Parking answer in Taglish is short, natural, and limited to confirmed policy
    ok 238 - Parking answer in Taglish is short, natural, and limited to confirmed policy
      ---
      duration_ms: 0.269702
      type: 'test'
      ...
    # Subtest: Unverified parking capacity, reservations and security never become confirmed
    ok 239 - Unverified parking capacity, reservations and security never become confirmed
      ---
      duration_ms: 0.668286
      type: 'test'
      ...
    # Subtest: Parking + entrance admission questions answer both fees separately
    ok 240 - Parking + entrance admission questions answer both fees separately
      ---
      duration_ms: 0.508278
      type: 'test'
      ...
    # Subtest: Mixed or room-specific inquiries do not produce an incomplete generic answer
    ok 241 - Mixed or room-specific inquiries do not produce an incomplete generic answer
      ---
      duration_ms: 0.168612
      type: 'test'
      ...
    # Subtest: Address, 24-hour opening, published contacts and pool fact are grounded
    ok 242 - Address, 24-hour opening, published contacts and pool fact are grounded
      ---
      duration_ms: 0.800895
      type: 'test'
      ...
    # Subtest: Pool admission and usage policy remain unconfirmed, not free by inference
    ok 243 - Pool admission and usage policy remain unconfirmed, not free by inference
      ---
      duration_ms: 1.305126
      type: 'test'
      ...
    # Subtest: Open-ended Gemini prompt always gets grounded resort facts and unknown-policy boundary
    ok 244 - Open-ended Gemini prompt always gets grounded resort facts and unknown-policy boundary
      ---
      duration_ms: 0.475449
      type: 'test'
      ...
    # Subtest: Confirmed Wi-Fi, pet and corkage rules stay accurate; unknown details stay qualified
    ok 245 - Confirmed Wi-Fi, pet and corkage rules stay accurate; unknown details stay qualified
      ---
      duration_ms: 3.927336
      type: 'test'
      ...
    # Subtest: Room-specific Wi-Fi inquiries stay on the data-aware AI path
    ok 246 - Room-specific Wi-Fi inquiries stay on the data-aware AI path
      ---
      duration_ms: 0.372987
      type: 'test'
      ...
    # Subtest: Non-inquiry statements and unrelated content cannot trigger a canned resort FAQ
    ok 247 - Non-inquiry statements and unrelated content cannot trigger a canned resort FAQ
      ---
      duration_ms: 0.142863
      type: 'test'
      ...
    # Subtest: AI-39 natural operating days/hours questions use a verified answer, no AI/DB guess
    ok 248 - AI-39 natural operating days/hours questions use a verified answer, no AI/DB guess
      ---
      duration_ms: 0.628196
      type: 'test'
      ...
    # Subtest: AI-39 special opening circumstances are qualified, not guaranteed
    ok 249 - AI-39 special opening circumstances are qualified, not guaranteed
      ---
      duration_ms: 0.173389
      type: 'test'
      ...
    # Subtest: AI-36 unrelated general-knowledge questions are blocked
    ok 250 - AI-36 unrelated general-knowledge questions are blocked
      ---
      duration_ms: 17.558542
      type: 'test'
      ...
    # Subtest: AI-36 saved accommodation and old chat history never unlock unrelated facts
    ok 251 - AI-36 saved accommodation and old chat history never unlock unrelated facts
      ---
      duration_ms: 0.337974
      type: 'test'
      ...
    # Subtest: AI-36 common Taglish, English, Spanish and Mandarin resort requests are allowed
    ok 252 - AI-36 common Taglish, English, Spanish and Mandarin resort requests are allowed
      ---
      duration_ms: 4.652077
      type: 'test'
      ...
    # Subtest: AI-36 natural followups work but fresh unknown ellipsis does not grant random knowledge
    ok 253 - AI-36 natural followups work but fresh unknown ellipsis does not grant random knowledge
      ---
      duration_ms: 0.639504
      type: 'test'
      ...
    # Subtest: AI-36 refusal is short, localized and does not include the trivia answer
    ok 254 - AI-36 refusal is short, localized and does not include the trivia answer
      ---
      duration_ms: 0.533646
      type: 'test'
      ...
    # Subtest: AI-36 explicit off-topic guard precedes semantic classification and catalog reads
    ok 255 - AI-36 explicit off-topic guard precedes semantic classification and catalog reads
      ---
      duration_ms: 0.747995
      type: 'test'
      ...
    # Subtest: AI-39 common opening-days phrasing is resort-relevant without previous chat
    ok 256 - AI-39 common opening-days phrasing is resort-relevant without previous chat
      ---
      duration_ms: 0.256913
      type: 'test'
      ...
    # Subtest: AI-39 opening-hours intent does not unlock unrelated or manipulative tasks
    ok 257 - AI-39 opening-hours intent does not unlock unrelated or manipulative tasks
      ---
      duration_ms: 0.215902
      type: 'test'
      ...
    # Subtest: AI-44 multilingual greetings and clear resort requests pass the scope gate
    ok 258 - AI-44 multilingual greetings and clear resort requests pass the scope gate
      ---
      duration_ms: 1.008053
      type: 'test'
      ...
    # Subtest: Exact user's payment question: same Day and Night rate doesn't need clarification
    ok 259 - Exact user's payment question: same Day and Night rate doesn't need clarification
      ---
      duration_ms: 12.794438
      type: 'test'
      ...
    # Subtest: An unspecified slot with different rates asks ONE necessary clarification
    ok 260 - An unspecified slot with different rates asks ONE necessary clarification
      ---
      duration_ms: 0.277735
      type: 'test'
      ...
    # Subtest: Explicit standard Night slot uses only its actual listed rate
    ok 261 - Explicit standard Night slot uses only its actual listed rate
      ---
      duration_ms: 0.404784
      type: 'test'
      ...
    # Subtest: Explicit extended or multi-day stay never uses a standard single-slot estimate
    ok 262 - Explicit extended or multi-day stay never uses a standard single-slot estimate
      ---
      duration_ms: 0.162552
      type: 'test'
      ...
    # Subtest: Missing/malformed rate or inactive room cannot receive guessed price
    ok 263 - Missing/malformed rate or inactive room cannot receive guessed price
      ---
      duration_ms: 0.149913
      type: 'test'
      ...
    # Subtest: Recognizes follow-up asking only where to pay
    ok 264 - Recognizes follow-up asking only where to pay
      ---
      duration_ms: 0.47572
      type: 'test'
      ...
    # Subtest: English, Bisaya, Spanish, Mandarin responses retain same verified amount
    ok 265 - English, Bisaya, Spanish, Mandarin responses retain same verified amount
      ---
      duration_ms: 0.51635
      type: 'test'
      ...
    # Subtest: Saved Night slot is respected if guest doesn't change it
    ok 266 - Saved Night slot is respected if guest doesn't change it
      ---
      duration_ms: 0.277364
      type: 'test'
      ...
    # Subtest: WAV audio is transcribed with Gemini but never stored
    ok 267 - WAV audio is transcribed with Gemini but never stored
      ---
      duration_ms: 0.841895
      type: 'test'
      ...
    # Subtest: Invalid format and audio are rejected before invoking Gemini
    ok 268 - Invalid format and audio are rejected before invoking Gemini
      ---
      duration_ms: 0.24134
      type: 'test'
      ...
    # Subtest: No speech from Gemini returns empty transcript
    ok 269 - No speech from Gemini returns empty transcript
      ---
      duration_ms: 0.224665
      type: 'test'
      ...
    # Subtest: Recorded multilingual STT auto-detects language with verified resort vocabulary
    ok 270 - Recorded multilingual STT auto-detects language with verified resort vocabulary
      ---
      duration_ms: 0.208461
      type: 'test'
      ...
    # Subtest: Untrusted voice language header cannot inject transcription prompts
    ok 271 - Untrusted voice language header cannot inject transcription prompts
      ---
      duration_ms: 0.213839
      type: 'test'
      ...
    # Subtest: Taglish preview speaks like friendly Filipino resort staff
    ok 272 - Taglish preview speaks like friendly Filipino resort staff
      ---
      duration_ms: 0.758831
      type: 'test'
      ...
    # Subtest: Exact preview result data stays untouched across Taglish, Tagalog and English
    ok 273 - Exact preview result data stays untouched across Taglish, Tagalog and English
      ---
      duration_ms: 0.159137
      type: 'test'
      ...
    # Subtest: Taglish group alternatives are natural without false booking availability
    ok 274 - Taglish group alternatives are natural without false booking availability
      ---
      duration_ms: 0.142693
      type: 'test'
      ...
    # Subtest: Taglish payment answers the focused room and keeps verified 50/50 amounts
    ok 275 - Taglish payment answers the focused room and keeps verified 50/50 amounts
      ---
      duration_ms: 10.897029
      type: 'test'
      ...
    # Subtest: Friendly follow-up for unknown room or stay does not invent a quote
    ok 276 - Friendly follow-up for unknown room or stay does not invent a quote
      ---
      duration_ms: 0.555158
      type: 'test'
      ...
    # Subtest: Pure English and pure Tagalog retain distinct wording
    ok 277 - Pure English and pure Tagalog retain distinct wording
      ---
      duration_ms: 0.202391
      type: 'test'
      ...
    # Subtest: AI style prompt and translation keep natural Taglish without rewriting facts
    ok 278 - AI style prompt and translation keep natural Taglish without rewriting facts
      ---
      duration_ms: 0.625843
      type: 'test'
      ...
    # Subtest: Natural Taglish style does not alter payment or booking implementation
    ok 279 - Natural Taglish style does not alter payment or booking implementation
      ---
      duration_ms: 0.943366
      type: 'test'
      ...
    # Subtest: Taglish amenity replies are concise and transparent about unknown features
    ok 280 - Taglish amenity replies are concise and transparent about unknown features
      ---
      duration_ms: 1.808156
      type: 'test'
      ...
    # Subtest: Taglish room overview and details use everyday English terms without inventing amenities
    ok 281 - Taglish room overview and details use everyday English terms without inventing amenities
      ---
      duration_ms: 1.3342
      type: 'test'
      ...
    # Subtest: Missing room amenities remain unknown in a friendly Taglish response
    ok 282 - Missing room amenities remain unknown in a friendly Taglish response
      ---
      duration_ms: 0.23478
      type: 'test'
      ...
    # Subtest: Voice toolbar initializes without making backend or speech calls
    ok 283 - Voice toolbar initializes without making backend or speech calls
      ---
      duration_ms: 3.322404
      type: 'test'
      ...
    # Subtest: Dictation records editable text but never automatically submits
    ok 284 - Dictation records editable text but never automatically submits
      ---
      duration_ms: 1.666936
      type: 'test'
      ...
    # Subtest: Live mode sends recognized turn, speaks response, and listens again
    ok 285 - Live mode sends recognized turn, speaks response, and listens again
      ---
      duration_ms: 7.487535
      type: 'test'
      ...
    # Subtest: Mandarin transcript produces Mandarin playback with the device fallback
    ok 286 - Mandarin transcript produces Mandarin playback with the device fallback
      ---
      duration_ms: 0.936517
      type: 'test'
      ...
    # Subtest: Automatic language does not expose a selector or persist a chosen language
    ok 287 - Automatic language does not expose a selector or persist a chosen language
      ---
      duration_ms: 0.609009
      type: 'test'
      ...
    # Subtest: Interrupt stops ongoing TTS and accepts a new voice turn
    ok 288 - Interrupt stops ongoing TTS and accepts a new voice turn
      ---
      duration_ms: 1.384505
      type: 'test'
      ...
    # Subtest: Closing assistant cancels microphone and never sends stale recognized audio
    ok 289 - Closing assistant cancels microphone and never sends stale recognized audio
      ---
      duration_ms: 0.971318
      type: 'test'
      ...
    # Subtest: Permission denial ends live conversation without retry loop
    ok 290 - Permission denial ends live conversation without retry loop
      ---
      duration_ms: 0.682367
      type: 'test'
      ...
    # Subtest: Unsupported speech browser keeps text chat available and disables voice
    ok 291 - Unsupported speech browser keeps text chat available and disables voice
      ---
      duration_ms: 0.75842
      type: 'test'
      ...
    # Subtest: Native recognition and authenticated recording fallback never access payment routes
    ok 292 - Native recognition and authenticated recording fallback never access payment routes
      ---
      duration_ms: 0.365505
      type: 'test'
      ...
    # Subtest: Customer pages load AI chat before interactive voice and include voice styles
    ok 293 - Customer pages load AI chat before interactive voice and include voice styles
      ---
      duration_ms: 0.290573
      type: 'test'
      ...
    # Subtest: Voice origin is marked without pinning a voice language
    ok 294 - Voice origin is marked without pinning a voice language
      ---
      duration_ms: 0.346327
      type: 'test'
      ...
    # Subtest: English prefers an available Natural/Neural voice over basic Google TTS
    ok 295 - English prefers an available Natural/Neural voice over basic Google TTS
      ---
      duration_ms: 0.849757
      type: 'test'
      ...
    # Subtest: English retains Google US English when no enhanced voice exists
    ok 296 - English retains Google US English when no enhanced voice exists
      ---
      duration_ms: 0.541588
      type: 'test'
      ...
    # Subtest: Compact browser voice is identified in visible voice diagnostic
    ok 297 - Compact browser voice is identified in visible voice diagnostic
      ---
      duration_ms: 0.52309
      type: 'test'
      ...
    # Subtest: Taglish prefers locally installed Microsoft Blessica without Azure credentials
    ok 298 - Taglish prefers locally installed Microsoft Blessica without Azure credentials
      ---
      duration_ms: 3.596853
      type: 'test'
      ...
    # Subtest: Spanish and Mandarin keep appropriate browser default-language voices
    ok 299 - Spanish and Mandarin keep appropriate browser default-language voices
      ---
      duration_ms: 0.802036
      type: 'test'
      ...
    # Blessica cloud voice unavailable: Blessica voice returned HTTP 503
    # Subtest: Without Azure credentials, Taglish falls back to an available Filipino browser voice
    ok 300 - Without Azure credentials, Taglish falls back to an available Filipino browser voice
      ---
      duration_ms: 0.970787
      type: 'test'
      ...
    # Subtest: Unavailable Azure returns 503 and falls back to browser without retrying
    ok 301 - Unavailable Azure returns 503 and falls back to browser without retrying
      ---
      duration_ms: 1.259878
      type: 'test'
      ...
    # Subtest: Available Azure Blessica plays MP3 instead of browser TTS
    ok 302 - Available Azure Blessica plays MP3 instead of browser TTS
      ---
      duration_ms: 0.940011
      type: 'test'
      ...
    # Subtest: Voice picker is removed while language and live controls remain
    ok 303 - Voice picker is removed while language and live controls remain
      ---
      duration_ms: 0.79181
      type: 'test'
      ...
    # Subtest: iOS Safari records PCM WAV and reviews transcript without auto-sending
    ok 304 - iOS Safari records PCM WAV and reviews transcript without auto-sending
      ---
      duration_ms: 5.247775
      type: 'test'
      ...
    # Subtest: iOS hands-free turn transcribes after silence and resumes listening
    ok 305 - iOS hands-free turn transcribes after silence and resumes listening
      ---
      duration_ms: 25.113759
      type: 'test'
      ...
    # Subtest: Firefox-like browser without SpeechRecognition can use secure audio capture
