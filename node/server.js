

const http = require("http");
const fs = require("fs");
const path = require("path");

// Reusable function to serve files
function serveFile(filePath, contentType, res, statusCode = 200) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
  console.log("File error:", filePath);
  console.log(err);
  res.writeHead(500, { "Content-Type": "text/html" });
  res.end("<h1>500 - Internal Server Error</h1>");
  return;
}

    res.writeHead(statusCode, { "Content-Type": contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  switch (req.url) {
    case "/":
    case "/home":
      serveFile(
        path.join(__dirname, "pages", "home.html"),
        "text/html",
        res
      );
      break;

    case "/about":
      serveFile(
        path.join(__dirname, "pages", "about.html"),
        "text/html",
        res
      );
      break;

    case "/contact":
      serveFile(
        path.join(__dirname, "pages", "contact.html"),
        "text/html",
        res
      );
      break;

    case "/services":
      serveFile(
        path.join(__dirname, "pages", "services.html"),
        "text/html",
        res
      );
      break;

    case "/style.css":
  serveFile(
    path.join(__dirname, "public", "style.css"),
    "text/css",
    res
  );
  break;

    default:
      serveFile(
        path.join(__dirname, "pages", "404.html"),
        "text/html",
        res,
        404
      );
  }
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});