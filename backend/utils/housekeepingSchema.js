"use strict";
// MySQL can render the same generation expression with backticks or ANSI_QUOTES.
// Compare the exact token sequence, not the server's choice of identifier quoting.
// Some MySQL metadata returns escaped literal delimiters (observed on the
// restored testing database). Accept that exact representation only.
// Keep the literal intact: a different status value or extra expression must fail.
function isFlexibleActiveColumn(row){
 if(row?.name!=="active_accommodation_id"||String(row.extra||"").trim().toUpperCase()!=="STORED GENERATED"||String(row.nullable||"").trim().toUpperCase()!=="YES")return false;
 const expr=String(row.expr||"");
 const lexer=/\s+|[()]|(?:_utf8mb4|_utf8mb3|_utf8|_latin1)?(?:'verified_ready'|\\'verified_ready\\')|`(?:status|accommodation_id)`|"(?:status|accommodation_id)"|<>|!=|[A-Za-z_][A-Za-z0-9_]*/igy;
 const tokens=[];
 let offset=0;
 while(offset<expr.length){
  lexer.lastIndex=offset;
  const match=lexer.exec(expr);
  if(!match)return false;
  const raw=match[0];offset=lexer.lastIndex;
  if(/^\s+$|^[()]$/.test(raw))continue;
  if(raw.includes("'")){
   if(!/^(?:_utf8mb4|_utf8mb3|_utf8|_latin1)?(?:'verified_ready'|\\'verified_ready\\')$/.test(raw))return false;
   tokens.push("'verified_ready'");
  }else if(raw==="!=")tokens.push("<>");
  else tokens.push(raw.toLowerCase().replace(/^[`"]|[`"]$/g,""));
 }
 return tokens.join(" ")==="case when status <> 'verified_ready' then accommodation_id else null end";
}
module.exports={isFlexibleActiveColumn};
