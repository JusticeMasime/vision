import { DataTypes, Model } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class NewsletterLog extends Model {}

NewsletterLog.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    event_type: {
      type: DataTypes.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: 'NewsletterLog',
    tableName: 'tbl_newsletter_logs',
    timestamps: true,
    paranoid: true
  }
);

export default NewsletterLog;