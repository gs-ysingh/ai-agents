import { Database } from 'sqlite3';

const DB_FILE = 'research.db';

interface ResearchPlan {
  id?: number;
  short_summary: string;
  details: string;
}

export class DatabaseManager {
  private db: Database;

  constructor() {
    this.db = new Database(DB_FILE);
  }

  async initDb(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.db.run(`
        CREATE TABLE IF NOT EXISTS research_plans (
          id INTEGER PRIMARY KEY,
          short_summary TEXT NOT NULL,
          details TEXT NOT NULL
        )
      `, (err: any) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });
  }

  async getResearchPlans(): Promise<ResearchPlan[]> {
    return new Promise((resolve, reject) => {
      this.db.all('SELECT * FROM research_plans', (err: any, rows: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows as ResearchPlan[]);
        }
      });
    });
  }

  async addResearchPlan(shortSummary: string, details: string): Promise<ResearchPlan> {
    return new Promise((resolve, reject) => {
      this.db.run(
        'INSERT INTO research_plans (short_summary, details) VALUES (?, ?)',
        [shortSummary, details],
        function(this: any, err: any) {
          if (err) {
            reject(err);
          } else {
            resolve({
              id: this.lastID,
              short_summary: shortSummary,
              details: details
            });
          }
        }
      );
    });
  }

  async deleteResearchPlan(researchPlanId: number): Promise<void> {
    return new Promise((resolve, reject) => {
      this.db.run('DELETE FROM research_plans WHERE id = ?', [researchPlanId], (err: any) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });
  }

  close(): void {
    this.db.close();
  }
}