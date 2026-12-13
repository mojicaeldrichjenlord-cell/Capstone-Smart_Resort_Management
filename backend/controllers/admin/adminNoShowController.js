"use strict";
// Legacy URL kept for compatibility, but all No-Show mutations use the same
// staff cancellation transaction, audit, schedule, and explicit confirmation.
const { cancelBeforeCheckIn } = require("../frontdesk/frontdeskCancellationController");
async function markReservationNoShow(req,res) {
  const adminId=Number(req.adminUser?.id);
  if(!Number.isSafeInteger(adminId)||adminId<=0)
    return res.status(403).json({success:false,message:"Administrator authorization required."});
  req.body={...req.body,reason:"Guest no-show"};
  return cancelBeforeCheckIn(req,res);
}
module.exports={markReservationNoShow};
