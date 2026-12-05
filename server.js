import express from "express"
import 'dotenv/config'
import chatRoutes from "./routes/chatRoutes.js"; 
import path from "path";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(path.resolve("index.html"));
});

app.use('/api/v1/chat', chatRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

