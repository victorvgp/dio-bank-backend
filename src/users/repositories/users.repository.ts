import { UserModel } from "../models/user.model";

const database: UserModel[] = [
  { id: 1, name: "Victor", email: "victor@gmail.com", password: "123456" },
  { id: 2, name: "Debora", email: "debora@gmail.com", password: "654321" },
  { id: 3, name: "Isaac", email: "isaac@gmail.com", password: "1432" },
];

export async function findAllUsers(): Promise<UserModel[]> {
  return database;
}

export async function insertUser(user: UserModel) {
  database.push(user);
}

export async function findUserById(id: number): Promise<UserModel | undefined> {
  return database.find((user) => user.id === id);
}

export async function deleteOneUser(id: number) {
  const index = database.findIndex((user) => user.id === id);
  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }
  return false;
}

export async function findAndModifyUser(id: number, bodyValue: UserModel): Promise<UserModel> {
  const userIndex = database.findIndex((user) => user.id === id);
  if (userIndex !== -1) {
    database[userIndex] = bodyValue;
  }
  return database[userIndex];
}
