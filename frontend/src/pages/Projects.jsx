import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Projects() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* 🔹 Load projects on page load */
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await API.get("/projects");
        if (Array.isArray(res.data)) {
          setProjects(res.data);
        }
      } catch (err) {
        setError("Failed to load projects");
      }
    };

    fetchProjects();
  }, []);

  /* 🔹 Create new project */
  const createProject = async () => {
    if (!name.trim() || !systemPrompt.trim()) {
      setError("Project name and system prompt are required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await API.post("/projects", {
        name,
        systemPrompt,
      });

      setProjects((prev) => [...prev, res.data]);
      setName("");
      setSystemPrompt("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Project creation failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
       <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Your Projects</h2>

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">
            {error}
          </div>
        )}

        {/* Create Project */}
        <div className="border p-4 rounded mb-6">
          <h3 className="font-semibold mb-3">Create New Project</h3>

          <input
            placeholder="Project Name"
            className="w-full border p-2 rounded mb-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="System Prompt (agent behavior)"
            className="w-full border p-2 rounded mb-3"
            rows={3}
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
          />

          <button
            onClick={createProject}
            disabled={loading}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Project"}
          </button>
        </div>

        {/* Project List */}
        {projects.length === 0 ? (
          <p className="text-gray-500 text-sm">
            No projects yet. Create one to start chatting.
          </p>
        ) : (
          <div className="space-y-3">
            {projects.map((project) => (
              <div
                key={project._id}
                className="border p-4 rounded flex justify-between items-center"
              >
                <div>
                  <h4 className="font-semibold">{project.name}</h4>
                  <p className="text-xs text-gray-500 truncate max-w-xs">
                    {project.systemPrompt}
                  </p>
                </div>

                <button
                  onClick={() => navigate(`/chat/${project._id}`)}
                  className="bg-black text-white px-3 py-1 rounded text-sm hover:bg-gray-800"
                >
                  Open Chat
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}




