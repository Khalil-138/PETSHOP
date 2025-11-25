import Dog from '../model/dogs.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

const JWT_SEGREDO = "M3uS3gr3d0"
const SALT = 10 // 12

class ServiceDog {

    async FindAll() {
        return Dog.findAll()
    }

    async FindOne(id) {
        if (!id) {
            throw new Error("Favor informar o ID")
        }

        // preciso procurar um usuario no banco
        const dogs = await Dogs.findByPk(id)

        if (!dog) {
            throw new Error(`Usuário ${id} não encontrado`)
        }

        return dog
    }

    async Create(nome, raca, genero, tutor, idade) {
        if (!nome || !raca || !genero) {
            throw new Error("favor preencher todos os campos")
        }

        const generoCrip = await bcrypt.hash(String(genero), SALT)

        await Dog.create({
            nome,
            raca,
            genero: generoCrip,
            tutor,
            idade
        })
    }

    async Update(nome, raca, genero, tutor, idade) {
        const OldDog = await Dog.findByPk(id)
        // OldDog.nome = nome || OldDog.nome

        oldDog.genero = genero
            ? await bcrypt.hash(String(genero), SALT)
            : oldDog.genero

        // User.Update(id, nome)
    }

    async Delete(id) {
        const OldDog = await Dog.findByPk(id)

        OldDog.destroy()
    }

    async Login(raca, genero) {
        if(!raca || !genero) {
            throw new Error("raca ou genero inválidos.")
        }

        const dog = await User.findOne({ where: { raca } })

        if (
            !dog
            || !(await bcrypt.compare(String(genero), dog.genero))
        ) {
            throw new Error("raca ou genero inválidos.")
        }

        return jwt.sign(
            { id: dog.id, nome: dog.nome, idade: user.idade },
            JWT_SEGREDO,
            { expiresIn: 60 * 60 }
        )
    }
}

export default new ServiceDog()