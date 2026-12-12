// Tables added for the admin panel, customer panel, CMS and blog interactions.
// Kept in its own file so lib/db.js stays short. Same SQL is in sql/schema.sql.
import productCategories from "@/data/products";
import { contactInfo } from "@/data/contact";

export const NEW_TABLES = [
  `CREATE TABLE IF NOT EXISTS branches (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    city VARCHAR(80) NOT NULL,
    address VARCHAR(255) NOT NULL,
    phone VARCHAR(40) NULL,
    email VARCHAR(254) NULL,
    sort_order INT NOT NULL DEFAULT 0,
    PRIMARY KEY (id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  `CREATE TABLE IF NOT EXISTS categories (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    slug VARCHAR(120) NOT NULL,
    title VARCHAR(120) NOT NULL,
    description VARCHAR(255) NOT NULL DEFAULT '',
    overview TEXT NULL,
    corridor TEXT NULL,
    buyer_fit TEXT NULL,
    image VARCHAR(500) NULL,
    alt VARCHAR(255) NULL,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_categories_slug (slug)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  `CREATE TABLE IF NOT EXISTS products (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    category_id INT UNSIGNED NOT NULL,
    slug VARCHAR(160) NOT NULL,
    title VARCHAR(160) NOT NULL,
    description TEXT NULL,
    image VARCHAR(500) NULL,
    alt VARCHAR(255) NULL,
    status ENUM('published','draft') NOT NULL DEFAULT 'published',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_products_slug (category_id, slug),
    CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  // Blogs and news written in the admin panel (type = 'blog' or 'news').
  `CREATE TABLE IF NOT EXISTS posts (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    type ENUM('blog','news') NOT NULL,
    slug VARCHAR(140) NOT NULL,
    title_en VARCHAR(200) NOT NULL,
    excerpt_en VARCHAR(500) NOT NULL DEFAULT '',
    content_en MEDIUMTEXT NULL,
    title_ur VARCHAR(300) NULL,
    excerpt_ur VARCHAR(600) NULL,
    content_ur MEDIUMTEXT NULL,
    tag VARCHAR(60) NOT NULL DEFAULT '',
    author VARCHAR(100) NOT NULL DEFAULT 'Team Ajrak Impex',
    cover_image VARCHAR(500) NULL,
    status ENUM('draft','published') NOT NULL DEFAULT 'draft',
    published_at DATETIME NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_posts_slug (type, slug),
    KEY idx_posts_status (type, status, published_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  `CREATE TABLE IF NOT EXISTS media (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    filename VARCHAR(200) NOT NULL,
    url VARCHAR(300) NOT NULL,
    og_url VARCHAR(300) NULL,
    size INT UNSIGNED NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  `CREATE TABLE IF NOT EXISTS inquiries (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id INT UNSIGNED NOT NULL,
    type ENUM('quote','swatch','catalog','general') NOT NULL DEFAULT 'quote',
    title VARCHAR(200) NOT NULL,
    quantity VARCHAR(60) NULL,
    message TEXT NOT NULL,
    branch_id INT UNSIGNED NULL,
    status ENUM('pending','sent','replied','closed') NOT NULL DEFAULT 'pending',
    admin_reply TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_inquiries_user (user_id),
    KEY idx_inquiries_status (status),
    CONSTRAINT fk_inquiries_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  // post_key looks like "blog:my-slug" or "news:my-slug", so likes and comments
  // work for built-in articles (written in code) and articles from the CMS.
  `CREATE TABLE IF NOT EXISTS post_likes (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    post_key VARCHAR(160) NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_post_likes (post_key, user_id),
    CONSTRAINT fk_post_likes_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  `CREATE TABLE IF NOT EXISTS post_comments (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    post_key VARCHAR(160) NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    body VARCHAR(1000) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_post_comments_key (post_key),
    CONSTRAINT fk_post_comments_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  // One 6-digit email confirmation code per user (stored only as a hash)
  `CREATE TABLE IF NOT EXISTS email_codes (
    user_id INT UNSIGNED NOT NULL,
    code_hash CHAR(64) NOT NULL,
    expires_at DATETIME NOT NULL,
    attempts TINYINT UNSIGNED NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id),
    CONSTRAINT fk_email_codes_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  // One row every time a user accepts the terms (keeps the full history)
  `CREATE TABLE IF NOT EXISTS terms_acceptances (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id INT UNSIGNED NOT NULL,
    version VARCHAR(20) NOT NULL,
    accepted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_terms_user (user_id),
    CONSTRAINT fk_terms_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS home_banner (
    id TINYINT UNSIGNED NOT NULL,
    message VARCHAR(160) NOT NULL DEFAULT '',
    link_label VARCHAR(40) NULL,
    link_url VARCHAR(300) NULL,
    image_url VARCHAR(300) NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 0,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
];

// First run only: fill the empty tables with the data that used to live in code,
// so the website looks exactly the same until the admin changes something.
export async function seedDefaults(pool) {
  const [[{ total: branchCount }]] = await pool.query("SELECT COUNT(*) AS total FROM branches");
  if (branchCount === 0) {
    await pool.query(
      "INSERT INTO branches (name, city, address, phone, email, sort_order) VALUES (?, ?, ?, ?, ?, 1), (?, ?, ?, ?, ?, 2)",
      [
        "Head Office", "Karachi", contactInfo.headOffice, contactInfo.phones[0], contactInfo.emails[0],
        "New Branch", "Khairpur Mirs", contactInfo.branchOffice.replace(/,(\S)/, ", $1"), contactInfo.phones[0], contactInfo.emails[0],
      ]
    );
  }

  const [[{ total: categoryCount }]] = await pool.query("SELECT COUNT(*) AS total FROM categories");
  if (categoryCount > 0) return;

  for (const [index, category] of productCategories.entries()) {
    const [result] = await pool.query(
      "INSERT INTO categories (slug, title, description, overview, corridor, buyer_fit, image, alt, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        category.slug, category.title, category.description, category.overview, category.corridor,
        category.buyerFit.join("\n"), category.image, category.alt, index + 1,
      ]
    );
    for (const product of category.products) {
      await pool.query(
        "INSERT INTO products (category_id, slug, title, image, alt) VALUES (?, ?, ?, ?, ?)",
        [result.insertId, product.slug, product.title, product.image, product.alt]
      );
    }
  }
}
