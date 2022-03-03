// import functions from 'firebase-functions-test';
import * as admin from 'firebase-admin';
admin.initializeApp();
beforeAll(async () => {
    // admin.initializeApp()
});

beforeEach(async () => {
    //     const testEnv = functions({
    //     databaseURL: 'https://firestarter-96e46.firebaseio.com',
    //     storageBucket: 'firestarter-96e46.appspot.com',
    //     projectId: 'firestarter-96e46',
    //   }, './service-account.json');


    // // Provide 3rd party API keys
    // testEnv.mockConfig({ someapi: { key: 'abc123' }});
    // Now we can require index.js and save the exports inside a namespace called myFunctions.
});