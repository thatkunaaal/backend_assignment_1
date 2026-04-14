const express = require('express');
const {ServerConfig, Logger} = require('./config') ;

const app = express();
const apiRoutes = require('./routes')

app.use(express.json());
app.use('/api',apiRoutes);


app.listen(ServerConfig.PORT,()=>{
    console.log(`Server is up and running on port: ${ServerConfig.PORT}`)
    Logger.info({msg:"Server has been started!"},{error: null})
})
