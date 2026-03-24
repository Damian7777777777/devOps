var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.status(200).json([
    { id: 1, name: "Laptop", stock: -10, price: 15000 },
    { id: 2, name: "Mouse", stock: 0, price: 300 },
    { id: 3, name: "Teclado", stock: 15, price: 800 }
  ]);
});

module.exports = router;