import express from "express";
import usersRoutes from "./users/routes/users.routes";

export default function app() {
  const app = express();
  app.use(express.json());
  app.use("/api", usersRoutes);

  return app;
}
