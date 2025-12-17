import {addTodo} from '../Controller/todoController.js'

import express from 'express';

const route=express.Router();

//crud
route.post('/addtodo',addTodo)

export default route