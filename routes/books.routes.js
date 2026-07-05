import express from 'express';
import {getbook} from '../controllers/books.controllers.js'
import {getbookid} from '../controllers/books.controllers.js'
import {getautor} from '../controllers/books.controllers.js'

const router = express.Router();

router.get('/',getbook);
router.get('/work/:workId',getbookid);
router.get('/author',getautor);

export default router;