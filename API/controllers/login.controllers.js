import { db_connect } from "../Utils/db.js";

export const login = async (req, res) => { 
    const sql = db_connect();
    const { username, password } = req.body;
    const text = "SELECT * FROM users WHERE username = $1";
    const values = [username];
    const result = await sql.query(text, values);
    console.log(result.rows[0]);
    if (result.rows[0].password === password) {
        res.status(200).json({isLogin:true, message:"Hi, successfully logged in", user:result.rows[0]});
    } else {
        res.status(404).json({isLogin:false, message:"Invalid credentials", user:{}});
    }
    //console.log(req.body);
    //res.send("Post login")
}