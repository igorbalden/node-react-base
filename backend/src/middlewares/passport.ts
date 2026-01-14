import { getUserRepository } from "../database";
import { Strategy as LocalJwtStrategy, ExtractJwt } from "passport-jwt";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import config from "../config/config";
import { AppError, errorHandler } from "../utils/error-handling";

const localJwtStrategy = new LocalJwtStrategy(
  {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: config.jwtSecret as string
  },
  async (payload: any, done: any) => {
    try {
      const userRepository = getUserRepository();
      const user = await userRepository.findOne({ where: { id: payload.id } });
      if (user) {
        return done(null, user);
      }
      return done(null, null);
    } catch (error) {
      errorHandler.handleError(
        new AppError('database-operation-error', 'Database operation failed', 500, false, error)
      );
    }
  }
);

const googleStrategy = new GoogleStrategy(
  {
    clientID: config.googleClientId as string,
    clientSecret: config.googleClientSecret as string,
    callbackURL: `/auth/google/callback`,
  },
  async function (accessToken, refreshToken, profile, done) {
    const gUser = profile;
    const email = gUser?.emails?.[0]?.value;
    const google_id = gUser?.id;

    const userRepository = getUserRepository();
    const dbUser = await userRepository.findOne({ where: { email: email } });

    if (dbUser) {
      dbUser.google_access_token = accessToken;
      dbUser.google_id = google_id;
      await userRepository.save(dbUser);
    } else {
      const newUser = userRepository.create({
        email: email,
        google_id: google_id,
        google_access_token: accessToken,
      });
      await userRepository.save(newUser);
    }

    done(null, profile);
  }
);

export {localJwtStrategy, googleStrategy};