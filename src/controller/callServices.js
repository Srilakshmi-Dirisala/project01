const callService = async (method, req, res) => {
    try {
        const result = await method(req);

        return res.status(result.status || 200).json({
            message: result.message,
            data: result.data
        });

    } catch (error) {
        console.error("Controller error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = { callService };
