// middleware/authMiddleware.js
const checkRole = (allowedRole) => {
    return (req, res, next) => {
        const userRole = req.headers['x-user-role'];
        
        if (!userRole) {
            return res.status(401).json({ message: "Akses ditolak: Header x-user-role tidak ditemukan" });
        }

        if (userRole === allowedRole) {
            next(); // Lanjut jika role sesuai
        } else {
            return res.status(403).json({ message: `Akses ditolak: Hanya untuk ${allowedRole}` });
        }
    };
};

module.exports = { checkRole };