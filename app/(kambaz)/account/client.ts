import axios from "axios";
import type { User } from "./AccountContext";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const USERS_API = `${HTTP_SERVER}/api/users`;

export const signin = async (credentials: {
  username: string;
  password: string;
}): Promise<User | null> => {
  const response = await axiosWithCredentials.post<User | null>(
    `${USERS_API}/signin`,
    credentials,
  );
  return response.data;
};

export const signup = async (user: Omit<User, "_id">): Promise<User> => {
  const response = await axiosWithCredentials.post<User>(
    `${USERS_API}/signup`,
    user,
  );
  return response.data;
};

export const updateUser = async (user: User): Promise<User> => {
  const response = await axiosWithCredentials.put<User>(
    `${USERS_API}/${user._id}`,
    user,
  );
  return response.data;
};

export const profile = async (): Promise<User | null> => {
  const response = await axiosWithCredentials.get<User | null>(
    `${USERS_API}/profile`,
  );
  return response.data;
};

export const signout = async (): Promise<string> => {
  const response = await axiosWithCredentials.post<string>(
    `${USERS_API}/signout`,
  );
  return response.data;
};
