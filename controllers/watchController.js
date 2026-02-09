const Watch = require("../models/Watch");
exports.getAllWatchs = async (req,res)=>{
    try{
        const watchs = await Watch.find();
        res.status(200).json(watchs);
    }catch(err){
        return res.status(500).json({"message":"internal server error"})
    }
}
