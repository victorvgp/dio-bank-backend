import { Request, Response } from "express";
import * as service from "../services/user.service";
import { UserModel } from "../models/user.model";

export async function getUsers(req: Request, res: Response) {
  const httpResponse = await service.getUsersService();
  res.status(httpResponse.statusCode).json(httpResponse.body);
}

export async function postUser(req: Request, res: Response) {
  const bodyValue = req.body;
  const httpResponse = await service.createUserService(bodyValue);

  res.status(httpResponse.statusCode).json(httpResponse.body);
}

export async function deleteUser(req: Request, res: Response) {
  const id = parseInt(req.params.id);
  const httpResponse = await service.deleteUserService(id);
  res.status(httpResponse.statusCode).json(httpResponse.body);
}

export async function updateUser(req: Request, res: Response) {
  const id = parseInt(req.params.id);
  const bodyValue: UserModel = req.body;

  const httpResponse = await service.updateUserService(id, bodyValue);
  res.status(httpResponse.statusCode).json(httpResponse.body);
}

export async function getUserById(req: Request, res: Response) {
  const id = parseInt(req.params.id);
  const httpResponse = await service.getUserByIdService(id);

  res.status(httpResponse.statusCode).json(httpResponse.body);
}
