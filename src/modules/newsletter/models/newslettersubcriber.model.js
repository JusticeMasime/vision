import { DataTypes, Model } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class NewsletterSubscriber extends Model {}

NewsletterSubscriber.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true
      }
    }
  },
  {
    sequelize,
    modelName: 'NewsletterSubscriber',
    tableName: 'tbl_newsletter_subscribers',
    timestamps: true,
    paranoid: true
  }
);

export default NewsletterSubscriber;