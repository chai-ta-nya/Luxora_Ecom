let express = require("express");
let mongoose = require("mongoose");
let cors = require("cors");
let bodyParser = require("body-parser");
const route = require("./routes/routes");
mongoose.connect("mongodb://127.0.0.1:27017/ecom1").then(() => {
  console.log("ok");
});
let app = express();
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use("/pimgs", express.static("./prodimgs"));
app.use("/", route);
app.listen(5001);
