const express = require("express");
const cors = require("cors");
const path = require("path");
const connectionDB = require("./connection.js");

require("dotenv").config();
const app = express();
const port = 8000;
const MONGO_URI =
  "mongodb+srv://ungdf:1010@ungdf.ftopg4n.mongodb.net/?appName=Ungdf";

const corsOptions = {
  origin: ["http://localhost:3000"],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: "Content-Type, Authorization",
  credentials: true,
  exposedHeaders: "*",
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "client/build")));

app.use("/api/user", require("./routes/user"));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "client/build", "index.html"));
});

const DBConnection = async () => {
  try {
    await connectionDB(MONGO_URI);

    app.listen(port, "0.0.0.0", () => {
      console.log(`server is running on port, ${port}`);
    });
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

DBConnection();
