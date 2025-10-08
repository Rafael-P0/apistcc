import { adicionarRotas } from "./rotas.js";
import express from "express";
import dotenv from 'dotenv';
import cors from 'cors'
dotenv.config();

const api = express();

api.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  }));

api.use(express.json());

adicionarRotas(api);

api.listen(process.env.PORTA, () => console.log('API subiu co sucesso'));