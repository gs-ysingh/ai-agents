import * as sqlite3 from 'sqlite3';

const DB_FILE = 'dummy_database.db';

interface Customer {
  id: number;
  first_name: string;
  last_name: string;
  pin: string;
}

interface Order {
  id: number;
  customer_id: number;
  date: string;
  product_name: string;
  amount: number;
}

export async function createDbAndTables(): Promise<void> {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(DB_FILE);

    db.serialize(() => {
      // Create customers table
      db.run(`
        CREATE TABLE IF NOT EXISTS customers (
          id INTEGER PRIMARY KEY,
          first_name TEXT NOT NULL,
          last_name TEXT NOT NULL,
          pin TEXT NOT NULL
        )
      `);

      // Create orders table
      db.run(`
        CREATE TABLE IF NOT EXISTS orders (
          id INTEGER PRIMARY KEY,
          customer_id INTEGER NOT NULL,
          date TEXT NOT NULL,
          product_name TEXT NOT NULL,
          amount REAL NOT NULL,
          FOREIGN KEY (customer_id) REFERENCES customers (id)
        )
      `);

      // Clear existing data
      db.run("DELETE FROM orders");
      db.run("DELETE FROM customers");

      // Insert sample customers
      const customers = [
        ["John", "Doe", "1234"],
        ["Jane", "Smith", "5678"]
      ];

      const insertCustomer = db.prepare("INSERT INTO customers (first_name, last_name, pin) VALUES (?, ?, ?)");
      customers.forEach(customer => {
        insertCustomer.run(customer);
      });
      insertCustomer.finalize();

      // Get customer IDs and insert orders
      db.all("SELECT id FROM customers", (err: any, rows: any[]) => {
        if (err) {
          reject(err);
          return;
        }

        const customerIds = rows.map(row => row.id);
        const now = new Date();
        const orders = [
          [customerIds[0], new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(), "Laptop", 1200.00],
          [customerIds[0], new Date(now.getTime() - 45 * 24 * 60 * 60 * 1000).toISOString(), "Mouse", 25.00],
          [customerIds[1], new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(), "Keyboard", 75.00]
        ];

        const insertOrder = db.prepare("INSERT INTO orders (customer_id, date, product_name, amount) VALUES (?, ?, ?, ?)");
        orders.forEach(order => {
          insertOrder.run(order);
        });
        insertOrder.finalize();

        db.close((closeErr: any) => {
          if (closeErr) {
            reject(closeErr);
          } else {
            resolve();
          }
        });
      });
    });
  });
}

export function getDatabase(): sqlite3.Database {
  return new sqlite3.Database(DB_FILE);
}

export { Customer, Order, DB_FILE };