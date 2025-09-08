import { DataTypes, Model } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class SurveyAnalytics extends Model {}

SurveyAnalytics.init(
  {
    answer_value: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    response_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    last_updated: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  },
  {
    sequelize,
    modelName: 'SurveyAnalytics',
    tableName: 'tbl_survey_analytics',
    timestamps: false,
    paranoid: true
  }
);

export default SurveyAnalytics;