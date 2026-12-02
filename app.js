const express = require("express");
const pool = require("./config/database");
const app = express();
pool.query("SELECT NOW()", (err,result)=>{
    if(err){
        console.log("Databse connection failed: ", err.message);

    }
    else{
        console.log("Database connected successfully" );
        console.log(result.rows);
    }
});
const visitorRoutes = require("./routes/visitorRoutes");
const studentRouter = require("./routes/studentRoutes");
const { Query } = require("pg");
app.use(express.json());
app.use("/student",studentRouter)
app.use("/visitor", visitorRoutes);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});