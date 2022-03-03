import app from '@server/app'
import request from 'supertest'
import httpStatus from 'http-status'

describe('POST /v1/authentication/signup', () => {
    it('responds with code 400', async () => {
        await request(app)
            .post('/v1/authentication/signup')
            .expect(httpStatus.BAD_REQUEST);
    });

    // Example test signup, 
    // it('responds with code 200', async () => {
    //     const body = { email: "email@email.com" };
    //     await request(app)
    //         .post('/v1/authentication/signup')
    //         .send(body)
    //         .expect(httpStatus.OK);
    // });
});
