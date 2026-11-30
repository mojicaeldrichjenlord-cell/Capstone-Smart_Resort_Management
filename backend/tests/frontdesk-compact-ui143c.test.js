const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname,"../../frontend");
const read = p => fs.readFileSync(path.join(root,p),"utf8");
const cssPath = "frontdeskCSS/frontdesk-compact-ui143c.css";
const baseline = {
  "frontdeskHTML/frontdeskReservations.html": {
    "ids": [
      "activeCount",
      "logoutBtn",
      "paymentStatusFilter",
      "pendingCount",
      "recordCount",
      "refreshBtn",
      "reservationRecords",
      "searchInput",
      "sourceFilter",
      "statusFilter"
    ],
    "scripts": [
      "../sharedJS/frontdesk-theme-toggle.js?v=20261126-fddm06",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/customer-booking-note-ui90.js?v=20261125-ui90",
      "../frontdeskJS/frontdeskReservations.js?v=20261125-ui90",
      "../frontdeskJS/frontdeskReservationReceiptActions.js",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ]
  },
  "frontdeskHTML/frontdeskPayments.html": {
    "ids": [
      "logoutBtn",
      "methodFilter",
      "needsVerificationCount",
      "paidCount",
      "partiallyPaidCount",
      "paymentRecords",
      "paymentViewFilter",
      "proofModal",
      "proofModalImage",
      "proofModalReservation",
      "proofModalStatus",
      "recordCount",
      "refreshBtn",
      "remainingBalanceTotal",
      "searchInput",
      "sourceFilter"
    ],
    "scripts": [
      "../sharedJS/frontdesk-theme-toggle.js?v=20261126-fddm06",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/action-confirm.js?v=20261130-ui140b2",
      "../frontdeskJS/frontdeskPayments.js?v=20261130-ui140b2",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ]
  },
  "frontdeskHTML/frontdeskGuests.html": {
    "ids": [
      "actualGuestCountInput",
      "addAccommodationAvailabilityStatus",
      "addAccommodationDate",
      "addAccommodationModal",
      "addAccommodationPreview",
      "addAccommodationReservationText",
      "addAccommodationSelect",
      "addAccommodationSlot",
      "addAccommodationSlotStatus",
      "addAccommodationStayDuration",
      "additionalChargeAmount",
      "additionalChargeNote",
      "additionalChargeType",
      "additionalChargesList",
      "additionalChargesModal",
      "additionalChargesReservationText",
      "additionalChargesTotalText",
      "additionalChargesUnpaidText",
      "additionalCustomName",
      "additionalCustomNameWrap",
      "additionalExtraGuestDueText",
      "arrivalFilter",
      "bookedGuestCountText",
      "cancelAddAccommodationBtn",
      "cancelAdditionalChargesBtn",
      "cancelEntranceAdjustmentBtn",
      "cancelExtendStayBtn",
      "cancelExtraBedBtn",
      "cancelGuestAdjustmentBtn",
      "closeAddAccommodationBtn",
      "closeAdditionalChargesBtn",
      "closeEntranceAdjustmentBtn",
      "closeExtendStayBtn",
      "closeExtraBedBtn",
      "closeGuestAdjustmentBtn",
      "collectEntranceFeeBtn",
      "collectExtraBedBtn",
      "currentEntranceAdjustmentBox",
      "entranceActualGuestsText",
      "entranceAdjustmentGuestText",
      "entranceAdjustmentModal",
      "entranceAdjustmentNoteInput",
      "entranceAdjustmentPolicyNote",
      "entranceBookedGuestsText",
      "entranceChargeableGuestsText",
      "entranceCollectedText",
      "entranceGrossCollectedText",
      "entranceIncludedFreeText",
      "entranceKidDiscountText",
      "entranceKidFreePaxInput",
      "entranceOverpaidRow",
      "entranceOverpaidText",
      "entrancePwdDiscountText",
      "entrancePwdPaxInput",
      "entranceRateText",
      "entranceReconciledOutText",
      "entranceReconciliationAmountText",
      "entranceReconciliationNote",
      "entranceReconciliationPanel",
      "entranceReconciliationType",
      "entranceSeniorDiscountText",
      "entranceSeniorPaxInput",
      "entranceSpecialRateText",
      "entranceTotalDeductionText",
      "extendStayAvailabilityStatus",
      "extendStayDurationSelect",
      "extendStayItemSelect",
      "extendStayModal",
      "extendStayPreview",
      "extendStayReservationText",
      "extraBedCountInput",
      "extraBedModal",
      "extraBedOverpaidRow",
      "extraBedOverpaidText",
      "extraBedPaidTotalText",
      "extraBedRateText",
      "extraBedRemainingText",
      "extraBedReservationText",
      "extraBedStatusNote",
      "extraBedTargetTotalText",
      "extraGuestChargePreview",
      "extraGuestCountText",
      "extraGuestRateInput",
      "extraGuestRateStatus",
      "finalEntranceFeeText",
      "grossEntranceFeeText",
      "guestAdjustmentGuestText",
      "guestAdjustmentModal",
      "guestRecords",
      "insideCount",
      "logoutBtn",
      "needsPaymentCount",
      "paidExtraGuestChargeText",
      "readyTodayCount",
      "reconcileEntranceOverpaymentBtn",
      "recordCount",
      "refreshBtn",
      "remainingEntranceFeeText",
      "removeEntranceAdjustmentBtn",
      "saveAddAccommodationBtn",
      "saveAdditionalChargeBtn",
      "saveEntranceAdjustmentBtn",
      "saveExtendStayBtn",
      "saveExtraBedBtn",
      "saveGuestAdjustmentBtn",
      "searchInput",
      "upcomingCount"
    ],
    "scripts": [
      "../sharedJS/frontdesk-theme-toggle.js?v=20261126-fddm06",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/customer-booking-note-ui90.js?v=20261125-ui90",
      "../sharedJS/action-confirm.js?v=20261130-ui140b2",
      "../frontdeskJS/frontdeskGuests.js?v=20261130-ui140b2",
      "../frontdeskJS/frontdeskStay.js?v=20261130-ui140b3",
      "../frontdeskJS/frontdeskAddSlotAvailability.js",
      "../frontdeskJS/frontdeskAccommodationBalance.js?v=20261130-ui140b3",
      "../frontdeskJS/frontdeskCheckout.js?v=20261130-ui140b2",
      "../frontdeskJS/frontdeskEntranceCollection.js?v=20261130-ui140b3",
      "../frontdeskJS/frontdeskExtraBed.js?v=20261130-ui140b3",
      "../frontdeskJS/frontdeskAdditionalCharges.js?v=20261130-ui140b3",
      "../frontdeskJS/frontdeskUnpaidCharges.js?v=20261130-ui140b3",
      "../frontdeskJS/frontdeskGuestActionsUI.js",
      "../frontdeskJS/frontdeskOperationTabs.js",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ]
  },
  "adminHTML/admin-walkin.html": {
    "ids": [
      "accommodationTotal",
      "addItemBtn",
      "bookingItemsWrap",
      "contactNo",
      "customerNote",
      "entranceType",
      "estimatedEntranceFee",
      "firstName",
      "guestCount",
      "highlightRemainingBalance",
      "lastName",
      "logoutBtn",
      "manualNextPaymentBtn",
      "manualRoleLogo",
      "manualRoleNav",
      "manualRoleNavbar",
      "middleName",
      "previewAccommodationRow",
      "previewBalanceRow",
      "previewOtherNote",
      "requiredDownpayment",
      "requiredPaymentLabel",
      "summaryItemCount",
      "walkInForm",
      "walkInMessage"
    ],
    "scripts": [
      "../sharedJS/frontdesk-theme-toggle.js?v=20261126-fddm06",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/guest-name-validation.js?v=20261124-auth71",
      "../sharedJS/manualReservationRoleNav.js",
      "../sharedJS/manual-schedule-guard.js",
      "../adminJS/admin-walkin.js?v=20261124-ui76",
      "../adminJS/admin-mobile-nav.js",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ]
  },
  "adminHTML/admin-walkin-payment.html": {
    "ids": [
      "adminPaymentForm",
      "adminPaymentMessage",
      "logoutBtn",
      "manualRoleLogo",
      "manualRoleNav",
      "manualRoleNavbar",
      "paymentAccommodationLabel",
      "paymentAccommodationRow",
      "paymentAccommodationTotal",
      "paymentCollectionNote",
      "paymentDownpayment",
      "paymentDownpaymentLabel",
      "paymentDownpaymentRow",
      "paymentEntranceFee",
      "paymentEntranceLabel",
      "paymentEntranceRow",
      "paymentFrontDeskReminder",
      "paymentMethod",
      "paymentMethodHelp",
      "paymentNote",
      "paymentPaidAmount",
      "paymentPaidLabel",
      "paymentPaidRow",
      "paymentRemaining",
      "paymentRemainingLabel",
      "paymentRemainingRow",
      "paymentRuleNote",
      "paymentTotalCollected",
      "paymentTotalCollectedLabel",
      "paymentTotalCollectedRow",
      "paymentTotalDueLabel",
      "paymentTotalDueRow",
      "paymentType",
      "proofGroup",
      "proofImage",
      "proofPreview",
      "proofReference",
      "proofRequiredText",
      "referenceGroup",
      "referenceRequiredText",
      "reservationSummaryList",
      "submitPaymentBtn"
    ],
    "scripts": [
      "../sharedJS/frontdesk-theme-toggle.js?v=20261126-fddm06",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/manualReservationRoleNav.js",
      "../sharedJS/manual-schedule-guard.js",
      "../adminJS/admin-walkin-payment.js?v=20261125-payment93",
      "../adminJS/admin-mobile-nav.js",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ]
  }
};
test("UI-143C all five operational pages retain original IDs and script dependencies",()=>{
 for(const [p,old] of Object.entries(baseline)){
  const html=read(p);
  assert.deepEqual([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]).sort(),old.ids,p);
  assert.deepEqual([...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map(m=>m[1]),old.scripts,p);
  assert.match(html,/<body class="[^"]*frontdesk-compact-ui143c"/);
  assert.equal(html.split(cssPath).length,2,p);
  assert.ok(html.indexOf(cssPath)>html.indexOf("frontdesk-dark-fd01.css"),p);
 }
 assert.doesNotMatch(read("frontdeskHTML/frontdeskDashboard.html"),/frontdesk-compact-ui143c/);
});
test("UI-143C compact styling stays screen scoped and preserves operational modal scrolling",()=>{
 const css=read(cssPath);
 assert.match(css,/@media screen\s*\{/);
 assert.doesNotMatch(css,/@media print|\bdisplay\s*:|\bvisibility\s*:|pointer-events\s*:/);
 assert.match(css,/:not\(\.fd-tabbed-modal-box\)\s*\{[^}]*overflow-y: auto/s);
 assert.match(css,/@media screen and \(min-width: 701px\)\s*\{[^}]*#guestRecords\s*\{[^}]*overflow-y: auto/s);
 assert.match(css,/@media screen and \(max-width: 700px\)[\s\S]*min-height: 44px;\s*font-size: 16px;/);
 assert.match(read("frontdeskHTML/frontdeskGuests.html"),/id="guestRecords" tabindex="0" role="region" aria-label="Guest reservation records"/);
 assert.match(read("frontdeskCSS/frontdeskOperationTabs.css"),/\.fd-tab-panel\[hidden\]\s*\{\s*display: none !important/);
});
