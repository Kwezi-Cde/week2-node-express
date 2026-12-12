//Load env vars from .env file
require("dotenv").config();

const express = require();
const app = express();
app.use(express.json());

app.get("/", (req, res) => res.send('<h1>My Week 2 API!</h1>'));

app.post("/register", (req, res) =>{
    const {name, email} = req.body;
    if(!name || !email) return res.status(400).json({error: 'Missing data'});
    
    //Simulate Database save
    res.status(201).json({message: 'Hello: ${name} (${email})'});
});

app.get("/user/:id", (req, res) =>{
    res.json({id: req.params.id, name: 'Kwezi'});
});

//Dynamic port: falls back to 3000 if PORT env var not set
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('API live on port ${PORT}'));