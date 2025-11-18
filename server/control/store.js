const service = require("../sevice/storeService.js")
const err = require("../util/error.js")
const getControl = async (req,res)=>{
    try{
        let a = await service.getService(req,res)
        err.suc(res,a,200)
    }
    catch(e)
    {
        err.fail(res,e,500)
    }
}
const postControl = async (req,res)=>{
    try{
        let a = await service.postService(req,res)
        err.suc(res,a,200)
    }
    catch(e)
    {
        err.fail(res,e,500)
    }
}
const putControl = async (req,res)=>{
    try{
        let a = await service.putService(req,res)
        err.suc(res,a,200)
    }
    catch(e)
    {
        err.fail(res,e,500)
    }
}
const deleteControl = async (req,res)=>{
    try{
        let a = await service.deleteService(req,res)
        err.suc(res,a,200)
    }
    catch(e)
    {
        err.fail(res,e,500)
    }
}
module.exports = {getControl,postControl,putControl,deleteControl}