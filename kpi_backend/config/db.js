import { Pool } from "pg";

const pool = new Pool({
    user:"postgres",
    host:"localhost",
    database:"kpi_dashboard_db",
    password:"Divy#172@",
    port:5432
});

export default pool; 