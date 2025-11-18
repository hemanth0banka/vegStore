const express = require('express');
const route = express.Router();
const control = require("../control/store.js")
route.get("/",control.getControl)
route.post("/",control.postControl)
route.put("/:id",control.putControl)
route.delete("/:id",control.deleteControl)
module.exports = route