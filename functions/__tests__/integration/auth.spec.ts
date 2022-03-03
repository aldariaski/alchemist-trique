import app from '@server/app'
import request from 'supertest'
import httpStatus from 'http-status'
//import * as admin from 'firebase-admin';

describe('POST /v1/authentication/signup', () => {
    it('responds with code 400', async () => {
        await request(app)
            .post('/v1/authentication/signup')
            .expect(httpStatus.BAD_REQUEST);
    });

    it('responds with code 200', async () => {

        jest.setTimeout(6000);

        //const somethingSpy = jest.spyOn(myObj, 'doSomething');

        const body = { 
            email: "email", 
            name: "name",
            password: "password", 
            phoneNumber: "phoneNumber",
            province: "province",
            city: "city",
            provinceCode: "wow",
            cityCode: "cityCode"
        };
        
        await request(app)
            .post('/v1/authentication/signup')
            .send(body)
            .expect(httpStatus.OK);
    });
    
    it('responds with code BAD REQUEST', async () => {
        jest.setTimeout(6000);

        const body = { 
            name: "name",
            phoneNumber: "phoneNumber",
            province: "province",
            city: "city",
            provinceCode: "wow",
            cityCode: "cityCode"
        };

        await request(app)
            .post('/v1/authentication/signup')
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });
});
