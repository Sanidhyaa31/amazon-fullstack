const cors = require('cors');
const express = require('express');
const db = require('./Config/db.config');
//import product , user and cart model for creating a table
const Cart=require('./Models/product.model');
const User=require('./Models/user.model');
const Product=require('./Models/cart.model');
//import user routes
const userroutes=require('./Routes/User.routes')

const app=express();

app.use(express.json());
app.use(cors());

app.use('/api',userroutes)

db.sync({force:false})
try{
    console.log('database syn successfull')
}
catch (error){
console.log('error')
}

app.listen(8000,()=>
console.log("server running a port number 8000")
)