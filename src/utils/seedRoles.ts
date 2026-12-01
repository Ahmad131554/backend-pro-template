import Role from "../models/role.model.js";
import AppLogger from "../library/logger.js";

export const seedRoles = async (): Promise<void> => {
  const defaultRoles = [
    { name: "user", description: "Standard application user" },
    { name: "admin", description: "Administrator with full access" },
  ];

  for (const role of defaultRoles) {
    await Role.updateOne(
      { name: role.name },
      { $setOnInsert: role },
      { upsert: true }
    );
  }

  AppLogger.info("Default roles verified/seeded successfully");
};
