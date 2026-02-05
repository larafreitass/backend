import express from 'express'

const app = express()
const PORT = 3333

app.get('/', (req, res) => {
  res.json({ message: 'Estou utilizando IA' })
})

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`)
})
