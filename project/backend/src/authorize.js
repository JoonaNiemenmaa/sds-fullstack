import jwt from "jsonwebtoken";
import User from "./models/User.js";

const authorize = async (request, response, next) => {
  const token = request.cookies.token;

  if (!token) return response.status(404).json({ message: "no token cookie" });

  try {
    const payload = jwt.verify(token, process.env.SECRET || "peanuts");

    request.user = payload;
    next();
  } catch (error) {
    return response.status(401).send({ message: "token verification failed" });
  }
};

export default authorize;
