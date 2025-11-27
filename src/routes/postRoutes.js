const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');

// GET /api/posts - Obtener todos los posts
router.get('/', postController.getAllPosts);

// POST /api/posts - Crear un nuevo post
router.post('/', postController.createPost);

// DELETE /api/posts/:id - Eliminar un post
router.delete('/:id', postController.deletePost);

module.exports = router;

