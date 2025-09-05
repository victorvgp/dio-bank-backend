import { Router } from "express";
import * as UserController from "../controllers/users.controller";

const usersRoutes = Router();

usersRoutes.get("/users", UserController.getUsers);
usersRoutes.post("/users", UserController.postUser);
usersRoutes.delete("/users/:id", UserController.deleteUser);
usersRoutes.patch("/users/:id", UserController.updateUser);
usersRoutes.get("/users/:id", UserController.getUserById);

export default usersRoutes;
