const db= require('../Config/db.config');
const {DataTypes}= require('sequelize');
const User=require ('../Models/user.model');
const Product=require ('../Models/product.model');

const Cart =db.define('Cart', {
    quantity:{
         type:DataTypes.INTEGER,
         allowNULL:false,
         defaultValue:1
    }

})

//user maping with cart store a userid
User.hasMany(Cart,{ForeignKey:'userid'});
Cart.belongsTo(User,{ForeignKey:'userid'});

// product maping with cart to fetch a data of product
Product.hasMany(Cart,{ForeignKey:'productid'});
Cart.belongsTo(Product,{ForeignKey:'productid'});


module.exports=Cart