import express from 'express';
import {handler} from './build/handler.js';

const PORT = 8080;
const app = express();
app.get('/health-check', (req, res) => {
    res.send({
        message: 'Server is up and running',
        status: 200
    })
});
app.use(handler);
app.listen(PORT,() => {
    console.log('Server is listening on port: ',PORT);
})