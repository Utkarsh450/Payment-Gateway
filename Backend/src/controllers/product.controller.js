const productModel = require("../models/product.model");

async function createProduct(req, res, next){
    const { image, title, description, price: {amount, currency}, category } = req.body;

    try{
        const product = await productModel.create({
            image, title, description, price: {amount, currency }, category
        })

        return res.status(201).json({
            message: "Product created success",
            product
        })
    }catch(err){
        console.log(err);
        
    }
}

async function getItem(req,res){
    try{
        const product = await productModel.findOne()
        return res.status(200).json({
            product
        })
    }catch(err){
        return res.status(404).json({
            err
        })
    }
}


module.exports = { createProduct, getItem}