import { DataTypes, Model } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class SurveyAnswer extends Model {}

SurveyAnswer.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    answer_value: {
      type: DataTypes.TEXT,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: 'SurveyAnswer',
    tableName: 'tbl_survey_answers',
    timestamps: false,
    paranoid: true
  }
);

export default SurveyAnswer;