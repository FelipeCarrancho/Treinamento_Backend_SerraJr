import { FastifyInstance } from "fastify";

export function profile(app: FastifyInstance) {
  app.addHook("onRequest", async (req, reply) => {
    try {
      await req.jwtVerify();
    } catch (err) {
      return reply.status(401).send({ error: "Token inválido ou expirado" });
    }
  });

  app.get("/profile", async (req, res) => {
    const user = req.user;

    if (!user) {
      return res.status(404).send({ error: "Usuário não encontrado" });
    }

    return req.user;
  });
}
