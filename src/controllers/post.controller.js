const service =
  require('../services/post.service');

const {
  successResponse,
  errorResponse
} = require('../utils/response.util');

exports.createPost =
async (req, res) => {

  try {

    const result =
      await service.createPost(
        req.body
      );

    return successResponse(
      res,
      'Post created',
      result,
      201
    );

  } catch (error) {

    console.error(error);

    return errorResponse(
      res,
      'Internal server error'
    );
  }
};

exports.getAllPosts =
async (req, res) => {

  try {

    const posts =
      await service.getAllPosts();

    return successResponse(
      res,
      'Posts fetched',
      posts
    );

  } catch (error) {

    return errorResponse(
      res,
      'Internal server error'
    );
  }
};