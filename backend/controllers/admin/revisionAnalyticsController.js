"use strict";
const db = require("../../config/db");
const { reportPeriod, readOperations, readFinance } = require("../../utils/revisionReportAnalytics");

// Both routes are signed and role-guarded before reaching these handlers.
// Each section is independent so a missing migration never masquerades as 0.
function handler(admin) {
  return async (req, res) => {
    const period = reportPeriod(req.query?.from, req.query?.to);
    if (!period) return res.status(400).json({ success: false, message: "Select valid dates, up to 366 days." });
    const pool = db.promise();
    const data = { success: true, period: { from: period.from, to: period.to, days: period.days }, operations: null };
    try { data.operations = await readOperations(pool, period); }
    catch (error) { console.error("Operational analytics unavailable:", error.code || error.name); }
    if (admin) {
      data.finance = null;
      try { data.finance = await readFinance(pool, period); }
      catch (error) { console.error("Financial analytics unavailable:", error.code || error.name); }
    }
    return res.json(data);
  };
}
exports.getAdminRevisionAnalytics = handler(true);
exports.getManagerRevisionAnalytics = handler(false);
