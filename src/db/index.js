import { Pool } from "pg";
const db=new Pool({
    connectionString:"postgres://fazliddin:1421@localhost:5432/n23"
});

db.on("error",(err)=>{
    console.log('Error databasaga ulanishda xatolik yuz berdi',err);
});
export default db;
