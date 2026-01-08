var express = require('express');
var bodyparser = require('body-parser');
var mysql = require('mysql');
var util = require('util');
var session = require('express-session');
require('dotenv').config();

var conn = mysql.createConnection({
    host: 'bnzmno5nsneuyhqbtlav-mysql.services.clever-cloud.com',
    user: 'u7gtcld6fzahhgug',
    password: 'mHLtagk2bJs5o523lkZh',
    database: 'bnzmno5nsneuyhqbtlav',
    port: "3306"
});

var exe = util.promisify(conn.query).bind(conn);

var app = express();
app.use(bodyparser.urlencoded({ extended: true }));

app.use(session({
    secret: "asdfghjklsdfghj",
    resave: true,
    saveUninitialized: false
}));


app.get("/", function (req, res) {
    res.render("home.ejs");
});

app.get("/register", function (req, res) {
    res.render("register.ejs");
});

app.post("/save_driver", async function (req, res) {
    var d = req.body;
    var sql = "INSERT INTO drivers (name,mobile, email, vehicle, password) VALUES (?, ?, ?, ?, ?)";
    var result = await exe(sql, [d.name, d.mobile, d.email, d.vehicle, d.password]);
    res.redirect("/login");
});

app.get("/login", function (req, res) {
    res.render("login.ejs");
});

app.post("/login_process", async function (req, res) {
    var d = req.body;
    var sql = "SELECT * FROM drivers WHERE name=? AND password=?";
    var result = await exe(sql, [d.name, d.password]);
    if (result.length > 0) {
        req.session.driver_id = result[0].driver_id;
        res.send("Login Successful");
    }
    else {
        res.send("Login Failed");
    }
})

app.listen(process.env.PORT || 1000);