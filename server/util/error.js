const suc = (res,data,status)=>{
    res.status(status).json({
        message : 'fetched the data successfully',
        data : data,
        status : true
    })
}
const fail = (res,e,status)=>{
    res.status(status).send(e)
}
module.exports = {suc,fail}