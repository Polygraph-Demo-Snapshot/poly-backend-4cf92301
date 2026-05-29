import { FastifyInstance, RouteShorthandOptions } from 'fastify';

const APP_TITLE = 'PolyShopping';

const getAppTitleOpts: RouteShorthandOptions = {
  schema: {
    tags: ['app'],
    summary: 'Get frontend webapp title',
    response: {
      200: {
        type: 'string',
      },
    },
  },
};

export default async function (fastify: FastifyInstance) {
  fastify.get('/api/app-title', getAppTitleOpts, async (_request, reply) => {
    return reply
      .type('application/json')
      .serializer(JSON.stringify)
      .send(APP_TITLE);
  });
}
