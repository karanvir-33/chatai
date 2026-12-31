const isProduction = process.env.NODE_ENV === "production";

if (!isProduction) {
    require('dotenv').config();
}

const express = require('express');
const mongoose = require('mongoose');

const { ExpressError } = require('./utils/ExpressError');

const chatsRouter = require('./routes/chatsRouter');
const usersRouter = require('./routes/usersRouter');
const cookieParser = require('cookie-parser');

const PORT = process.env.PORT;
const url = process.env.MONGO_URL;

if (!url) {
    console.error("Missing required environment variables: MONGO_URL.");
    process.exit(1);
}

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

if (isProduction) {
    app.set("trust proxy", 1);
}

async function main() {
    await mongoose.connect(url);
}

main()
    .then(() => {
        console.log("Connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

// ----------------------------------------------------------------

app.use("/api/users", usersRouter);
app.use("/api", chatsRouter);


// ----------------------------------------------------------------
app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
});

app.use((err, req, res, next) => {
    let { statusCode = 500, customMsg = "Something went wrong!" } = err;
    console.log(err.message);

    res.status(statusCode).json({ customMsg });
});

app.listen(PORT, () => {
    console.log("Server is listening at: ", PORT);
});
