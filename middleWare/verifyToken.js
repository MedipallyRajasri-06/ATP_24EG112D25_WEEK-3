import jwt from 'jsonwebtoken'
const {verify}=jwt


export function verifyToken(req,res,next){
    //token verification logic
    const token=req.cookies?.token;
    //if the req from unauthorised user
    if(!token){
        return res.ststus(401).json({message:"please login"})
    }
    try{
    //if token is existed
  const decodedToken = verify(token,'abcd')
  console.log(decodedToken)

  //attach decoded user to req
  req.user=decodedToken
  

  next()
    }
    catch(err){
       res.status(401).json({message:"session expired,so please login  "})
    }

    
}
