const db= require('../Config/db.config');
const {DataTypes}=require('sequelize');

const Product =db.define('Product',{

    name:{
        type:DataTypes.STRING,  
        allowNULL:false
    },
    
    tittle:{
        type:DataTypes.STRING,
        allowNULL:false,
        unique:true
    },

    description:{
        type:DataTypes.STRING,
        allowNULL:false
    },

     price:{
        type:DataTypes.INTEGER,
        allowNULL:false
    },

  discount:{
        type:DataTypes.INTEGER,
        allowNULL:false
    },

  stock:{
        type:DataTypes.INTEGER,
        allowNULL:false
    },

     image:{
        type:DataTypes.STRING,
        allowNULL:false
    },

    category:{
 type:DataTypes.STRING,
        allowNULL:false
    }
    
})

Product.sync({force:false})
try{
    console.log('product table sync successfull')
}

catch(error){
    console.log('error',err)
}

module.exports=Product
