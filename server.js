require('dotenv').config();
const express = require('express');
const UserRouter = require('./controllers/user'); //import our 'user' routes
const PeopleRouter = require('./controllers/people');
const session = require('express-session');
const MongoStore = require('connect-mongo');

const app = express();



//Middleware Section
app.use(express.urlencoded()); //this middleware allows data from the HTML form to be read by our server
//the set up below is how we add the ability to track if the user has authorization to access authorized routes
app.use(session({
    secret: process.env.SECRET,
    store: MongoStore.create({ mongoUrl: process.env.DATABASE_URL}),
    saveUninitialized: true, 
    resave: false,
}));

app.use("/user", UserRouter); 
app.use("/people", PeopleRouter); 
//End Middleware Section



//Route Section (on serverjs file) 
app.get('/', (req, res) => {
    res.render('index.ejs');
});
//End Route Section



const PORT = process.env.PORT;
app.listen(PORT, 
    () => console.log(`app listening on port ${PORT}`)
);