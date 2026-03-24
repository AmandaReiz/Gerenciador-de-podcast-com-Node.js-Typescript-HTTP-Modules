import * as http from "http";
import { getListEpisodes } from "./controllers/podcasts-controller";

const server = http.createServer(async (req: http.IncomingMessage, res: http.ServerResponse) => {
    
    if (req.method === "GET" && req.url?.startsWith("/api/list")) {
        await getListEpisodes(req, res);
    } else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>Not Found</h1>");
    }
});

const port = process.env.PORT || 3333;

server.listen(port, () => {
    console.log(`Server started on port ${port}`);
});