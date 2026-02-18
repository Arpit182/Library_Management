const express = require("express");
const app = express();
const main = require("./config/database");
const User = require("./models/User");
const Book = require("./models/Book");
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");

app.use(express.json());
app.use("/api/auth", authRoutes);

app.use("/api/books", bookRoutes);


main()
.then(async ()=>{
    console.log("Connected to DB")
    app.listen(process.env.PORT, ()=>{
        console.log("Listening at port 3000");
    })
})
.catch((err)=>console.log(err));




