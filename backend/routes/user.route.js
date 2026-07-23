import express from 'express';
import { ensureAuthenticated } from '../middleware/ensureAuthenticated.js';
import { getLikes, getUserProfileAndRepos, likeProfile } from '../controllers/user.controller.js';

const router = express.Router();

router.get("/profile/:username", getUserProfileAndRepos);
router.post("/like/:username", ensureAuthenticated, likeProfile);
router.get("/likes", ensureAuthenticated, getLikes);

export default router;