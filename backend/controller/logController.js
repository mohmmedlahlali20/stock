import Log from '../model/Log.js'

export const getAdminLogs = async (req, res) => {
    try {
        
        const logs = await Log.find()
            .populate('admin', 'name email')
            .sort({ createAt: -1 })

        res.status(200).json(logs)
    } catch (error) {
        res.status(500).json({message: error.message})

    }
}