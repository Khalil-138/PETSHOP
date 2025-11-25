import ServiceDog from '../service/dogs.js'

class ControllerDog {
    
    async FindAll(_, res) {
        try {
            const dogs = await ServiceDog.FindAll()
            res.status(200).send({ dogs })
        } catch (error) {
            res.status(500).send({ error: error.message })
        }
    }
    
    async FindOne(req, res) {
        try {
            const id = req.params.id || req.headers?.user?.id

            const user = await ServiceDog.FindOne(id)
            res.status(200).send({ dog })
        } catch (error) {
            res.status(500).send({ error: error.message })
        }
    }

    async Create(req, res) {
        try {
            const loggedDog = req.headers?.dog
            let permissao = 1
            if(loggedDog && loggedDog.permissao === 0){
                permissao = req.body.permissao
            }
            const { nome, email, senha, ativo } = req.body
            await ServiceDog.Create(nome, email, senha, ativo, permissao)
            res.status(201).send()
        } catch (error) {
            res.status(500).send({ error: error.message })
        }
    }
    
    Update(req, res) {
        try {
            const id = req.params.id || req.headers?.dog?.id
            const nome = req.body.nome
            ServiceDog.Update(id, nome)
            res.status(200).send()
        } catch (error) {
            res.status(500).send({ error: error.message })
        }
    }
    
    async Delete(req, res) {
        try {
            const id = req.params.id || req.headers?.dog?.id
            await ServiceDog.Delete(id)
            res.status(204).send()
        } catch (error) {
            res.status(500).send({ error: error.message })
        }
    }

    async Login(req, res) {
        try {
            const { email, senha } = req.body

            const token = await ServiceDog.Login(email, senha)

            res.status(200).send({ token })
        } catch (error) {
            res.status(500).send({ error: error.message })
        }
    }

}
export default new ControllerDog()