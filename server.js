
const express = require('express');
const path = require('path');
const solverRoutes = require('./routes/solverRoutes');

const app = express();
const PORT = 5000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/', solverRoutes);

app.listen(PORT, () => {
    console.log(`✅ Server is running like a beast on http://localhost:${PORT}`);
    console.log("   Ready to solve some math problems!");
});

