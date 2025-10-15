//controllers folders holds all routes. in serverjs, we only have 1 route which is the '/' route and that was put in there as an examples

const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/user');
const router = express.Router(); //Router is a method from express which only handles our routes

//create a route the signs the user up
router.post('/signup', async (req, res) => {
    try {
        console.log(req.body)
        /*{
            "username": "david",
            "password": "password"
            }
        */
        req.body.password = await bcrypt.hash(req.body.password, await bcrypt.genSalt(10)); //there will a JSON property of password and we are going to encrypt it
        /*
            "username": "david",
            "password": "akljdhakljdhtalwkejalkte"
        */
        await User.create(req.body) //create the user in the DB using the encrypted password
        res.redirect('/user/login'); //after the user is created in the db redirect to the the /user/login page

    } catch (e) {
        console.error(e)
        res.send('there was an error');
    }
})


//create a route for the session (anyone logged in)
router.post('/login', async (req, res) => {
    const user = await User.findOne({ username: req.body.username });

    //case where the username entered does not exist in the DB
    if (!user) {
        res.send('user doesnt exist')
    } else {
        //compare the password that was entered on the Form (req.body.password) 
        //to the password that is save in the DB
        const passmatches = bcrypt.compareSync(req.body.password, user.password);
        // if there is a match the variable: passmatches
        if (passmatches) {
            console.log(req.session)
            req.session.username = req.body.username;
            req.session.loggedIn = true;
            res.redirect('/people');


        } else {
            //the password does not match
            res.send('wrong password')
        }
    }

})

// this is the route to RENDER the signup EJS
router.get('/signup', (req, res) => {
    res.render('users/signup.ejs');
});

// this is the route to RENDER the login EJS
router.get('/login', (req, res) => {
    res.render('users/login.ejs');
});


//this is the route that logs the user out
router.get('/logout', (req, res) => {
    req.session.destroy(err => { //the req.session.destroy is what 'destroys the session'
        res.redirect('/user/login')
    })
});


module.exports = router;