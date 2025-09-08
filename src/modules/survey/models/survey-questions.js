import { DataTypes, Model } from 'sequelize';
import sequelize from './../../../../bootstrap/db.connection.js';

class SurveyQuestion extends Model {}

SurveyQuestion.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    section_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'tbl_survey_sections',
        key: 'id'
      }
    },
    question_text: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    question_type: {
      type: DataTypes.STRING,
      allowNull: false
    },
    is_required: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    order_index: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    config: {
      type: DataTypes.JSONB
    }
  },
  {
    sequelize,
    modelName: 'SurveyQuestion',
    tableName: 'tbl_survey_questions',
    timestamps: false,
    paranoid: true
  }
);

export default SurveyQuestion;