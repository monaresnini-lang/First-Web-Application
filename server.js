const http = require("http");
const PORT = process.env.PORT || 4000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Simple Node Server</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: #1d0b2cff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
          color: #080808ff;
        }
        .container {
          background: #bf81f8ff;
          padding: 30px 40px;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          text-align: center;
          width: 1000px;
        }
        h1 {
          margin-bottom: 10px;
          color: #030000ff;
        }
        h2 {
          margin: 5px 0 15px;
          font-weight: normal;
          color: #070707ff;
        }
        p {
          font-style: italic;
          font-size: 14px;
          color: #080808ff;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>⋆.ೃ࿔*:･ ˖°𓇼 Hanyleth C. Monares ⋆.ೃ࿔*:･ ˖°𓇼</h1>
        <h2>BSIT - BA - 4101</h2>
        <p>"Commit to the Lord whatever you do,<br>and he will establish your plans."<br>— Proverbs 16:3</p>
      </div>
    </body>
    </html>
  `;

  res.end(htmlContent);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
