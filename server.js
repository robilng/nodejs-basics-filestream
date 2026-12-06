console.log("Hello World!");

const READLINE = require('readline'); // Import the readline module for reading input from the command line
const FILESYSTEM = require('fs'); // Import the fs module for file system operations

const rl = READLINE.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('What is your name? ', (input) => {
    FILESYSTEM.writeFile('output.txt', `Hello, ${input}!`, (err) => {
        if (err) {
            console.log('Error writing to file:', err);
            console.error('Error writing to file:', err);
        }
        else {
            console.log(FILESYSTEM.readFileSync('output.txt', 'utf8'));
        }
        rl.close();
    });
}); 