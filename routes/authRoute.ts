import express from "express";
import passport from 'passport';
import { forwardAuthenticated } from "../middleware/checkAuth";


const router = express.Router();

router.get("/login", forwardAuthenticated, (req, res) => {
  const error = req.session.messages?.at(0) || "";
  res.render("login", { error });
})

router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/dashboard",
    failureRedirect: "/auth/login",
    failureMessage: true,
    /* FIX ME: 😭 failureMsg needed when login fails */
  })
);

router.get("/logout", (req, res) => {
  req.logout((err) => {
    if (err) console.log(err);
  });
  res.redirect("/auth/login");
});

router.get('/github',
  passport.authenticate('github', { 
    scope: [ 'user:email' ] 
  }));

router.get('/github/callback', 
  passport.authenticate('github', { 
    failureRedirect: '/auth/login' 
  }),
  function(req, res) {
    res.redirect('/dashboard');
});

export default router;
