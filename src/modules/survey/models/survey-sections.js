import { DataTypes, Model } from 'sequelize';
import sequelize from './../../../../bootstrap/db.connection.js';

class SurveySection extends Model {}

SurveySection.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    survey_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'tbl_surveys',
        key: 'id'
      }
    },
    title: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT
    },
    order_index: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    is_repeatable: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  },
  {
    sequelize,
    modelName: 'SurveySection',
    tableName: 'tbl_survey_sections',
    timestamps: false,
    paranoid: true
  }
);

export default SurveySection;