var express  = require('express');
var app = express ();
// serve static assets from public folder
app.use(express.static('public'));
var mysql = require('mysql2');

var bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({extended: true}));

app.set('view engine', 'ejs');

var connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Your_password_here',
    database: 'join_us'
});


app.get('/', function(req, res) {
    var q = 'SELECT COUNT(*) FROM users';
    
    connection.query(q, function(error, results) {
        if (error) throw error;
        
        var count = results[0]['COUNT(*)'];
        //res.send("Total users: " + count);
        res.render('home',{data:count});
    });
});   
app.listen(8080, function() {
    console.log('Server is running on port 8080');
});

app.post('/register', function(req, res) {
    var email = req.body.email;
    var person = {email: req.body.email};
    connection.query('INSERT INTO users SET ?', person, function(error, results) {
        if (error) {
            // catch duplicate-email errors and let the user know
            if (error.code === 'ER_DUP_ENTRY') {
                // look up current count then render home with error message
                var q = 'SELECT COUNT(*) FROM users';
                return connection.query(q, function(err, results) {
                    if (err) throw err;
                    var count = results[0]['COUNT(*)'];
                    return res.render('home', { data: count, error: 'That email is already on the list' });
                });
            }
            // rethrow anything else
            throw error;
        }

        res.render('thanks');
    });
});


app.get("/joke", function(req, res) {
    var joke = "Why did the chicken cross the road? <em>To get to the other side!</em>";
    
    res.send(joke);
});

app.get("/random_num", function(req, res) {
   var num = Math.floor(Math.random() * 10);
   res.send("your lucky number is: " + num);
});

