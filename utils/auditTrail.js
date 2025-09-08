import logger from "./../logger/logger.js";
import dotenv from 'dotenv';
import {sendAuditToKafka} from "./../kafka-service/kafkaService.js"
dotenv.config();


export const postAuditTrail = async (req, data) => {
    try {
        const auditTrailData = {
            service_name: 'core-service',
            user_email: req.user.email,
            action: req.method,
            resource: req.originalUrl,
            user_id: req.user.id,
            username: req.user.first_name + ' ' + req.user.last_name,
            execution_time: 0.3,
            ip_address: req.device_ip,
            location: "_",
            user_agent: `${req.device_browser}/${req.device_browser_version}`,
            device_type: req.device_type,
            device_model: req.device_name,
            os: req.device_os,
            browser: req.device_browser,
            auth_method: "token",
            roles: req.user.role ? req.user.role.title : 'user',
            is_successful: true,
            ...data,
        }

        const audit_event = process.env.AUDIT_EVENT || 'AUDIT_TRAIL';

        await sendAuditToKafka(audit_event, auditTrailData)
    }
    catch (error) {
        console.log(error);
        logger.error('Error in auditTrail:', error.response?.data || error.message);
    }
}
