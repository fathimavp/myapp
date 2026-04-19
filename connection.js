const mongoose = require('mongoose')
mongoose.connect("mongodb+srv://fathimavp:fathimavp@cluster0.epwjuuc.mongodb.net/ict?appName=Cluster0")
.then(() => console.log('connect!'))
.catch((err) => console.log(err))