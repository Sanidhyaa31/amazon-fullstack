const db = require('../Config/db.config');
const {DataTypes} = require('sequelize');

const User = db.define('User',{

    name:{
        type:DataTypes.STRING,
        allowNULL:false
    },
    
    email:{
        type:DataTypes.STRING,
        allowNULL:false,
        unique:true
    },

     password:{
        type:DataTypes.STRING,
        allowNULL:false
    },

     phone:{
        type:DataTypes.STRING,
        allowNULL:false
    }
})

User.sync({force:false})
try{
    console.log('user table sync successfull')
}

catch(error){
    console.log('error',err)
}

module.exports=User