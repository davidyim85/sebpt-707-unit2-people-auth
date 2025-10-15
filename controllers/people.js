const express = require('express');
const People = require('../models/people'); // import this so that we now have the object which we defined to communicate btwn our app and mongo db
const router = express.Router();

//protect our routes
router.use((req, res, next) => {
    if (req.session.loggedIn) {
        next();
    } else {
        res.redirect('/user/login')
    }
})

// renders the /people ejs page
router.get('/', async (req, res) => {

    // await People.find({ username: req.session.username}) 
    // this means: get all the people for the logged in user

    const allPeople = await People.find({ username: req.session.username });
    console.log(allPeople)
    res.render('people/index.ejs', {
        people: allPeople
    })
})

// renders the /people/new ejs page. 
// This page allows users to 
// fill out a form to add new people
router.get('/new', (req, res) => {
    res.render('people/new.ejs')
})

//create an endpoint that allows for the creation of new people entries
router.post('/', async (req, res) => {

    // associate the logged in user to the people we are creating
    req.body.username = req.session.username;

    await People.create(req.body); //create the people using the form data
    res.redirect('/people'); //after successful add, redirect to the /people page
});


// create an endpoint that renders the edit page
router.get('/:id', async (req, res) => {

    //get the info about the person using the id (req.paramets.id)
    const selectedPerson = await People.findById(req.params.id);

    res.render('people/edit.ejs', { selectedPerson })
})


//create an endpoint that allows people data to be updated
router.put('/:id', async (req, res) => {
    await People.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/people'); //after successful update, redirect to the /people page
});


//create an endpoint that allows people data to be delete
router.delete('/:id', async (req, res) => {
    await People.findByIdAndDelete(req.params.id);
    res.redirect('/people'); //after successful delete, redirect to the /people page
});


module.exports = router;