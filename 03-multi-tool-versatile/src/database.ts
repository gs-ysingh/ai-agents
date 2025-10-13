import sqlite3 from 'sqlite3';
import { Database } from 'sqlite3';

const DB_FILE = 'dummy_database.db';

export function createDbConnection(): Promise<Database> {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(DB_FILE, (err: Error | null) => {
      if (err) {
        reject(err);
      } else {
        resolve(db);
      }
    });
  });
}

export function closeDb(db: Database): Promise<void> {
  return new Promise((resolve, reject) => {
    db.close((err: Error | null) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
}

export async function createDbAndTables(): Promise<void> {
  const db = await createDbConnection();

  try {
    await new Promise<void>((resolve, reject) => {
      db.serialize(() => {
        db.run(`
          CREATE TABLE IF NOT EXISTS customers (
            id INTEGER PRIMARY KEY,
            first_name TEXT NOT NULL,
            last_name TEXT NOT NULL,
            pin TEXT NOT NULL
          )
        `, (err: Error | null) => {
          if (err) reject(err);
        });

        db.run(`
          CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY,
            customer_id INTEGER NOT NULL,
            date TEXT NOT NULL,
            product_name TEXT NOT NULL,
            amount REAL NOT NULL,
            FOREIGN KEY (customer_id) REFERENCES customers (id)
          )
        `, (err: Error | null) => {
          if (err) reject(err);
        });

        // Clear existing data
        db.run('DELETE FROM orders');
        db.run('DELETE FROM customers');

        // Insert sample customers
        const customerStmt = db.prepare('INSERT INTO customers (first_name, last_name, pin) VALUES (?, ?, ?)');
        customerStmt.run('John', 'Doe', '1234');
        customerStmt.run('Jane', 'Smith', '5678');
        customerStmt.finalize();

        // Get customer IDs and insert orders
        db.all('SELECT id FROM customers ORDER BY id', (err: Error | null, rows: any[]) => {
          if (err) {
            reject(err);
            return;
          }

          const customerIds = rows.map((row: any) => row.id);
          const now = new Date();
          const tenDaysAgo = new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000);
          const fortyFiveDaysAgo = new Date(now.getTime() - 45 * 24 * 60 * 60 * 1000);
          const fiveDaysAgo = new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000);

          const orderStmt = db.prepare('INSERT INTO orders (customer_id, date, product_name, amount) VALUES (?, ?, ?, ?)');
          orderStmt.run(customerIds[0], tenDaysAgo.toISOString(), 'Laptop', 1200.00);
          orderStmt.run(customerIds[0], fortyFiveDaysAgo.toISOString(), 'Mouse', 25.00);
          orderStmt.run(customerIds[1], fiveDaysAgo.toISOString(), 'Keyboard', 75.00);
          orderStmt.finalize((err: Error | null) => {
            if (err) {
              reject(err);
            } else {
              resolve();
            }
          });
        });
      });
    });
  } finally {
    await closeDb(db);
  }
}

if (require.main === module) {
  createDbAndTables()
    .then(() => {
      console.log('Database created and populated successfully.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Error creating database:', err);
      process.exit(1);
    });
}