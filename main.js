// server.js
const uWS = require('uWebSockets.js');

uWS.App().ws('/*', {
    message: (ws, message, isBinary) => {
        ws.send(message, isBinary);
    }
}).listen(9001, (token) => {
    if (token) {
        console.log('Listening on port 9001');
    } else {
        console.log('Failed to listen on port 9001');
    }
});
