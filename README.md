# :pushpin: Alchemist App

[![Generic badge](https://img.shields.io/badge/Express-4.17.3-blue)](https://expressjs.com/)
[![Generic badge](https://img.shields.io/badge/Typescript-4.1.0-blue)](https://www.typescriptlang.org/)
[![pipeline status](https://gitlab.cs.ui.ac.id/ppl-fasilkom-ui/2022/Kelas-B/bismillah-a/alchemist/badges/main/pipeline.svg)](https://gitlab.cs.ui.ac.id/ppl-fasilkom-ui/2022/Kelas-B/bismillah-a/alchemist/-/commits/main)
[![coverage report](https://gitlab.cs.ui.ac.id/ppl-fasilkom-ui/2022/Kelas-B/bismillah-a/alchemist/badges/main/coverage.svg)](https://gitlab.cs.ui.ac.id/ppl-fasilkom-ui/2022/Kelas-B/bismillah-a/alchemist/-/commits/main)
[![Generic badge](https://img.shields.io/badge/development-v1.0.0-brightgreen)](https://gitlab.cs.ui.ac.id/ppl-fasilkom-ui/2022/Kelas-B/bismillah-a/alchemist)

Alchemist app

### 🚚 How to run

Example how to serve app
```shell
cd functions
npm install
npm serve
```

Example how to build app
```shell
cd functions
npm install
npm build
```

### :new: Example how to TDD

inside `__tests__/integration` folder create your own spec.ts

```typscript
describe("GET /v1/location/province", () => {
    setupMockFirebaseAuthidTokenSuccess(admin);
    admin.initializeApp();
    it("responds with code 200", async () => {
        await request(app)
            .get("/v1/location/province")
            .set({ Authorization: "Bearer dummyToken" })
            .expect(httpStatus.OK);
    });
});
```

Above is example how to create test. so what is `setupMockFirebaseAuthidTokenSuccess(admin)`?.
before each test this setup will mock how your service will act. see `functions\__tests__\integration\location.spec.ts` folder

### :new: Versioning

Using Semantic Versioning 2.0.0

Major.Minor.Patch

Given a version number MAJOR.MINOR.PATCH, increment the:

1. MAJOR version when you make incompatible API changes,
2. MINOR version when you add functionality in a backwards compatible manner, and
3. PATCH version when you make backwards compatible bug fixes.
Additional labels for pre-release and build metadata are available as extensions to the MAJOR.MINOR.PATCH format.
