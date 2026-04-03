import admin from "firebase-admin";
import fs from "fs";

/**
 * Lê o arquivo de credenciais do Firebase (serviceAccountKey.json)
 * de forma manual utilizando o módulo fs.
 * 
 * O uso de new URL(..., import.meta.url) garante que o caminho funcione
 * corretamente mesmo em ambientes ES Modules (Node.js moderno).
 */
const serviceAccount = JSON.parse(
  fs.readFileSync(new URL("./serviceAccountKey.json", import.meta.url))
);

/**
 * Inicializa o Firebase Admin SDK com as credenciais do projeto.
 * 
 * Essa configuração permite que o backend tenha acesso completo ao Firestore,
 * incluindo leitura e escrita de dados.
 */
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

/**
 * Instância do banco de dados Firestore.
 * 
 * Será utilizada em toda a aplicação (models) para realizar
 * operações como leitura, escrita e atualização de dados.
 */
const db = admin.firestore();

/**
 * Exporta a instância do banco para ser reutilizada em outros módulos,
 * mantendo a conexão centralizada e evitando múltiplas inicializações.
 */
export { db };
