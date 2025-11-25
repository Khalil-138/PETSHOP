import api from "./api"

export const getDogs = async () => {
    const response = await api.get('/api/v1/dogs')

    if(response.status !== 200){
        return [] // throw new Error('')
    }

    return response.data.dogs
}

export const createDog = async (dog) => {
   const response = await api.post('/api/v1/dog', dog)

   return response
}

export const updateDog = async (id, dog) => {
    const response = await api.put(`/api/v1/dog/${id}`, dog)

    return response
}

export const deleteDog = async (id) => {
    const response = await api.delete(`/api/v1/dog/${id}`)

    return response
}