const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    const rotas = {
        receitasapi: '/',
        receitas: '/receitas',
    }
    res.json(rotas);
});

const receitasRouter = require('./controllers/receitas');

router.get('/receitas', receitasRouter.getAll);
router.post('/receitas', receitasRouter.post);
router.get('/receitas/:id', receitasRouter.getById);
router.put('/receitas/:id', receitasRouter.updateById);
router.delete('/receitas/:id', receitasRouter.deleteById);

module.exports = router;