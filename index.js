// 1. Import json-server
const JSONServer = require('json-server');

// 2. Create server
const sunrisereg = JSONServer.create();

// 3. Create middleware
const middleware = JSONServer.defaults();

// 4. Define port to run the server
const PORT = process.env.PORT || 3001;

// 5. Use middleware
sunrisereg.use(middleware);

// 6. Import db.json file
const router = JSONServer.router("db.json");

// 7. Use router
sunrisereg.use(router);

// 8. Tell server to listen for client requests
sunrisereg.listen(PORT, () => {
    console.log(`SUNRISE REG started at PORT number ${PORT}`);
});
