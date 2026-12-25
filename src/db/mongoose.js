const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://kotbmarwa35_db_user:im3bI097jV6hKaGb@cluster0.fwvnvek.mongodb.net/expense-tracker?retryWrites=true&w=majority')
    .then(() => console.log('Connected to MongoDB'))
    .catch((error) => console.log('Connection error:', error));
    
