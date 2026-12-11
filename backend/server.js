import express from 'express'

const app = express()

app.get('/api/health', (req, res) => {
    res.json({ok: true})
})

app.listen(3030, () => {
    console.log('Backend running at http://localhost:3030')
})