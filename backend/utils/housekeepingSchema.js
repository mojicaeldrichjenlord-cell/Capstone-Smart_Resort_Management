"use strict";
// Verify the expression as well as the generated column type before allowing writes.
function isFlexibleActiveColumn(row){
 if(row?.name!=="active_accommodation_id"||!String(row.extra||"").toUpperCase().includes("STORED GENERATED")||row.nullable!=="YES")return false;
 const normalized=String(row.expr||"").toLowerCase().replace(/_utf8mb4|_utf8mb3|_utf8|_latin1/g,"").replace(/[`()\s]/g,"").replace(/!=/g,"<>");
 return normalized==="casewhenstatus<>'verified_ready'thenaccommodation_idelsenullend";
}
module.exports={isFlexibleActiveColumn};
