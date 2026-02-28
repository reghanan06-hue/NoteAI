import "dotenv/config";
import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "postgres",
    port: process.env.DB_PORT,
    logging: false,
  },
);

export async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("✅ PostgreSQL connecté");

    await sequelize.sync({ alter: true });
    console.log("✅ Tables synchronisées");
  } catch (error) {
    console.error("❌ DB Error:", error);
  }
}

export default sequelize;
