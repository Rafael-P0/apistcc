import mysql from 'mysql2/promise';
import dotenv from 'dotenv'

dotenv.config();

const conection = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "tabelas"
})

export { conection }