import postgres from "postgres";

const sql = postgres({
  host: "localhost",
  port: 5432,
  database: "todo_db",     
  username: "postgres",    
  password: "janu"    
});

export default sql;