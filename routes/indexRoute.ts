import express from "express";
const router = express.Router();
import { ensureAuthenticated } from "../middleware/checkAuth";

router.get("/", (req, res) => {
  res.send("welcome");
});

// router.get("/dashboard", ensureAuthenticated, (req, res) => {
//   const store = req.sessionStore
//   store.all?.((err, sessions) => {
//     const sids = Object.keys(sessions ?? {})
//     res.render("dashboard", {
//         user: req.user,
//         sids: sids
//       });
//   })
// });

router.get("/dashboard", ensureAuthenticated, (req, res) => {
  res.render("dashboard", { user: req.user })
})

router.get("/admin", ensureAuthenticated, (req, res) => {
  const currentUser = req.user;
  if (currentUser?.role === "admin") {
    const store = req.sessionStore
    store.all?.((err, sessions) => {
    const sids = Object.keys(sessions ?? {})
    res.render("admin", {
      user: req.user,
      sessions: sessions || {},
      sids: sids
    });
  })
  } else {
    res.redirect("/dashboard")
  }
})

router.post("/admin/:sid/delete", ensureAuthenticated, (req, res) => {
  if (req.user?.role !== "admin") {
    return res.redirect("/dashboard");
  }
  const sid = req.params.sid;
  req.sessionStore.destroy(sid, (err) => {
    if (err) {
      console.error("Error destroying session:", err);
    }
    res.redirect("/admin");
  });
});

export default router;
