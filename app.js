const express = require('express');
const app = express();

app.use(express.static('public')); // Serve static files from the 'public' directory

// app.get('/', (req, res) => {
//     res.send('<h1>Hello World!</h1> <h2>Welcome to my server!</h2>');
// });


app.listen(4000, () => {
    console.log('Server is running on port 4000');  
}); 