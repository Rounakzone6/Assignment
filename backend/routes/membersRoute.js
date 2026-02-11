import express from "express";
import {
  deletemember,
  updatemember,
  memberDetails,
  membersList,
  addMember,
} from "../controller/membersController.js";

const membersRoute = express.Router();

membersRoute.get("/", membersList);
membersRoute.get("/:id", memberDetails);
membersRoute.post("/", addMember);
membersRoute.put("/update/:id", updatemember);
membersRoute.delete("/delete/:id", deletemember);

export default membersRoute;
