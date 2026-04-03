import admin from "firebase-admin";
import serviceAccount from "../../serviceAccountKey.json" assert { type: "json" };

admin.initialiseApp({
    credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

export default db;