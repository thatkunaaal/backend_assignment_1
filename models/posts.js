"use strict";
const { Model, Sequelize, NUMBER } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Posts extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Posts.init(
    {
      id : {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      slug: { type: Sequelize.STRING, unique: true },
      content: DataTypes.STRING,
      excerpt: DataTypes.STRING,
      publish_at: DataTypes.DATE,
      tags: DataTypes.JSON,
      author: {
        type: Sequelize.INTEGER,
        allowNull : false
      },
    },
    {
      sequelize,
      modelName: "Posts",
    },
  );
  return Posts;
};
