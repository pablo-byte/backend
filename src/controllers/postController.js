const PostModel = require('../models/postModel');

const postController = {
  // Obtener todos los posts
  getAllPosts: async (req, res) => {
    try {
      const posts = await PostModel.getAll();
      res.json(posts);
    } catch (error) {
      console.error('Error al obtener posts:', error);
      res.status(500).json({ error: 'Error al obtener los posts' });
    }
  },

  // Crear un nuevo post
  createPost: async (req, res) => {
    try {
      const { name, description } = req.body;

      if (!name || !description) {
        return res.status(400).json({ 
          error: 'Los campos name y description son requeridos' 
        });
      }

      const newPost = await PostModel.create(name, description);
      res.status(201).json(newPost);
    } catch (error) {
      console.error('Error al crear post:', error);
      res.status(500).json({ error: 'Error al crear el post' });
    }
  },

  // Eliminar un post
  deletePost: async (req, res) => {
    try {
      const { id } = req.params;
      const deletedPost = await PostModel.delete(id);

      if (!deletedPost) {
        return res.status(404).json({ error: 'Post no encontrado' });
      }

      res.json(deletedPost);
    } catch (error) {
      console.error('Error al eliminar post:', error);
      res.status(500).json({ error: 'Error al eliminar el post' });
    }
  }
};

module.exports = postController;

