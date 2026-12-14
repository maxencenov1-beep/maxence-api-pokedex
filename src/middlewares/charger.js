const pokemons = require('../data/pokemons')

const chargerpokemon = (req, res, next) => {
    const pokemon = pokemons.find(p => p.id === req.id)

    if (!pokemon) {
        return res.status(404).json({ error: 'Pokemon introuvable' })
    }
    req.pokemon = pokemon
    next()
}

module.exports = {chargerpokemon}