//import { AuthenticationController } from './authentication.controller';
const AuthenticationController = require('./authentication.controller');
//import validationMiddleware from './middleware/auth';
//import CreateUserDto from '../user/user.dto';
//import { AuthenticationService } from './services/authentication.service';
 
describe('Controller Test', () => {
    it('signup should exist', () => {
        let authenticationController = new AuthenticationController();
        expect(authenticationController).toBeDefined();
    })
})