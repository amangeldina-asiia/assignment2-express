const validateProfile = (req, res, next) => {
    const { name, email, professionalTitle, biography } = req.body;

    if (
        !name ||
        !email ||
        !professionalTitle ||
        !biography
    ) {
        return res.status(400).json({
            error: "All fields are required"
        });
    }

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof professionalTitle !== "string" ||
        typeof biography !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        return res.status(400).json({
            error: "Invalid profile data"
        });
    }

    next();
};

module.exports = validateProfile;