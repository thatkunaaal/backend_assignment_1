const { StatusCodes } = require("http-status-codes");
const { postService } = require("../services");
const { SuccessResponse, ErrorResponse } = require("../utils/common");

const listPostController = async (req, res) => {
  try {
    const tag = req.query.tag;
    const result = await postService.listPostService(tag);

    SuccessResponse.data = result;

    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;

    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
  }
};

const getPostController = async (req, res) => {
  try {
    const slug = req.params.slug;

    const result = await postService.getPostService(slug);

    SuccessResponse.data = result;

    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;

    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
  }
};

const createPostController = async (req, res) => {
  try {
    console.log(req.body);
    const { title, slug, content, excerpt, tags, author,publish_at } = req.body;
    const publish = publish_at ? publish_at : Date.now() ;
    const result = await postService.createPostService({title,slug,content,excerpt,tags,author,publish_at:publish});

    SuccessResponse.data = result;

    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;

    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
  }
};

module.exports = {
  listPostController,
  getPostController,
  createPostController,
};
