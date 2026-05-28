import pool from "../config/db";

export const register = async() =>{
    const result = await pool.query();
    return result.rows[0];
};
