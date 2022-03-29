require('dotenv').config()
const { Sequelize } = require('sequelize')

const sequelizeConnection = new Sequelize('koder', 
                                           'jali',
                                           'password123',
                                           {
                                               host: '129.232.211.166',
                                               port: '5432',
                                               dialect: 'postgres'
                                           })


try {
    sequelizeConnection.authenticate();
    console.log('Connection has been established successfully.');
} catch (error) {
    console.error('Unable to connect to the database:', error);
}

module.exports = sequelizeConnection



