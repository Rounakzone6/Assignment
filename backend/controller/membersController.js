import membersModel from "../models/membersModel.js";

const addMember = async (req, res) => {
  try {
    const { name, email } = req.body;
    const members = await membersModel.findOne({ email });
    if (members)
      return res.json({ success: false, message: "members already exists." });

    const newmembers = await membersModel({
      name,
      email,
    });
    await newmembers.save();

    res.json({ success: true, message: "New Member added" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const membersList = async (req, res) => {
  try {
    const members = await membersModel.find({});
    res.json({ success: true, members });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const memberDetails = async (req, res) => {
  try {
    const memberId = req.params.id;
    const memberDetails = await membersModel.findOne({ _id: memberId });
    if (!memberDetails)
      return res.json({ success: false, message: "user doesn't exists." });
    res.json({ success: true, memberDetails });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const updatemember = async (req, res) => {
  try {
    const memberId = req.params.id;
    const { name, email } = req.body;
    const member = await membersModel.findById({ _id: membersId });
    if (!member)
      return res.json({ success: false, message: "member does not exists." });

    const updatedmember = await membersModel.findByIdAndUpdate(
      { _id: memberId },
      { name, email },
      { new: true },
    );
    res.json({ success: true, message: "member Data Updated." });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const deletemember = async (req, res) => {
  try {
    const memberId = req.body.id;
    const member = await membersModel.findById({ _id: memberId });
    if (!member)
      return res.json({ success: false, message: "member does not exists." });

    const deletedmember = await membersModel.findByIsAndDelete({
      _id: memberId,
    });

    res.json({ success: true, message: "Member removed." });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { addMember, memberDetails, membersList, updatemember, deletemember };
