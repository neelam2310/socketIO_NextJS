const express=require('express');
const app = express();
const http=require('http');
const cors=require('cors');
const {Server}=require('socket.io')
const server = http.createServer(app);
app.use(cors());
const io=new Server(server,{
    cors:{
        origin:'http://localhost:3000',
        methods:['POST','GET']
    }
});


io.on('connection', (socket) => {
    console.log('user connected with Id:',socket.id)
    socket.on('send_message',(data)=>{
            console.log(data);
          io.broadcast.emit('receive_message',data)

    })
});

server.listen(4000,()=>{
    console.log('server started at PORT 4000')
})