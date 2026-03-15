import express from 'express'
import userRoutes from './routes/userRoutes.js'

const app = express()
const PORT = 3000

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Server is working')
})

app.use('/', userRoutes)

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
})
