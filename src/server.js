import express from 'express';

import campanhasRoutes from "./routes/campanhas.routes.js"
import doacoesRoutes from "./routes/doacoes.routes.js"
import usuariosRoutes from "./routes/usuarios.routes.js"
import acoesRoutes from "./routes/acoes.routes.js"

import { conectar, desconectar } from './data/database.js';

try {
  await conectar();
  console.log('Conectado ao MongoDB');
} catch (error) {
  console.error('Não foi possível conectar ao MongoDB. Verifique MONGODB_URI, MONGODB_DB_NAME e se o servidor está em execução.');
  console.error(error.message);
  process.exit(1);
}

const app = express();
const PORTA = process.env.PORT ?? 3000;

import cors from 'cors';    

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        mensagem: "API da ONG funcionando!"
    });
});

app.use("/campanhas", campanhasRoutes);
app.use("/doacoes", doacoesRoutes);
app.use("/usuarios", usuariosRoutes);
app.use("/acoes", acoesRoutes);

app.use((req, res) => {
    res.status(404).json(
        {error: "Rota não encontrada."}
    )
})

app.listen(PORTA, () => {
    console.log(`Servidor escutando em http://localhost:${PORTA}`);
});

async function encerrar() {
  servidor.close();
  await desconectar();
  process.exit(0);
}

process.on('SIGINT', encerrar);
process.on('SIGTERM', encerrar);