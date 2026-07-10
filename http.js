const http = require('http')

const server = http.createServer((req, res)=>{
    // console.log(req);
    if(req.url === '/'){
        return res.end('Welcome to my homepage')
    }
    if(req.url === '/about'){
        return res.end('Here is a short history')
    }
    res.end(`
        <h1>Opps!!!</h1>
        <p>We cant seem to find the page you are looking for</p>
        <a href="/"> Back to home </a>
    `)
    
})

server.listen(5000)