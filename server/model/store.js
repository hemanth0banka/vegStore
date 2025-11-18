const {DataTypes} = require('sequelize')
const sequelize = require('../util/db.js')
const data = sequelize.define('store',{
    id : {
        type : DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey : true
    },
    name : {
        type : DataTypes.STRING,
        allowNull : false,
    },
    price : {
        type : DataTypes.INTEGER,
        allowNull : false
    },
    quantity : {
        type : DataTypes.INTEGER,
        allowNUll : false
    }
})
module.exports = data