import Log from "../model/Log.js"



export const logAdminAction = async(req, action, resource, details = {}) => {
    try {
        await Log.create({
            admin: req.user._id,
            action,
            resource,
            details,
            ipAdress: req.id || req.headers['x-forwarded-for']
        })
    } catch (error) {
        console.error('Failed to write admin log:', error.message)
    }
}