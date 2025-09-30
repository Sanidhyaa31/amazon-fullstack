const User = require('../Models/user.model')
//npm i jsonwebtoken & import jsonwebtoken
const jwt = require('jsonwebtoken')
require('dotenv').config();

//token genererate function
const generateToken=(response)=>{
return jwt.sign({id:response.id},
process.env.JWT_SECRET,{
expiresIn:process.env.JWT_EXPIRES_IN
}
);

};


//insert a data in user table (registration from)
const create = async(req,res)=>{
    try{
    //check email present in database or not
  const email =req.body.email;
  const check=await User.findOne({where:{email}})
  
  if (check)
    return res.status(400).json({
message:'email already register pls login'
})

//if email not present in database then create an account
const response = await User.create(req.body);

//generate a token and aasign a token in each and every
// new envtry in data
const token=generateToken(response);

res.status (200).json({success:"successfull", data:response,token})
}
catch (error){
    res.status(500).json("error",error)
}
}

//login condition check email and password
const login=async(req,res)=>{
try{
//check email present in database or not
const email=req.email
const check = await User.findOne({where:{email}})
if (!check)
    return res.status(400).json({
   message:'email not found pls register now'
  })

//password check karna ki database mei present password 
//match kar rha h ki nhi user & enter password se

if(check.password!==req.body.password){
 return res.status(400).json({
    message:'invalid password'
 })

}
 //generate a token 
 const token=generateToken(check);

res.status(200).json({success:"successfull", data:check,token});
}

 catch (error){
    res.status(500).json({ message:'ertyui', error:error});
 }
}


module.exports={create,login}