const { postsRepository } = require("../repositories")

const listPostService = async (tag) => {
    try {
        const result = await postsRepository.fetchAllPosts(tag);

        return result;
    } catch (error) {
        throw error;
    }
}

const getPostService = async (slug) => {
    try {
        const result = await postsRepository.getAPost(slug);

        return result;
    } catch (error) {
        throw error;
    }
}

const createPostService = async (data) => {
    try {
        console.log(data);
        const result = await postsRepository.createPost(data);

        return result;
    } catch (error) {
        throw error;
    }
}


module.exports = {
    listPostService,
    getPostService,
    createPostService
}