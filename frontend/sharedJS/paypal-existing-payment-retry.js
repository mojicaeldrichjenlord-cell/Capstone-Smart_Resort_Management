"use strict";
(function(root){
  // Repeating the same capture/status request after this specific lock response
  // does not initiate a fresh reservation/order. Other errors are never retried.
  const delays=[500,1000,1500,2000,3000,4000,5000,6000];
  const legacyBusy="A payment operation is already processing or checkout is busy. Review the existing payment before trying again.";
  function isBusy(response,data){
    return response?.status===409 && (data?.code==="PAYMENT_OPERATION_BUSY" || (!data?.code && data?.message===legacyBusy));
  }
  async function retryBusy(request,{parse=response=>response.json(),onBusy=()=>{},sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))}={}){
    for(let attempt=0;;attempt++){
      const response=await request();
      const data=await parse(response);
      if(!isBusy(response,data) || attempt>=delays.length)return {response,data};
      onBusy();
      await sleep(delays[attempt]);
    }
  }
  root.ArvicPayPalRetry=Object.freeze({isBusy,retryBusy});
})(typeof window!=="undefined"?window:globalThis);
