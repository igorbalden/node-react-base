import supertest from "supertest";
import { getUserRepository } from "../../database";
import { createApp } from '../../app';
import { initializeDatabase } from "../../database";

const app = createApp();

describe('User controller tests.', ()=> {

  beforeAll(async ()=> {
    await initializeDatabase();
  });

  afterAll(async ()=> {
    const userRepository = getUserRepository();
    await userRepository.clear();
  });

  const signupInput = {
    "email": "uemail",
    "password": "123456",
  }

  describe('SignUp new user with proper input', ()=> {
    it("Must return 201, and user data", async ()=> {
      const { statusCode, body } = await supertest(app)
        .post("/signup")
        .set('Content-type', 'application/json')
        .send(signupInput);

      expect(statusCode).toBe(201);

      expect(body.email).toBe(signupInput.email);
    });
  });

});