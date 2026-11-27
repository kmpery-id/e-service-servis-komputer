import{m as a,b as i,d as n}from"./database-DTUwseTc.js";import"./better-sqlite3-DbeCL8OG.js";a();const m=[{name:"Admin Service",username:"admin",email:"admin@example.test",role:"ADMIN_SERVICE",password:"admin12345"},{name:"Teknisi Satu",username:"teknisi1",email:"teknisi1@example.test",role:"TEKNISI",password:"teknisi12345"},{name:"Teknisi Dua",username:"teknisi2",email:"teknisi2@example.test",role:"TEKNISI",password:"teknisi12345"}];for(const e of m){const s=await i.hash(e.password,10);n.prepare(`
    INSERT INTO users (name, username, email, password_hash, role)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(username) DO UPDATE SET
      name = excluded.name,
      email = excluded.email,
      password_hash = excluded.password_hash,
      role = excluded.role,
      is_active = 1,
      updated_at = CURRENT_TIMESTAMP
  `).run(e.name,e.username,e.email,s,e.role)}console.log("Seed development selesai.");console.log("Admin Service: admin / admin12345");console.log("Teknisi: teknisi1 / teknisi12345, teknisi2 / teknisi12345");
