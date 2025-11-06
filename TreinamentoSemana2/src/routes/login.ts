import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma";
import { verifyPassword } from "../utils/hash";

export function login(app: FastifyInstance) {
  const { z } = require("zod");

  const loginSchema = z.object({
    email: z.string(),
    password: z.string(),
  });

  app.post("/login", async (req, res) => {
    try {
      const { email, password } = loginSchema.parse(req.body);
      const user = await prisma.user.findUnique({
        where: { email },
      });

      if (!user) {
        return res.status(400).send({ error: "Usuário não encontrado" });
      }

      const isPassword = await verifyPassword(password, user.password);
      if (!isPassword) {
        return res.status(400).send({ error: "Senha incorreta" });
      }

      const token = app.jwt.sign({ userId: user.id, email: user.email });

      return res.status(200).send({ token });
    } catch (error) {
      return res.status(500).send({ error: "Erro ao fazer login" });
    }
  });
}
