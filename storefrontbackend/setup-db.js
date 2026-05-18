const { Client } = require('pg');

async function setup() {
  const client = new Client({
    user: 'postgres',
    password: 'postgres',
    host: '127.0.0.1',
    port: 5432,
    database: 'postgres'
  });

  try {
    await client.connect();
    console.log("Connected as postgres superuser.");

    // Create user if not exists
    await client.query("CREATE USER full_stack_user WITH PASSWORD 'password123';").catch(e => console.log('User may already exist:', e.message));
    await client.query("ALTER USER full_stack_user CREATEDB;").catch(e => console.log(e.message));

    // Create databases
    await client.query("CREATE DATABASE full_stack_dev;").catch(e => console.log('DB dev may already exist:', e.message));
    await client.query("CREATE DATABASE full_stack_test;").catch(e => console.log('DB test may already exist:', e.message));

    // Assign ownership so they have schema rights in PG 15+
    await client.query("ALTER DATABASE full_stack_dev OWNER TO full_stack_user;").catch(e => console.log(e.message));
    await client.query("ALTER DATABASE full_stack_test OWNER TO full_stack_user;").catch(e => console.log(e.message));

    console.log("Database setup complete!");
  } catch (err) {
    console.error("Connection error:", err.message);
  } finally {
    await client.end();
  }
}

setup();
