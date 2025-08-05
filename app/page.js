'use client'
import io from 'socket.io-client';
const socket=io.connect('http://localhost:4000')
import {useState,useEffect} from 'react';
export default function Home() {
    const [data,setData]=useState("");
    const [receivedMessage,setReceivedMessage]=useState("")
    function sendMessage(){
        socket.emit('send_message',{message:data})

    }
    useEffect(()=>{
        socket.on('receive_message',(data)=>{
            setReceivedMessage(data.message)
        })

    },[socket])
  return (
    <>
        <div>
            <input type="text" placeholder="message..." value={data} onChange={(e)=>setData(e.target.value)}/>
                <button onClick={sendMessage}>Send Message</button>
                <h1>{receivedMessage}</h1>
        </div>
    </>
  );
}
