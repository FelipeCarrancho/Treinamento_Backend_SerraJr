import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma";
import { hashPassword } from "../utils/hash";
import z from "zod";

export async function createUser(app: FastifyInstance) {

  const createUserSchema = z.object({
    name: z.string().min(1, "Nome é obrigatório"),
    email: z.string().email("Formato de email inválido"),
    password: z.string().min(8, "A senha precisa ter pelo menos 8 caracteres"),
  });

  app.post("/user", async (req, res) => {
    const { name, email, password } = createUserSchema.parse(req.body);

    const existeUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existeUser) {
      return res.status(400).send({ error: "Usuário já existe" });
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    return res.status(201).send(user);
  });
}
