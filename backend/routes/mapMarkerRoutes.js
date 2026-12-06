// API routes for map Marker Routes. Connects URLs to controllers and access checks.
// Note: Keep existing behavior unchanged when adding new features.
const express = require("express");
const router = express.Router();
const { requireAdminAuth } = require("../middleware/adminAuth");

const {
  getMarkers,
  createMarker,
  updateMarker,
  deleteMarker,
} = require("../controllers/shared/mapMarkerController");

const multer=require("multer");
const {MAX_MAP_BYTES}=require("../utils/resortMapValidation");
const {getLayout,getLayoutImage,uploadLayout,restoreLayout}=require("../controllers/shared/resortMapLayoutController");
const receiveMap=multer({storage:multer.memoryStorage(),limits:{fileSize:MAX_MAP_BYTES,files:1,fields:0,parts:2}}).single("image");
function mapUpload(req,res,next){
 receiveMap(req,res,error=>{
  if(error)return res.status(400).json({message:error.code==="LIMIT_FILE_SIZE"?"Map exceeds 3 MB.":"Choose one valid map image."});
  next();
 });
}
// Public metadata and image only. Signed Admin authorization precedes parsing.
router.get("/layout",getLayout);
router.get("/layout/image/:version",getLayoutImage);
router.post("/layout",requireAdminAuth,mapUpload,uploadLayout);
router.post("/layout/restore",requireAdminAuth,restoreLayout);

router.get("/", getMarkers);
router.post("/", requireAdminAuth, createMarker);
router.put("/:id", requireAdminAuth, updateMarker);
router.delete("/:id", requireAdminAuth, deleteMarker);

module.exports = router;
