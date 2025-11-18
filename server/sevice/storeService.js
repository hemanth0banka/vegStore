const store = require('../model/store.js')
const getService = async (res,req)=>{
    try{
        let result = await store.findAll()
        return result
    }catch(e)
    {
        throw e
    }
}
const postService = async (req,res)=>{
    try{
        let {name,price,quantity} = req.body
        let result = await store.create({name : name,price :price,quantity : quantity})
        return result
    }catch(e)
    {
        throw e
    }
}
const putService = async (req,res)=>{
    try{
        let {id} = req.params
        let {quantity} = req.body
        let r = await store.findByPk(id)
        if(!r) throw new Error("item not found")
        r.quantity = quantity
        await r.save()
        return r
    }catch(e){
        throw e
    }
}
const deleteService = async (req,res)=>{
    try{
        let {id} = req.params
        let r = await store.destroy({
            where :{id : id}
        })
        if(!r) throw new Error("item not found")
        return r
    }catch(e){
        throw e
    }
}
module.exports = {getService,postService,putService,deleteService}