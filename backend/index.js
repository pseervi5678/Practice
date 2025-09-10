// const express = require('express')

import express from "express";
import cors from "cors";

// const cors = require('cors')

const app = express();

app.use(cors())

app.get("/", (req, res) => {
  res.send("Server is ready");
});

app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "Programmer & Nature",
      content: "Why don’t programmers like nature? Too many bugs 🐛",
    },
    {
      id: 2,
      title: "Broke Developer",
      content:
        "Why did the developer go broke? Because he used up all his cache 💸",
    },
    {
      id: 3,
      title: "Sad JavaScript Dev",
      content:
        "Why was the JavaScript developer sad? Because he didn’t know how to 'null' his feelings 😢",
    },
    {
      id: 4,
      title: "Server to Client",
      content:
        "What did the server say to the client who kept making requests? 'You’re exhausting my resources!' 😂",
    },
    {
      id: 5,
      title: "Python Glasses",
      content:
        "Why do Python programmers wear glasses? Because they don’t C# 👓",
    },
  ];

  res.send(jokes);
});

const port = 4000;

app.listen(port, () => {
  console.log(`serve at http://localhost:${port}`);
});
