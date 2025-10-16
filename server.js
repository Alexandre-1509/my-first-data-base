import express from 'express';
import { PrismaClient } from '@prisma/client';

const app = express()
const prisma = new PrismaClient()
const port = 4000
app.use(express.json)

app.listen(port, () => console.log(`O servidor está rodando na porta: ${port}`))


/*
username: allexandre;
password: YcxMSKD19LcDr4WG
*/