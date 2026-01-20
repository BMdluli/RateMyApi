// import { prisma } from "../../config/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { BadRequestError } from "../../common/errors/http-errors";
import { prisma } from "../../config/prisma";

export class AuthService {
  async register(email: string, password: string) {
    // check if user exists
    const userExists = await prisma.user.findUnique({
      where: { email },
    });

    console.log(userExists);

    if (userExists !== null) {
      throw new BadRequestError("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });

    return this.generateToken(user.id);
  }

  async login(email: string, password: string) {
    // find user by email
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new BadRequestError("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new BadRequestError("Invalid email or password");
    }

    return this.generateToken(user.id);
  }

  private generateToken(userId: string) {
    const secret = process.env.JWT_SECRET || "defaultsecret";
    const expiresIn =
      parseInt(process.env.JWT_EXPIRES_IN || "1860000") || 1860000;

    return jwt.sign({ userId }, secret, { expiresIn });
  }
}
