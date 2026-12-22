"use strict";
// Current online payment workflow. No payable total is calculated in AI chat.
const paymentOptions=Object.freeze({
  "english": "Choose a 50% accommodation downpayment or 100% full payment (accommodation + estimated initial entrance) via PayPal only. With 50%, the remaining 50% is paid in cash at Front Desk and entrance is paid onsite. With 100%, only onsite adjustments or additional charges may remain. Successful PayPal capture automatically confirms the booking; no payment proof upload is required.",
  "taglish": "Puwedeng 50% accommodation downpayment o 100% full payment (accommodation + estimated initial entrance) via PayPal only. Sa 50% option, cash sa Front Desk ang remaining 50% at onsite ang entrance. Sa 100% option, onsite adjustments o other charges na lang kung meron. Automatic ang confirmation kapag successful ang payment capture; walang payment proof upload.",
  "tagalog": "Pumili po ng 50% na paunang bayad sa accommodation o 100% na buong bayad (accommodation + tinatayang unang entrance fee) sa PayPal lamang. Sa 50% option, cash sa Front Desk ang natitirang 50% at entrance onsite. Sa 100%, mga onsite adjustment o karagdagang singil na lang kung mayroon. Awtomatikong kumpirmado matapos ang matagumpay na payment capture; walang payment proof upload.",
  "bisaya": "Pili og 50% accommodation downpayment o 100% full payment (accommodation + estimated initial entrance) pinaagi sa PayPal ra. Sa 50%, cash sa Front Desk ang nahibiling 50% ug bayran onsite ang entrance. Sa 100%, onsite adjustments o dugang charges lang kung naa. Automatic ang confirmation human sa successful capture; walay payment proof upload.",
  "spanish": "Elija un anticipo del 50 % del alojamiento o el pago del 100 % (alojamiento más entrada inicial estimada), solo por PayPal. Con el 50 %, pague el saldo en efectivo en recepción y la entrada en el resort. Con el 100 %, solo quedan posibles ajustes y cargos adicionales. La captura exitosa confirma la reserva; no se requiere comprobante.",
  "mandarin": "仅通过 PayPal 支付，可选择住宿费用的50%订金或100%全额付款（住宿加预估首次入场费）。选择50%时，余款在前台付现金，入场费现场缴纳；选择100%时，仅需结算可能的现场调整或额外费用。成功扣款后自动确认，无需上传付款凭证。"
});
const fullNote=Object.freeze({
  "english": "The 100% online option pays full accommodation plus estimated initial entrance via PayPal; the remaining balance and separate entrance arrangements above apply only to the 50% downpayment option.",
  "taglish": "May 100% online option din po: buong accommodation + estimated initial entrance via PayPal. Yung remaining balance at entrance na onsite ay para sa 50% downpayment option lamang.",
  "tagalog": "May 100% online payment din po: buong accommodation at tinatayang unang entrance fee via PayPal. Para lamang sa 50% option ang natitirang accommodation balance at entrance na onsite.",
  "bisaya": "Pwede usab ang 100% online payment (accommodation ug estimated initial entrance) pinaagi sa PayPal. Ang nahibiling balance ug entrance onsite para ra sa 50% downpayment option.",
  "spanish": "También se ofrece el pago en línea del 100 % (alojamiento más entrada inicial estimada) por PayPal. El saldo y la entrada por separado corresponden al anticipo del 50 %.",
  "mandarin": "也可通过PayPal全额支付（100%住宿费及预估首次入场费）；上述现场余款及入场费安排仅适用于50%订金选项。"
});
const entrancePayment=Object.freeze({
  "english": "Entrance fees are separate from accommodation. With the 50% downpayment they are paid onsite; 100% online payment includes the estimated initial entrance. Front Desk finalizes actual guests and any onsite adjustments.",
  "taglish": "Separate po ang entrance fee sa accommodation. Sa 50% downpayment, onsite po ito; sa 100% online payment, kasama ang estimated initial entrance. Front Desk ang magfi-finalize ng actual guests at onsite adjustments.",
  "tagalog": "Hiwalay po ang entrance fee sa accommodation. Sa 50% na paunang bayad, sa resort ito babayaran; sa 100% online payment, kasama ang tinatayang unang entrance fee. Sa Front Desk ang final adjustments.",
  "bisaya": "Lahi ang entrance fee sa accommodation. Sa 50% downpayment, onsite bayran; sa 100% online payment, apil ang estimated initial entrance. Front Desk ang mag-finalize sa guest adjustments.",
  "spanish": "La entrada es independiente del alojamiento. Con el anticipo del 50 %, se paga en el resort; el pago del 100 % incluye la entrada inicial estimada. Recepción confirma los ajustes.",
  "mandarin": "入场费与住宿费用分开。50%订金选项在现场支付入场费；100%全额付款包含预估首次入场费，前台确认实际人数及调整。"
});
const localized=(map,language)=>map[language]||map.english;
module.exports={onlinePaymentOptions:language=>localized(paymentOptions,language),fullPaymentNote:language=>localized(fullNote,language),entrancePaymentNote:language=>localized(entrancePayment,language)};
