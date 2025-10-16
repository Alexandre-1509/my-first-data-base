import express from 'express';

const app = express()

const port = 4000
app.use(express.json)

app.listen(port, () => console.log(`O servidor está rodando na porta: ${port}`))


/*
username: allexandre;
password: YcxMSKD19LcDr4WG
*/