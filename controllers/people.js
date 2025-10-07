const express = require('express');
const router = express.Router();


//protect our routes
router.use((req, res, next) => {
     if(req.session.loggedIn){
        next();
    } else {
        res.redirect('/user/login')
    }
})

router.get('/', (req, res) => {
  
    res.render('people/index.ejs')
})


module.exports = router;