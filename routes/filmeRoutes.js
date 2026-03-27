const express = require('express');
const router = express.Router();
const filmeController = require('../controller/filmeController');

router.get('/', filmeController.getAllFilmes);
router.post('/', filmeController.createFilme);
router.put('/:id', filmeController.updateFilme);
router.delete('/:id', filmeController.deleteFilme); 

module.exports = router;