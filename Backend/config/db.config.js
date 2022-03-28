require('dotenv').config()
const { Sequelize } = require('sequelize')

const sequelizeConnection = new Sequelize('koder', 
                                           'postgres',
                                           'Andrica1@postgres',
                                           {
                                               host: 'localhost',
                                               port: '5432',
                                               dialect: 'postgres'
                                           })

module.exports = sequelizeConnection