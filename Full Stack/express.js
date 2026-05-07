const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('My name is Kabinet, I am a full stack developer')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})