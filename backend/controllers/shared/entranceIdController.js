"use strict";
const multer=require("multer");
const {recognizeIdPair,MAX_ID_IMAGE_BYTES,publicIdDiagnostic}=require("../../services/entranceIdOcr");
const {secret,MAX_CLAIMS,readClaimList,issueClaim,assertDistinctClaims,claimError}=require("../../utils/entranceIdClaims");

// Memory-only upload: authorization is run first by the booking router.
const receiveImages=multer({storage:multer.memoryStorage(),limits:{
  files:2,fileSize:MAX_ID_IMAGE_BYTES,fields:3,fieldSize:160000,parts:6
}}).fields([{name:"front",maxCount:1},{name:"back",maxCount:1}]);
function wipeFiles(req){
  for(const files of Object.values(req.files||{}))for(const f of files)if(Buffer.isBuffer(f.buffer))f.buffer.fill(0);
  delete req.files;
}
function uploadEntranceId(req,res,next){
  receiveImages(req,res,error=>{
    if(!error)return next();
    wipeFiles(req);
    return res.status(400).json({message:"Upload one front and one back JPG or PNG photo, up to 3 MB each."});
  });
}
const windows=new Map();
function limitEntranceIdScans(req,res,next){
  const user=Number(req.customerUser?.id);
  if(!Number.isSafeInteger(user)||user<=0)return res.status(401).json({message:"Please log in to scan an ID."});
  const now=Date.now();
  for(const [id,w] of windows)if(now>=w.ends)windows.delete(id);
  let w=windows.get(user);
  if(!w){if(windows.size>=10000)return res.status(503).json({message:"ID scanner is busy. Try again later."});
    w={ends:now+60000,count:0};windows.set(user,w);}
  if(++w.count>8)return res.status(429).json({message:"Please wait a minute before scanning another ID."});
  return next();
}
function createRecognitionHandler(recognizer=recognizeIdPair){
  return async(req,res)=>{
    try{
      const userId=Number(req.customerUser?.id);
      if(!Number.isSafeInteger(userId)||userId<=0)throw claimError("Please log in to scan an ID.",401);
      if(req.body?.payment_type!=="full"||req.body?.consent!=="true")
        throw claimError("Choose 100% payment and consent to local ID processing first.");
      const key=secret();
      let tokens=[];
      try{tokens=JSON.parse(req.body?.existing_claims||"[]");}catch{throw claimError("Invalid existing discount claims.");}
      const existing=readClaimList(tokens,userId,undefined,key);
      if(existing.length>=MAX_CLAIMS)throw claimError("Maximum online discount claims reached.");
      const front=req.files?.front?.[0]?.buffer,back=req.files?.back?.[0]?.buffer;
      const identity=await recognizer(front,back,key);
      assertDistinctClaims([identity],existing);
      const issued=issueClaim(identity,userId,undefined,key);
      // Only a signed opaque claim and its category are returned, never OCR text.
      return res.status(200).json({message:"ID details recognized. Authenticity is not verified.",
        claim_token:issued.token,discount_type:identity.kind,expires_at:issued.claim.exp*1000});
    }catch(error){
      const safe=Number.isInteger(error?.status)&&[400,401,409,429,503].includes(error.status);
      return res.status(safe?error.status:503).json({message:safe?error.message:"ID recognition is temporarily unavailable. You may proceed without an online discount.",...(safe?publicIdDiagnostic(error):{})});
    }finally{wipeFiles(req);}
  };
}
module.exports={uploadEntranceId,limitEntranceIdScans,recognizeEntranceId:createRecognitionHandler(),createRecognitionHandler};
