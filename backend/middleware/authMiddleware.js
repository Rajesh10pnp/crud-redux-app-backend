// Temporary solution - remove protection
export const protect = async (req, res, next) => {
    try {
        // ✅ Temporary - directly user set kardo
        req.user = {
            _id: "650a1b2c3d4e5f0012345678"
        };
        next();
    } catch (error) {
        next(); // ✅ Error bhi ignore kardo
    }
};