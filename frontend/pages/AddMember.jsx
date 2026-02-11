import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const backendUrl = import.meta.env.VITE_BACKEND_URL;

const AddMember = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axios.post(`${backendUrl}/members`, {
        name,
        email,
      });
      if (response.data.success) {
        toast.success(response.data.message);
        setName("");
        setEmail("");
        navigate("/");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form
        className="w-80 mx-auto border flex flex-col gap-4 p-4 rounded-2xl"
        onSubmit={onSubmitHandler}
      >
        <p className="text-3xl font-medium text-center">Add New Member</p>
        <div className="flex flex-col">
          <label>Name</label>
          <input
            className="px-3 py-2 outline-none rounded border border-gray-400"
            type="name"
            value={name}
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="flex flex-col">
          <label>email</label>
          <input
            className="px-3 py-2 outline-none rounded border border-gray-400"
            type="email"
            value={email}
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button
          className="px-3 py-2 rounded bg-black text-white font-medium"
          type="submit"
        >
          {loading ? "Submitting" : "Add"}
        </button>
      </form>
    </div>
  );
};

export default AddMember;
