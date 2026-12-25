import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
    try {
        const { token } = req.headers;
        if (!token) {
            console.log(`-----ERROR LOGGING IN ADMIN USER: NO TOKEN-----`);
            return res.json({ success: false, msg: "Not authorized. Login again" });
        }
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
            console.log(`-----ERROR LOGGING IN ADMIN USER: INCORRECT CREDENTIALS----`);
            return res.json({ success: false, msg: "Not authorized. Login again" });
        }
        next();
    } catch (error) {
        console.log(`-----ERROR LOGGING IN ADMIN USER:----- \n${error}`);
        res.json({ success: false, msg: `${error.message}` });
    }
}

export default adminAuth;
