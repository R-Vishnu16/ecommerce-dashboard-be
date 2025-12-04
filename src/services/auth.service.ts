import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../prisma/client";
import { RegisterUserDTO, LoginDTO, Role } from "../types/user.types";

export class AuthService {
  async register(data: RegisterUserDTO) {
    const exist = await prisma.user.findUnique({ where: { email: data.email } });
    if (exist) throw new Error("Email already exists");

    const hashed = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashed,
        role: data.role || Role.CUSTOMER_SUPPORT,
      },
    });

    return user;
  }

  async login(data: LoginDTO) {
    const user = await prisma.user.findUnique({ where: { email: data.email } });
    if (!user) throw new Error("Invalid email or password");

    const match = await bcrypt.compare(data.password, user.password);
    if (!match) throw new Error("Invalid email or password");

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" }
    );

    return { token, user };
  }
}
