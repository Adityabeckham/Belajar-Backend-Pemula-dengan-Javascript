const Hapi = require('@hapi/hapi');
const routes = require('./routes');

// Fungsi pembungkus async harus ada agar 'await' bisa bekerja
const init = async () => {
  const server = Hapi.server({
    port: 9000,
    host: 'localhost',
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  });

  server.route(routes);

  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
};

// Jalankan fungsi init
init();