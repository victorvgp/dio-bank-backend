import * as HttpResponse from "../../utils/http-helper";
import { UserModel } from "../models/user.model";
import * as UserRepository from "../repositories/users.repository";

export async function getUsersService() {
  const data = await UserRepository.findAllUsers();
  let response = null;
  data ? (response = await HttpResponse.OK(data)) : (response = await HttpResponse.noContent(data));

  return response;
}

export async function createUserService(user: UserModel) {
  let response = null;
  // Verifica se o objeto não está vazio
  if (Object.keys(user).length === 0) {
    return await HttpResponse.badRequest();
  }
  // Validação de email simples
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(user.email)) {
    return await HttpResponse.badRequest();
  }
  // Validação de senha (mínimo 6 caracteres, pelo menos 1 número e 1 letra)
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
  if (!passwordRegex.test(user.password)) {
    return await HttpResponse.badRequest();
  }

  await UserRepository.insertUser(user);

  response = await HttpResponse.created();
  return response;
}

export async function deleteUserService(id: number) {
  let response = null;
  const isDeleted = await UserRepository.deleteOneUser(id);
  if (isDeleted) {
    response = await HttpResponse.OK({ message: "deleted" });
  } else {
    response = await HttpResponse.badRequest();
  }
  return response;
}

export async function updateUserService(id: number, bodyValue: UserModel) {
  const data = await UserRepository.findAndModifyUser(id, bodyValue);
  let response = null;
  if (Object.keys(data).length === 0) {
    response = await HttpResponse.badRequest();
  } else {
    response = await HttpResponse.OK(data);
  }
  return response;
}

export async function getUserByIdService(id: number) {
  const data = await UserRepository.findUserById(id);
  let response = null;

  data ? (response = await HttpResponse.OK(data)) : (response = await HttpResponse.noContent(data));

  return response;
}
