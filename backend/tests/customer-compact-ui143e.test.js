"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../../frontend");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const baseline={
  "index": {
    "ids": [
      "aiChatClose",
      "aiChatInput",
      "aiChatMaximize",
      "aiChatMessages",
      "aiChatToggle",
      "aiChatWindow",
      "aiMicBtn",
      "aiNewChatBtn",
      "aiSendBtn",
      "menuToggle",
      "mobileNav"
    ],
    "scripts": [
      "../sharedJS/customer-theme-toggle.js?v=20261130-ui141",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../customerJS/index.js",
      "../js/ai-chat.js?v=20261130-ui143e-qa149e-20261208-typebrowse",
      "../js/ai-voice.js?v=20261127-qa127-release",
      "../js/ai-chat-polish.js?v=20261126-ui96",
      "../sharedJS/customer-scroll-nav.js?v=20261120-ui30",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../favicon.svg",
      "../sharedCSS/global.css",
      "../css/style.css",
      "../customerCSS/index.css",
      "../sharedCSS/customer-navbar.css?v=20261120-ui30",
      "../sharedCSS/ai-voice.css?v=20261126-ai105-release",
      "../sharedCSS/ai-recommendations.css",
      "../sharedCSS/ai-chat-layout.css?v=20261126-ui96",
      "../sharedCSS/logout-confirm.css",
      "../customerCSS/customer-manager-tone.css?v=20261119-ui22",
      "../sharedCSS/ai-chat-airy.css?v=20261127-qa124-release-20261208-typebrowse",
      "../sharedCSS/ai-concierge-guide-ui48.css?v=20261127-qa124-release",
      "../customerCSS/customer-theme-tokens.css?v=20261121-dm01",
      "../customerCSS/customer-theme-toggle.css?v=20261205-ui153",
      "../customerCSS/customer-dark-skin-dm03.css?v=20261121-dm03",
      "../customerCSS/customer-comfort-polish-dm04.css?v=20261121-dm04",
      "../customerCSS/customer-mobile-nav-dm05.css?v=20261130-ui141",
      "../customerCSS/customer-ai-dark-polish-dm06.css?v=20261121-dm06",
      "../sharedCSS/ai-concierge-dm07.css?v=20261121-dm08"
    ]
  },
  "rooms": {
    "ids": [
      "aiChatClose",
      "aiChatInput",
      "aiChatMaximize",
      "aiChatMessages",
      "aiChatToggle",
      "aiChatWindow",
      "aiMicBtn",
      "aiNewChatBtn",
      "aiSendBtn",
      "catalogPax",
      "catalogReset",
      "categoryCount",
      "imageViewerCaption",
      "imageViewerClose",
      "imageViewerCounter",
      "imageViewerImg",
      "imageViewerModal",
      "imageViewerNext",
      "imageViewerPrev",
      "menuToggle",
      "mobileNav",
      "roomsContainer"
    ],
    "scripts": [
      "../sharedJS/customer-theme-toggle.js?v=20261130-ui141",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/action-loading.js?v=20261130-ui134c",
      "../customerJS/rooms.js?v=20261130-ui134d",
      "../sharedJS/accommodation-images.js?v=20261130-ui134b",
      "../customerJS/rooms-image-mobile-fix.js?v=20261130-ui134b",
      "../js/ai-chat.js?v=20261130-ui143e-qa149e-20261208-typebrowse",
      "../js/ai-voice.js?v=20261127-qa127-release",
      "../js/ai-chat-polish.js?v=20261126-ui96",
      "../sharedJS/customer-scroll-nav.js?v=20261120-ui30",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../favicon.svg",
      "../sharedCSS/global.css",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../sharedCSS/accommodation-image-loading.css?v=20261130-ui134b",
      "../css/style.css",
      "../customerCSS/rooms.css",
      "../sharedCSS/customer-navbar.css?v=20261120-ui30",
      "../sharedCSS/ai-voice.css?v=20261126-ai105-release",
      "../sharedCSS/ai-recommendations.css",
      "../sharedCSS/ai-chat-layout.css?v=20261126-ui96",
      "../sharedCSS/logout-confirm.css",
      "../customerCSS/customer-manager-tone.css?v=20261119-ui22",
      "../sharedCSS/ai-chat-airy.css?v=20261127-qa124-release-20261208-typebrowse",
      "../sharedCSS/ai-concierge-guide-ui48.css?v=20261127-qa124-release",
      "../customerCSS/rooms-accordion-ui43.css?v=20261121-ui43",
      "../customerCSS/customer-theme-tokens.css?v=20261121-dm01",
      "../customerCSS/customer-theme-toggle.css?v=20261205-ui153",
      "../customerCSS/customer-dark-skin-dm03.css?v=20261121-dm03",
      "../customerCSS/customer-comfort-polish-dm04.css?v=20261121-dm04",
      "../customerCSS/customer-mobile-nav-dm05.css?v=20261130-ui141",
      "../customerCSS/customer-ai-dark-polish-dm06.css?v=20261121-dm06",
      "../sharedCSS/ai-concierge-dm07.css?v=20261121-dm08",
      "../customerCSS/catalog-ui95.css?v=20261126-ui97"
    ]
  },
  "accommodation-details": {
    "ids": [
      "aiChatClose",
      "aiChatInput",
      "aiChatMaximize",
      "aiChatMessages",
      "aiChatToggle",
      "aiChatWindow",
      "aiMicBtn",
      "aiNewChatBtn",
      "aiSendBtn",
      "catalogBack",
      "catalogDetailTitle",
      "imageViewerCaption",
      "imageViewerClose",
      "imageViewerCounter",
      "imageViewerImg",
      "imageViewerModal",
      "imageViewerNext",
      "imageViewerPrev",
      "menuToggle",
      "mobileNav",
      "roomsContainer"
    ],
    "scripts": [
      "../sharedJS/customer-theme-toggle.js?v=20261130-ui141",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/action-loading.js?v=20261130-ui134c",
      "../customerJS/rooms.js?v=20261130-ui134d",
      "../sharedJS/accommodation-images.js?v=20261130-ui134b",
      "../customerJS/rooms-image-mobile-fix.js?v=20261130-ui134b",
      "../js/ai-chat.js?v=20261130-ui143e-qa149e-20261208-typebrowse",
      "../js/ai-voice.js?v=20261127-qa127-release",
      "../js/ai-chat-polish.js?v=20261126-ui96",
      "../sharedJS/customer-scroll-nav.js?v=20261120-ui30",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../favicon.svg",
      "../sharedCSS/global.css",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../sharedCSS/accommodation-image-loading.css?v=20261130-ui134b",
      "../css/style.css",
      "../customerCSS/rooms.css",
      "../sharedCSS/customer-navbar.css?v=20261120-ui30",
      "../sharedCSS/ai-voice.css?v=20261126-ai105-release",
      "../sharedCSS/ai-recommendations.css",
      "../sharedCSS/ai-chat-layout.css?v=20261126-ui96",
      "../sharedCSS/logout-confirm.css",
      "../customerCSS/customer-manager-tone.css?v=20261119-ui22",
      "../sharedCSS/ai-chat-airy.css?v=20261127-qa124-release-20261208-typebrowse",
      "../sharedCSS/ai-concierge-guide-ui48.css?v=20261127-qa124-release",
      "../customerCSS/rooms-accordion-ui43.css?v=20261121-ui43",
      "../customerCSS/customer-theme-tokens.css?v=20261121-dm01",
      "../customerCSS/customer-theme-toggle.css?v=20261205-ui153",
      "../customerCSS/customer-dark-skin-dm03.css?v=20261121-dm03",
      "../customerCSS/customer-comfort-polish-dm04.css?v=20261121-dm04",
      "../customerCSS/customer-mobile-nav-dm05.css?v=20261130-ui141",
      "../customerCSS/customer-ai-dark-polish-dm06.css?v=20261121-dm06",
      "../sharedCSS/ai-concierge-dm07.css?v=20261121-dm08",
      "../customerCSS/catalog-ui95.css?v=20261126-ui97"
    ]
  },
  "booking": {
    "ids": [
      "accommodationTotal",
      "addItemBtn",
      "bookingAvailabilitySummary",
      "bookingCatalogLoading",
      "bookingForm",
      "bookingItemsWrap",
      "bookingMessage",
      "cancelTransactionModal",
      "closePricingGuideBtn",
      "confirmCancelTransactionBtn",
      "contactNo",
      "continueBookingBtn",
      "customerNote",
      "entranceType",
      "estimatedEntranceFee",
      "firstName",
      "guestCount",
      "highlightRemainingBalance",
      "lastName",
      "menuToggle",
      "middleName",
      "mobileNav",
      "nextToPaymentBtn",
      "openPricingGuideBtn",
      "pricingModal",
      "requiredDownpayment",
      "summaryItemCount"
    ],
    "scripts": [
      "../sharedJS/customer-theme-toggle.js?v=20261130-ui141",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/guest-name-validation.js?v=20261124-auth71",
      "../sharedJS/action-loading.js?v=20261130-ui134a",
      "../customerJS/booking.js?v=20261202-ui149f.2",
      "../js/ai-chat-widget.js?v=20261116-chatv2",
      "../js/ai-chat.js?v=20261130-ui143e-qa149e-20261208-typebrowse",
      "../js/ai-voice.js?v=20261127-qa127-release",
      "../js/ai-chat-polish.js?v=20261126-ui96",
      "../sharedJS/customer-scroll-nav.js?v=20261120-ui30",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../favicon.svg",
      "../sharedCSS/global.css",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../css/style.css",
      "../customerCSS/booking.css?v=20261121-ui35",
      "../sharedCSS/customer-navbar.css?v=20261120-ui30",
      "../sharedCSS/logout-confirm.css",
      "../sharedCSS/ai-voice.css?v=20261126-ai105-release",
      "../sharedCSS/ai-recommendations.css",
      "../sharedCSS/ai-chat-layout.css?v=20261126-ui96",
      "../customerCSS/customer-manager-tone.css?v=20261119-ui22",
      "../sharedCSS/ai-chat-airy.css?v=20261127-qa124-release-20261208-typebrowse",
      "../sharedCSS/ai-concierge-guide-ui48.css?v=20261127-qa124-release",
      "../customerCSS/customer-theme-tokens.css?v=20261121-dm01",
      "../customerCSS/customer-theme-toggle.css?v=20261205-ui153",
      "../customerCSS/customer-dark-skin-dm03.css?v=20261121-dm03",
      "../customerCSS/customer-comfort-polish-dm04.css?v=20261121-dm04",
      "../customerCSS/customer-mobile-nav-dm05.css?v=20261130-ui141",
      "../customerCSS/customer-ai-dark-polish-dm06.css?v=20261121-dm06",
      "../sharedCSS/ai-concierge-dm07.css?v=20261121-dm08",
      "../sharedCSS/reservation-preview.css?v=20261124-ui76"
    ]
  },
  "booking-payment": {
    "ids": [
      "accommodationSummaryHeading",
      "bookingConsentHint",
      "bookingSummaryHeading",
      "bookingTermsAccepted",
      "bookingTermsDialog",
      "bookingTermsHeading",
      "cancelTransactionModal",
      "confirmCancelTransactionBtn",
      "continueBookingBtn",
      "menuToggle",
      "mobileNav",
      "paymentAccommodationTotal",
      "paymentDownpayment",
      "paymentEntranceFee",
      "paymentFrontDeskReminder",
      "paymentMessage",
      "paymentMethod",
      "paymentPageIntro",
      "paymentRemaining",
      "paymentReminderNote",
      "paypalButton",
      "paypalConsentPlaceholder",
      "paypalDownpaymentAmount",
      "paypalPaymentSection",
      "paypalSdkStatus",
      "policyPaymentStatusText",
      "reservationSummaryList"
    ],
    "scripts": [
      "../sharedJS/customer-theme-toggle.js?v=20261130-ui141",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/consent.js?v=20261130-ui138",
      "../sharedJS/action-loading.js?v=20261130-ui134c",
      "../customerJS/booking-payment.js?v=20261130-ui134d",
      "../sharedJS/customer-scroll-nav.js?v=20261120-ui30",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../sharedCSS/global.css",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../css/style.css",
      "../customerCSS/booking-payment.css",
      "../sharedCSS/customer-navbar.css?v=20261120-ui30",
      "../customerCSS/booking-payment-minimal.css?v=20261130-ui137b",
      "../sharedCSS/logout-confirm.css",
      "../customerCSS/customer-manager-tone.css?v=20261119-ui22",
      "../customerCSS/customer-theme-tokens.css?v=20261121-dm01",
      "../customerCSS/customer-theme-toggle.css?v=20261205-ui153",
      "../customerCSS/customer-dark-skin-dm03.css?v=20261121-dm03",
      "../customerCSS/customer-comfort-polish-dm04.css?v=20261121-dm04",
      "../customerCSS/customer-mobile-nav-dm05.css?v=20261130-ui141",
      "../sharedCSS/consent.css?v=20261130-ui138b",
      "../customerCSS/customer-ai-dark-polish-dm06.css?v=20261121-dm06"
    ]
  },
  "booking-receipt": {
    "ids": [
      "menuToggle",
      "mobileNav",
      "receiptBox"
    ],
    "scripts": [
      "../sharedJS/customer-theme-toggle.js?v=20261130-ui141",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js",
      "../sharedJS/action-loading.js?v=20261130-ui134c",
      "../customerJS/booking-receipt.js?v=20261130-ui134d",
      "../sharedJS/customer-scroll-nav.js?v=20261120-ui30",
      "../sharedJS/logout-confirm.js"
    ],
    "links": [
      "../sharedCSS/global.css",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../css/style.css",
      "../customerCSS/booking-receipt.css?v=20261120-ui32",
      "../sharedCSS/customer-navbar.css?v=20261120-ui30",
      "../sharedCSS/logout-confirm.css",
      "../customerCSS/customer-manager-tone.css?v=20261119-ui22",
      "../customerCSS/customer-theme-tokens.css?v=20261121-dm01",
      "../customerCSS/customer-theme-toggle.css?v=20261205-ui153",
      "../customerCSS/customer-dark-skin-dm03.css?v=20261121-dm03",
      "../customerCSS/customer-comfort-polish-dm04.css?v=20261121-dm04",
      "../customerCSS/customer-mobile-nav-dm05.css?v=20261130-ui141",
      "../customerCSS/customer-ai-dark-polish-dm06.css?v=20261121-dm06"
    ]
  },
  "my-bookings": {
    "ids": [
      "confirmCustomerCancellation",
      "customerCancelDialog",
      "customerCancelError",
      "customerCancelTitle",
      "customerCancelWarning",
      "keepCustomerBooking",
      "menuToggle",
      "mobileNav",
      "myBookingsContainer"
    ],
    "scripts": [
      "../sharedJS/customer-theme-toggle.js?v=20261130-ui141",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/action-loading.js?v=20261130-ui134c",
      "../customerJS/my-bookings.js?v=20261130-ui134d",
      "../js/ai-chat-widget.js?v=20261116-chatv2",
      "../js/ai-chat.js?v=20261130-ui143e-qa149e-20261208-typebrowse",
      "../js/ai-voice.js?v=20261127-qa127-release",
      "../js/ai-chat-polish.js?v=20261126-ui96",
      "../sharedJS/customer-scroll-nav.js?v=20261120-ui30",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../favicon.svg",
      "../sharedCSS/global.css",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../sharedCSS/action-confirm.css?v=20261130-ui140",
      "../css/style.css",
      "../customerCSS/my-bookings.css",
      "../sharedCSS/customer-navbar.css?v=20261120-ui30",
      "../sharedCSS/logout-confirm.css",
      "../sharedCSS/ai-voice.css?v=20261126-ai105-release",
      "../sharedCSS/ai-recommendations.css",
      "../sharedCSS/ai-chat-layout.css?v=20261126-ui96",
      "../customerCSS/customer-manager-tone.css?v=20261119-ui22",
      "../sharedCSS/ai-chat-airy.css?v=20261127-qa124-release-20261208-typebrowse",
      "../sharedCSS/ai-concierge-guide-ui48.css?v=20261127-qa124-release",
      "../customerCSS/customer-theme-tokens.css?v=20261121-dm01",
      "../customerCSS/customer-theme-toggle.css?v=20261205-ui153",
      "../customerCSS/customer-dark-skin-dm03.css?v=20261121-dm03",
      "../customerCSS/customer-comfort-polish-dm04.css?v=20261121-dm04",
      "../customerCSS/customer-mobile-nav-dm05.css?v=20261130-ui141",
      "../customerCSS/customer-ai-dark-polish-dm06.css?v=20261121-dm06",
      "../sharedCSS/ai-concierge-dm07.css?v=20261121-dm08"
    ]
  },
  "resort-map": {
    "ids": [
      "customerMapLayoutStatus",
      "customerResortMapImage",
      "infoCapacity",
      "infoCategory",
      "infoDayPrice",
      "infoDescription",
      "infoExtendedPrice",
      "infoImage",
      "infoLocation",
      "infoName",
      "infoOvernightPrice",
      "infoStatus",
      "mapBookBtn",
      "mapFilterCount",
      "mapImageWrap",
      "mapMarkers",
      "mapSelectedCounter",
      "menuToggle",
      "mobileNav",
      "nextMarkerBtn",
      "prevMarkerBtn"
    ],
    "scripts": [
      "../sharedJS/customer-theme-toggle.js?v=20261130-ui141",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/resort-map-layout-ui144.js?v=20261130-ui144",
      "../sharedJS/action-loading.js?v=20261130-ui134c",
      "../sharedJS/accommodation-images.js?v=20261130-ui134b",
      "../customerJS/resort-map.js?v=20261130-ui134d-qa149b",
      "../js/ai-chat-widget.js?v=20261116-chatv2",
      "../js/ai-chat.js?v=20261130-ui143e-qa149e-20261208-typebrowse",
      "../js/ai-voice.js?v=20261127-qa127-release",
      "../js/ai-chat-polish.js?v=20261126-ui96",
      "../sharedJS/customer-scroll-nav.js?v=20261120-ui30",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../favicon.svg",
      "../sharedCSS/global.css",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../sharedCSS/accommodation-image-loading.css?v=20261130-ui134b",
      "../css/style.css",
      "../customerCSS/resort-map.css",
      "../sharedCSS/customer-navbar.css?v=20261120-ui30",
      "../sharedCSS/logout-confirm.css",
      "../sharedCSS/ai-voice.css?v=20261126-ai105-release",
      "../sharedCSS/ai-recommendations.css",
      "../sharedCSS/ai-chat-layout.css?v=20261126-ui96",
      "../customerCSS/customer-manager-tone.css?v=20261119-ui22",
      "../sharedCSS/ai-chat-airy.css?v=20261127-qa124-release-20261208-typebrowse",
      "../sharedCSS/ai-concierge-guide-ui48.css?v=20261127-qa124-release",
      "../customerCSS/customer-theme-tokens.css?v=20261121-dm01",
      "../customerCSS/customer-theme-toggle.css?v=20261205-ui153",
      "../customerCSS/customer-dark-skin-dm03.css?v=20261121-dm03",
      "../customerCSS/customer-comfort-polish-dm04.css?v=20261121-dm04",
      "../customerCSS/customer-mobile-nav-dm05.css?v=20261130-ui141",
      "../customerCSS/customer-ai-dark-polish-dm06.css?v=20261121-dm06",
      "../sharedCSS/ai-concierge-dm07.css?v=20261121-dm08"
    ]
  },
  "profile": {
    "ids": [
      "changePasswordForm",
      "changePasswordToggle",
      "confirmNewPassword",
      "currentPassword",
      "logoutBtn",
      "menuToggle",
      "mobileNav",
      "newPassword",
      "profileAddress",
      "profileDetailsTitle",
      "profileEmail",
      "profileFullname",
      "profilePhone",
      "profileSecurityTitle",
      "profileSessionTitle"
    ],
    "scripts": [
      "../sharedJS/customer-theme-toggle.js?v=20261130-ui141",
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/action-loading.js?v=20261130-ui134c",
      "../customerJS/profile.js?v=20261130-ui134d",
      "../js/ai-chat-widget.js?v=20261116-chatv2",
      "../js/ai-chat.js?v=20261130-ui143e-qa149e-20261208-typebrowse",
      "../js/ai-voice.js?v=20261127-qa127-release",
      "../js/ai-chat-polish.js?v=20261126-ui96",
      "../sharedJS/customer-scroll-nav.js?v=20261120-ui30",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../favicon.svg",
      "../sharedCSS/global.css",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../css/style.css",
      "../sharedCSS/customer-navbar.css?v=20261120-ui30",
      "../sharedCSS/logout-confirm.css",
      "../sharedCSS/ai-voice.css?v=20261126-ai105-release",
      "../sharedCSS/ai-recommendations.css",
      "../sharedCSS/ai-chat-layout.css?v=20261126-ui96",
      "../customerCSS/customer-manager-tone.css?v=20261119-ui22",
      "../customerCSS/profile.css?v=20261130-ui141",
      "../sharedCSS/ai-chat-airy.css?v=20261127-qa124-release-20261208-typebrowse",
      "../sharedCSS/ai-concierge-guide-ui48.css?v=20261127-qa124-release",
      "../customerCSS/customer-theme-tokens.css?v=20261121-dm01",
      "../customerCSS/customer-theme-toggle.css?v=20261205-ui153",
      "../customerCSS/customer-dark-skin-dm03.css?v=20261121-dm03",
      "../customerCSS/customer-comfort-polish-dm04.css?v=20261121-dm04",
      "../customerCSS/customer-mobile-nav-dm05.css?v=20261130-ui141",
      "../customerCSS/customer-ai-dark-polish-dm06.css?v=20261121-dm06",
      "../sharedCSS/ai-concierge-dm07.css?v=20261121-dm08"
    ]
  },
  "landing": {
    "ids": [
      "about",
      "aiChatClose",
      "aiChatInput",
      "aiChatMaximize",
      "aiChatMessages",
      "aiChatToggle",
      "aiChatWindow",
      "aiNewChatBtn",
      "aiSendBtn",
      "facilities",
      "galleryCloseBtn",
      "galleryCounter",
      "galleryDescription",
      "galleryImage",
      "galleryModal",
      "galleryNextBtn",
      "galleryPrevBtn",
      "galleryTitle",
      "galleryVideo",
      "galleryVideoSource",
      "landingMenuToggle",
      "landingNavLinks",
      "location",
      "policies"
    ],
    "scripts": [
      "../sharedJS/api-config.js?v=20261126-auth106",
      "../customerJS/landing.js?v=20261127-ui130",
      "../js/ai-chat.js?v=20261130-ui143e-qa149e-20261208-typebrowse",
      "../js/ai-chat-polish.js?v=20261126-ui96"
    ],
    "links": [
      "https://arvicseasideresort.com/favicon.ppm",
      "../favicon.svg",
      "https://arvicseasideresort.com/",
      "../sharedCSS/global.css",
      "../customerCSS/landing.css?v=20261130-ui132b",
      "../customerCSS/customer-manager-tone.css?v=20261119-ui22",
      "../sharedCSS/ai-recommendations.css",
      "../sharedCSS/ai-chat-layout.css?v=20261126-ui96",
      "../sharedCSS/ai-chat-airy.css?v=20261127-qa124-release-20261208-typebrowse",
      "../sharedCSS/ai-concierge-guide-ui48.css?v=20261127-qa124-release"
    ]
  }
};
const css=read("customerCSS/customer-compact-ui143e.css"),chat=read("js/ai-chat.js");
test("UI-143E all nine signed-in customer pages preserve IDs and original scripts and styles, public page stays isolated",()=>{
 for(const [n,b] of Object.entries(baseline)){
   const html=read("customerHTML/"+n+".html");
   assert.deepEqual([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]).sort(),b.ids,n);
   assert.deepEqual([...html.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(m=>m[1]),b.scripts,n);
   const links=[...html.matchAll(/<link\b[^>]*href="([^"]+)"/g)].map(m=>m[1]);
   if(n==="landing"){assert.deepEqual(links,b.links);assert.doesNotMatch(html,/data-customer-compact/);}
   else{assert.deepEqual(links,[...b.links,"../customerCSS/customer-compact-ui143e.css?v=20261130-ui143e",...(n==="booking"?["../customerCSS/booking-layout-ui149f.css?v=20261202-ui149f.3"]:[]),...(n==="index"?["../sharedCSS/dashboard-compact-ui152.css?v=20261205-ui152"]:[])],n);assert.match(html,new RegExp('data-customer-compact="'+n+'"'));}
 }
 const home=read("customerHTML/index.html");assert.doesNotMatch(home,/Relaxing visual theme|Mobile-friendly layout/);
 assert.doesNotMatch(home,/home-shortcuts-ui143e/);for(const target of ["rooms","resort-map","my-bookings","profile"]) assert.match(home,new RegExp('href="'+target+'\\.html"'));
});
test("UI-143E layout is screen-only and avoids map geometry, PayPal controls, AI widgets and hidden forms",()=>{
 assert.match(css,/@media screen/);assert.match(css,/min-height:44px/);assert.match(css,/font-size:16px/);
 assert.match(css,/grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
 assert.doesNotMatch(css,/@media print|\.map-marker\b|\.map-image-wrap\b|#paypal|\.ai-chat-|display:\s*none|visibility:\s*hidden|\[hidden\]/);
 let depth=0;for(const c of css.replace(/\/\*[\s\S]*?\*\//g,"")){if(c==="{")depth++;if(c==="}")depth--;assert.ok(depth>=0);}assert.equal(depth,0);
});
function greeting({publicPage=false,user={id:5,role:"customer",fullname:"Juan Dela Cruz"},session="customer:5",scope="customer:5",blocked=false}={}){
 const start=chat.indexOf("function customerAiGreeting("),end=chat.indexOf("function restoreChatHistory(",start);
 assert.ok(start>=0&&end>start);
 let reads=0;
 const result=vm.runInNewContext(chat.slice(start,end)+";customerAiGreeting()",{
  AI_IS_PUBLIC_LANDING:publicPage,AI_ACCOUNT_SCOPE:scope,
  localStorage:{getItem(){reads++;if(blocked||publicPage)throw Error("do not read");return JSON.stringify(user);}},
  window:{ArvicAccountSession:{tabInfo:()=>session?{identity:session}:null}}
 });
 return {result,reads};
}
test("UI-143E personalized greeting uses current first name only, never a stale identity or public profile",()=>{
 assert.equal(greeting().result,"Hello, Juan! Anong accommodation o booking details ang maitutulong ko sa inyo?");
 assert.match(greeting({user:{id:5,role:"customer",fullname:"  María Reyes "}}).result,/Hello, María!/);
 const fallback="Hello po! Anong accommodation o booking details ang maitutulong ko sa inyo?";
 for(const input of [{session:null},{session:"customer:9"},{scope:"customer:9"},{blocked:true},{user:{id:5,role:"manager",fullname:"Juan"}},{user:{id:5,role:"customer",fullname:"<script>"}},{user:null},{user:{id:5,role:"customer"}}])assert.equal(greeting(input).result,fallback);
 const guest=greeting({publicPage:true});assert.equal(guest.reads,0);assert.equal(guest.result,fallback);
 assert.match(chat,/AI_IS_PUBLIC_LANDING\s*\?\s*"Magandang araw po![\s\S]*?: customerAiGreeting\(\),\s*false/);
 assert.doesNotThrow(()=>new vm.Script(chat));
});
