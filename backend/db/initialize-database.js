export const databaseSchema = `
    CREATE TABLE IF NOT EXISTS "Bruker" (
        "idUser" INTEGER PRIMARY KEY AUTOINCREMENT,
        "Brukernavn" TEXT NOT NULL UNIQUE,
        "Passord" TEXT NOT NULL,
        "Navn" TEXT
    );

    CREATE TABLE IF NOT EXISTS "LoginToken" (
        "Token" TEXT PRIMARY KEY,
        "idUser" INTEGER NOT NULL,
        "ExpirationDate" INTEGER NOT NULL,
        FOREIGN KEY ("idUser") REFERENCES "Bruker"("idUser") ON DELETE CASCADE
    );
`;

export const defaultUser = {
    Brukernavn: "AdminAdmin",
    Passord: "nimda",
    Navn: "Person med ett Navn!",
};