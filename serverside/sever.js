const http= require("http")
const fs  =require('fs')
const url =require('url')
const { MongoClient } = require("mongodb")
const { ifError } = require("assert")



const clint=new MongoClient("mongodb://127.0.0.1:27017")


const server =http.createServer(async(req,res)=>{

    const db=await clint.db("NodeDB")
    const collection= await db.collection("SampleCollection")

    let newurl=url.parse(req.url)
    console.log(newurl);

    if(newurl.pathname=='/'){
        fs.readFile('../clientside/front.html',(error,data)=>{
            if (error){
                res.writeHead(404,{'content-type':'text/html'})
                return res.end('page not found')
            }
            res.writeHead(200,{'content-type':'text/html'})
            res.write(data)
            res.end()
        })
    }

    if(newurl.pathname=='/front.css'){
        fs.readFile('../clientside/front.css',(error,data)=>{
            if (error){
                res.writeHead(404,{'content-type':'text/css'})
                return res.end('page not found')
            }
            res.writeHead(200,{'content-type':'text/css'})
            res.write(data)
            res.end()
        })
    }

    if(newurl.pathname=='/front2.html'){
        fs.readFile('../clientside/front2.html',(error,data)=>{
            if (error){
                res.writeHead(404,{'content-type':'text/html'})
                return res.end('page not found')
            }
            res.writeHead(200,{'content-type':'text/html'})
            res.write(data)
            res.end()
        })
    }
    if(newurl.pathname=='/front2.css'){
        fs.readFile('../clientside/front2.css',(error,data)=>{
            if (error){
                res.writeHead(404,{'content-type':'text/css'})
                return res.end('page not found')
            }
            res.writeHead(200,{'content-type':'text/css'})
            res.write(data)
            res.end()
        })
    }


    
    if (newurl.pathname=="/register"  && req.method=="POST") {

        let body=``
        
        req.on("data",(chunks)=>{

          body+=chunks.toString()
            
        })

        req.on("end",async()=>{
            console.log(body);
            

            const objectdata=JSON.parse(body)
            // console.log(objectdata);

            const data=await collection.insertOne(objectdata)
        ``
            if(data){
                res.writeHead(201,{"content-type":"text/json"})
                res.end("success")
            }else{
                 res.writeHead(500,{"content-type":"text/json"})
                res.end("failed")
            }

        })


    }
    
        
    })
server.listen(3004,()=>{
    console.log(`server created at http://localhost:3004`);
    
})