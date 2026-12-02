// Luo admin-käyttäjän tai vaihtaa olemassa olevan salasanan.
// Käyttö: npm run luo-admin -- <kayttajatunnus> <salasana>
require("dotenv").config();
const bcrypt = require("bcryptjs");
const db = require("../database");

const [kayttajatunnus, salasana] = process.argv.slice(2);
if (!kayttajatunnus || !salasana) {
  console.error("Käyttö: npm run luo-admin -- <kayttajatunnus> <salasana>");
  process.exit(1);
}
if (salasana.length < 6) {
  console.error("Salasanan pitää olla vähintään 6 merkkiä.");
  process.exit(1);
}

const hash = bcrypt.hashSync(salasana, 12);
db.prepare(
  `INSERT INTO adminit (kayttajatunnus, salasana_hash) VALUES (?, ?)
   ON CONFLICT(kayttajatunnus) DO UPDATE SET salasana_hash = excluded.salasana_hash`
).run(kayttajatunnus, hash);
console.log(`Admin "${kayttajatunnus}" tallennettu.`);