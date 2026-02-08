
const { loginServices,registerServices, forgetPasswordServices, resetPasswordServices } = require("../services/auth.services")
const { callService } = require("./callServices")



const loginController=async(req,res)=>{
    callService(loginServices,req,res)
   }
const registerController=async(req,res)=>{
    callService(registerServices,req,res)
   }
const forgetPasswordController=async(req,res)=>{
    callService(forgetPasswordServices,req,res)
   }
const resetPasswordController=async(req,res)=>{
    callService(resetPasswordServices,req,res)
   }
module.exports = {
    loginController,registerController,forgetPasswordController,resetPasswordController
}