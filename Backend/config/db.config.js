require('dotenv').config()
const { Sequelize } = require('sequelize')

const sequelizeConnection = new Sequelize('koder', 
                                           'jali',
                                           'password123',
                                           {
                                               host: '127.0.0.1',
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



