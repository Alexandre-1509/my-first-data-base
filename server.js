import express from 'express';
import { PrismaClient } from '@prisma/client';

const app = express()
const prisma = new PrismaClient()
const port = 4000
app.use(express.json())

app.get('/usuarios', async (req, res) => {
    const allUsers = await prisma.user.findMany()

    res.status(200).json(allUsers)
})

app.post('/usuarios', async (req, res) => {

    const {name, surname, email, age} = req.body

    const user = await prisma.user.create({
        data: {
            name: name,
            surname: surname,
            email: email,
            age: age
        }
    })

    res.status(201).json(user)
})

app.put('/usuarios/:id', async (req, res) => {
    const {name, surname, email, age} = req.body

    const userUpdated = await prisma.user.update({
        where:{
            id: req.params.id
        },
        data: {
            name: name,
            surname: surname,
            email: email,
            age: age
        }
    })

    res.status(200).json(userUpdated)
})

app.delete('/usuarios/:id', async (req, res) => {
    const userDeleted = await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })

    res.status(200).json(userDeleted)
})

app.listen(port, () => console.log(`O servidor está rodando na porta: ${port}`))


/*
username: allexandre;
password: YcxMSKD19LcDr4WG
*/