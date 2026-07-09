import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

const AdminUpdate = () => {
  const [problems, setProblems] = useState([]);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    difficulty: "",
  });

  // SAME as AdminDelete
  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      setLoading(true);
      const { data } = await axiosClient.get("/problem/getAllProblem");
      setProblems(data);
    } catch (err) {
      setError("Failed to fetch problems");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (problem) => {
    setSelectedProblem(problem);
    setFormData({
      title: problem.title,
      description: problem.description || "",
      difficulty: problem.difficulty || "",
    });
  };

  const handleUpdate = async () => {
    try {
      await axiosClient.put(
        `/problem/update/${selectedProblem._id}`,
        formData
      );
      alert("Problem updated successfully");
      setSelectedProblem(null);
      fetchProblems(); // refresh list
    } catch (err) {
      setError("Failed to update problem");
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error shadow-lg my-4">
        <span>{error}</span>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Update Problems</h1>

      {!selectedProblem && (
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Difficulty</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {problems.map((problem, index) => (
              <tr key={problem._id}>
                <td>{index + 1}</td>
                <td>{problem.title}</td>
                <td>{problem.difficulty}</td>
                <td>
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => handleSelect(problem)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selectedProblem && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-4">
            Editing: {selectedProblem.title}
          </h2>

          <input
            className="input input-bordered w-full mb-3"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            placeholder="Title"
          />

          <textarea
            className="textarea textarea-bordered w-full mb-3"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="Description"
          />

          <select
            className="select select-bordered w-full mb-3"
            value={formData.difficulty}
            onChange={(e) =>
              setFormData({ ...formData, difficulty: e.target.value })
            }
          >
            <option value="">Select difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <div className="flex space-x-3">
            <button className="btn btn-warning" onClick={handleUpdate}>
              Update
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => setSelectedProblem(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUpdate;
