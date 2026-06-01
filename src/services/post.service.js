const repository =
  require('../repositories/post.repository');

exports.createPost = async (
  body
) => {

  return repository.create(
    body.title,
    body.description
  );
};

exports.getAllPosts =
async () => {

  return repository.findAll();
};