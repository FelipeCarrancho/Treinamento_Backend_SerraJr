import { prisma } from "../lib/prisma";
import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";

export const roomController: FastifyPluginAsyncZod = async (app) => {
  const { z } = await import("zod");

  app.post(
    "/room",
    {
      schema: {
        body: z.object({
          name: z.string(),
          capacidade: z.string(),
          local: z.string(),
          descrição: z.string(),
        }),
        response: {
          201: z.object({
            id: z.string(),
            name: z.string(),
            capacidade: z.string(),
            local: z.string(),
            descrição: z.string(),
          }),
          500: z.object({
            error: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { name, capacidade, local, descrição } = request.body;

      if (!name || !capacidade || !local || !descrição) {
        return reply
          .status(400)
          .send({
            error: "Nome, capacidade, local e descrição são obrigatórios",
          });
      }

      try {
        const newRoom = await prisma.room.create({
          data: {
            name,
            capacidade,
            local,
            descrição,
          },
        });
        reply.status(201).send(newRoom);
      } catch (error) {
        reply.status(500).send({ error: "Erro ao adicionar!" });
      }
    }
  );

  app.get(
    "/room",
    {
      schema: {
        response: {
          200: z.array(
            z.object({
              id: z.string(),
              name: z.string(),
              capacidade: z.string(),
              local: z.string(),
              descrição: z.string(),
            })
          ),
          500: z.object({
            error: z.string(),
          }),
        },
      },
    },
    async (_, reply) => {
      try {
        const rooms = await prisma.room.findMany();
        reply.send(rooms);
      } catch (error) {
        reply.status(500).send({ error: "Erro ao pegar as infos." });
      }
    }
  );

  app.put(
    "/room/:id",
    {
      schema: {
        params: z.object({
          id: z.string(),
        }),
        body: z.object({
          name: z.string(),
          capacidade: z.string(),
          local: z.string(),
          descrição: z.string(),
        }),
        response: {
          200: z.object({
            id: z.string(),
            name: z.string(),
            capacidade: z.string(),
            local: z.string(),
            descrição: z.string(),
          }),
          500: z.object({
            error: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      const { name, capacidade, local, descrição } = request.body;

      try {
        const updateRoom = await prisma.room.update({
          where: { id },
          data: {
            name,
            capacidade,
            local,
            descrição,
          },
        });
        reply.status(200).send(updateRoom);
      } catch (error) {
        reply.status(500).send({ error: "Erro ao adicionar a descrição" });
      }
    }
  );

  app.delete(
    "/room/:id",
    {
      schema: {
        params: z.object({
          id: z.string(),
        }),
        response: {
          200: z.object({
            message: z.string(),
          }),
          500: z.object({
            error: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      try {
        await prisma.room.delete({
          where: { id },
        });
      } catch (error) {
        reply.status(500).send({ error: "Erro ao remover a descrição" });
      }

      reply.send({ message: "sala deletada" });
    }
  );
};
