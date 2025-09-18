
export const getHealth = async(req,res)=>{
    try {
        res.status(200).json({
            status:"UP",
            message:"Service is healthy"
        })
    } catch (error) {
        res.status(500).json({
            status:'Down',
            message:"Service is unhealthy"
        })
    }
}