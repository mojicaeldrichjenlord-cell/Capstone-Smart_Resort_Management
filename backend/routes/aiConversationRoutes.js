"use strict";
const express=require("express");
const db=require("../config/db");
const {requireCustomerAuth}=require("../middleware/customerAuth");
const {requireFrontDeskAuth}=require("../middleware/frontDeskAuth");
const {requireManagerAuth}=require("../middleware/managerAuth");
const {requireAdminAuth}=require("../middleware/adminAuth");
const {aiRateGuard}=require("../middleware/aiRateLimit");
const {chatWithGemini}=require("../controllers/ai/geminiChatController");
const {createConversationService}=require("../services/aiConversationService");
const {createConversationHandlers}=require("../controllers/ai/aiConversationController");
const router=express.Router();
const h=createConversationHandlers(createConversationService(db.promise()),chatWithGemini,aiRateGuard.middleware);
router.use((_req,res,next)=>{res.set("Cache-Control","no-store");next();});
// Prefix selects a verifier, never grants authority by itself. Each existing
// signed-role middleware revalidates the current user account in the database.
function requireConversationStaff(req,res,next){
  const token=/^Bearer\s+(\S+)$/i.exec(String(req.get("authorization")||""))?.[1]||"";
  const prefix=token.split(".")[0];
  const selected={fd1:[requireFrontDeskAuth,"frontDeskUser"],mgr1:[requireManagerAuth,"managerUser"],adm1:[requireAdminAuth,"adminUser"]}[prefix];
  if(!Object.hasOwn({fd1:1,mgr1:1,adm1:1},prefix)||!selected)return res.status(403).json({success:false,message:"Front Desk, Manager or Admin account required."});
  return selected[0](req,res,()=>{req.conversationActor=req[selected[1]];next();});
}
function requireConversationResponder(req,res,next){
  return requireFrontDeskAuth(req,res,()=>{req.conversationActor=req.frontDeskUser;next();});
}
// Independent per-account limit for DB writes, including human messages and
// lifecycle actions. Does not spend AI quota. Bounded process-local buckets.
const buckets=new Map();
function writeLimit(req,res,next){
  const actor=req.customerUser||req.conversationActor;
  const key=actor?.role+":"+actor?.id,now=Date.now();
  for(const [k,b] of buckets)if(now>=b.end)buckets.delete(k);
  let b=buckets.get(key);
  if(!b){if(buckets.size>=5000)return res.status(503).json({success:false,message:"Chat is busy. Retry shortly."});b={end:now+60000,count:0};buckets.set(key,b);}
  if(++b.count>40)return res.status(429).json({success:false,code:"CONVERSATION_RATE_LIMIT",message:"Too many chat actions. Please wait a minute."});
  next();
}
router.get("/customer",requireCustomerAuth,h.customerList);
router.post("/customer/start",requireCustomerAuth,writeLimit,h.start);
router.get("/customer/:id/messages",requireCustomerAuth,h.customerMessages);
router.post("/customer/:id/message",requireCustomerAuth,writeLimit,h.send);
router.post("/customer/:id/mode",requireCustomerAuth,writeLimit,h.customerMode);
router.get("/staff",requireConversationStaff,h.staffList);
router.get("/staff/:id/messages",requireConversationStaff,h.staffMessages);
router.post("/staff/:id/mode",requireConversationResponder,writeLimit,h.staffMode);
router.post("/staff/:id/reply",requireConversationResponder,writeLimit,h.staffReply);
module.exports=router;
