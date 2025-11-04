const passUserToView = (req,res,next) => {
    res.locals.user =req.session.user ? req.session.user :null
    next() //mean go tom next instruction whatever is this
}
module.exports = passUserToView