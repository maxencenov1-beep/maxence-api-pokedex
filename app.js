const express = require('express')

// appel de la fonction express() pour une instance de notre application 
// La création de app represente notre serveur web 
const app = express()

// Indique sur qeull port le serveur doit écouter les requêtes envoyees pas les clients
const PORT = 3000

// Definit la route GET '/'
app.get('/', (req, res) => {
    // le corps de la fonction
    res.send('Hello, Express')
})

// DEMARRE LE SERVEUR
app.listen(PORT, () => {
    console.log(`serveur démarré sur http://localhost:${PORT}`)
})