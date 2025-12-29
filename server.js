const express = require('express')
const cors = require('cors')
const app = express()
require('dotenv').config()
const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())

app.get('/', (req, res) => {
  res.json({ message: 'Server is running!' })
})
app.use('/', require('./controller/diaryController'))

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})