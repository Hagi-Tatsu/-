const http = require("http");

const server = http.createServer((req, res) => {
    if(req.url === "/"){
        res.writeHead(200, {
            "Content-Type": "text/plain; charset=utf-8"
        });
        res.end("こんにちは！！！");
        return;
    }

    if(req.url === "/about"){
        res.writeHead(200, {
            "Content-Type": "text/plain; charset=utf-8"
        });
        res.end("aboutだよ〜〜〜");
        return;
    }

    if(req.url === "/contact"){
        res.writeHead(200, {
            "Content-Type": "text/plain; charset=utf-8"
        });
        res.end("(╯°□°）╯︵ ┻━┻ ");
        return;
    }

    res.writeHead(200, {
        "Content-Type": "text/plain; charset=utf-8"
    });
    res.end("Not Found");

});

server.listen(3000, ()=>{
    console.log("http://localhost:3000");
});