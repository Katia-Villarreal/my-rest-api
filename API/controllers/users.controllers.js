import { db_connect } from "../Utils/db.js";

export const getUsers = async (req, res) => { 
    const sql = db_connect();
    const text = "SELECT * FROM users";
    const result = await sql.query(text);
    //console.log(result.rows[0]);
    res.json(result.rows);
    //console.log(req.body);
}

export const getUser = async (req, res) => {
    const sql = db_connect();
    const text = "SELECT * FROM users WHERE  user_id = $1";
    const values = [req.params.id];
    const result = await sql.query(text, values);
    console.log(result.rows[0]);
    res.json(result.rows[0]);
}
export const PostUser = async (req, res) => {
    const sql = db_connect();
    const {username, first_name, last_name, birthdate, password, email} = req.body;
    const text = "INSERT INTO users(username, first_name, last_name, birthdate, password, email) VALUES($1, $2, $3, $4, $5, $6)";
    const values = [username, first_name, last_name, birthdate, password, email];
    const result = await sql.query(text, values);
    res.json(result);
} 
export const PutUser = async (req, res) => {
    const sql = db_connect();
    const id = req.params.id;
    const {username, first_name, last_name, birthdate, password, email} = req.body;
    const text = "UPDATE users SET username = $1, first_name = $2, last_name = $3, birthdate = $4, password = $5, email = $6 WHERE user_id = $7";
    const values = [username, first_name, last_name, birthdate, password, email, id];
    const result = await sql.query(text, values);
    res.json(result);
}
export const DeleteUser = async (req, res) => {
    const sql = db_connect();
    const id = req.params.id;
    const text = "DELETE FROM users WHERE user_id = $1";
    const values = [id];
    const result = await sql.query(text, values);
    res.json(result);
}
