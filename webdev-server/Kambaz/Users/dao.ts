import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function UsersDao() {
  const findAllUsers = () => model.find();

  const findUserById = (userId: string) =>
    model.findById(userId);

  const findUserByUsername = (username: string) =>
    model.findOne({ username });

  const findUserByCredentials = (username: string, password: string) =>
    model.findOne({ username, password });

  const updateUser = (userId: string, user: any) =>
    model.updateOne({ _id: userId }, { $set: user });

  const findUsersByRole = (role: string) =>
    model.find({ role });

  const findUsersByPartialName = (partialName: string) => {
    const regex = new RegExp(partialName, "i");
    return model.find({
      $or: [
        { firstName: { $regex: regex } },
        { lastName: { $regex: regex } },
      ],
    });
  };

  const deleteUser = (userId: string) =>
    model.findByIdAndDelete(userId);

  const createUser = (user: any) => {
    const newUser = { ...user, _id: uuidv4() };
    return model.create(newUser);
  };

  return {
    createUser,
    findAllUsers,
    findUserById,
    findUserByUsername,
    findUserByCredentials,
    updateUser,
    deleteUser,
    findUsersByRole,
    findUsersByPartialName,
  };
}