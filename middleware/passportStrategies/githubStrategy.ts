import dotenv from 'dotenv';
dotenv.config(); 
import { Strategy as GitHubStrategy } from 'passport-github2';
import { PassportStrategy } from '../../interfaces/index';
import { Request, Response, NextFunction } from "express";
import { Profile } from 'passport';
import { userModel, database } from '../../models/userModel';
import passport = require('passport');
import { getUserById } from '../../controllers/userController';

/*
FIX ME (types) 😭 FIXED
*/
passport.serializeUser(function (user: any, done: (err: any, id?: number | undefined) => void) {
  done(null, user.id);
});

/*
FIX ME (types) 😭 FIXED
*/
passport.deserializeUser(function (id: number, done: (err: any, user?: any) => void) {
  let user = getUserById(id);
  if (user) {
    done(null, user);
  } else {
    done({ message: "User not found" }, null);
  }
});

const githubStrategy: GitHubStrategy = new GitHubStrategy(
    {
        clientID: process.env.GITHUB_CLIENT_ID!,
        clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        callbackURL: "http://localhost:8000/auth/github/callback",
        passReqToCallback: true,
    },
    
    /* FIX ME 😭 */
    async (req: any, accessToken: any, refreshToken: any, profile: any, done: any) => {
      let user = null
      user = database.find(user => user.id === Number(profile.id))
      if (!user) {
        user = {name: String(profile.username), id: Number(profile.id), password: "", email: "", role: "user"}
        database.push(user)
      }
      done(null, user)
    },
);

const passportGitHubStrategy: PassportStrategy = {
    name: 'github',
    strategy: githubStrategy,
};

export default passportGitHubStrategy;
