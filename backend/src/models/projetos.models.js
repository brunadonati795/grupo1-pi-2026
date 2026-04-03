import {db} from "../firebase/firebase.js";

/**
 * Referência à coleção "projetos" no Firestore.
 * 
 * Todas as operações relacionadas aos projetos de lei
 * (leitura e escrita) serão realizadas a partir dessa coleção.
 */
const collection = db.collection("projetos");

/**
 * Busca todos os projetos armazenados no Firestore.
 * 
 * O método get() retorna um "snapshot", que é uma estrutura
 * própria do Firebase contendo vários documentos.
 * 
 * Aqui, transformamos esse snapshot em um array simples de objetos,
 * incluindo o id de cada documento junto com seus dados.
 */
export const getAllProjetos = async () => {
    const snapshot = await collection.get();
    return snapshot.docs.map( doc => ({
        id: doc.id,
        ...doc.data()
    }));
};

// insere no banco
export const createProjeto = async (data) => {
    const docRef = await collection.add(data);
    return docRef.id;
}