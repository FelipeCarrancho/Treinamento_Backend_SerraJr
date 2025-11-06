import fastify from 'fastify'
import { roomController } from './routes/roomCrontrol'
import { serializerCompiler, validatorCompiler, ZodTypeProvider } from 'fastify-type-provider-zod'
import { createUser } from './routes/create-user'
import fastifyJwt from 'fastify-jwt'
import { login } from './routes/login'
import { profile } from './routes/profile'

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setSerializerCompiler(serializerCompiler);
app.setValidatorCompiler(validatorCompiler);

app.register(roomController);

app.register(createUser);
app.register(login);
app.register(profile)

app.register(fastifyJwt, {
  secret: "secret",
});

app.get('/', () => {
    return 'Hello Felipe Carrancho'
})

app.listen({port:3333}).then(() => {
    console.log('HTTP server running')
})
