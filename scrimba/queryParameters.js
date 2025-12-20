import http from 'node:http';

const PORT = 7000

const server = http.createServer((req, res)=>{
   const urlObj = new URL(req.url, `http://${req.headers.host}`)
   const queryObj = Object.fromEntries(urlObj.searchParams)
   console.log(queryObj);
   res.end('url OBJ sent')
   
});


server.listen(PORT,()=>{console.log('sever runing on port ' + PORT)})