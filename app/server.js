const mongoose = require('mongoose');
const bodyParse = require('body-parser');
const app = require('express')();
const moment = require('moment');

const FrontRouter = require('./routes/front');

app.set('view engine', 'ejs');

app.use(bodyParse.urlencoded({ extended: false, limit: '10kb' }));
app.locals.moment = moment;

const db = require('./config/keys').mongoProdURI;
mongoose
    .connect(db)
    .then(() => console.log('Mongodb Connected'))
    .catch(error => {
        console.error('MongoDB connection failed:', error);
        process.exit(1);
    });

app.use(FrontRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
