//import pool from "../config/db.js";
//
//export const getAllKpis = async (req, res) => {
//  try {
//    const result = await pool.query('SELECT * FROM kpi_dashboard ORDER BY id ASC');
//    res.status(200).json(result.rows);
//  } catch (err) {
//    console.error(err.message);
//    res.status(500).json({ error: 'Server error' });
//  }
//};

import pool from './../config/db.js'

export const getAllKpis = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM kpi_dashboard');

    // transform DB data → same structure as your mock
    const formattedData = result.rows.map((row) => ({
      id: row.id,
      dept: row.dept,
      kpi: row.kpi,
      unit: row.unit,
      target: row.target,
      jan: row.jan,
      feb: row.feb,
      mar: row.mar,
      avg: row.ytd_avg,
      vsTgt: row.percent_vs_target,
      status: row.status
    }));

    res.json(formattedData);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: 'Database error',
      error: error.message
    });
  }
};