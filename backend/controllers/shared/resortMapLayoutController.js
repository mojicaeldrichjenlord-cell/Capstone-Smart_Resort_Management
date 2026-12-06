"use strict";
const db=require("../../config/db");
const {validateMapImage,parseVersion}=require("../../utils/resortMapValidation");
const unavailable={ready:false,version:0,custom:false,canRestore:false};
const missing=e=>e.code==="ER_NO_SUCH_TABLE"||e.code==="ER_BAD_FIELD_ERROR";
const query=(sql,params=[])=>db.promise().query(sql,params);
function meta(row){return {ready:true,version:Number(row.version),custom:Boolean(row.current_mime),canRestore:Boolean(Number(row.previous_available))};}
async function getLayout(req,res){
 res.set("Cache-Control","no-store");
 try{
  const [rows]=await query("SELECT version,current_mime,previous_available FROM resort_map_layout WHERE id=1");
  return res.json(rows.length?meta(rows[0]):unavailable);
 }catch(e){
  if(missing(e))return res.json(unavailable);
  return res.status(503).json({message:"Map layout is temporarily unavailable."});
 }
}
async function getLayoutImage(req,res){
 res.set("Cache-Control","no-store");
 const version=parseVersion(req.params.version);
 if(version===null)return res.status(400).end();
 try{
  const [rows]=await query("SELECT current_mime,current_data FROM resort_map_layout WHERE id=1 AND version=?",[version]);
  const row=rows[0];
  if(!row?.current_data||!["image/jpeg","image/png","image/webp"].includes(row.current_mime))return res.status(404).end();
  res.set({"Content-Type":row.current_mime,"X-Content-Type-Options":"nosniff"});
  return res.send(row.current_data);
 }catch(e){return res.status(503).end();}
}
async function writeLayout(req,res,restore){
 res.set("Cache-Control","no-store");
 const version=parseVersion(req.get("X-Map-Version"));
 if(version===null)return res.status(400).json({message:"Refresh the map editor before saving."});
 let result;
 try{
  if(restore){
   // Restore consumes the one previous image. NULL means the bundled map.
   [result]=await query("UPDATE resort_map_layout SET current_mime=previous_mime,current_data=previous_data,previous_mime=NULL,previous_data=NULL,previous_available=0,version=version+1 WHERE id=1 AND version=? AND previous_available=1",[version]);
  }else{
   const file=req.file;
   const image=validateMapImage(file?.buffer);
   if(!image)return res.status(415).json({message:"Choose a valid JPG, PNG or WebP map, 100–6000 pixels per side, up to 18 megapixels and 3 MB."});
   // MySQL single-table assignments run left-to-right; copy current first.
   [result]=await query("UPDATE resort_map_layout SET previous_mime=current_mime,previous_data=current_data,previous_available=1,current_mime=?,current_data=?,version=version+1 WHERE id=1 AND version=?",[image.mime,file.buffer,version]);
  }
  if(result.affectedRows!==1)return res.status(409).json({message:"The map changed or no previous layout is available. Refresh before retrying."});
  return res.json({success:true,version:version+1});
 }catch(e){
  if(missing(e))return res.status(503).json({message:"Map storage is not initialized. Apply the approved resort map migration first."});
  console.error("Resort map update failed:",e.code||e.message);
  return res.status(503).json({message:"Could not update the map. Refresh to verify the current layout before retrying."});
 }
}
const uploadLayout=(req,res)=>writeLayout(req,res,false);
const restoreLayout=(req,res)=>writeLayout(req,res,true);
module.exports={getLayout,getLayoutImage,uploadLayout,restoreLayout};
