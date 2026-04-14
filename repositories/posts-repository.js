const Posts = require("../models/index");

const fetchAllPosts = async (tag) => {
  try {
    let result;
    if (tag) {
      result = await Posts.findAll({
        where: {
          tags: tag,
        },
      });
    } else {
      result = await Posts.findAll();
    }

    return result;
  } catch (error) {
    throw new Error("Issues in fetching all the posts.");
  }
};

const getAPost = async (slug) => {
    try {
        if(!slug){
            throw new Error("Slug is empty, please provide a slug");
        }

        const result = await Posts.findOne({where : {slug: slug}});
        return result;

    } catch (error) {
        throw error;
    }
}

const createPost = async (data) => {
    try {
        const result = await Posts.create(data);

        return result;
    } catch (error) {
      console.log(error);
        throw error;
    }
}

module.exports = {
  fetchAllPosts,
  getAPost,
  createPost
};
