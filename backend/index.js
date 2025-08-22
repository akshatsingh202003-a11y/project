const express = require('express')
const formidable = require('express-formidable')
const db = require('./dbConn')
const adminModal = require('./modals/adminModal')
// const session = require('express-session') 

const jwt = require("jsonwebtoken")
const { verifyToken, SECRET_KEY } = require('./middleware/auth')

const { IsUserValid } = require('./middleware/auth')
const cors=require('cors')
const app = express()
const HOST = 'localhost'
const PORT = process.env.PORT || 8000

app.use(formidable())
app.set("view engine", "ejs")
app.use(cors())

app.use(express.static('./public'))

// app.use(session({
//   secret:'mySecretKey',
//   resave: false,
//   saveUnintialized: false,
//   cookie: {maxAge:1000 *60 * 60* securefalse}
// }))


// Import Routes of User
const userRoutes = require('./routes/userRoutes')
// localhost:8000/user
app.use('/user', userRoutes)

// Import Routes of Admin
const adminRoutes = require('./routes/adminRoutes')
// localhost:8000/admin
app.use('/admin',verifyToken, adminRoutes)

app.get('/login',(req,res) => {
  res.render()
})



// localhost:8000
app.get('/', (req, res) => {
  // res.send("My First Express App......")
  let name = 'Sachin'
  let age = 45
  let msg = '<h2 align="center"> Hello World </h2> '
  res.render('defaultPage', { name, age, msg })
})

// localhost:8000/home
app.get('/home', (req, res) => {
  res.send("Welcome to Home Page")
})

app.post('/formData', (req, res) => {
  res.send("Form Data Submitted....")
})

app.post('/login',async (req,res) => {
  const user = await adminModal.findOne ({ emailId: req.fields.mailId })
  if (user) {
    if(user.password === req.fields.pwd) {

      const token = jwt.sign(
      { id: user._id, email: user.emailId },
      SECRET_KEY,
      { expiresIn: "1h"}
    );
    res.json({ success: true, message: "",user,token})

// req.session.loginData = { uid: user._id, name: user.userName, role: user.hasRole }







//       res.redirect(user.hasRole ==='admin' ?'/admin' :'/user')
    }
    
  }
  else {
    res.json({success:false,message:"Invalid"})
  }
})






app.listen(PORT, HOST, (err) => {
  if (err)
    console.log(err);
  else
    console.log(`Server Running at http://${HOST}:${PORT}`);
})


