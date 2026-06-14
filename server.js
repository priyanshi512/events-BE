require("dotenv").config();
let bookingRoutes = require("./routes/bookingRoutes");
let express = require("express");
let cors = require("cors");

let app = express();
app.use(cors());
app.use(express.json());

app.use("/",bookingRoutes);

let PORT=process.env.PORT || 9000;
app.listen(PORT,()=>console.log("I am listening"));
