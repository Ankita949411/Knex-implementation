import { Request, Response } from "express";
import db from "../db/knex";

export const getUsers = async (req: Request, res: Response) => {
  const users = await db("users").select("*");
  res.json({ users: users });
};

export const addUser = async (req: Request, res: Response) => {
  const { name, email } = req.body;
  const existingUser = await db("users").where({ email }).first();
  if (existingUser) {
    return res.status(409).json({ message: "User already exists" });
  } else if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }
  await db("users").insert({ name, email });
  res.status(201).json({ message: "User added" });
};
