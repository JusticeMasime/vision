import { DataTypes, Model } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class SurveyResponse extends Model {}

SurveyResponse.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    session_id: {
      type: DataTypes.STRING
    },
    ip_address: {
      type: DataTypes.STRING
    },
    user_agent: {
      type: DataTypes.TEXT
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'started'
    },
    started_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    submitted_at: {
      type: DataTypes.DATE
    }
  },
  {
    sequelize,
    modelName: 'SurveyResponse',
    tableName: 'tbl_survey_responses',
    timestamps: false,
    paranoid: false
  }
);

export default SurveyResponse;