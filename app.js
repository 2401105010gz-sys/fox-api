const express = require('express');
const app = express();

const PORT = 30077;

app.set('view engine', 'ejs');

app.get('/', async function (req, res) {
  try {
    const response = await fetch('https://randomfox.ca/floof/');
    const data = await response.json();
    res.render('index', { Url: data.image });
  } catch (e) {
    console.error(e);
    res.status(500).send("API Error:"+e.message);
  }
});

app.listen(PORT, function () {
  console.log("active");
});
