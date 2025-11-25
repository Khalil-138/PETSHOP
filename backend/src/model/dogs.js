import database from "../config/database.js"
//(nome, raca, genero, ativo, idade
class Dog {
    constructor() {
        this.model = database.db.define('dogs', {
            id: {
                type: database.db.Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            nome: {
                type: database.db.Sequelize.STRING
            },
            raca: {
                type: database.db.Sequelize.STRING
            },
            genero: {
                type: database.db.Sequelize.STRING
            },
            ativo: {
                type: database.db.Sequelize.BOOLEAN
            },
            tutor: {
                type: database.db.Sequelize.STRING
            },
            idade: {
                // recomendo usar ENUM
                type: database.db.Sequelize.INTEGER
            }
        })
    }
}

export default new Dog().model