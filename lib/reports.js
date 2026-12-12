import "server-only";
import { connectDB, query } from "@/lib/db";

// Numbers for the admin Charts page. Each function returns plain arrays the chart can draw.

// Blogs and news published in each of the last 12 months
async function postsPerMonth() {
  const rows = await query(
    `SELECT DATE_FORMAT(published_at, '%Y-%m') AS month, type, COUNT(*) AS total
     FROM posts
     WHERE status = 'published' AND published_at >= DATE_SUB(CURDATE(), INTERVAL 11 MONTH)
     GROUP BY month, type`
  );
  const months = [];
  const now = new Date();
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
  }
  return months.map((month) => ({
    month: new Date(`${month}-01`).toLocaleString("en", { month: "short", year: "2-digit" }),
    blog: Number(rows.find((r) => r.month === month && r.type === "blog")?.total || 0),
    news: Number(rows.find((r) => r.month === month && r.type === "news")?.total || 0),
  }));
}

// Inquiries grouped by status (pending, sent, replied, closed)
async function inquiriesByStatus() {
  const rows = await query("SELECT status, COUNT(*) AS total FROM inquiries GROUP BY status");
  return rows.map((r) => ({ name: r.status, value: Number(r.total) }));
}

// Inquiries grouped by type (quote, swatch, catalog, general)
async function inquiriesByType() {
  const rows = await query("SELECT type, COUNT(*) AS total FROM inquiries GROUP BY type");
  return rows.map((r) => ({ name: r.type, value: Number(r.total) }));
}

// Products per category
async function productsPerCategory() {
  const rows = await query(
    `SELECT c.title AS name, COUNT(p.id) AS total
     FROM categories c LEFT JOIN products p ON p.category_id = c.id
     GROUP BY c.id, c.title ORDER BY total DESC`
  );
  return rows.map((r) => ({ name: r.name, value: Number(r.total) }));
}

// Accounts by status (pending, approved, ...)
async function accountsByStatus() {
  const rows = await query("SELECT status, COUNT(*) AS total FROM users GROUP BY status");
  return rows.map((r) => ({ name: r.status, value: Number(r.total) }));
}

export async function getChartData() {
  await connectDB();
  const [monthly, inquiryStatus, inquiryType, products, accounts] = await Promise.all([
    postsPerMonth(),
    inquiriesByStatus(),
    inquiriesByType(),
    productsPerCategory(),
    accountsByStatus(),
  ]);
  return { monthly, inquiryStatus, inquiryType, products, accounts };
}
